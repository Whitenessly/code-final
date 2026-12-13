(function () {
  "use strict";

  const STORAGE_KEY_DONE = "ptit_py_ebook_done_v1";
  const STORAGE_KEY_THEME = "ptit_py_ebook_theme_v1";

  const chapters = window.EBOOK_CHAPTERS || [];
  const pitfalls = window.EBOOK_PITFALLS || {};
  const problems = window.EBOOK_PROBLEMS || [];

  let doneSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_DONE) || "[]");
    if (Array.isArray(saved)) doneSet = new Set(saved);
  } catch (_) {}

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

  // Registry for runnable / copyable snippets to avoid escaping issues in inline onclick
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

  // --- Progress & Sidebar ---
  function updateProgressUI() {
    const chapDone = chapters.filter((c) => doneSet.has(c.id)).length;
    const probDone = problems.filter((p) => doneSet.has(p.code)).length;
    const totalItems = chapters.length + problems.length;
    const totalDone = chapDone + probDone;
    const pct = totalItems ? Math.round((totalDone / totalItems) * 100) : 0;

    const lbl = document.getElementById("progressLabel");
    const fill = document.getElementById("progressBarFill");
    const cs = document.getElementById("chapStat");
    const ps = document.getElementById("probStat");
    if (lbl) lbl.textContent = `${totalDone} / ${totalItems} (${pct}%)`;
    if (fill) fill.style.width = `${pct}%`;
    if (cs) cs.textContent = `${chapDone}/${chapters.length} chương`;
    if (ps) ps.textContent = `${probDone}/${problems.length} bài AC`;
  }

  function getCurrentRoute() {
    const raw = (window.location.hash || "#overview").slice(1);
    return raw || "overview";
  }

  function renderSidebar() {
    const nav = document.getElementById("tocNav");
    if (!nav) return;
    const route = getCurrentRoute();

    const chapLinks = chapters
      .map((c) => {
        const active = route === c.id ? "active" : "";
        const check = doneSet.has(c.id) ? '<span class="toc-check">✔</span>' : "";
        return `<a href="#${c.id}" class="toc-link ${active}"><span>${escapeHtml(c.shortTitle)}</span>${check}</a>`;
      })
      .join("");

    nav.innerHTML = `
      <div class="toc-group">
        <div class="toc-group-title">Bắt đầu</div>
        <a href="#overview" class="toc-link ${route === "overview" ? "active" : ""}">
          <span>🏠 Lộ trình & Tổng quan</span>
        </a>
      </div>

      <div class="toc-group">
        <div class="toc-group-title">Phần I · E-Book Python Cơ Bản</div>
        ${chapLinks}
      </div>

      <div class="toc-group">
        <div class="toc-group-title">Phần II · Kỹ Thuật Thực Chiến</div>
        <a href="#ac-guide" class="toc-link ${route === "ac-guide" ? "active" : ""}">
          <span>🛡️ Tránh WA · TLE · MLE · RTE</span>
        </a>
        <a href="#templates" class="toc-link ${route === "templates" ? "active" : ""}">
          <span>⚡ 3 Khung Code Mẫu Chuẩn</span>
        </a>
      </div>

      <div class="toc-group">
        <div class="toc-group-title">Phần III · Luyện Tập CodePTIT</div>
        <a href="#problems" class="toc-link ${route.startsWith("problems") || route.startsWith("prob-") ? "active" : ""}">
          <span>🏆 20 Bài Thuật Toán Đặc Trưng</span>
        </a>
      </div>
    `;

    // Sync top tabs
    document.querySelectorAll(".top-tab").forEach((btn) => {
      const target = btn.getAttribute("data-nav");
      let isAct = false;
      if (target === "overview" && route === "overview") isAct = true;
      else if (target === "chapter-1" && route.startsWith("chapter-")) isAct = true;
      else if (target === "ac-guide" && (route === "ac-guide" || route === "templates")) isAct = true;
      else if (target === "problems" && (route === "problems" || route.startsWith("prob-"))) isAct = true;
      btn.classList.toggle("active", isAct);
    });
  }

  // --- Views ---
  function renderOverview() {
    return `
      <section class="hero-banner">
        <span class="hero-eyebrow">📘 E-BOOK TƯƠNG TÁC · PYTHON 3 & CODEPTIT</span>
        <h1>Cẩm Nang Python Từ Con Số 0 Đến Thực Chiến AC Thuật Toán</h1>
        <p>
          Hệ thống hóa toàn bộ kiến thức cốt lõi của Python 3, giải phẫu chi tiết cách viết khung code tránh
          <strong>WA · TLE · MLE · RTE</strong> trên máy chấm DLab, cùng <strong>20 bài tập đặc trưng có công thức & link nộp thử trực tiếp trên CodePTIT</strong>.
        </p>
        <div class="hero-actions">
          <a href="#chapter-1" class="btn-primary">📖 Đọc từ Chương 1 (Cho người mới)</a>
          <a href="#ac-guide" class="btn-secondary">🛡️ Xem Bí kíp tránh TLE / MLE / WA</a>
          <a href="#problems" class="btn-secondary">🏆 Luyện 20 Bài Tập CodePTIT</a>
        </div>
      </section>

      <div class="grid-3">
        <div class="feature-card" data-goto="chapter-1">
          <div class="feature-icon">🐍</div>
          <h3>Phần I: 8 Chương Python Cốt Lõi</h3>
          <p>Từ cú pháp nhập/xuất, số lớn BigInt, xâu ký tự, List/Set/Dict, sắp xếp Tuple Key đến Sàng nguyên tố, thư viện chuẩn C và OOP.</p>
        </div>
        <div class="feature-card" data-goto="ac-guide">
          <div class="feature-icon">⚡</div>
          <h3>Phần II: Giải Phẫu AC vs TLE/MLE/WA</h3>
          <p>5 cấp độ đọc I/O chống TLE & tràn RAM 64MB, bẫy làm tròn <code>round()</code>, sai số <code>float</code>, ký tự ẩn <code>\\u00a0</code> và 3 khung code chuẩn.</p>
        </div>
        <div class="feature-card" data-goto="problems">
          <div class="feature-icon">🎯</div>
          <h3>Phần III: 20 Bài Tập Đặc Trưng</h3>
          <p>Chọn lọc từ Cơ bản → Trung bình, đầy đủ đề bài + testcase gốc CodePTIT, công thức toán học, gợi ý từng bước và link nộp thử ngay.</p>
        </div>
      </div>

      <section class="section-block">
        <h2>🗺️ Lộ trình học 4 bước dành cho người chưa có nền tảng Python</h2>
        <ol>
          <li><strong>Bước 1 — Nắm khung ngôn ngữ (Chương 1 → Chương 4)</strong>: Bấm nút <em>"▶ Chạy thử"</em> ngay dưới mỗi ví dụ để tự sửa số liệu và quan sát kết quả mà chưa cần cài bất kỳ phần mềm nào.</li>
          <li><strong>Bước 2 — Luyện 7 bài mức Cơ bản (<code>PY01001</code> → <code>PY01031</code>)</strong>: Tự đọc đề và gợi ý ở Phần III, chạy kiểm tra với Testcase mẫu rồi bấm nút <em>"Nộp thử trên CodePTIT"</em>.</li>
          <li><strong>Bước 3 — Trang bị tư duy tối ưu & tránh lỗi ngầm (Chương 5 → Chương 8 & Phần II)</strong>: Hiểu vì sao <code>sys.stdin.read().split()</code> chống lỗi rớt dòng, khi nào phải chuyển sang đọc khối <code>20 KB</code> để không vượt <code>64.0 MB</code>, và vì sao phải dùng <code>math.isqrt</code> thay cho <code>math.sqrt</code>.</li>
          <li><strong>Bước 4 — Chinh phục 13 bài Cơ bản-Khá & Trung bình</strong>: Nắm trọn các thuật toán kinh điển: Đệ quy Tháp Hà Nội, Ngăn xếp <code>ICPC0101</code>, Hai con trỏ <code>ICPC0108</code>, Sàng SPF <code>PY01074</code>, Định lý Legendre <code>PY02049</code>, Bitmask <code>PYKT087</code>, Số 9 ước <code>PYKT088</code> và OOP.</li>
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
            : `<a href="#overview" class="nav-card"><small>← Quay lại</small><strong>Trang Tổng quan</strong></a>`
        }
        ${
          next
            ? `<a href="#${next.id}" class="nav-card next"><small>Chương tiếp theo →</small><strong>${escapeHtml(next.shortTitle)}</strong></a>`
            : `<a href="#ac-guide" class="nav-card next"><small>Sang Phần II →</small><strong>Bí kíp tránh WA / TLE / MLE</strong></a>`
        }
      </div>
    `;
  }

  function renderAcGuide(scrollToTemplates) {
    const verdictRows = (pitfalls.verdictTable || [])
      .map(
        (v) => `
        <tr>
          <td><span class="badge ${v.badge}">${escapeHtml(v.code)}</span></td>
          <td><strong>${escapeHtml(v.meaning)}</strong></td>
          <td>${escapeHtml(v.detail)}</td>
        </tr>`
      )
      .join("");

    const factsList = (pitfalls.judgeFacts || []).map((f) => `<li>${f}</li>`).join("");

    const ioRows = (pitfalls.ioTiers || [])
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

    const casesHtml = (pitfalls.cases || [])
      .map((c) => {
        const badIdx = registerSnippet(c.badCode, "");
        const goodIdx = registerSnippet(c.goodCode, "");
        return `
          <section class="section-block" id="${c.id}">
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
                    <button class="code-btn run" data-run-idx="${goodIdx}">▶ Chạy</button>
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

    const templatesHtml = (pitfalls.templates || [])
      .map((tpl) => renderCodeCard(tpl.name, tpl.code, "1\n5\n10 20 30 40 50"))
      .join("");

    setTimeout(() => {
      if (scrollToTemplates) {
        document.getElementById("templatesSection")?.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);

    return `
      <header class="page-header">
        <div class="page-header-top">
          <span class="chapter-pill">🛡️ Phần II · Kỹ Thuật Thực Chiến CodePTIT</span>
        </div>
        <h1>${escapeHtml(pitfalls.title)}</h1>
        <p class="page-lead">${escapeHtml(pitfalls.lead)}</p>
      </header>

      <section class="section-block">
        <h2>🔍 1. Giải mã các trạng thái chấm trên DLab & Cơ chế máy chấm</h2>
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

      <section class="section-block">
        <h2>🚀 2. Bốn cấp độ đọc Input / ghi Output để không bao giờ bị TLE hoặc MLE</h2>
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

      ${casesHtml}

      <section class="section-block" id="templatesSection">
        <h2>⚡ 3. Ba Khung Code Chuẩn "Copy & Dùng Ngay" Cho Mọi Bài Thi</h2>
        <p>Khi bước vào phòng thực hành hoặc contest trên CodePTIT, hãy chọn đúng 1 trong 3 khung dưới đây tùy kích thước dữ liệu để loại bỏ hoàn toàn lỗi định dạng Input/Output:</p>
        ${templatesHtml}
      </section>

      <div class="chapter-nav-footer">
        <a href="#chapter-8" class="nav-card"><small>← Quay lại Phần I</small><strong>8. OOP, Ngày Giờ & File</strong></a>
        <a href="#problems" class="nav-card next"><small>Sang Phần III →</small><strong>20 Bài Tập Thuật Toán Đặc Trưng</strong></a>
      </div>
    `;
  }

  function renderProblemCard(p, index) {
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
      <section class="problem-card ${isSolved ? "solved" : ""}" id="prob-${p.code}">
        <div class="problem-top">
          <div>
            <div class="problem-badges">
              <span class="badge badge-code">#${index + 1} · ${escapeHtml(p.code)}</span>
              <span class="badge ${levelBadge}">${escapeHtml(p.levelText)}</span>
              <span class="badge badge-limit">⏱ ${escapeHtml(p.limits)}</span>
              <span class="badge badge-limit">🏷 ${escapeHtml(p.algoTag)}</span>
            </div>
            <h2 class="problem-title">${escapeHtml(p.code)} — ${escapeHtml(p.name)}</h2>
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

        <div class="problem-body">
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

          ${samplesHtml}

          <div class="formula-box">
            <strong>📐 Công thức / Tư tưởng cốt lõi:</strong> ${p.formula}
          </div>

          <details class="hint-details">
            <summary>💡 Gợi ý từng bước cách code để AC & Bẫy cần tránh (Nhấn để mở)</summary>
            <div class="hint-content">
              <ol>${hintsHtml}</ol>
              <div class="callout warn">
                <div class="callout-title">⚠️ Cảnh báo lỗi dễ dính (WA / TLE / RTE)</div>
                ${p.trap}
              </div>
            </div>
          </details>

          <details class="hint-details">
            <summary>✅ Xem Code mẫu Python 3 chuẩn AC (Kèm nút Chạy thử trực tiếp)</summary>
            <div class="hint-content">
              ${renderCodeCard(
                `${p.code} — ${p.name} (Lời giải chuẩn AC)`,
                p.solution,
                firstSample.input,
                firstSample.output
              )}
            </div>
          </details>
        </div>
      </section>
    `;
  }

  function renderProblemsPage(focusCode) {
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

    const listHtml = filtered.length
      ? filtered.map((p) => renderProblemCard(p, problems.indexOf(p))).join("")
      : `<div class="section-block"><p>Không tìm thấy bài tập nào khớp bộ lọc hiện tại. Hãy thử xóa từ khóa tìm kiếm.</p></div>`;

    if (focusCode) {
      setTimeout(() => {
        document.getElementById(`prob-${focusCode}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
    }

    return `
      <header class="page-header">
        <div class="page-header-top">
          <span class="chapter-pill">🏆 Phần III · Ngân Hàng Bài Tập Đặc Trưng</span>
        </div>
        <h1>20 Bài Tập Thuật Toán & Công Thức Đặc Trưng Trên CodePTIT</h1>
        <p class="page-lead">
          Tuyển chọn theo lộ trình từ <strong>Cơ bản → Cơ bản - Khá → Trung bình</strong> dành cho người mới bắt đầu.
          Mỗi bài gồm đề bài và testcase chính thức từ CodePTIT, công thức tính toán, gợi ý tránh bẫy WA/TLE và đường link nộp trực tiếp.
        </p>
      </header>

      <div class="filter-bar">
        <div class="filter-row">
          <input id="probSearchInput" class="filter-search" type="text" value="${escapeHtml(filterQuery)}" placeholder="🔍 Lọc theo mã bài, tên bài hoặc thuật toán (vd: PY01074, Legendre, Stack, OOP...)" />
          <button class="filter-chip ${filterLevel === "all" ? "active" : ""}" data-filter-level="all">Tất cả (${counts.all})</button>
          <button class="filter-chip ${filterLevel === "easy" ? "active" : ""}" data-filter-level="easy">🟢 Cơ bản (${counts.easy})</button>
          <button class="filter-chip ${filterLevel === "easy-med" ? "active" : ""}" data-filter-level="easy-med">🟡 Cơ bản - Khá (${counts["easy-med"]})</button>
          <button class="filter-chip ${filterLevel === "med" ? "active" : ""}" data-filter-level="med">🟣 Trung bình (${counts.med})</button>
        </div>
        <div class="filter-row">${catChips}</div>
      </div>

      <div id="problemsListContainer">${listHtml}</div>
    `;
  }

  // --- Post-render Hydration (Prism + KaTeX) ---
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
    let html = "";

    if (route === "overview") {
      html = renderOverview();
    } else if (route.startsWith("chapter-")) {
      const chap = chapters.find((c) => c.id === route) || chapters[0];
      html = renderChapter(chap);
    } else if (route === "ac-guide" || route === "templates") {
      html = renderAcGuide(route === "templates");
    } else if (route === "problems" || route.startsWith("prob-")) {
      const focusCode = route.startsWith("prob-") ? route.slice(5) : null;
      if (focusCode) {
        filterLevel = "all";
        filterCat = "all";
        filterQuery = "";
      }
      html = renderProblemsPage(focusCode);
    } else {
      html = renderOverview();
    }

    container.innerHTML = html;
    renderSidebar();
    updateProgressUI();
    hydrateContent(container);

    if (!route.startsWith("prob-") && route !== "templates") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }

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
    drawer.classList.remove("hidden");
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
import io, json, sys, traceback

_stdin_bytes = __USER_STDIN__.encode("utf-8")

class _MockStdin(io.TextIOWrapper):
    pass

_buf_in = io.BytesIO(_stdin_bytes)
_txt_in = io.TextIOWrapper(_buf_in, encoding="utf-8")
_out_io = io.StringIO()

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
    (pitfalls.cases || []).forEach((cs) => {
      items.push({
        cat: `Phần II · ${cs.tag}`,
        title: cs.title,
        desc: cs.why.slice(0, 110) + "...",
        hash: `#ac-guide`,
        hay: `${cs.tag} ${cs.title} ${cs.why}`.toLowerCase()
      });
    });
    problems.forEach((p) => {
      items.push({
        cat: `Bài tập · ${p.levelText} · ${p.limits}`,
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
      ? searchIndex.filter((it) => it.hay.includes(query)).slice(0, 15)
      : searchIndex.slice(0, 10);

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

    // Mobile sidebar
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    const closeMobileSidebar = () => {
      sidebar?.classList.remove("open");
      backdrop?.classList.remove("open");
    };
    document.getElementById("sidebarToggle")?.addEventListener("click", () => {
      sidebar?.classList.toggle("open");
      backdrop?.classList.toggle("open");
    });
    backdrop?.addEventListener("click", closeMobileSidebar);

    // Top tabs
    document.querySelectorAll(".top-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.location.hash = "#" + btn.getAttribute("data-nav");
      });
    });

    // Delegated clicks inside document
    document.addEventListener("click", (e) => {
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

      if (e.target.closest(".toc-link")) {
        closeMobileSidebar();
      }
    });

    // Search events
    document.getElementById("openSearchBtn")?.addEventListener("click", openSearch);
    document.getElementById("closeSearchBtn")?.addEventListener("click", closeSearch);
    document.getElementById("globalSearchInput")?.addEventListener("input", (e) => {
      renderSearchResults(e.target.value);
    });

    // Runner events
    document.getElementById("openRunnerBtn")?.addEventListener("click", () => openRunner());
    document.getElementById("closeRunnerBtn")?.addEventListener("click", () => {
      document.getElementById("runnerDrawer")?.classList.add("hidden");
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

    // Global keyboard shortcuts
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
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
