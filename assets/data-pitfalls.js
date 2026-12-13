window.EBOOK_PITFALLS = {
  title: "Giải Phẫu Code AC vs WA · TLE · MLE · RTE & Cách Cấu Trúc Code Trên CodePTIT",
  lead: "Đúc kết trực tiếp từ quá trình tối ưu hơn 100 bài Python AC trên hệ thống chấm DLab (code.ptit.edu.vn): hiểu rõ máy chấm hoạt động thế nào và cách viết khung code miễn nhiễm với các lỗi ngầm.",
  verdictTable: [
    {
      code: "AC",
      badge: "badge-easy",
      meaning: "Accepted — Chính xác hoàn toàn",
      detail: "Output khớp 100% mọi bộ test ẩn trong giới hạn thời gian và bộ nhớ cho phép."
    },
    {
      code: "WA",
      badge: "badge-med",
      meaning: "Wrong Answer — Sai kết quả",
      detail: "Thường do sai công thức biên (N=0, N=1), sai làm tròn round(), tràn sai số float, hoặc quên reset dữ liệu giữa T bộ test."
    },
    {
      code: "TLE",
      badge: "badge-easy-med",
      meaning: "Time Limit Exceeded — Quá thời gian",
      detail: "Do thuật toán bậc cao O(N²), gọi input()/print() hàng trăm nghìn lần, tra cứu 'in list' O(N), hoặc chưa đẩy vòng lặp nặng xuống tầng C."
    },
    {
      code: "MLE",
      badge: "badge-easy-med",
      meaning: "Memory Limit Exceeded — Vượt bộ nhớ",
      detail: "Hay gặp ở các bài giới hạn 64.0 MB nhưng có 10⁶+ số: gọi sys.stdin.read().split() tạo hàng triệu object ngốn >68 MB RAM."
    },
    {
      code: "RTE / IR",
      badge: "badge-med",
      meaning: "Runtime Error / Invalid Return — Lỗi khi chạy",
      detail: "Chương trình văng ngoại lệ: ValueError (dữ liệu rớt dòng / chứa ký tự \\u00a0), IndexError (dòng trống), ZeroDivisionError, RecursionError."
    }
  ],
  judgeFacts: [
    "<strong>Độ lệch tốc độ CPU giữa các node chấm (~1.4x – 1.5x)</strong>: Hệ thống DLab phân phối bài nộp vào nhiều worker chấm khác nhau. Thực tế trên bài <code>TH0004</code> (giới hạn 4.00s), cùng một đoạn code có thể đạt <code>2.73s AC</code> ở worker nhanh nhưng bị <code>4.00s TLE</code> ở worker chậm. Vì vậy hãy luôn tối ưu để code chạy dưới 60–75% thời gian giới hạn!",
    "<strong>Môi trường Python 3 chuẩn (CPython)</strong>: Chỉ có thư viện chuẩn (<code>math</code>, <code>sys</code>, <code>collections</code>, <code>heapq</code>, <code>bisect</code>, <code>itertools</code>, <code>operator</code>, <code>re</code>, <code>array</code>...), <strong>không cài <code>numpy</code></strong> (import numpy sẽ bị <code>RTE</code> ngay). Riêng tiến trình Python khởi động đã chiếm sẵn ~<code>11.4 – 11.8 MB</code> RAM.",
    "<strong>Ký tự khoảng trắng ẩn UTF-8 NBSP (<code>\\u00a0</code> / <code>\\xc2\\xa0</code>) và Tab (<code>\\t</code>)</strong>: Nhiều đề bài được copy từ Word sang web (điển hình như <code>ICPC0109</code>, <code>ICPC0110</code>) có lẫn ký tự non-breaking space <code>\\xc2\\xa0</code> ngay trong dữ liệu test. Nếu bạn cắt chuỗi <code>bytes</code> thủ công theo dấu cách ASCII <code>b' '</code> mà không lọc <code>\\xc2\\xa0</code>, hàm <code>int()</code> sẽ ném <code>ValueError</code> → <code>RTE</code>!",
    "<strong>Cơ chế đối chiếu bài nộp trùng</strong>: Khi thử nghiệm tối ưu lại bài vừa bị TLE, hãy đảm bảo mã nguồn mới có sự thay đổi thực sự (cấu trúc/độ dài ký tự khác bản cũ) để tránh nhầm lẫn hoặc nhận lại kết quả cũ."
  ],
  ioTiers: [
    {
      level: "Cấp 1 — Cơ bản",
      pattern: "input() & print()",
      when: "Tổng số dòng đọc/in ≤ 5.000 (đa số bài PY01xxx nhỏ).",
      pros: "Dễ viết, tự xử lý chuỗi Unicode.",
      cons: "Rất chậm nếu gọi > 50.000 lần (dễ TLE)."
    },
    {
      level: "Cấp 2 — Nhanh theo dòng",
      pattern: "sys.stdin.readline + '\\n'.join(out)",
      when: "Dữ liệu nghiêm ngặt theo từng dòng, 10⁴ – 2×10⁵ dòng.",
      pros: "Nhanh gấp 5–8 lần input()/print().",
      cons: "Vẫn dễ lỗi nếu đề bất ngờ ngắt 1 mảng xuống nhiều dòng."
    },
    {
      level: "Cấp 3 — Khuôn mẫu Vàng (Đa năng nhất)",
      pattern: "it = iter(sys.stdin.read().split()); next(it)",
      when: "95% bài thuật toán có tổng số token ≤ 5×10⁵ và RAM ≥ 64 MB.",
      pros: "Nhanh, miễn nhiễm 100% lỗi rớt dòng, dòng trống thừa, nhiều dấu cách và ký tự \\u00a0!",
      cons: "Giữ toàn bộ danh sách token trong RAM (~56 byte/token)."
    },
    {
      level: "Cấp 4 — Đọc luồng Khối (Chống MLE & TLE cực đại)",
      pattern: "open(0, 'rb', buffering=262144) theo khối 20KB–48KB",
      when: "Dữ liệu khổng lồ 10⁶ – 5×10⁶ số với giới hạn ngặt nghèo 1s–2s · 64.0 MB (ICPC0109, ICPC0110, TH0004).",
      pros: "Giữ RAM cố định chỉ ~15–25 MB (thay vì 68–600 MB gây MLE) và tận dụng bộ nhớ đệm L1/L2 CPU.",
      cons: "Cần nối phần đuôi số bị cắt dở (carry) và lọc \\xc2\\xa0."
    }
  ],
  cases: [
    {
      id: "case-io-tle",
      tag: "Chống TLE #1",
      title: "Đọc/Ghi I/O chậm & Nối chuỗi bằng phép cộng trong vòng lặp",
      why: "Mỗi lệnh print() đều gọi syscall ghi ra luồng xuất, còn phép nối s += ... với chuỗi lớn phải cấp phát vùng nhớ mới liên tục gây độ phức tạp O(N²). Gom kết quả vào list out rồi ghi 1 lần bằng sys.stdout.write giúp giảm thời gian từ >2.0s xuống 0.12s.",
      badTitle: "❌ Dễ bị TLE (input/print liên tục + cộng chuỗi)",
      badCode: `t = int(input())
res_all = ""
for _ in range(t):
    n = int(input())
    arr = list(map(int, input().split()))
    # Cộng chuỗi liên tiếp tạo bản sao mới mỗi vòng!
    res_all += str(sum(arr)) + "\\n"
print(res_all, end="")`,
      goodTitle: "✅ Chuẩn AC (Đọc luồng token + join 1 lần)",
      goodCode: `import sys

def solve():
    it = iter(sys.stdin.read().split())
    t = int(next(it, 0))
    out = []
    for _ in range(t):
        n = int(next(it))
        total = sum(int(next(it)) for _ in range(n))
        out.append(str(total))
    if out:
        sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
    },
    {
      id: "case-set-precomp",
      tag: "Chống TLE #2",
      title: "Tiền xử lý ngoài vòng test & Dùng Set O(1) thay vì List O(N)",
      why: "Với T = 100 bộ test, nếu bạn chạy lại Sàng nguyên tố hoặc dãy Fibonacci bên trong vòng for _ in range(t):, chương trình chậm đi gấp 100 lần! Tương tự, kiểm tra 'x in prime_list' mất O(N) mỗi lần, trong khi 'x in prime_set' hoặc mảng đánh dấu is_prime[x] chỉ mất O(1).",
      badTitle: "❌ Dễ bị TLE (Tính lại mỗi test + tìm trong list)",
      badCode: `import math

t = int(input())
for _ in range(t):
    n = int(input())
    # Sai lầm 1: Sàng lại từ đầu ở MỖI bộ test!
    primes = []
    for x in range(2, n + 1):
        if all(x % d != 0 for d in range(2, math.isqrt(x) + 1)):
            primes.append(x)
    # Sai lầm 2: 'in primes' trên list tốn O(len(primes))!
    cnt = sum(1 for p in primes if (p + 2) in primes)
    print(cnt)`,
      goodTitle: "✅ Chuẩn AC (Sàng 1 lần ngoài vòng test + Mảng cộng dồn O(1))",
      goodCode: `import math
import sys

def solve():
    data = list(map(int, sys.stdin.read().split()))
    if not data:
        return
    t, queries = data[0], data[1 : 1 + data[0]]
    mx = max(queries)

    # Sàng đúng 1 lần cho giá trị lớn nhất!
    is_p = bytearray([1]) * (mx + 3)
    is_p[0] = is_p[1] = 0
    for i in range(2, math.isqrt(mx + 2) + 1):
        if is_p[i]:
            is_p[i * i : mx + 3 : i] = b"\\x00" * (((mx + 2) - i * i) // i + 1)

    # Mảng cộng dồn trả lời mỗi test trong O(1)!
    pref = [0] * (mx + 3)
    acc = 0
    for i in range(2, mx + 1):
        if is_p[i - 2] and is_p[i]:
            acc += 1
        pref[i] = acc

    sys.stdout.write("\\n".join(str(pref[n]) for n in queries) + "\\n")

if __name__ == "__main__":
    solve()`
    },
    {
      id: "case-mle-stream",
      tag: "Chống MLE & TLE #3",
      title: "Đọc khối L1/L2 Cache khi gặp 10⁶+ số trong giới hạn 64.0 MB",
      why: "Thực chiến từ bài ICPC0109, ICPC0110 (64.0 MB) và TH0004: Một danh sách 1.000.000 chuỗi từ sys.stdin.read().split() ngốn ~68.2 MB RAM -> bị MLE ngay lập tức! Bằng cách cắt dòng bytes thành từng khung 20 KB và đẩy phép tìm min/max xuống hàm C builtin min(map(int, ...)), RAM giảm xuống chỉ còn 15–24.7 MB và tốc độ tăng gấp đôi.",
      badTitle: "❌ Bị MLE 68.2 MB / TLE trên ICPC0110 (N = 10⁶, 64 MB)",
      badCode: `import sys

# Đọc toàn bộ 50MB văn bản và tách thành hàng triệu object str -> 68.2 MB MLE!
tokens = sys.stdin.read().split()
idx = 1
for _ in range(int(tokens[0])):
    n = int(tokens[idx]); idx += 1
    # Tạo thêm list 10^6 số int + sort (đề bài cấm sort!)
    arr = sorted(int(x) for x in tokens[idx : idx + n])
    idx += n
    print(arr[-1] + arr[-2] + arr[-3])`,
      goodTitle: "✅ Chuẩn AC 1.34s · 24.7 MB (Chia khung 20KB + C builtin max/nlargest)",
      goodCode: `import heapq
import sys

def max_triple_line(raw: bytes) -> int:
    if b"\\xa0" in raw:
        raw = raw.replace(b"\\xc2\\xa0", b" ").replace(b"\\xa0", b" ")
    L = len(raw)
    if L < 24576:
        return sum(heapq.nlargest(3, map(int, raw.split())))
    CSZ = 20480
    pos, cands, z = 0, [], -10**18
    while pos < L:
        en = min(L, pos + CSZ)
        if en < L:
            sp = raw.rfind(32, pos, en + 1)
            en = sp if sp != -1 else L
        sub = raw[pos:en].split()
        if sub:
            # max(map(int, sub)) chạy 100% ở tầng C, không tốn vòng for Python!
            if len(cands) < 3 or max(map(int, sub)) > z:
                cands = heapq.nlargest(3, cands + list(map(int, sub)))
                if len(cands) == 3:
                    z = cands[2]
        pos = en + 1
    return sum(cands)`
    },
    {
      id: "case-wa-round",
      tag: "Chống WA #1",
      title: "Bẫy hàm round() của Python (Banker's Rounding — làm tròn về số chẵn!)",
      why: "Đây là nguyên nhân gây WA âm thầm nhiều nhất ở các bài tính Điểm trung bình, Hóa đơn tiền điện/nước (PY04014, PY04015, PYKT093)! Hàm round(x) của Python 3 làm tròn .5 về SỐ CHẴN gần nhất: round(2.5) == 2 nhưng round(3.5) == 4! Trong khi toán phổ thông và CodePTIT yêu cầu .5 luôn làm tròn LÊN.",
      badTitle: "❌ Bị WA ngầm khi phần thập phân đúng bằng .5",
      badCode: `# Trong Python 3:
print(round(2.5))       # In ra 2 (SAI! Đề cần 3)
print(round(34544.5))   # In ra 34544 (SAI! Đề cần 34545)
print(f"{8.25:.1f}")    # In ra 8.2 (SAI do biểu diễn nhị phân float!)`,
      goodTitle: "✅ Chuẩn AC (Làm tròn số học chuẩn hoặc Decimal)",
      goodCode: `from decimal import Decimal, ROUND_HALF_UP

# Cách 1: Với số thực không âm cần làm tròn thành số nguyên:
def round_half_up_int(x: float) -> int:
    return int(x + 0.5 + 1e-9)

# Cách 2: Chuẩn tuyệt đối cho mọi chữ số thập phân (dùng Decimal):
def round_dec(val_str_or_num, digits="0.1") -> str:
    d = Decimal(str(val_str_or_num))
    return str(d.quantize(Decimal(digits), rounding=ROUND_HALF_UP))

print(round_half_up_int(2.5))       # 3 (CHUẨN)
print(round_half_up_int(34544.5))   # 34545 (CHUẨN)
print(round_dec("8.25", "0.1"))     # 8.3 (CHUẨN)`
    },
    {
      id: "case-wa-float",
      tag: "Chống WA #2",
      title: "Sai số dấu phẩy động float khi xử lý số nguyên lớn (> 10¹⁵)",
      why: "Kiểu float chuẩn IEEE-754 chỉ có 53 bit phần định trị (~15–17 chữ số thập phân). Khi N ≥ 10¹⁶, phép chia N / k hoặc math.sqrt(N) bị mất các chữ số hàng đơn vị gây WA hoàn toàn.",
      badTitle: "❌ Bị WA khi N ≥ 10¹⁶",
      badCode: `import math

n = 10**18 + 6
print(int(n / 2))           # 500000000000000000 (Mất số +3 ở cuối!)
r = int(math.sqrt(10**20))  # Dễ lệch 1 đơn vị khi gần biên bình phương`,
      goodTitle: "✅ Chuẩn AC (Dùng toàn bộ phép toán nguyên // và math.isqrt)",
      goodCode: `import math

n = 10**18 + 6
print(n // 2)               # 500000000000000003 (Chính xác tuyệt đối!)
r = math.isqrt(10**20)      # 10000000000 (Chính xác với mọi kích thước số!)`
    },
    {
      id: "case-rte-multiline",
      tag: "Chống RTE",
      title: "Dữ liệu mảng bị ngắt xuống nhiều dòng hoặc có dòng trống thừa",
      why: "Nhiều đề ghi 'Dòng tiếp theo gồm N phần tử của mảng A[]', nhưng trong bộ test ẩn trên CodePTIT, mảng N phần tử lại được ngắt thành nhiều dòng (mỗi dòng 10 số) hoặc có dòng trống giữa các test! Nếu dùng input().split() đọc đúng 1 dòng sẽ thiếu phần tử hoặc văng ValueError/IndexError -> RTE.",
      badTitle: "❌ Dễ bị RTE (Giả định cứng N phần tử luôn nằm trên 1 dòng)",
      badCode: `t = int(input())
for _ in range(t):
    # Nếu có dòng trống -> ValueError: invalid literal for int() with base 10: ''
    n = int(input())
    # Nếu mảng A bị ngắt làm 3 dòng -> len(a) < n -> IndexError ở dòng sau!
    a = list(map(int, input().split()))
    print(a[n - 1])`,
      goodTitle: "✅ Chuẩn AC (Đọc theo luồng token bất chấp mọi kiểu xuống dòng)",
      goodCode: `import sys

def solve():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    it = iter(tokens)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        a = [int(next(it)) for _ in range(n)]
        out.append(str(a[-1]))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
    }
  ],
  templates: [
    {
      name: "Khung Mẫu 1: Đa năng cho 90% bài thuật toán & số học (Miễn nhiễm RTE/TLE I/O)",
      code: `import sys

def solve():
    data = sys.stdin.read().split()
    if not data:
        return
    it = iter(data)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        a = [int(next(it)) for _ in range(n)]
        # --- Viết logic giải từng test tại đây ---
        ans = sum(a)
        out.append(str(ans))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
    },
    {
      name: "Khung Mẫu 2: Dành cho bài xử lý Xâu theo dòng & OOP (Bỏ qua dòng trống an toàn)",
      code: `import sys

lines = [ln.strip() for ln in sys.stdin.read().splitlines() if ln.strip()]
if lines:
    idx = 0
    t = int(lines[idx]); idx += 1
    out = []
    for _ in range(t):
        s = lines[idx]; idx += 1
        # --- Xử lý chuỗi s ---
        out.append(s[::-1])
    sys.stdout.write("\\n".join(out) + "\\n")`
    },
    {
      name: "Khung Mẫu 3: Đọc luồng Bytes siêu nhẹ RAM (< 20 MB) cho bài 10⁶ – 5×10⁶ phần tử",
      code: `import sys

def stream_ints():
    bio = open(0, "rb", buffering=262144)
    carry = b""
    while True:
        chunk = bio.read(65536)
        if not chunk:
            if carry.strip():
                if b"\\xa0" in carry:
                    carry = carry.replace(b"\\xc2\\xa0", b" ").replace(b"\\xa0", b" ")
                yield from map(int, carry.split())
            break
        data = carry + chunk
        if b"\\xa0" in data:
            data = data.replace(b"\\xc2\\xa0", b" ").replace(b"\\xa0", b" ")
        sp = len(data) - 1
        while sp >= 0 and data[sp] > 32:
            sp -= 1
        if sp < 0:
            carry = data
            continue
        carry = data[sp + 1 :]
        yield from map(int, data[:sp].split())`
    }
  ]
};
