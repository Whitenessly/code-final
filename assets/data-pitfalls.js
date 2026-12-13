window.EBOOK_GUIDES = [
  {
    id: "guide-1",
    num: "Chuyên đề 1",
    shortTitle: "1. Máy Chấm DLab & 4 Cấp I/O",
    title: "Cơ Chế Chấm Bài Trên CodePTIT (DLab) & 4 Cấp Độ Tối Ưu I/O",
    lead: "Hiểu rõ máy chấm thực sự làm gì phía sau hậu trường và chọn đúng cấp độ đọc/ghi dữ liệu để không bao giờ mất điểm oan vì TLE hay MLE.",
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
      "<strong>Cơ chế đối chiếu bài nộp trùng</strong>: Khi thử nghiệm tối ưu lại bài vừa bị TLE, hãy đảm bảo mã nguồn mới có sự thay đổi thực sự (cấu trúc/độ dài ký tự khác bản cũ) để hệ thống luôn chấm mới hoàn toàn."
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
    cases: []
  },
  {
    id: "guide-2",
    num: "Chuyên đề 2",
    shortTitle: "2. Chống TLE: I/O, Sàng & Set O(1)",
    title: "Kỹ Thuật Chống TLE: Tối Ưu Luồng I/O, Tiền Xử Lý & Cấu Trúc Set O(1)",
    lead: "Hai nguyên nhân gây TLE phổ biến nhất với người mới học Python và cách rút thời gian chạy từ >2.00s xuống dưới 0.15s.",
    cases: [
      {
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
        goodStdin: "2\n4\n1 2 3 4\n3\n10 20 30",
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
        tag: "Chống TLE #2",
        title: "Tiền xử lý ngoài vòng test & Dùng Set / Mảng đánh dấu O(1) thay vì List O(N)",
        why: "Với T = 100 bộ test, nếu bạn chạy lại Sàng nguyên tố hoặc dãy Fibonacci bên trong vòng for _ in range(t):, chương trình chậm đi gấp 100 lần! Tương tự, kiểm tra 'x in prime_list' mất O(N) mỗi lần, trong khi 'x in prime_set' hoặc mảng đánh dấu is_p[x] chỉ mất O(1).",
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
        goodStdin: "3\n10\n20\n100",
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
      }
    ]
  },
  {
    id: "guide-3",
    num: "Chuyên đề 3",
    shortTitle: "3. Chống MLE: Đọc Khối 64.0 MB",
    title: "Kỹ Thuật Chống MLE & TLE Dữ Liệu Lớn: Đọc Khối L1/L2 Cache & Hàm C Builtin",
    lead: "Bài học thực chiến từ các bài siêu khó về hiệu năng như ICPC0109 (1s · 64MB), ICPC0110 (2s · 64MB) và TH0004 (4s · 5×10⁶ số).",
    cases: [
      {
        tag: "Chống MLE & TLE #1",
        title: "Chia khung 20 KB vừa bộ nhớ đệm CPU thay vì tách toàn bộ 10⁶ token cùng lúc",
        why: "Trong CPython 64-bit, mỗi chuỗi ngắn từ .split() là một PyBytesObject/PyUnicodeObject nặng ~48 byte + 8 byte con trỏ trong list = ~56 byte. Với 1.000.000 số, riêng danh sách token đã ngốn ~56 MB + 12 MB Python nền = 68.2 MB -> vượt trần 64.0 MB gây MLE! Khi chia dòng thành từng khung 20 KB (~2.200 số), danh sách tạm nằm gọn trong L1/L2 Cache rồi được giải phóng ngay, giữ tổng RAM ở mức 24.7 MB và đạt AC 1.34s.",
        badTitle: "❌ Bị MLE 68.2 MB trên ICPC0109 / ICPC0110 (N = 10⁶, 64 MB)",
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
        goodStdin: "2\n7\n1 2 3 0 -1 8 10\n7\n9 8 20 3 4 -1 0",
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
            if len(cands) < 3 or max(map(int, sub)) > z:
                cands = heapq.nlargest(3, cands + list(map(int, sub)))
                if len(cands) == 3:
                    z = cands[2]
        pos = en + 1
    return sum(cands)

lines = [ln for ln in sys.stdin.buffer.read().splitlines() if ln.strip()]
if lines:
    t = int(lines[0])
    for i in range(t):
        print(max_triple_line(lines[2 * i + 2]))`
      },
      {
        tag: "Chống TLE Cực Hạn #2",
        title: "Đẩy toàn bộ phép lặp xuống tầng C bằng operator + itertools (nhanh gấp 2x vòng for Python)",
        why: "Khi phải đếm số phần tử chia hết cho k trên 5.000.000 số (bài TH0004), một vòng lặp 'for x in ...: if x % k == 0: ans += 1' ở tầng bytecode Python mất >4.0s (TLE). Tổ hợp operator.countOf(map(operator.mod, map(int, chunk.split()), itertools.repeat(k)), 0) thực thi 100% bên trong mã máy C của CPython mà không quay về trình thông dịch Python ở từng phần tử, kéo thời gian xuống 3.49s AC và chỉ tốn 15.0 MB RAM!",
        badTitle: "❌ Chậm ở vòng lặp Python thuần (4.00s TLE với 5×10⁶ số)",
        badCode: `ans = 0
for tok in chunk.split():
    if int(tok) % k == 0:
        ans += 1`,
        goodTitle: "✅ Tốc độ C 100% không vòng lặp Python (3.49s AC · 15.0 MB)",
        goodStdin: "10 3\n3 5 6 9 11 12 14 15 18 20",
        goodCode: `import itertools
import operator
import sys

tokens = sys.stdin.buffer.read().split()
if tokens:
    n, k = int(tokens[0]), int(tokens[1])
    nums_slice = tokens[2 : 2 + n]
    # Đếm số phần tử chia hết cho k hoàn toàn ở tầng C!
    ans = operator.countOf(
        map(operator.mod, map(int, nums_slice), itertools.repeat(k)),
        0,
    )
    print(ans)`
      }
    ]
  },
  {
    id: "guide-4",
    num: "Chuyên đề 4",
    shortTitle: "4. Chống WA: Bẫy round() & float",
    title: "Kỹ Thuật Chống WA: Bẫy Làm Tròn round(), Sai Số Float & Khởi Tạo Ma Trận",
    lead: "Những lỗi logic âm thầm vượt qua hết testcase ví dụ của đề bài nhưng lại bị WA ở các bộ test biên ẩn.",
    cases: [
      {
        tag: "Chống WA #1",
        title: "Bẫy hàm round() của Python 3 (Banker's Rounding — làm tròn .5 về số chẵn!)",
        why: "Đây là nguyên nhân gây WA nhiều nhất ở các bài tính Điểm trung bình, Hóa đơn tiền điện/nước (PY04014, PY04015, PYKT093)! Hàm round(x) của Python 3 làm tròn .5 về SỐ CHẴN gần nhất: round(2.5) == 2 nhưng round(3.5) == 4! Trong khi toán phổ thông và CodePTIT yêu cầu .5 luôn làm tròn LÊN.",
        badTitle: "❌ Bị WA ngầm khi phần thập phân đúng bằng .5",
        badCode: `# Trong Python 3:
print(round(2.5))       # In ra 2 (SAI! Đề cần 3)
print(round(34544.5))   # In ra 34544 (SAI! Đề cần 34545)
print(f"{8.25:.1f}")    # In ra 8.2 (SAI do biểu diễn nhị phân float!)`,
        goodTitle: "✅ Chuẩn AC (Làm tròn số học chuẩn hoặc Decimal)",
        goodStdin: "",
        goodCode: `from decimal import Decimal, ROUND_HALF_UP

# Cách 1: Với số thực không âm cần làm tròn thành số nguyên:
def round_half_up_int(x: float) -> int:
    return int(x + 0.5 + 1e-9)

# Cách 2: Chuẩn tuyệt đối cho mọi chữ số thập phân (dùng Decimal):
def round_dec(val_str_or_num, digits="0.1") -> str:
    d = Decimal(str(val_str_or_num))
    return str(d.quantize(Decimal(digits), rounding=ROUND_HALF_UP))

print("round_half_up_int(2.5)     =", round_half_up_int(2.5))
print("round_half_up_int(34544.5) =", round_half_up_int(34544.5))
print("round_dec('8.25', '0.1')   =", round_dec("8.25", "0.1"))`
      },
      {
        tag: "Chống WA #2",
        title: "Sai số dấu phẩy động float với số lớn (> 10¹⁵) & Bẫy nhân bản hàng ma trận [[0]*m]*n",
        why: "Kiểu float chuẩn IEEE-754 chỉ có 53 bit định trị (~15–17 chữ số). Khi N ≥ 10¹⁶, phép chia N / k hoặc math.sqrt(N) bị rụng mất chữ số cuối. Ngoài ra, viết [[0]*m]*n tạo ra n tham chiếu trỏ CÙNG vào 1 hàng duy nhất khiến gán a[0][0] = 5 làm cả cột 0 biến thành 5!",
        badTitle: "❌ Bị WA do sai số float và tham chiếu nông",
        badCode: `import math

n = 10**18 + 6
print(int(n / 2))           # 500000000000000000 (Mất +3 ở cuối!)

# Bẫy ma trận: cả 3 hàng trỏ chung 1 list!
grid = [[0] * 3] * 3
grid[0][1] = 9
print(grid)                 # [[0, 9, 0], [0, 9, 0], [0, 9, 0]]`,
        goodTitle: "✅ Chuẩn AC (Dùng phép chia nguyên //, math.isqrt & List Comprehension)",
        goodStdin: "",
        goodCode: `import math

n = 10**18 + 6
print("Chia nguyên // chính xác:", n // 2)
print("Căn bậc 2 nguyên isqrt  :", math.isqrt(10**30))

# Mỗi hàng là một list độc lập hoàn toàn
grid = [[0] * 3 for _ in range(3)]
grid[0][1] = 9
print("Ma trận độc lập chuẩn   :", grid)`
      }
    ]
  },
  {
    id: "guide-5",
    num: "Chuyên đề 5",
    shortTitle: "5. Chống RTE: Đa Dòng & Ký Tự Ẩn",
    title: "Kỹ Thuật Chống RTE / IR: Dữ Liệu Rớt Nhiều Dòng, Ký Tự Ẩn & Giới Hạn Đệ Quy",
    lead: "Vì sao code chạy đúng trên máy cá nhân với test ví dụ nhưng vừa nộp lên CodePTIT lại báo RTE hoặc IR?",
    cases: [
      {
        tag: "Chống RTE #1",
        title: "Dữ liệu mảng N phần tử bị ngắt xuống nhiều dòng hoặc có dòng trống xen giữa",
        why: "Rất nhiều đề trên CodePTIT mô tả 'Dòng thứ hai chứa N phần tử của mảng A[]', nhưng trong file test ẩn của thầy cô, mảng N phần tử lại được in mỗi dòng 10 số hoặc có dòng trống cuối file! Dùng input().split() đọc đúng 1 dòng sẽ thiếu phần tử gây IndexError hoặc ValueError.",
        badTitle: "❌ Dễ bị RTE (Giả định cứng N số luôn nằm trên 1 dòng)",
        badCode: `t = int(input())
for _ in range(t):
    # Gặp dòng trống -> ValueError!
    n = int(input())
    # Mảng bị xuống dòng -> len(a) < n -> IndexError!
    a = list(map(int, input().split()))
    print(a[n - 1])`,
        goodTitle: "✅ Chuẩn AC (Bộ lặp iter(tokens) bất chấp mọi kiểu ngắt dòng)",
        goodStdin: "2\n\n5\n10 20\n30 40\n50\n\n3   7 8 9",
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
      },
      {
        tag: "Chống RTE #2",
        title: "Đệ quy sâu quá 1000 tầng (RecursionError) & Ký tự khoảng trắng ẩn \\xc2\\xa0",
        why: "Trên đồ thị đường thẳng N = 5000 đỉnh, DFS đệ quy mặc định sẽ văng RecursionError ở tầng thứ 1000. Đồng thời nếu đọc luồng nhị phân sys.stdin.buffer và tự cắt theo byte 32 (dấu cách), ký tự UTF-8 NBSP (\\xc2\\xa0) dính vào cuối số sẽ làm int(b'10\\xc2\\xa0') bị crash!",
        badTitle: "❌ Dễ bị RTE trên đồ thị sâu hoặc dòng chứa NBSP",
        badCode: `# 1. Không nâng recursionlimit -> crash khi N >= 1000
def dfs(u):
    visited[u] = True
    for v in adj[u]:
        if not visited[v]:
            dfs(v)

# 2. Cắt theo b' ' không lọc \\xc2\\xa0 -> ValueError!
raw = b"1 2 10\\xc2\\xa0"
nums = [int(x) for x in raw.split(b" ")]`,
        goodTitle: "✅ Chuẩn AC (Nâng recursionlimit / Khử đệ quy & Lọc sạch \\xc2\\xa0)",
        goodStdin: "",
        goodCode: `import sys

# 1. Nâng giới hạn đệ quy an toàn cho bài DFS (hoặc dùng stack khử đệ quy)
sys.setrecursionlimit(200000)

# 2. Khi xử lý bytes thô: chuẩn hóa \\xc2\\xa0 và gọi .split() không đối số
raw = b"1 2 10\\xc2\\xa0\\r\\n"
if b"\\xa0" in raw:
    raw = raw.replace(b"\\xc2\\xa0", b" ").replace(b"\\xa0", b" ")
nums = [int(x) for x in raw.split()]
print("Đọc an toàn:", nums)`
      }
    ]
  },
  {
    id: "guide-6",
    num: "Chuyên đề 6",
    shortTitle: "6. Ba Khung Code Mẫu Bất Tử",
    title: "Ba Khung Code Chuẩn \"Copy & Dùng Ngay\" Cho Mọi Kỳ Thi CodePTIT",
    lead: "Chọn đúng 1 trong 3 khung khởi tạo dưới đây ngay khi bắt đầu làm bài để miễn nhiễm hoàn toàn với lỗi định dạng Input/Output.",
    templates: [
      {
        name: "Khung Mẫu 1: Đa năng cho 90% bài thuật toán & số học (Miễn nhiễm RTE/TLE I/O)",
        stdin: "1\n5\n10 20 30 40 50",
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
        stdin: "2\n\nPTIT Python\nCode Thực Chiến",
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
        stdin: "5\n100 200 300 400 500",
        code: `import sys

def stream_ints():
    bio = sys.stdin.buffer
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
        yield from map(int, data[:sp].split())

it = stream_ints()
n = next(it, 0)
print("Tổng luồng:", sum(next(it) for _ in range(n)))`
      }
    ]
  }
];
