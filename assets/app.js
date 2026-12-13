(function () {
  "use strict";

  const STORAGE_KEY_DONE = "ptit_py_ebook_done_v1";
  const STORAGE_KEY_THEME = "ptit_py_ebook_theme_v1";
  const STORAGE_KEY_COLLAPSE = "ptit_py_ebook_collapse_v1";
  const STORAGE_KEY_PANELS = "ptit_py_ebook_panels_v1";

  const chapters = window.EBOOK_CHAPTERS || [];
  const guides = window.EBOOK_GUIDES || [];
  const problems = window.EBOOK_PROBLEMS || [];

  let doneSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_DONE) || "[]");
    if (Array.isArray(saved)) doneSet = new Set(saved);
  } catch (_) {}

  // Collapsible state for Phần I, II, III
  let collapsedState = { part1: false, part2: true, part3: true };
  try {
    const savedCol = JSON.parse(localStorage.getItem(STORAGE_KEY_COLLAPSE) || "null");
    if (savedCol && typeof savedCol === "object") {
      collapsedState = { ...collapsedState, ...savedCol };
    }
  } catch (_) {}

  const defaultSidebarOpen = window.innerWidth >= 680;
  let panelState = { sidebarOpen: defaultSidebarOpen, runnerOpen: false, runnerWidth: 0 };
  try {
    const savedPanels = JSON.parse(localStorage.getItem(STORAGE_KEY_PANELS) || "null");
    if (savedPanels && typeof savedPanels === "object") {
      panelState = { ...panelState, ...savedPanels };
    }
  } catch (_) {}
  if (window.innerWidth < 680) {
    panelState.sidebarOpen = false;
    panelState.runnerOpen = false;
  }

  function savePanelState() {
    try {
      localStorage.setItem(STORAGE_KEY_PANELS, JSON.stringify(panelState));
    } catch (_) {}
  }

  function syncPanelsUI() {
    const sidebar = document.getElementById("sidebar");
    const sidebarBtn = document.getElementById("sidebarToggle");
    const runner = document.getElementById("runnerDrawer");
    const runnerBtn = document.getElementById("openRunnerBtn");

    if (panelState.runnerWidth && panelState.runnerWidth >= 300) {
      document.documentElement.style.setProperty("--runner-w", panelState.runnerWidth + "px");
    }

    if (sidebar) sidebar.classList.toggle("collapsed", !panelState.sidebarOpen);
    if (sidebarBtn) {
      sidebarBtn.classList.toggle("active", panelState.sidebarOpen);
      sidebarBtn.setAttribute("aria-expanded", String(panelState.sidebarOpen));
    }

    if (runner) runner.classList.toggle("collapsed", !panelState.runnerOpen);
    if (runnerBtn) {
      runnerBtn.classList.toggle("active", panelState.runnerOpen);
      runnerBtn.setAttribute("aria-expanded", String(panelState.runnerOpen));
    }
  }

  function setSidebarOpen(open) {
    panelState.sidebarOpen = Boolean(open);
    if (panelState.sidebarOpen && panelState.runnerOpen && window.innerWidth < 960) {
      panelState.runnerOpen = false;
    }
    savePanelState();
    syncPanelsUI();
    if (panelState.sidebarOpen && window.innerWidth < 680) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function setRunnerOpen(open) {
    panelState.runnerOpen = Boolean(open);
    if (panelState.runnerOpen && panelState.sidebarOpen && window.innerWidth < 960) {
      panelState.sidebarOpen = false;
    }
    savePanelState();
    syncPanelsUI();
    if (panelState.runnerOpen && window.innerWidth < 680) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  let lastRouteGroup = null;
  let filterLevel = "all";
  let filterCat = "all";
  let filterQuery = "";
  let currentExpectedOutput = null;
  let pyodideInstance = null;
  let pyodideLoading = false;

  // --- Helpers ---
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function saveCollapseState() {
    try {
      localStorage.setItem(STORAGE_KEY_COLLAPSE, JSON.stringify(collapsedState));
    } catch (_) {}
  }

  function saveDone() {
    try {
      localStorage.setItem(STORAGE_KEY_DONE, JSON.stringify([...doneSet]));
    } catch (_) {}
    updateProgressUI();
    renderSidebar();
  }

  function toggleDone(id) {
    if (doneSet.has(id)) doneSet.delete(id);
    else doneSet.add(id);
    saveDone();
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.add("hidden"), 1800);
  }

  async function copyText(txt, label) {
    try {
      await navigator.clipboard.writeText(txt);
      showToast(label || "Đã sao chép vào Clipboard!");
    } catch (_) {
      const ta = document.createElement("textarea");
      ta.value = txt;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(label || "Đã sao chép!");
    }
  }

  const snippetRegistry = [];
  function registerSnippet(code, stdin, expected) {
    const idx = snippetRegistry.length;
    snippetRegistry.push({ code, stdin: stdin || "", expected: expected ?? null });
    return idx;
  }

  function renderCodeCard(title, code, stdin, expected) {
    const id = registerSnippet(code, stdin, expected);
    return `
      <div class="code-card">
        <div class="code-card-header">
          <span>🐍 ${escapeHtml(title)}</span>
          <div class="code-actions">
            <button class="code-btn run" data-run-idx="${id}">▶ Chạy thử</button>
            <button class="code-btn" data-copy-idx="${id}">📋 Sao chép</button>
          </div>
        </div>
        <pre class="language-python"><code class="language-python">${escapeHtml(code)}</code></pre>
      </div>
    `;
  }

  // --- Route Normalization ---
  function getCurrentRoute() {
    const raw = (window.location.hash || "#overview").slice(1);
    if (!raw) return "overview";
    // Legacy aliases redirect cleanly to dedicated standalone pages
    if (raw === "ac-guide") return "guide-1";
    if (raw === "templates") return "guide-6";
    return raw;
  }

  function getGroupForRoute(route) {
    if (route.startsWith("chapter-")) return "part1";
    if (route.startsWith("guide-")) return "part2";
    if (route === "problems" || route.startsWith("prob-")) return "part3";
    return null;
  }

  // --- Progress & Collapsible Sidebar ---
  function updateProgressUI() {
    const chapDone = chapters.filter((c) => doneSet.has(c.id)).length;
    const guideDone = guides.filter((g) => doneSet.has(g.id)).length;
    const probDone = problems.filter((p) => doneSet.has(p.code)).length;
    const totalItems = chapters.length + guides.length + problems.length;
    const totalDone = chapDone + guideDone + probDone;
    const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

    const lbl = document.getElementById("progressLabel");
    const fill = document.getElementById("progressBarFill");
    const cs = document.getElementById("chapStat");
    const gs = document.getElementById("guideStat");
    const ps = document.getElementById("probStat");
    if (lbl) lbl.textContent = `${totalDone} / ${totalItems} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
    if (cs) cs.textContent = `${chapDone}/${chapters.length} chương`;
    if (gs) gs.textContent = `${guideDone}/${guides.length} chuyên đề`;
    if (ps) ps.textContent = `${probDone}/${problems.length} bài`;
  }

  function renderSidebar() {
    const nav = document.getElementById("tocNav");
    if (!nav) return;
    const route = getCurrentRoute();
    const activeGroup = getGroupForRoute(route);

    const chapDoneCnt = chapters.filter((c) => doneSet.has(c.id)).length;
    const guideDoneCnt = guides.filter((g) => doneSet.has(g.id)).length;
    const probDoneCnt = problems.filter((p) => doneSet.has(p.code)).length;

    const chapLinks = chapters
      .map((c) => {
        const active = route === c.id ? "active" : "";
        const check = doneSet.has(c.id) ? '<span class="toc-check">✔</span>' : "";
        return `<a href="#${c.id}" class="toc-link ${active}"><span>${escapeHtml(c.shortTitle)}</span>${check}</a>`;
      })
      .join("");

    const guideLinks = guides
      .map((g) => {
        const active = route === g.id ? "active" : "";
        const check = doneSet.has(g.id) ? '<span class="toc-check">✔</span>' : "";
        return `<a href="#${g.id}" class="toc-link ${active}"><span>${escapeHtml(g.shortTitle)}</span>${check}</a>`;
      })
      .join("");

    const probLinks = problems
      .map((p, idx) => {
        const active = route === `prob-${p.code}` ? "active" : "";
        const dot = p.level === "easy" ? "🔹" : p.level === "easy-med" ? "🔷" : "💠";
        const check = doneSet.has(p.code) ? '<span class="toc-check">✔</span>' : "";
        const numStr = String(idx + 1).padStart(2, "0");
        return `<a href="#prob-${p.code}" class="toc-link ${active}" title="${escapeHtml(p.code + " — " + p.name)}"><span>${dot} ${numStr}. ${escapeHtml(p.code)} · ${escapeHtml(p.name)}</span>${check}</a>`;
      })
      .join("");

    nav.innerHTML = `
      <a href="#overview" class="toc-overview-btn ${route === "overview" ? "active" : ""}">
        <span>🏠</span>
        <span>Tổng quan & Lộ trình</span>
      </a>

      <div class="toc-group ${collapsedState.part1 ? "collapsed" : ""} ${activeGroup === "part1" ? "has-active" : ""}" data-group="part1">
        <button type="button" class="toc-collapse-btn" data-toggle-group="part1" aria-expanded="${!collapsedState.part1}">
          <span class="toc-collapse-left">
            <span>📘</span>
            <span>I. Sách Python Cơ Bản</span>
          </span>
          <span class="toc-collapse-right">
            <span class="toc-count-pill">${chapDoneCnt}/${chapters.length}</span>
            <span class="toc-chevron">▾</span>
          </span>
        </button>
        <div class="toc-group-items">
          ${chapLinks}
        </div>
      </div>

      <div class="toc-group ${collapsedState.part2 ? "collapsed" : ""} ${activeGroup === "part2" ? "has-active" : ""}" data-group="part2">
        <button type="button" class="toc-collapse-btn" data-toggle-group="part2" aria-expanded="${!collapsedState.part2}">
          <span class="toc-collapse-left">
            <span>🛡️</span>
            <span>II. Tránh WA / TLE / MLE</span>
          </span>
          <span class="toc-collapse-right">
            <span class="toc-count-pill">${guideDoneCnt}/${guides.length}</span>
            <span class="toc-chevron">▾</span>
          </span>
        </button>
        <div class="toc-group-items">
          ${guideLinks}
        </div>
      </div>

      <div class="toc-group ${collapsedState.part3 ? "collapsed" : ""} ${activeGroup === "part3" ? "has-active" : ""}" data-group="part3">
        <button type="button" class="toc-collapse-btn" data-toggle-group="part3" aria-expanded="${!collapsedState.part3}">
          <span class="toc-collapse-left">
            <span>🏆</span>
            <span>III. ${problems.length} Bài Đặc Trưng</span>
          </span>
          <span class="toc-collapse-right">
            <span class="toc-count-pill">${probDoneCnt}/${problems.length}</span>
            <span class="toc-chevron">▾</span>
          </span>
        </button>
        <div class="toc-group-items">
          <a href="#problems" class="toc-link ${route === "problems" ? "active" : ""}">
            <span>📋 Danh mục & Bộ lọc ${problems.length} bài</span>
          </a>
          ${probLinks}
        </div>
      </div>
    `;
  }

  // --- Views ---
  function renderOverview() {
    const easyCnt = problems.filter((p) => p.level === "easy").length;
    const restCnt = problems.length - easyCnt;
    return `
      <section class="hero-banner">
        <span class="hero-eyebrow">📘 E-BOOK TƯƠNG TÁC · PYTHON 3 & CODEPTIT</span>
        <h1>Cẩm Nang Python Từ Con Số 0 Đến Thực Chiến AC Thuật Toán</h1>
        <p>
          Hệ thống hóa toàn bộ kiến thức cốt lõi của Python 3, giải phẫu chi tiết cách viết khung code tránh
          <strong>WA · TLE · MLE · RTE</strong> trên máy chấm DLab, cùng <strong>${problems.length} bài tập đặc trưng (đủ mọi kiểu Input dị, bẫy Testcase ngầm, File I/O & thuật toán kinh điển) kèm link nộp thử trực tiếp trên CodePTIT</strong>.
        </p>
        <div class="hero-actions">
          <a href="#chapter-1" class="btn-primary">📖 Phần I: Học từ Chương 1</a>
          <a href="#guide-1" class="btn-secondary">🛡️ Phần II: Tránh WA / TLE / MLE</a>
          <a href="#problems" class="btn-secondary">🏆 Phần III: ${problems.length} Bài Đặc Trưng</a>
        </div>
      </section>

      <div class="grid-3">
        <div class="feature-card" data-goto="chapter-1">
          <div class="feature-icon">🐍</div>
          <h3>Phần I: 8 Chương Python Cốt Lõi</h3>
          <p>Mỗi chương một trang riêng: từ nhập/xuất, số lớn BigInt, xâu, List/Set/Dict, sắp xếp Tuple Key đến Sàng nguyên tố và OOP.</p>
        </div>
        <div class="feature-card" data-goto="guide-1">
          <div class="feature-icon">⚡</div>
          <h3>Phần II: 6 Chuyên Đề AC vs Lỗi</h3>
          <p>Tách riêng từng chuyên đề: Máy chấm & I/O, Chống TLE, Chống MLE 64MB, Bẫy <code>round()</code>/<code>float</code>, Chống RTE và 3 Khung code chuẩn.</p>
        </div>
        <div class="feature-card" data-goto="problems">
          <div class="feature-icon">🎯</div>
          <h3>Phần III: ${problems.length} Bài Tập Đặc Trưng</h3>
          <p>Phủ kín các kiểu Input dị (EOF, rớt dòng, File <code>DATA.in</code>, 1 dòng 10⁵ số 64MB), bẫy làm tròn <code>Decimal</code>, Ma trận, BFS, Monotonic Stack và OOP Ngày giờ.</p>
        </div>
      </div>

      <section class="section-block">
        <h2>🗺️ Lộ trình học 4 bước dành cho người chưa có nền tảng Python</h2>
        <ol>
          <li><strong>Bước 1 — Nắm khung ngôn ngữ (Phần I: Chương 1 → Chương 4)</strong>: Bấm nút <em>"▶ Chạy thử"</em> ngay dưới mỗi ví dụ để tự sửa số liệu và quan sát kết quả mà chưa cần cài bất kỳ phần mềm nào.</li>
          <li><strong>Bước 2 — Luyện ${easyCnt} bài mức Cơ bản (Phần III: <code>PY01001</code> → <code>PY02066</code>)</strong>: Làm quen từ phép chia dư, đổi cơ số, tách số Regex <code>ICPC0104</code> đến tập hợp xâu <code>PY01044</code> và input rớt dòng <code>PY02066</code>.</li>
          <li><strong>Bước 3 — Trang bị tư duy tối ưu & tránh lỗi ngầm (Chương 5 → Chương 8 & Phần II)</strong>: Đọc lần lượt 6 chuyên đề ở Phần II để nắm vững <code>iter(sys.stdin.read().split())</code>, đọc khối chống tràn <code>64.0 MB</code>, <code>Decimal</code> và <code>math.isqrt</code>.</li>
          <li><strong>Bước 4 — Chinh phục ${restCnt} bài Cơ bản-Khá & Trung bình</strong>: Nắm trọn toàn bộ đặc sản CodePTIT: Tổ hợp/Hoán vị, BFS <code>deque</code> (<code>PY01067</code>), Monotonic Stack (<code>PY02050</code>), Cặp ngoặc (<code>PY03014</code>), Phần tử chốt (<code>PYKT12019</code>), Văn bản EOF (<code>PY03007</code>), File <code>DATA.in</code> (<code>PYKT098</code>), Chống nổ 64MB (<code>ICPC0109</code>), Ma trận và trọn bộ OOP (<code>Decimal</code>, chuẩn hóa tên, <code>datetime</code>).</li>
        </ol>
      </section>
    `;
  }

  function renderChapter(chap) {
    const idx = chapters.findIndex((c) => c.id === chap.id);
    const prev = idx > 0 ? chapters[idx - 1] : null;
    const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;
    const isDone = doneSet.has(chap.id);

    const sectionsHtml = chap.sections
      .map((sec) => {
        const codeHtml = sec.code
          ? renderCodeCard(sec.code.title, sec.code.snippet, sec.code.stdin)
          : "";
        return `
          <section class="section-block">
            <h2>${escapeHtml(sec.heading)}</h2>
            ${sec.html}
            ${codeHtml}
          </section>
        `;
      })
      .join("");

    return `
      <header class="page-header">
        <div class="page-header-top">
          <span class="chapter-pill">📘 Phần I · ${escapeHtml(chap.num)} / ${chapters.length}</span>
          <button class="mark-done-btn ${isDone ? "done" : ""}" data-toggle-done="${chap.id}">
            ${isDone ? "✔ Đã hoàn thành chương này" : "○ Đánh dấu đã đọc xong"}
          </button>
        </div>
        <h1>${escapeHtml(chap.title)}</h1>
        <p class="page-lead">${escapeHtml(chap.lead)}</p>
      </header>

      ${sectionsHtml}

      <div class="chapter-nav-footer">
        ${
          prev
            ? `<a href="#${prev.id}" class="nav-card"><small>← Chương trước</small><strong>${escapeHtml(prev.shortTitle)}</strong></a>`
            : `<a href="#overview" class="nav-card"><small>← Quay lại</small><strong>Tổng quan & Lộ trình</strong></a>`
        }
        ${
          next
            ? `<a href="#${next.id}" class="nav-card next"><small>Chương tiếp theo →</small><strong>${escapeHtml(next.shortTitle)}</strong></a>`
            : `<a href="#guide-1" class="nav-card next"><small>Sang Phần II →</small><strong>1. Máy Chấm DLab & 4 Cấp I/O</strong></a>`
        }
      </div>
    `;
  }

  // Standalone Page Renderer for Phần II (Each guide is its own separate page!)
  function renderGuidePage(guide) {
    const idx = guides.findIndex((g) => g.id === guide.id);
    const prev = idx > 0 ? guides[idx - 1] : null;
    const next = idx < guides.length - 1 ? guides[idx + 1] : null;
    const isDone = doneSet.has(guide.id);

    let bodyHtml = "";

    if (guide.verdictTable && guide.verdictTable.length) {
      const verdictRows = guide.verdictTable
        .map(
          (v) => `
          <tr>
            <td><span class="badge ${v.badge}">${escapeHtml(v.code)}</span></td>
            <td><strong>${escapeHtml(v.meaning)}</strong></td>
            <td>${escapeHtml(v.detail)}</td>
          </tr>`
        )
        .join("");
      const factsList = (guide.judgeFacts || []).map((f) => `<li>${f}</li>`).join("");
      bodyHtml += `
        <section class="section-block">
          <h2>🔍 Giải mã các trạng thái chấm & Sự thật về máy chấm DLab</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Mã</th>
                  <th>Ý nghĩa</th>
                  <th>Nguyên nhân phổ biến nhất trong Python</th>
                </tr>
              </thead>
              <tbody>${verdictRows}</tbody>
            </table>
          </div>
          <h3>4 phát hiện quan trọng từ thực tế chấm bài trên CodePTIT:</h3>
          <ul>${factsList}</ul>
        </section>
      `;
    }

    if (guide.ioTiers && guide.ioTiers.length) {
      const ioRows = guide.ioTiers
        .map(
          (t) => `
          <tr>
            <td><strong>${escapeHtml(t.level)}</strong></td>
            <td><code>${escapeHtml(t.pattern)}</code></td>
            <td>${escapeHtml(t.when)}</td>
            <td>${escapeHtml(t.pros)}</td>
            <td>${escapeHtml(t.cons)}</td>
          </tr>`
        )
        .join("");
      bodyHtml += `
        <section class="section-block">
          <h2>🚀 Bốn cấp độ đọc Input / ghi Output chống TLE & MLE</h2>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cấp độ</th>
                  <th>Mẫu lệnh</th>
                  <th>Khi nào sử dụng?</th>
                  <th>Ưu điểm</th>
                  <th>Giới hạn cần nhớ</th>
                </tr>
              </thead>
              <tbody>${ioRows}</tbody>
            </table>
          </div>
        </section>
      `;
    }

    if (guide.cases && guide.cases.length) {
      bodyHtml += guide.cases
        .map((c) => {
          const badIdx = registerSnippet(c.badCode, "");
          const goodIdx = registerSnippet(c.goodCode, c.goodStdin || "");
          return `
            <section class="section-block">
              <div class="problem-badges">
                <span class="badge badge-code">${escapeHtml(c.tag)}</span>
              </div>
              <h2>${escapeHtml(c.title)}</h2>
              <p>${escapeHtml(c.why)}</p>
              <div class="compare-grid">
                <div class="compare-col bad">
                  <div class="compare-head">
                    <span>${escapeHtml(c.badTitle)}</span>
                    <button class="code-btn" data-copy-idx="${badIdx}">Sao chép</button>
                  </div>
                  <pre class="language-python"><code class="language-python">${escapeHtml(c.badCode)}</code></pre>
                </div>
                <div class="compare-col good">
                  <div class="compare-head">
                    <span>${escapeHtml(c.goodTitle)}</span>
                    <div class="code-actions">
                      <button class="code-btn run" data-run-idx="${goodIdx}">▶ Chạy thử</button>
                      <button class="code-btn" data-copy-idx="${goodIdx}">Sao chép</button>
                    </div>
                  </div>
                  <pre class="language-python"><code class="language-python">${escapeHtml(c.goodCode)}</code></pre>
                </div>
              </div>
            </section>
          `;
        })
        .join("");
    }

    if (guide.templates && guide.templates.length) {
      const tplCards = guide.templates
        .map((tpl) => renderCodeCard(tpl.name, tpl.code, tpl.stdin || ""))
        .join("");
      bodyHtml += `
        <section class="section-block">
          <h2>⚡ Chọn đúng khung khởi tạo ngay khi bắt đầu bài thi</h2>
          <p>Ba mẫu dưới đây đã được kiểm chứng thực tế qua hàng trăm bài nộp trên CodePTIT. Bấm <strong>"📋 Sao chép"</strong> để dán vào file làm bài hoặc <strong>"▶ Chạy thử"</strong> để kiểm tra trực tiếp:</p>
          ${tplCards}
        </section>
      `;
    }

    return `
      <header class="page-header">
        <div class="page-header-top">
          <span class="chapter-pill">🛡️ Phần II · ${escapeHtml(guide.num)} / ${guides.length}</span>
          <button class="mark-done-btn ${isDone ? "done" : ""}" data-toggle-done="${guide.id}">
            ${isDone ? "✔ Đã hoàn thành chuyên đề" : "○ Đánh dấu đã đọc xong"}
          </button>
        </div>
        <h1>${escapeHtml(guide.title)}</h1>
        <p class="page-lead">${escapeHtml(guide.lead)}</p>
      </header>

      ${bodyHtml}

      <div class="chapter-nav-footer">
        ${
          prev
            ? `<a href="#${prev.id}" class="nav-card"><small>← Chuyên đề trước</small><strong>${escapeHtml(prev.shortTitle)}</strong></a>`
            : `<a href="#chapter-8" class="nav-card"><small>← Quay lại Phần I</small><strong>8. OOP, Ngày Giờ & File</strong></a>`
        }
        ${
          next
            ? `<a href="#${next.id}" class="nav-card next"><small>Chuyên đề tiếp theo →</small><strong>${escapeHtml(next.shortTitle)}</strong></a>`
            : `<a href="#problems" class="nav-card next"><small>Sang Phần III →</small><strong>Danh mục ${problems.length} Bài Đặc Trưng</strong></a>`
        }
      </div>
    `;
  }

  // Standalone Catalog Directory Page for Phần III (Compact cards clicking through to dedicated problem pages!)
  function renderProblemsCatalogPage() {
    const categories = ["all", ...new Set(problems.map((p) => p.category))];
    const counts = {
      all: problems.length,
      easy: problems.filter((p) => p.level === "easy").length,
      "easy-med": problems.filter((p) => p.level === "easy-med").length,
      med: problems.filter((p) => p.level === "med").length
    };

    const filtered = problems.filter((p) => {
      if (filterLevel !== "all" && p.level !== filterLevel) return false;
      if (filterCat !== "all" && p.category !== filterCat) return false;
      if (filterQuery) {
        const q = filterQuery.toLowerCase();
        const hay = `${p.code} ${p.name} ${p.algoTag} ${p.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const catChips = categories
      .map(
        (cat) => `
        <button class="filter-chip ${filterCat === cat ? "active" : ""}" data-filter-cat="${escapeHtml(cat)}">
          ${cat === "all" ? "Mọi chủ đề" : escapeHtml(cat)}
        </button>`
      )
      .join("");

    const cardsHtml = filtered.length
      ? `<div class="catalog-grid">` +
        filtered
          .map((p) => {
            const idx = problems.indexOf(p) + 1;
            const isSolved = doneSet.has(p.code);
            const levelBadge =
              p.level === "easy"
                ? "badge-easy"
                : p.level === "easy-med"
                ? "badge-easy-med"
                : "badge-med";
            return `
              <a href="#prob-${p.code}" class="catalog-card ${isSolved ? "solved" : ""}">
                <div>
                  <div class="problem-badges">
                    <span class="badge badge-code">#${idx} · ${escapeHtml(p.code)}</span>
                    <span class="badge ${levelBadge}">${escapeHtml(p.levelText)}</span>
                    ${isSolved ? '<span class="badge badge-easy">✔ Đã AC</span>' : ""}
                  </div>
                  <div class="catalog-card-title">${escapeHtml(p.name)}</div>
                </div>
                <div class="catalog-card-meta">
                  <span>🏷 ${escapeHtml(p.algoTag)}</span>
                  <span>Mở trang bài →</span>
                </div>
              </a>
            `;
          })
          .join("") +
        `</div>`
      : `<div class="section-block"><p>Không tìm thấy bài tập nào khớp bộ lọc hiện tại. Hãy thử xóa từ khóa tìm kiếm.</p></div>`;

    return `
      <header class="page-header">
        <div class="page-header-top">
          <span class="chapter-pill">🏆 Phần III · Danh Mục & Bộ Lọc Bài Tập</span>
        </div>
        <h1>${problems.length} Bài Tập Thuật Toán, Công Thức & Input Dị Đặc Trưng Trên CodePTIT</h1>
        <p class="page-lead">
          Chọn một bài bên dưới (hoặc chọn trực tiếp trong mục <strong>III. ${problems.length} Bài Đặc Trưng</strong> ở thanh bên trái) để mở trang chi tiết riêng gồm đề bài, testcase gốc, công thức, bẫy dễ sai và link nộp thử trực tiếp.
        </p>
      </header>

      <div class="filter-bar">
        <div class="filter-row">
          <input id="probSearchInput" class="filter-search" type="text" value="${escapeHtml(filterQuery)}" placeholder="🔍 Tìm nhanh theo mã bài, tên bài hoặc thuật toán (vd: PY01074, Legendre, Stack, OOP...)" />
          <button class="filter-chip ${filterLevel === "all" ? "active" : ""}" data-filter-level="all">Tất cả (${counts.all})</button>
          <button class="filter-chip ${filterLevel === "easy" ? "active" : ""}" data-filter-level="easy">🔹 Cơ bản (${counts.easy})</button>
          <button class="filter-chip ${filterLevel === "easy-med" ? "active" : ""}" data-filter-level="easy-med">🔷 Cơ bản - Khá (${counts["easy-med"]})</button>
          <button class="filter-chip ${filterLevel === "med" ? "active" : ""}" data-filter-level="med">💠 Trung bình (${counts.med})</button>
        </div>
        <div class="filter-row">${catChips}</div>
      </div>

      ${cardsHtml}

      <div class="chapter-nav-footer">
        <a href="#guide-6" class="nav-card"><small>← Quay lại Phần II</small><strong>6. Ba Khung Code Mẫu Bất Tử</strong></a>
        <a href="#prob-${problems[0]?.code || "PY01001"}" class="nav-card next"><small>Bắt đầu bài số 1 →</small><strong>01. ${escapeHtml(problems[0]?.code || "")} — ${escapeHtml(problems[0]?.name || "")}</strong></a>
      </div>
    `;
  }

  // Standalone Single-Problem Page Renderer (Each of the 20 problems has its own dedicated page!)
  function renderSingleProblemPage(p) {
    const idx = problems.findIndex((item) => item.code === p.code);
    const prev = idx > 0 ? problems[idx - 1] : null;
    const next = idx < problems.length - 1 ? problems[idx + 1] : null;
    const isSolved = doneSet.has(p.code);
    const levelBadge =
      p.level === "easy" ? "badge-easy" : p.level === "easy-med" ? "badge-easy-med" : "badge-med";

    const statementHtml = p.statement.map((para) => `<p>${para}</p>`).join("");

    const samplesHtml = p.samples
      .map((s, sIdx) => {
        const tcCopyId = registerSnippet(s.input, "");
        const runWithSampleId = registerSnippet(p.solution, s.input, s.output);
        return `
          <div class="testcase-grid">
            <div class="tc-box">
              <div class="tc-head">
                <span>Input mẫu ${p.samples.length > 1 ? "#" + (sIdx + 1) : ""}</span>
                <button class="code-btn" data-copy-idx="${tcCopyId}">📋 Copy Input</button>
              </div>
              <pre>${escapeHtml(s.input)}</pre>
            </div>
            <div class="tc-box">
              <div class="tc-head">
                <span>Output mẫu ${p.samples.length > 1 ? "#" + (sIdx + 1) : ""}</span>
                <button class="code-btn run" data-run-idx="${runWithSampleId}">▶ Nạp & Chạy thử</button>
              </div>
              <pre>${escapeHtml(s.output)}</pre>
            </div>
          </div>
        `;
      })
      .join("");

    const hintsHtml = p.hints.map((h) => `<li>${h}</li>`).join("");
    const firstSample = p.samples[0] || { input: "", output: "" };

    return `
      <header class="page-header">
        <div class="page-header-top">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <a href="#problems" class="chapter-pill" style="text-decoration:none;">← Danh mục ${problems.length} bài</a>
            <span class="chapter-pill">🏆 Bài ${idx + 1} / ${problems.length}</span>
          </div>
          <div class="problem-cta-group">
            <button class="mark-done-btn ${isSolved ? "done" : ""}" data-toggle-done="${p.code}">
              ${isSolved ? "✔ Đã hiểu / AC" : "○ Đánh dấu AC"}
            </button>
            <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="ptit-submit-link">
              <span>🚀 Nộp thử trên CodePTIT</span>
              <span>↗</span>
            </a>
          </div>
        </div>

        <div class="problem-badges" style="margin-bottom:10px;">
          <span class="badge badge-code">${escapeHtml(p.code)}</span>
          <span class="badge ${levelBadge}">${escapeHtml(p.levelText)}</span>
          <span class="badge badge-limit">⏱ ${escapeHtml(p.limits)}</span>
          <span class="badge badge-limit">📂 ${escapeHtml(p.category)}</span>
          <span class="badge badge-limit">🏷 ${escapeHtml(p.algoTag)}</span>
        </div>

        <h1>${escapeHtml(p.code)} — ${escapeHtml(p.name)}</h1>
      </header>

      <section class="section-block problem-body">
        <h2>📄 Đề bài & Ràng buộc (CodePTIT)</h2>
        ${statementHtml}
        <div class="io-spec-grid">
          <div class="io-spec-box">
            <strong>📥 Input</strong>
            <span>${p.inputSpec}</span>
          </div>
          <div class="io-spec-box">
            <strong>📤 Output</strong>
            <span>${p.outputSpec}</span>
          </div>
        </div>

        <h3>🧪 Bộ Testcase mẫu chính thức</h3>
        ${samplesHtml}
      </section>

      <section class="section-block">
        <h2>📐 Công thức & Gợi ý cách code để AC</h2>
        <div class="formula-box">
          <strong>Tư tưởng / Công thức cốt lõi:</strong> ${p.formula}
        </div>

        <details class="hint-details" open>
          <summary>💡 Gợi ý từng bước & Cảnh báo bẫy WA / TLE</summary>
          <div class="hint-content">
            <ol>${hintsHtml}</ol>
            <div class="callout warn">
              <div class="callout-title">⚠️ Cảnh báo lỗi dễ dính (WA / TLE / RTE)</div>
              ${p.trap}
            </div>
          </div>
        </details>

        <details class="hint-details">
          <summary>✅ Xem Code mẫu Python 3 chuẩn AC (Nhấn để mở)</summary>
          <div class="hint-content">
            ${renderCodeCard(
              `${p.code} — ${p.name} (Lời giải chuẩn AC)`,
              p.solution,
              firstSample.input,
              firstSample.output
            )}
          </div>
        </details>
      </section>

      <div class="chapter-nav-footer">
        ${
          prev
            ? `<a href="#prob-${prev.code}" class="nav-card"><small>← Bài trước (#${idx})</small><strong>${escapeHtml(prev.code)} — ${escapeHtml(prev.name)}</strong></a>`
            : `<a href="#problems" class="nav-card"><small>← Quay lại</small><strong>Danh mục & Bộ lọc ${problems.length} bài</strong></a>`
        }
        ${
          next
            ? `<a href="#prob-${next.code}" class="nav-card next"><small>Bài tiếp theo (#${idx + 2}) →</small><strong>${escapeHtml(next.code)} — ${escapeHtml(next.name)}</strong></a>`
            : `<a href="#problems" class="nav-card next"><small>Hoàn thành trọn bộ ${problems.length} bài →</small><strong>Quay về Danh mục ${problems.length} bài</strong></a>`
        }
      </div>
    `;
  }

  // --- Post-render Hydration ---
  function hydrateContent(container) {
    if (window.Prism && container) {
      window.Prism.highlightAllUnder(container);
    }
    if (window.renderMathInElement && container) {
      try {
        window.renderMathInElement(container, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false },
            { left: "\\(", right: "\\)", display: false },
            { left: "\\[", right: "\\]", display: true }
          ],
          throwOnError: false
        });
      } catch (_) {}
    }
  }

  function renderRoute() {
    snippetRegistry.length = 0;
    const container = document.getElementById("viewContainer");
    if (!container) return;

    const route = getCurrentRoute();
    const grp = getGroupForRoute(route);
    // Auto-expand the containing sidebar section when navigating into a new group
    if (grp && grp !== lastRouteGroup) {
      collapsedState[grp] = false;
      saveCollapseState();
    }
    lastRouteGroup = grp;

    let html = "";
    if (route === "overview") {
      html = renderOverview();
    } else if (route.startsWith("chapter-")) {
      const chap = chapters.find((c) => c.id === route) || chapters[0];
      html = renderChapter(chap);
    } else if (route.startsWith("guide-")) {
      const g = guides.find((item) => item.id === route) || guides[0];
      html = renderGuidePage(g);
    } else if (route === "problems") {
      html = renderProblemsCatalogPage();
    } else if (route.startsWith("prob-")) {
      const code = route.slice(5);
      const prob = problems.find((item) => item.code === code) || problems[0];
      html = renderSingleProblemPage(prob);
    } else {
      html = renderOverview();
    }

    container.innerHTML = html;
    renderSidebar();
    updateProgressUI();
    hydrateContent(container);
    window.scrollTo({ top: 0, behavior: "instant" });

    const searchInp = document.getElementById("probSearchInput");
    if (searchInp) {
      searchInp.addEventListener("input", (e) => {
        filterQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderRoute();
        const again = document.getElementById("probSearchInput");
        if (again) {
          again.focus();
          again.setSelectionRange(pos, pos);
        }
      });
    }
  }

  // --- In-Browser Python Sandbox (Lazy Pyodide Loader) ---
  const DEFAULT_RUNNER_CODE = `# Nhập thử code Python 3 của bạn tại đây và nhấn "▶ Chạy Code"!
import math

t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    print(f"GCD({a}, {b}) = {math.gcd(a, b)}")`;
  const DEFAULT_RUNNER_STDIN = "2\n28 42\n123 18";

  function openRunner(code, stdin, expected) {
    const drawer = document.getElementById("runnerDrawer");
    const codeEl = document.getElementById("runnerCode");
    const stdinEl = document.getElementById("runnerStdin");
    const expBox = document.getElementById("runnerExpectedBox");
    const expPre = document.getElementById("runnerExpectedPre");
    const matchBadge = document.getElementById("runnerMatchBadge");

    if (!drawer) return;
    setRunnerOpen(true);
    if (code !== undefined) codeEl.value = code;
    else if (!codeEl.value.trim()) codeEl.value = DEFAULT_RUNNER_CODE;

    if (stdin !== undefined) stdinEl.value = stdin;
    else if (!stdinEl.value && code === undefined) stdinEl.value = DEFAULT_RUNNER_STDIN;

    currentExpectedOutput = expected ?? null;
    if (currentExpectedOutput !== null) {
      expBox.classList.remove("hidden");
      expPre.textContent = currentExpectedOutput;
      matchBadge.textContent = "";
      matchBadge.className = "match-badge";
    } else {
      expBox.classList.add("hidden");
    }
  }

  async function ensurePyodide() {
    const dot = document.getElementById("pyStatusDot");
    const txt = document.getElementById("pyStatusText");
    if (pyodideInstance) return pyodideInstance;
    if (pyodideLoading) {
      while (pyodideLoading) {
        await new Promise((r) => setTimeout(r, 120));
      }
      return pyodideInstance;
    }
    pyodideLoading = true;
    try {
      if (txt) txt.textContent = "Đang tải Python 3 WebAssembly lần đầu (~3–5s)...";
      if (!window.loadPyodide) {
        await new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          s.onload = resolve;
          s.onerror = () => reject(new Error("Không thể tải Pyodide từ CDN."));
          document.head.appendChild(s);
        });
      }
      pyodideInstance = await window.loadPyodide({
        indexURL: "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/"
      });
      if (dot) dot.classList.add("ready");
      if (txt) txt.textContent = "Sẵn sàng (Python 3.12 WebAssembly)";
      return pyodideInstance;
    } finally {
      pyodideLoading = false;
    }
  }

  async function executePythonInSandbox() {
    const code = document.getElementById("runnerCode").value;
    const stdin = document.getElementById("runnerStdin").value;
    const outPre = document.getElementById("runnerStdout");
    const timeBadge = document.getElementById("runnerTimeBadge");
    const matchBadge = document.getElementById("runnerMatchBadge");
    const runBtn = document.getElementById("runCodeBtn");

    outPre.classList.remove("err");
    outPre.textContent = "⏳ Đang khởi chạy Python...";
    timeBadge.textContent = "";
    runBtn.disabled = true;

    try {
      const py = await ensurePyodide();
      py.globals.set("__USER_CODE__", code);
      py.globals.set("__USER_STDIN__", stdin);

      const t0 = performance.now();
      const rawJson = await py.runPythonAsync(`
import io, json, os, re, sys, traceback

_stdin_bytes = __USER_STDIN__.encode("utf-8")
_buf_in = io.BytesIO(_stdin_bytes)
_txt_in = io.TextIOWrapper(_buf_in, encoding="utf-8")
_out_io = io.StringIO()

# Auto-mount virtual .in files (e.g. DATA.in, VANBAN.in, CONTACT.in) from the Input box
_tmp_in_files = []
for _fn in set(re.findall(r"[A-Za-z0-9_]+\\.in", __USER_CODE__)):
    try:
        with open(_fn, "wb") as _vf:
            _vf.write(_stdin_bytes)
        _tmp_in_files.append(_fn)
    except Exception:
        pass

_old_in, _old_out, _old_err = sys.stdin, sys.stdout, sys.stderr
sys.stdin = _txt_in
sys.stdout = _out_io
sys.stderr = _out_io
_ok = True
try:
    _ns = {"__name__": "__main__"}
    exec(compile(__USER_CODE__, "main.py", "exec"), _ns)
except SystemExit:
    pass
except Exception:
    _ok = False
    traceback.print_exc()
finally:
    sys.stdin, sys.stdout, sys.stderr = _old_in, _old_out, _old_err
    for _fn in _tmp_in_files:
        try:
            os.remove(_fn)
        except OSError:
            pass

json.dumps({"ok": _ok, "output": _out_io.getvalue()})
      `);
      const elapsed = (performance.now() - t0).toFixed(1);
      const res = JSON.parse(rawJson);

      timeBadge.textContent = `⏱ ${elapsed} ms`;
      outPre.textContent = res.output || "(Chương trình không in ra dữ liệu nào)";
      if (!res.ok) outPre.classList.add("err");

      if (currentExpectedOutput !== null && matchBadge) {
        const norm = (s) =>
          String(s)
            .trim()
            .split(/\r?\n/)
            .map((l) => l.trimEnd())
            .join("\n");
        const matched = res.ok && norm(res.output) === norm(currentExpectedOutput);
        matchBadge.textContent = matched ? "✔ Khớp Output Mẫu (AC)!" : "✘ Chưa khớp Output Mẫu";
        matchBadge.className = "match-badge " + (matched ? "ac" : "wa");
      }
    } catch (err) {
      outPre.classList.add("err");
      outPre.textContent = "Lỗi môi trường chạy: " + err.message;
    } finally {
      runBtn.disabled = false;
    }
  }

  // --- Global Quick Search (Ctrl + K) ---
  function buildSearchIndex() {
    const items = [];
    chapters.forEach((c) => {
      const secTitles = c.sections.map((s) => s.heading).join(" · ");
      items.push({
        cat: `Phần I · ${c.num}`,
        title: c.title,
        desc: secTitles,
        hash: `#${c.id}`,
        hay: `${c.title} ${c.lead} ${secTitles}`.toLowerCase()
      });
    });
    guides.forEach((g) => {
      const sub = (g.cases || []).map((c) => c.title).join(" · ") || g.lead;
      items.push({
        cat: `Phần II · ${g.num}`,
        title: g.title,
        desc: sub.slice(0, 115),
        hash: `#${g.id}`,
        hay: `${g.title} ${g.lead} ${sub}`.toLowerCase()
      });
    });
    problems.forEach((p) => {
      items.push({
        cat: `Phần III · ${p.levelText} · ${p.limits}`,
        title: `${p.code} — ${p.name}`,
        desc: `${p.algoTag} (${p.category})`,
        hash: `#prob-${p.code}`,
        hay: `${p.code} ${p.name} ${p.algoTag} ${p.category} ${p.formula}`.toLowerCase()
      });
    });
    return items;
  }

  const searchIndex = buildSearchIndex();

  function renderSearchResults(q) {
    const box = document.getElementById("searchResults");
    if (!box) return;
    const query = q.trim().toLowerCase();
    const matches = query
      ? searchIndex.filter((it) => it.hay.includes(query)).slice(0, 16)
      : searchIndex.slice(0, 12);

    if (!matches.length) {
      box.innerHTML = `<div style="padding:14px;color:var(--text-muted);font-size:13.5px;">Không tìm thấy mục nào khớp với "${escapeHtml(q)}".</div>`;
      return;
    }
    box.innerHTML = matches
      .map(
        (m) => `
        <a href="${m.hash}" class="search-item" data-close-search="1">
          <div class="search-item-cat">${escapeHtml(m.cat)}</div>
          <div class="search-item-title">${escapeHtml(m.title)}</div>
          <div class="search-item-desc">${escapeHtml(m.desc)}</div>
        </a>`
      )
      .join("");
  }

  function openSearch() {
    const modal = document.getElementById("searchModal");
    const inp = document.getElementById("globalSearchInput");
    modal.classList.remove("hidden");
    inp.value = "";
    renderSearchResults("");
    setTimeout(() => inp.focus(), 20);
  }

  function closeSearch() {
    document.getElementById("searchModal")?.classList.add("hidden");
  }

  // --- Theme ---
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = document.getElementById("themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem(STORAGE_KEY_THEME, theme);
    } catch (_) {}
  }

  // --- Event Listeners ---
  function initEvents() {
    const savedTheme = localStorage.getItem(STORAGE_KEY_THEME) || "dark";
    applyTheme(savedTheme);

    document.getElementById("themeToggle")?.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(cur === "dark" ? "light" : "dark");
    });

    syncPanelsUI();

    document.getElementById("sidebarToggle")?.addEventListener("click", () => {
      setSidebarOpen(!panelState.sidebarOpen);
    });
    document.getElementById("collapseSidebarInner")?.addEventListener("click", () => {
      setSidebarOpen(false);
    });

    // Drag-to-resize handle for right Python Sandbox panel
    const resizer = document.getElementById("runnerResizer");
    const layoutEl = document.getElementById("workspaceLayout");
    if (resizer && layoutEl) {
      resizer.addEventListener("mousedown", (ev) => {
        ev.preventDefault();
        layoutEl.classList.add("is-resizing");
        const onMove = (moveEv) => {
          const maxW = Math.min(720, Math.floor(window.innerWidth * 0.62));
          const newW = Math.max(300, Math.min(maxW, window.innerWidth - moveEv.clientX));
          panelState.runnerWidth = newW;
          document.documentElement.style.setProperty("--runner-w", newW + "px");
        };
        const onUp = () => {
          layoutEl.classList.remove("is-resizing");
          savePanelState();
          window.removeEventListener("mousemove", onMove);
          window.removeEventListener("mouseup", onUp);
        };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
      });
    }

    document.addEventListener("click", (e) => {
      // Collapsible sidebar group toggle
      const grpBtn = e.target.closest("[data-toggle-group]");
      if (grpBtn) {
        const key = grpBtn.getAttribute("data-toggle-group");
        collapsedState[key] = !collapsedState[key];
        saveCollapseState();
        const grpEl = grpBtn.closest(".toc-group");
        if (grpEl) {
          grpEl.classList.toggle("collapsed", collapsedState[key]);
          grpBtn.setAttribute("aria-expanded", String(!collapsedState[key]));
        }
        return;
      }

      const copyBtn = e.target.closest("[data-copy-idx]");
      if (copyBtn) {
        const item = snippetRegistry[Number(copyBtn.getAttribute("data-copy-idx"))];
        if (item) copyText(item.code, "Đã sao chép vào Clipboard!");
        return;
      }

      const runBtn = e.target.closest("[data-run-idx]");
      if (runBtn) {
        const item = snippetRegistry[Number(runBtn.getAttribute("data-run-idx"))];
        if (item) {
          openRunner(item.code, item.stdin, item.expected);
          executePythonInSandbox();
        }
        return;
      }

      const doneBtn = e.target.closest("[data-toggle-done]");
      if (doneBtn) {
        toggleDone(doneBtn.getAttribute("data-toggle-done"));
        renderRoute();
        return;
      }

      const gotoCard = e.target.closest("[data-goto]");
      if (gotoCard) {
        window.location.hash = "#" + gotoCard.getAttribute("data-goto");
        return;
      }

      const lvlBtn = e.target.closest("[data-filter-level]");
      if (lvlBtn) {
        filterLevel = lvlBtn.getAttribute("data-filter-level");
        renderRoute();
        return;
      }

      const catBtn = e.target.closest("[data-filter-cat]");
      if (catBtn) {
        filterCat = catBtn.getAttribute("data-filter-cat");
        renderRoute();
        return;
      }

      if (e.target.closest("[data-close-search]") || e.target.id === "searchModal") {
        closeSearch();
      }

      if (e.target.closest(".toc-link") || e.target.closest(".toc-overview-btn")) {
        if (window.innerWidth < 680) setSidebarOpen(false);
      }
    });

    document.getElementById("openSearchBtn")?.addEventListener("click", openSearch);
    document.getElementById("closeSearchBtn")?.addEventListener("click", closeSearch);
    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    document.getElementById("openRunnerBtn")?.addEventListener("click", () => {
      if (panelState.runnerOpen) {
        setRunnerOpen(false);
      } else {
        openRunner();
      }
    });
    document.getElementById("closeRunnerBtn")?.addEventListener("click", () => {
      setRunnerOpen(false);
    });
    document.getElementById("resetRunnerBtn")?.addEventListener("click", () => {
      openRunner(DEFAULT_RUNNER_CODE, DEFAULT_RUNNER_STDIN, null);
    });
    document.getElementById("runCodeBtn")?.addEventListener("click", executePythonInSandbox);
    document.getElementById("runnerCode")?.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        executePythonInSandbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setSidebarOpen(!panelState.sidebarOpen);
      } else if (e.key === "Escape") {
        closeSearch();
      }
    });

    window.addEventListener("hashchange", renderRoute);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    renderRoute();
  });
})();
