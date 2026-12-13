window.EBOOK_PROBLEMS = [
  {
    code: "PY01001",
    name: "KIỂM TRA CHẴN LẺ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Nhập xuất & Phép chia dư %",
    limits: "1s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01001",
    statement: [
      "Cho một số nguyên dương $N$ không quá 5 chữ số, hãy kiểm tra và in ra số đó chẵn hay lẻ. Nếu chẵn ghi ra chữ <code>CHAN</code>, nếu ngược lại ghi ra chữ <code>LE</code>."
    ],
    inputSpec: "Chỉ có một dòng ghi số $N$.",
    outputSpec: "Ghi ra kết quả trên một dòng (<code>CHAN</code> hoặc <code>LE</code>).",
    samples: [
      { input: "2", output: "CHAN" },
      { input: "9999", output: "LE" }
    ],
    formula: "Một số nguyên $N$ là chẵn khi và chỉ khi $N \\bmod 2 = 0$ (tức <code>n % 2 == 0</code> trong Python). Ngược lại $N \\bmod 2 = 1$ là số lẻ.",
    hints: [
      "Đọc số nguyên từ bàn phím bằng <code>n = int(input())</code>.",
      "Kiểm tra điều kiện <code>n % 2 == 0</code>: nếu đúng in <code>CHAN</code>, ngược lại in <code>LE</code>.",
      "Mẹo mở rộng cho số cực lớn ($10^{1000}$): chỉ cần kiểm tra chữ số cuối <code>s[-1] in '02468'</code> mà không cần ép kiểu cả chuỗi sang số!"
    ],
    trap: "Chú ý in hoa chính xác <code>CHAN</code> và <code>LE</code> (không dấu, không thừa khoảng trắng).",
    solution: `n = int(input())
if n % 2 == 0:
    print("CHAN")
else:
    print("LE")`
  },
  {
    code: "PY01003",
    name: "LÀM TRÒN SỐ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Làm tròn lan truyền chữ số",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01003",
    statement: [
      "Cho số nguyên dương $N$ không quá 9 chữ số. Hãy làm tròn số $N$ lần lượt từ phải sang trái theo quy tắc:",
      "• Nếu $N > 10$, làm tròn đến số hàng chục gần nhất.<br/>• Sau đó nếu kết quả lớn hơn $100$ thì làm tròn đến số hàng trăm gần nhất.<br/>• Sau đó nếu kết quả lớn hơn $1000$ thì làm tròn đến số hàng nghìn gần nhất... cứ tiếp tục như vậy cho tới chữ số đầu tiên.",
      "<strong>Chú ý:</strong> Giá trị <code>5</code> sẽ được làm tròn <strong>lên</strong> (ví dụ $1445 \\to 1450 \\to 1500 \\to 2000$)."
    ],
    inputSpec: "Dòng đầu ghi số bộ test (không quá 100). Mỗi bộ test ghi số $N$ trên một dòng ($N$ nguyên dương không quá 9 chữ số).",
    outputSpec: "Với mỗi test, ghi ra kết quả làm tròn tương ứng trên một dòng.",
    samples: [
      {
        input: "7\n15\n14\n5\n99\n12345678\n44444445\n1445",
        output: "20\n10\n5\n100\n10000000\n50000000\n2000"
      }
    ],
    formula: "Duyệt mảng chữ số $d_0 d_1 \\dots d_{k-1}$ từ phải về trái ($i = k-1 \\to 1$): nếu $d_i \\ge 5$ thì cộng nhớ $d_{i-1} \\leftarrow d_{i-1} + 1$, sau đó đặt $d_i \\leftarrow 0$.",
    hints: [
      "Chuyển xâu chữ số thành danh sách số nguyên: <code>d = [int(c) for c in input().strip()]</code>.",
      "Duyệt ngược <code>for i in range(len(d) - 1, 0, -1):</code> nếu <code>d[i] >= 5</code> thì tăng <code>d[i - 1] += 1</code>, rồi gán <code>d[i] = 0</code>.",
      "Sau khi kết thúc vòng lặp, kể cả khi <code>d[0] == 10</code> (như $99 \\to [10, 0]$), ghép chuỗi <code>''.join(map(str, d))</code> vẫn tự động cho ra <code>'100'</code> hoàn toàn chính xác!"
    ],
    trap: "Tuyệt đối KHÔNG dùng hàm <code>round(n, -k)</code> của Python vì Python dùng Banker's Rounding: <code>round(15, -1)</code> ra <code>20</code> nhưng <code>round(25, -1)</code> lại ra <code>20</code> gây WA!",
    solution: `t = int(input())
for _ in range(t):
    digits = [int(c) for c in input().strip()]
    for i in range(len(digits) - 1, 0, -1):
        if digits[i] >= 5:
            digits[i - 1] += 1
        digits[i] = 0
    print("".join(map(str, digits)))`
  },
  {
    code: "PY01007",
    name: "LÃI SUẤT NGÂN HÀNG",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Công thức Lãi kép & Logarit",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01007",
    statement: [
      "Ngân hàng thông báo lãi suất là $X\\%$ mỗi năm. Với số tiền gửi vào là $N$, sau mỗi năm tiền lãi sẽ được cộng dồn vào gốc.",
      "Hỏi sau ít nhất bao nhiêu năm thì số tiền đạt được không nhỏ hơn $M$?"
    ],
    inputSpec: "Dòng đầu ghi số bộ test. Mỗi test viết 3 số thực $N, X, M$ trên một dòng ($0 < N < M < 100000$).",
    outputSpec: "Ghi ra số năm ít nhất tính được trên từng dòng.",
    samples: [
      {
        input: "2\n200.00 6.5 300\n500 4 1000.00",
        output: "7\n18"
      }
    ],
    formula: "Số tiền sau $k$ năm theo lãi kép: $$S_k = N \\times \\left(1 + \\frac{X}{100}\\right)^k \\ge M \\iff k \\ge \\frac{\\ln(M / N)}{\\ln(1 + X / 100)}$$",
    hints: [
      "Đọc 3 số thực bằng <code>n, x, m = map(float, input().split())</code>.",
      "Cách 1 (Mô phỏng trực tiếp — an toàn nhất với dữ liệu nhỏ $M < 10^5$): lặp <code>while n < m: n *= (1 + x / 100.0); years += 1</code>.",
      "Cách 2 ($O(1)$ bằng Logarit): dùng <code>math.ceil(math.log(m / n) / math.log(1 + x / 100.0))</code> (lưu ý kiểm tra lại biên do sai số dấu phẩy động)."
    ],
    trap: "Đề bài ghi 'đạt được ít nhất là M' ($S_k \\ge M$), nên điều kiện dừng vòng <code>while</code> phải là <code>while n < m:</code> (không phải <code><=</code>).",
    solution: `t = int(input())
for _ in range(t):
    n, x, m = map(float, input().split())
    rate = 1.0 + x / 100.0
    years = 0
    while n < m:
        n *= rate
        years += 1
    print(years)`
  },
  {
    code: "PY01013",
    name: "ƯỚC SỐ CHUNG NGUYÊN TỐ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Euclid GCD + Kiểm tra nguyên tố",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01013",
    statement: [
      "Cho hai số nguyên dương $a$ và $b$. Hãy kiểm tra xem ước số chung lớn nhất (ƯCLN) của hai số này có <strong>tổng các chữ số là số nguyên tố</strong> hay không.",
      "Ví dụ $a = 42, b = 28 \\implies \\gcd(42, 28) = 14$, tổng chữ số là $1 + 4 = 5$ (là số nguyên tố $\\to$ <code>YES</code>)."
    ],
    inputSpec: "Dòng đầu ghi số bộ test. Mỗi test ghi trên một dòng hai số nguyên dương $a, b$ (không quá 6 chữ số).",
    outputSpec: "Ghi ra <code>YES</code> hoặc <code>NO</code> tùy thuộc kết quả kiểm tra.",
    samples: [
      {
        input: "3\n28 42\n123 18\n550 55",
        output: "YES\nYES\nNO"
      }
    ],
    formula: "$$g = \\gcd(a, b), \\quad S(g) = \\sum d_i \\quad \\longrightarrow \\quad \\text{Kiểm tra } S(g) \\text{ nguyên tố trong } O\\!\\left(\\sqrt{S(g)}\\right)$$",
    hints: [
      "Dùng ngay hàm chuẩn viết bằng C: <code>g = math.gcd(a, b)</code>.",
      "Tính tổng chữ số của <code>g</code> cực gọn: <code>s = sum(map(int, str(g)))</code>.",
      "Viết hàm <code>is_prime(s)</code>: nhớ trả về <code>False</code> khi <code>s < 2</code> (vì khi $\\gcd(a, b) = 1$ hoặc $10$, tổng chữ số bằng $1$ không phải số nguyên tố!)."
    ],
    trap: "Rất nhiều bạn quên điều kiện <code>if n < 2: return False</code> khiến trường hợp $\\gcd(550, 55) = 55$ (tổng $10$) đúng, nhưng $\\gcd(7, 9) = 1$ (tổng $1$) lại trả về <code>YES</code> sai!",
    solution: `import math

def is_prime(n: int) -> bool:
    if n < 2:
        return False
    for i in range(2, math.isqrt(n) + 1):
        if n % i == 0:
            return False
    return True

t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    digit_sum = sum(map(int, str(math.gcd(a, b))))
    print("YES" if is_prime(digit_sum) else "NO")`
  },
  {
    code: "PY01017",
    name: "MÃ HÓA 1",
    level: "easy",
    levelText: "Cơ bản",
    category: "Xâu & Hệ cơ số",
    algoTag: "Nén xâu Run-Length Encoding",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01017",
    statement: [
      "Cho một xâu ký tự gồm chữ cái và chữ số. Người ta thực hiện phép mã hóa đơn giản: đếm từ trái qua phải các ký tự giống nhau liên tiếp và viết số lượng đếm được ngay trước ký tự đó.",
      "Ví dụ: <code>AACDDPQ</code> $\\to$ <code>2A1C2D1P1Q</code>; <code>11111147g</code> $\\to$ <code>6114171g</code>."
    ],
    inputSpec: "Dòng đầu ghi số bộ test. Mỗi dòng sau là một xâu ký tự độ dài không quá 1000.",
    outputSpec: "Với mỗi bộ test, ghi ra xâu ký tự đã mã hóa trên một dòng.",
    samples: [
      {
        input: "3\nAACDDPQ\n11111147g\n1111111111",
        output: "2A1C2D1P1Q\n6114171g\n101"
      }
    ],
    formula: "Phân hoạch xâu thành các đoạn cực đại liên tiếp cùng ký tự $(c_1, k_1), (c_2, k_2), \\dots \\to$ ghép chuỗi <code>f\"{k}{c}\"</code>.",
    hints: [
      "Cách 1 (Thủ công bằng chỉ số <code>i</code>): giữ ký tự đầu đoạn <code>c = s[i]</code>, đếm tăng <code>cnt</code> chừng nào <code>s[i] == c</code>, rồi đẩy <code>f'{cnt}{c}'</code> vào mảng kết quả.",
      "Cách 2 (Pythonic 1 dòng với <code>itertools.groupby</code>): <code>''.join(f'{sum(1 for _ in grp)}{ch}' for ch, grp in groupby(s))</code>!"
    ],
    trap: "Không dùng <code>dict</code> hay <code>Counter</code> để đếm tổng số lần xuất hiện toàn xâu — bài yêu cầu đếm theo từng cụm <strong>liên tiếp</strong> (ví dụ <code>ABA</code> phải ra <code>1A1B1A</code> chứ không phải <code>2A1B</code>).",
    solution: `from itertools import groupby

t = int(input())
for _ in range(t):
    s = input().strip()
    encoded = "".join(f"{sum(1 for _ in grp)}{ch}" for ch, grp in groupby(s))
    print(encoded)`
  },
  {
    code: "PY01023",
    name: "PHÂN TÍCH THỪA SỐ NGUYÊN TỐ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Phân tích thừa số O(√N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01023",
    statement: [
      "Cho số nguyên dương $N$. Hãy phân tích $N$ thành tích các thừa số nguyên tố. Kết quả được in ra theo mẫu trong ví dụ, trong đó có thêm số <code>1</code> ở đầu kết quả phân tích."
    ],
    inputSpec: "Dòng đầu ghi số bộ test, mỗi test ghi trên một dòng số nguyên dương $N$ không quá 6 chữ số.",
    outputSpec: "Ghi ra kết quả phân tích theo mẫu <code>1 * p1^e1 * p2^e2 ...</code>.",
    samples: [
      {
        input: "3\n28\n100\n1234",
        output: "1 * 2^2 * 7^1\n1 * 2^2 * 5^2\n1 * 2^1 * 617^1"
      }
    ],
    formula: "$$N = \\prod_{i=1}^{k} p_i^{e_i} \\quad (p_1 < p_2 < \\dots < p_k)$$ Mọi hợp số $N$ đều có ít nhất một ước nguyên tố $\\le \\lfloor\\sqrt{N}\\rfloor$. Phần còn lại sau khi chia hết mọi ước $\\le \\sqrt{N}$ (nếu $> 1$) chắc chắn là một số nguyên tố mũ $1$.",
    hints: [
      "Khởi tạo danh sách các cụm <code>parts = ['1']</code>.",
      "Duyệt <code>d</code> từ $2$ đến <code>math.isqrt(n)</code>: nếu <code>n % d == 0</code>, dùng vòng <code>while n % d == 0:</code> để đếm số mũ <code>cnt</code> và giảm <code>n //= d</code>, rồi <code>parts.append(f'{d}^{cnt}')</code>.",
      "Sau vòng lặp, nếu <code>n > 1</code> thì thêm nốt thừa số nguyên tố cuối cùng: <code>parts.append(f'{n}^1')</code>. Cuối cùng in <code>' * '.join(parts)</code>."
    ],
    trap: "Đừng quên kiểm tra <code>if n > 1:</code> sau vòng lặp! Ví dụ với $N = 1234 = 2 \\times 617$, sau khi chia $2$ còn $617 > \\sqrt{617}$, nếu thiếu bước này sẽ mất mất <code>* 617^1</code>.",
    solution: `import math

def factorize(n: int) -> str:
    parts = ["1"]
    limit = math.isqrt(n)
    d = 2
    while d <= limit and n > 1:
        if n % d == 0:
            cnt = 0
            while n % d == 0:
                cnt += 1
                n //= d
            parts.append(f"{d}^{cnt}")
            limit = math.isqrt(n)
        d += 1 if d == 2 else 2
    if n > 1:
        parts.append(f"{n}^1")
    return " * ".join(parts)

t = int(input())
for _ in range(t):
    print(factorize(int(input())))`
  },
  {
    code: "PY01031",
    name: "ĐỔI CƠ SỐ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Xâu & Hệ cơ số",
    algoTag: "Chuyển đổi hệ đếm cơ số B (2..36)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01031",
    statement: [
      "Hệ cơ số từ $2$ đến $36$ sử dụng 10 chữ số (<code>0</code> đến <code>9</code>) và 26 chữ cái Tiếng Anh in hoa (<code>A</code> đến <code>Z</code>, tương ứng giá trị $10 \\dots 35$).",
      "Hãy viết chương trình chuyển một số nguyên dương $N$ từ hệ cơ số 10 sang hệ cơ số $b$ ($N \\le 100.000, 2 \\le b \\le 36$)."
    ],
    inputSpec: "Dòng đầu ghi số bộ test (không quá 10). Mỗi bộ test ghi hai số nguyên $N$ và $b$ trên một dòng.",
    outputSpec: "Với mỗi bộ test, ghi ra biểu diễn của $N$ trong hệ cơ số $b$.",
    samples: [
      {
        input: "3\n10 2\n2021 2\n31 16",
        output: "1010\n11111100101\n1F"
      }
    ],
    formula: "Chia liên tiếp $N$ cho $b$: $N = q \\cdot b + r$ ($0 \\le r < b$). Viết các phần dư $r$ theo thứ tự ngược lại từ phép chia cuối về phép chia đầu.",
    hints: [
      "Tạo bảng tra chữ số <code>ALPHABET = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'</code>.",
      "Chừng nào <code>n > 0</code>: lấy <code>n, r = divmod(n, b)</code> và lưu <code>ALPHABET[r]</code> vào danh sách.",
      "Đảo ngược danh sách ký tự vừa thu được (<code>''.join(reversed(res))</code>) và in kết quả."
    ],
    trap: "Luôn xử lý riêng trường hợp biên <code>n == 0</code> (trả về <code>'0'</code>) để tránh vòng <code>while n > 0</code> in ra chuỗi rỗng.",
    solution: `ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

t = int(input())
for _ in range(t):
    n, b = map(int, input().split())
    if n == 0:
        print("0")
        continue
    chars = []
    while n > 0:
        n, r = divmod(n, b)
        chars.append(ALPHABET[r])
    print("".join(reversed(chars)))`
  },
  {
    code: "PY01046",
    name: "THÁP HÀ NỘI",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Số học & Công thức",
    algoTag: "Đệ quy chia để trị 2ⁿ − 1",
    limits: "1s · 195.3 MB",
    url: "https://code.ptit.edu.vn/submit/PY01046",
    statement: [
      "Bắt đầu có $N$ đĩa xếp chồng lên cột <code>A</code> theo thứ tự kích thước giảm dần (đĩa nhỏ nhất ở trên cùng). Cột <code>B</code> và cột <code>C</code> ban đầu rỗng.",
      "Hãy in ra trình tự di chuyển toàn bộ $N$ đĩa sang cột <code>C</code> sao cho mỗi bước chỉ chuyển 1 đĩa trên cùng và không bao giờ đặt đĩa lớn lên trên đĩa nhỏ hơn."
    ],
    inputSpec: "Một dòng duy nhất ghi số tự nhiên $N$ ($0 < N < 10$).",
    outputSpec: "In ra lần lượt từng bước theo mẫu <code>A -> C</code> (chú ý có khoảng trắng hai bên dấu <code>-></code>).",
    samples: [
      {
        input: "3",
        output: "A -> C\nA -> B\nC -> B\nA -> C\nB -> A\nB -> C\nA -> C"
      }
    ],
    formula: "Để chuyển $n$ đĩa từ nguồn $S$ sang đích $D$ qua trung gian $M$: chuyển $n-1$ đĩa $S \\to M$, chuyển đĩa lớn nhất $S \\to D$, rồi chuyển $n-1$ đĩa $M \\to D$. Tổng số bước: $T(n) = 2T(n-1) + 1 = 2^n - 1$.",
    hints: [
      "Viết hàm đệ quy <code>move(n, src, mid, dst, out)</code>.",
      "Điều kiện dừng: khi <code>n == 1</code>, ghi nhận <code>out.append(f'{src} -> {dst}')</code> và <code>return</code>.",
      "Gom các dòng vào danh sách <code>out</code> rồi in 1 lần để tốc độ xuất nhanh nhất khi $N = 9$ ($511$ dòng)."
    ],
    trap: "Thứ tự tham số cột trung gian và cột đích ở 2 lời gọi đệ quy rất dễ nhầm: lần 1 là <code>(n-1, A, C, B)</code>, lần 2 là <code>(n-1, B, A, C)</code>.",
    solution: `import sys

out = []

def hanoi(n: int, a: str, b: str, c: str):
    if n == 1:
        out.append(f"{a} -> {c}")
        return
    hanoi(n - 1, a, c, b)
    out.append(f"{a} -> {c}")
    hanoi(n - 1, b, a, c)

n = int(input())
hanoi(n, "A", "B", "C")
sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "PY01076",
    name: "SỐ NGUYÊN LỚN",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Số học & Công thức",
    algoTag: "BigInt & Thuật toán Euclid",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01076",
    statement: [
      "Cho hai số nguyên dương $a$ và $b$ trong đó $a \\le 10^{12}$ và $b \\le 10^{250}$ (dài tới 251 chữ số!). Nhiệm vụ của bạn là tìm ước số chung lớn nhất của hai số $a$ và $b$."
    ],
    inputSpec: "Dòng đầu đưa vào $T$ ($1 \\le T \\le 100$) là số bộ test. Mỗi bộ test gồm 2 dòng: dòng đầu ghi số $a$, dòng tiếp theo ghi số $b$.",
    outputSpec: "Đưa ra $\\gcd(a, b)$ của mỗi test trên từng dòng.",
    samples: [
      {
        input: "1\n1221\n1234567891011121314151617181920212223242526272829",
        output: "3"
      }
    ],
    formula: "Tính chất đồng dư Euclid: $$\\gcd(a, b) = \\gcd(a,\\; b \\bmod a)$$ Trong C++/Java bạn phải tính $b \\bmod a$ từng chữ số trên chuỗi, còn Python hỗ trợ sẵn số nguyên lớn <code>int</code> và <code>math.gcd(a, b)</code> ở tầng C!",
    hints: [
      "Trong Python 3, <code>int(input())</code> đọc thẳng số dài 250 chữ số mà không tràn bộ nhớ.",
      "Gọi trực tiếp <code>math.gcd(a, b)</code>! Hoặc nếu muốn tối ưu thêm theo công thức toán, tính phần dư của xâu $b$ theo $a$: <code>rem = 0; for ch in b_str: rem = (rem * 10 + ord(ch) - 48) % a</code> rồi <code>math.gcd(a, rem)</code>."
    ],
    trap: "Nếu đề bài có số dài > 4300 chữ số trên Python 3.11+, Python có giới hạn bảo mật <code>sys.set_int_max_str_digits()</code>; với $10^{250}$ thì mặc định hoàn toàn thoải mái.",
    solution: `import math
import sys

tokens = sys.stdin.read().split()
if tokens:
    t = int(tokens[0])
    out = []
    idx = 1
    for _ in range(t):
        a = int(tokens[idx])
        b = int(tokens[idx + 1])
        idx += 2
        out.append(str(math.gcd(a, b)))
    sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "PY02002",
    name: "LIỆT KÊ SỐ FIBONACCI",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Quy hoạch động / Tiền xử lý mảng",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02002",
    statement: [
      "Dãy số Fibonacci được định nghĩa theo công thức truy hồi: $F_1 = 1,\\; F_2 = 1,\\; F_n = F_{n-1} + F_{n-2}$ với $n > 2$.",
      "Cho hai số nguyên dương $a$ và $b$ ($1 \\le a \\le b < 93$). Hãy liệt kê các số Fibonacci từ $F_a$ đến $F_b$."
    ],
    inputSpec: "Dòng đầu ghi số bộ test (không quá 10). Mỗi bộ test ghi trên một dòng hai số $a$ và $b$.",
    outputSpec: "Ghi ra các số $F_a, F_{a+1}, \\dots, F_b$ trên một dòng, cách nhau bởi một khoảng trắng.",
    samples: [
      {
        input: "1\n1 10",
        output: "1 1 2 3 5 8 13 21 34 55"
      }
    ],
    formula: "$$F_1 = 1,\\quad F_2 = 1,\\quad F_n = F_{n-1} + F_{n-2} \\quad (3 \\le n \\le 92)$$ Tiền xử lý mảng $F[1..92]$ đúng 1 lần trước vòng lặp test trong $O(92)$.",
    hints: [
      "Tạo mảng <code>fib = [0] * 93</code>, gán <code>fib[1] = fib[2] = 1</code> và tính sẵn tới chỉ số 92 <strong>ngoài vòng test</strong>.",
      "Với mỗi cặp $(a, b)$, cắt lát mảng <code>fib[a : b + 1]</code> và in gọn bằng <code>print(*fib[a : b + 1])</code>."
    ],
    trap: "Tuyệt đối KHÔNG viết đệ quy thuần <code>def f(n): return f(n-1) + f(n-2)</code> không nhớ vì $F_{92}$ sẽ tốn $2^{92}$ lời gọi gây TLE vĩnh viễn!",
    solution: `fib = [0] * 93
fib[1] = fib[2] = 1
for i in range(3, 93):
    fib[i] = fib[i - 1] + fib[i - 2]

t = int(input())
for _ in range(t):
    a, b = map(int, input().split())
    print(*fib[a : b + 1])`
  },
  {
    code: "ICPC0101",
    name: "THU GỌN DÃY SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Ngăn xếp (Stack) O(N)",
    limits: "2s · 195.3 MB",
    url: "https://code.ptit.edu.vn/submit/ICPC0101",
    statement: [
      "Cho dãy số $A[]$ gồm $N$ số nguyên dương. Người ta thu gọn dần dãy số bằng cách loại bỏ các cặp phần tử <strong>kề nhau</strong> có <strong>tổng là số chẵn</strong>. Sau khi một cặp bị loại bỏ, hai phần tử hai bên dồn lại sát nhau và quá trình tiếp tục cho tới khi không còn cặp kề nào có tổng chẵn.",
      "Hãy tính xem cuối cùng dãy $A[]$ còn lại bao nhiêu phần tử."
    ],
    inputSpec: "Dòng đầu ghi số $N$ ($1 \\le N \\le 10^5$). Dòng tiếp theo ghi $N$ số nguyên dương của dãy $A$ ($1 \\le A[i] \\le 100$).",
    outputSpec: "Ghi ra trên một dòng số phần tử còn lại sau khi thu gọn.",
    samples: [
      { input: "5\n2 3 4 5 6", output: "5" },
      { input: "10\n1 5 5 8 6 4 3 5 9 3", output: "2" }
    ],
    formula: "Hai số nguyên có tổng chẵn $\\iff$ chúng <strong>cùng tính chẵn lẻ</strong>: $(x + y) \\bmod 2 = 0 \\iff (x \\bmod 2) == (y \\bmod 2)$.",
    hints: [
      "Dùng một danh sách <code>st = []</code> đóng vai trò <strong>Ngăn xếp (Stack)</strong>.",
      "Duyệt từng số <code>x</code> trong dãy: nếu ngăn xếp không rỗng và đỉnh ngăn xếp <code>st[-1]</code> cùng tính chẵn lẻ với <code>x</code> (<code>(st[-1] + x) % 2 == 0</code>) thì hủy cặp này bằng <code>st.pop()</code>; ngược lại đẩy <code>st.append(x)</code>.",
      "Độ dài <code>len(st)</code> sau khi duyệt hết dãy chính là đáp án trong thời gian $O(N)$!"
    ],
    trap: "Nếu bạn duyệt mảng và xóa phần tử giữa mảng bằng <code>del a[i:i+2]</code> lặp lại, độ phức tạp sẽ lên tới $O(N^2) \\approx 10^{10}$ phép toán với $N = 10^5$ → bị TLE chắc chắn.",
    solution: `import sys

tokens = sys.stdin.read().split()
if tokens:
    n = int(tokens[0])
    st = []
    for i in range(1, n + 1):
        x = int(tokens[i])
        if st and (st[-1] + x) % 2 == 0:
            st.pop()
        else:
            st.append(x)
    print(len(st))`
  },
  {
    code: "PY02023",
    name: "SẮP XẾP THEO TỔNG CHỮ SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Từ điển & Sắp xếp",
    algoTag: "Custom Sort với Tuple Key",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02023",
    statement: [
      "Cho dãy số $A[]$ có $N$ phần tử đều là các số nguyên dương. Hãy sắp xếp dãy số theo <strong>tổng chữ số tăng dần</strong>. Nếu hai số có tổng chữ số bằng nhau thì <strong>số nào có giá trị nhỏ hơn</strong> sẽ đứng trước."
    ],
    inputSpec: "Dòng đầu ghi số bộ test (không quá 10). Mỗi bộ test gồm 2 dòng: dòng đầu là $N$ ($N < 100$), dòng thứ 2 ghi $N$ số nguyên dương (không quá 9 chữ số).",
    outputSpec: "Với mỗi bộ test, in ra dãy số sau khi sắp xếp trên một dòng.",
    samples: [
      {
        input: "1\n8\n143 43 22 99 7 9 1111 10000000",
        output: "10000000 22 1111 7 43 143 9 99"
      }
    ],
    formula: "Khóa sắp xếp 2 tầng: $$\\text{key}(x) = \\left(\\sum_{c \\in \\text{str}(x)} \\text{int}(c),\\; x\\right)$$",
    hints: [
      "Đọc danh sách dưới dạng chuỗi hoặc số nguyên: <code>a = list(map(int, input().split()))</code>.",
      "Viết hàm tính tổng chữ số <code> digit_sum = lambda x: sum(map(int, str(x)))</code>.",
      "Gọi <code>a.sort(key=lambda x: (sum(map(int, str(x))), x))</code> rồi <code>print(*a)</code>."
    ],
    trap: "Nếu để phần tử trong mảng ở dạng chuỗi <code>str</code> mà viết tiêu chí phụ là <code>x</code> thay vì <code>int(x)</code>, Python sẽ so sánh từ điển chuỗi khiến <code>'143' < '43'</code> gây WA!",
    solution: `import sys

tokens = sys.stdin.read().split()
if tokens:
    it = iter(tokens)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        a = [int(next(it)) for _ in range(n)]
        a.sort(key=lambda x: (sum(map(int, str(x))), x))
        out.append(" ".join(map(str, a)))
    sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "PY01074",
    name: "TỔNG ƯỚC SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Sàng nguyên tố & Tối ưu TLE",
    algoTag: "Sàng Tổng Thừa Số Nguyên Tố + Fast I/O",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01074",
    statement: [
      "Cho $N$ số nguyên dương. Nhiệm vụ của bạn là phân tích từng số thành tích các thừa số nguyên tố (tính cả bội lặp), sau đó tính tổng toàn bộ các thừa số nguyên tố đó.",
      "Ví dụ: $9 = 3 \\times 3 \\to 3 + 3 = 6$; $100 = 2 \\times 2 \\times 5 \\times 5 \\to 2 + 2 + 5 + 5 = 14$."
    ],
    inputSpec: "Dòng đầu tiên là số nguyên $N$ ($1 \\le N \\le 10^6$). $N$ dòng tiếp theo, mỗi dòng gồm một số nguyên dương có giá trị không vượt quá $2 \\times 10^6$.",
    outputSpec: "In ra một số nguyên duy nhất là tổng tìm được.",
    samples: [
      {
        input: "5\n7\n9\n10\n13\n100",
        output: "47"
      }
    ],
    formula: "Gọi $f(x)$ là tổng các thừa số nguyên tố của $x$ (tính cả lặp) và $p = \\text{spf}(x)$ là ước nguyên tố nhỏ nhất của $x$. Khi đó: $$f(1) = 0, \\qquad f(x) = p + f(x / p)$$ Dựng bảng $f[0..2\\cdot 10^6]$ bằng <code>array('I')</code> (4 byte/số $\\approx 8$ MB RAM) giúp trả lời mỗi số trong **$O(1)$**!",
    hints: [
      "Vì $N$ lên tới $10^6$ và giới hạn chỉ <code>2s · 64.0 MB</code>, nếu phân tích từng số trong $O(\\sqrt{A_i})$ sẽ bị <strong>TLE</strong>, còn dùng <code>list</code> 2 triệu phần tử kết hợp <code>sys.stdin.read().split()</code> sẽ sát trần <strong>64 MB MLE</strong>.",
      "Dùng mô-đun chuẩn <code>array('I', [0]) * 2000001</code>: chạy sàng nguyên tố điền ước nguyên tố cho bội số, sau đó một vòng tuyến tính <code>f[i] = i if f[i] == 0 else f[i] + f[i // f[i]]</code>.",
      "Đọc dữ liệu theo từng khối <code>64 KB</code> qua <code>sys.stdin.buffer.read(65536)</code> để giữ RAM dưới 22 MB và đạt AC ổn định!"
    ],
    trap: "Chú ý nếu trong dữ liệu có số $x \\le 1$ thì $f(0) = f(1) = 0$ (không cộng thêm gì).",
    solution: `from array import array
import math
import sys

def solve():
    MAXV = 2000000
    # f[x] ban đầu lưu một ước nguyên tố của x, sau đó chuyển thành tổng thừa số nguyên tố của x
    f = array("I", [0]) * (MAXV + 1)
    for i in range(2, math.isqrt(MAXV) + 1):
        if f[i] == 0:
            for j in range(i * i, MAXV + 1, i):
                if f[j] == 0:
                    f[j] = i
    for i in range(2, MAXV + 1):
        p = f[i]
        f[i] = i if p == 0 else p + f[i // p]

    # Đọc luồng theo khối để không tốn 60MB RAM cho 10^6 dòng
    bio = sys.stdin.buffer
    carry = b""
    first = True
    rem = 0
    total = 0
    while True:
        chunk = bio.read(65536)
        if not chunk:
            toks = carry.split()
            for tok in toks:
                if first:
                    rem = int(tok)
                    first = False
                elif rem > 0:
                    v = int(tok)
                    if v > 1:
                        total += f[v]
                    rem -= 1
            break
        data = carry + chunk
        sp = data.rfind(b"\\n")
        if sp == -1:
            sp = data.rfind(b" ")
        if sp == -1:
            carry = data
            continue
        carry = data[sp + 1 :]
        for tok in data[:sp].split():
            if first:
                rem = int(tok)
                first = False
            elif rem > 0:
                v = int(tok)
                if v > 1:
                    total += f[v]
                rem -= 1
    print(total)

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PY02049",
    name: "ƯỚC SỐ CỦA GIAI THỪA",
    level: "med",
    levelText: "Trung bình",
    category: "Số học & Công thức",
    algoTag: "Công thức Legendre O(log_p N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02049",
    statement: [
      "Cho số tự nhiên $N$ và số nguyên tố $p$. Nhiệm vụ của bạn là tìm số nguyên $x$ lớn nhất để $N!$ chia hết cho $p^x$.",
      "Ví dụ với $N = 7, p = 3$ thì $7! = 5040 = 3^2 \\times 560$, nên $x = 2$ là số mũ lớn nhất để $7! \\vdots 3^2$."
    ],
    inputSpec: "Dòng đầu đưa vào số bộ test $T$ ($1 \\le T \\le 100$). Mỗi dòng tiếp theo ghi cặp số $N, p$ ($1 \\le N \\le 10^5;\\; 2 \\le p \\le 5000$).",
    outputSpec: "Đưa ra số mũ $x$ lớn nhất tìm được của mỗi test trên từng dòng.",
    samples: [
      {
        input: "3\n62  7\n76  2\n3  5",
        output: "9\n73\n0"
      }
    ],
    formula: "<strong>Định lý Legendre:</strong> Số mũ của số nguyên tố $p$ trong phân tích tiêu chuẩn của $N!$ bằng: $$v_p(N!) = \\sum_{k=1}^{\\lfloor \\log_p N \\rfloor} \\left\\lfloor \\frac{N}{p^k} \\right\\rfloor = \\lfloor N/p \\rfloor + \\lfloor N/p^2 \\rfloor + \\lfloor N/p^3 \\rfloor + \\dots$$",
    hints: [
      "Trong đoạn $1 \\dots N$ có $\\lfloor N/p \\rfloor$ bội của $p$, $\\lfloor N/p^2 \\rfloor$ bội của $p^2$ (đóng góp thêm 1 thừa số $p$ nữa), v.v.",
      "Cài đặt cực gọn mà không cần tính lũy thừa $p^k$: lặp <code>while n >= p: n //= p; ans += n</code>! Chỉ mất tối đa $\\log_2(10^5) \\approx 17$ phép chia cho mỗi test."
    ],
    trap: "Tuyệt đối KHÔNG tính trực tiếp <code>math.factorial(N)</code> với $N = 10^5$ (số $100000!$ có hơn $456.000$ chữ số, tính $100$ test sẽ bị TLE chắc chắn!).",
    solution: `import sys

tokens = sys.stdin.read().split()
if tokens:
    it = iter(tokens)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        p = int(next(it))
        exp = 0
        while n >= p:
            n //= p
            exp += n
        out.append(str(exp))
    sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "ICPC0108",
    name: "SUM TRIPLE ZERO",
    level: "med",
    levelText: "Trung bình",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Sắp xếp + Hai con trỏ O(N²)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/ICPC0108",
    statement: [
      "Cho mảng $A[]$ gồm $N$ số nguyên đôi một khác nhau. Nhiệm vụ của bạn là đếm số lượng các bộ ba phần tử $(A[i], A[j], A[k])$ với $i < j < k$ có tổng bằng $0$.",
      "Ví dụ $A[] = \\{0, -1, 2, -3, 1\\}$ có 2 bộ ba tổng bằng $0$ là $(0, -1, 1)$ và $(2, -3, 1)$."
    ],
    inputSpec: "Dòng đầu là số bộ test $T$ ($1 \\le T \\le 100$). Mỗi test gồm dòng đầu ghi $N$ ($1 \\le N \\le 10^3$) và dòng tiếp theo ghi $N$ số nguyên $A[i]$ ($-10^9 \\le A[i] \\le 10^9$).",
    outputSpec: "Đưa ra số bộ ba có tổng bằng $0$ của mỗi test theo từng dòng.",
    samples: [
      {
        input: "2\n5\n0 -1 2 -3 1\n5\n1 -2 1 0 5",
        output: "2\n1"
      }
    ],
    formula: "Sắp xếp $A_0 \\le A_1 \\le \\dots \\le A_{N-1}$. Cố định chỉ số đầu $i$, dùng hai con trỏ $L = i + 1$ và $R = N - 1$ dịch vào nhau để tìm cặp $A_L + A_R = -A_i$ trong $O(N) \\implies$ tổng độ phức tạp $O(N^2)$.",
    hints: [
      "Bước 1: Sắp xếp mảng tăng dần <code>a.sort()</code>. Tối ưu cắt nhánh sớm: nếu <code>a[i] > 0</code> thì mọi phần tử phía sau đều dương nên tổng 3 số không thể bằng 0 $\\to$ <code>break</code> ngay!",
      "Bước 2: Đặt <code>l = i + 1</code>, <code>r = n - 1</code>. Tính <code>s = a[i] + a[l] + a[r]</code>: nếu <code>s == 0</code> tăng biến đếm và tăng <code>l += 1</code>; nếu <code>s < 0</code> tăng <code>l += 1</code>; nếu <code>s > 0</code> giảm <code>r -= 1</code>."
    ],
    trap: "Ba vòng <code>for</code> lồng nhau $O(N^3)$ với $N = 1000, T = 100$ sẽ tốn $\\approx 1.6 \\times 10^{10}$ bước $\\to$ TLE. Kỹ thuật Hai con trỏ giảm xuống còn $O(N^2)$ chạy chưa tới 0.4s!",
    solution: `import sys

def solve():
    tokens = sys.stdin.read().split()
    if not tokens:
        return
    it = iter(tokens)
    t = int(next(it))
    out = []
    for _ in range(t):
        n = int(next(it))
        a = sorted(int(next(it)) for _ in range(n))
        ans = 0
        for i in range(n - 2):
            x = a[i]
            if x > 0:
                break
            l, r = i + 1, n - 1
            while l < r:
                s = x + a[l] + a[r]
                if s == 0:
                    ans += 1
                    l += 1
                elif s < 0:
                    l += 1
                else:
                    r -= 1
        out.append(str(ans))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PYKT087",
    name: "SỐ ĐẶC BIỆT",
    level: "med",
    levelText: "Trung bình",
    category: "Số học & Công thức",
    algoTag: "Ánh xạ Bit nhị phân sang Cơ số N",
    limits: "5s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT087",
    statement: [
      "Với mỗi số nguyên dương $N$, số $M$ được gọi là <em>số đặc biệt của $N$</em> nếu $M$ được tạo thành từ tổng các lũy thừa không âm <strong>khác nhau</strong> của $N$. Ví dụ với $N = 4$ thì $17 = 4^0 + 4^2$ là số đặc biệt.",
      "Nếu sắp xếp tất cả các số đặc biệt của $N$ theo thứ tự tăng dần, hãy tìm số đặc biệt thứ $K$ của $N$ theo modulo $10^9 + 7$."
    ],
    inputSpec: "Dòng đầu tiên chứa số bộ test $t$ ($1 \\le t \\le 10^4$). Mỗi dòng tiếp theo chứa hai số nguyên $N$ và $K$ ($2 \\le N \\le 10^9;\\; 1 \\le K \\le 10^9$).",
    outputSpec: "Với mỗi bộ test, in ra số đặc biệt thứ $K$ của $N$ chia dư cho $10^9 + 7$.",
    samples: [
      {
        input: "3\n3 4\n2 12\n105 564",
        output: "9\n12\n3595374"
      }
    ],
    formula: "Viết $K$ ở hệ nhị phân: $K = \\sum_{i \\ge 0} b_i 2^i$ ($b_i \\in \\{0, 1\\}$). Vì $N^i > \\sum_{j=0}^{i-1} N^j$ với mọi $N \\ge 2$, thứ tự lớn nhỏ của tổng lũy thừa khớp 1–1 với thứ tự của $K$! Do đó: $$\\text{Ans}(N, K) = \\left(\\sum_{i \\ge 0} b_i N^i\\right) \\bmod (10^9 + 7)$$",
    hints: [
      "Lấy biểu diễn nhị phân của $K$ bằng <code>bin(k)[2:]</code> (ví dụ $K = 4 \\to$ <code>'100'</code>).",
      "Tính đa thức theo lược đồ Horner từ bit cao xuống bit thấp: <code>res = 0; for bit in bin(k)[2:]: res = (res * n + (bit == '1')) % MOD</code>.",
      "Vì có tới $t = 10^4$ bộ test, nhớ dùng <code>sys.stdin.read().split()</code> và gộp <code>out</code> để chạy trong ~0.12s!"
    ],
    trap: "Không được sinh danh sách tất cả tập con lũy thừa rồi sort — với $K = 10^9$, ánh xạ bit nhị phân chỉ tốn đúng $\\le 30$ phép nhân!",
    solution: `import sys

MOD = 1000000007

def solve():
    toks = sys.stdin.read().split()
    if not toks:
        return
    t = int(toks[0])
    out = []
    idx = 1
    for _ in range(t):
        n = int(toks[idx]) % MOD
        k = int(toks[idx + 1])
        idx += 2
        res = 0
        for ch in bin(k)[2:]:
            res = (res * n + (1 if ch == "1" else 0)) % MOD
        out.append(str(res))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PYKT088",
    name: "SỐ CÓ 9 ƯỚC SỐ",
    level: "med",
    levelText: "Trung bình",
    category: "Sàng nguyên tố & Tối ưu TLE",
    algoTag: "Công thức số ước + Sàng + Bisect",
    limits: "4s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT088",
    statement: [
      "Cho số nguyên dương $N$. Hãy đếm xem có bao nhiêu số nguyên dương không vượt quá $N$ và có <strong>đúng 9 ước số nguyên dương</strong>."
    ],
    inputSpec: "Chỉ có một dòng ghi số nguyên dương $N$ ($1 \\le N \\le 10^9$).",
    outputSpec: "Ghi ra số lượng các số $\\le N$ có đúng 9 ước số.",
    samples: [
      { input: "888", output: "8" }
    ],
    formula: "Nếu $x = p_1^{e_1} p_2^{e_2} \\cdots p_k^{e_k}$ thì số ước của $x$ là $d(x) = (e_1 + 1)(e_2 + 1)\\cdots(e_k + 1) = 9$. Vì $9 = 9$ hoặc $9 = 3 \\times 3$, chỉ có <strong>đúng 2 dạng số</strong> thỏa mãn: $$\\text{Dạng 1: } x = p^8 \\le N \\qquad \\text{Dạng 2: } x = p^2 q^2 = (pq)^2 \\le N \\iff p < q \\le \\lfloor\\sqrt{N}\\rfloor / p$$",
    hints: [
      "Đặt $M = \\lfloor\\sqrt{N}\\rfloor$ (<code>m = math.isqrt(n)</code>). Vì $N \\le 10^9 \\implies M \\le 31622$ — cực nhỏ!",
      "Sàng Eratosthenes tìm danh sách tất cả các số nguyên tố $\\le M$.",
      "Đếm Dạng 1: duyệt $p \\in \\text{primes}$, nếu $p^8 \\le N$ thì tăng biến đếm.",
      "Đếm Dạng 2: với mỗi $p = \\text{primes}[i]$ mà $p^2 < M$, cần đếm các nguyên tố $q > p$ sao cho $q \\le M // p$. Dùng <code>j = bisect_right(primes, m // p)</code> $\\to$ cộng ngay <code>j - (i + 1)</code> trong $O(\\log M)$!"
    ],
    trap: "Nếu duyệt từ $1$ đến $N = 10^9$ để đếm ước từng số thì không một ngôn ngữ nào chạy nổi trong 4 giây. Nhờ công thức $p^8$ và $(pq)^2$, bài toán thu gọn về $M \\le 31622$ và chạy chỉ mất **0.07s**!",
    solution: `from bisect import bisect_right
import math

n = int(input())
m = math.isqrt(n)
if m < 6:
    print(0)
else:
    is_p = bytearray([1]) * (m + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, math.isqrt(m) + 1):
        if is_p[i]:
            is_p[i * i : m + 1 : i] = b"\\x00" * ((m - i * i) // i + 1)
    primes = [i for i in range(2, m + 1) if is_p[i]]

    ans = 0
    for p in primes:
        if p**8 <= n:
            ans += 1
        else:
            break

    for i, p in enumerate(primes):
        if p * p >= m:
            break
        j = bisect_right(primes, m // p)
        if j > i + 1:
            ans += j - i - 1
    print(ans)`
  },
  {
    code: "PY03004",
    name: "THỐNG KÊ TỪ KHÁC NHAU",
    level: "med",
    levelText: "Trung bình",
    category: "Từ điển & Sắp xếp",
    algoTag: "Regex Tách từ + Counter + Sort",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY03004",
    statement: [
      "Cho một đoạn văn bản gồm $N$ dòng, trong đó có thể chứa các dấu câu như dấu phẩy (<code>,</code>), dấu chấm (<code>.</code>), chấm hỏi (<code>?</code>), chấm cảm (<code>!</code>), hai chấm (<code>:</code>), chấm phẩy (<code>;</code>), ngoặc đơn, gạch ngang (<code>-</code>), gạch chéo (<code>/</code>).",
      "Hãy liệt kê các từ khác nhau (không phân biệt hoa thường, bỏ qua dấu câu) theo thứ tự <strong>số lần xuất hiện giảm dần</strong>; nếu bằng nhau thì theo <strong>thứ tự từ điển tăng dần</strong>."
    ],
    inputSpec: "Dòng đầu ghi số dòng $N$ ($N \\le 1000$). Tiếp theo là $N$ dòng văn bản, mỗi dòng không quá 500 ký tự.",
    outputSpec: "Ghi ra mỗi từ (dạng in thường) và số lần xuất hiện trên từng dòng.",
    samples: [
      {
        input: "3\nPTIT duy tri hoc phi on dinh nam 2019 va khong tang trong nam 2020-2021 va 2021-2022!\nKhi dich benh xuat hien PTIT trich hon 6 ty dong ho tro sinh vien PTIT\nvoi muc ho tro 500000 dong/sinh vien PTIT.",
        output: "ptit 4\n2021 2\ndong 2\nho 2\nnam 2\nsinh 2\ntro 2\nva 2\nvien 2\n2019 1\n2020 1\n2022 1\n500000 1\n6 1\nbenh 1\ndich 1\ndinh 1\nduy 1\nhien 1\nhoc 1\nhon 1\nkhi 1\nkhong 1\nmuc 1\non 1\nphi 1\ntang 1\ntri 1\ntrich 1\ntrong 1\nty 1\nvoi 1\nxuat 1"
      }
    ],
    formula: "Tách mọi dãy chữ cái & chữ số liên tiếp bằng biểu thức chính quy <code>r'[a-z0-9]+'</code> trên văn bản đã <code>.lower()</code>, đếm bằng <code>Counter</code> và sắp xếp theo khóa <code>(-count, word)</code>.",
    hints: [
      "Thay vì gọi <code>.replace()</code> thủ công cho từng loại dấu câu (rất dễ sót dấu ngoặc hoặc dấu gạch!), hãy dùng <code>re.findall(r'[a-z0-9]+', text.lower())</code> — mọi dấu câu tự động trở thành ranh giới tách từ (ví dụ <code>2020-2021</code> được tách sạch thành <code>2020</code> và <code>2021</code> như mẫu!).",
      "Chú ý chỉ lấy đúng $N$ dòng sau dòng đầu tiên: <code>lines = sys.stdin.read().splitlines(); text = '\\n'.join(lines[1 : 1 + n])</code>."
    ],
    trap: "Nếu dùng <code>r'\\w+'</code> trong Regex thì ký tự gạch dưới <code>_</code> vẫn bị tính là chữ cái; dùng <code>r'[a-z0-9]+'</code> an toàn và chuẩn xác hơn cho bài này.",
    solution: `from collections import Counter
import re
import sys

def solve():
    lines = sys.stdin.read().splitlines()
    if not lines:
        return
    n = int(lines[0].strip())
    text = "\\n".join(lines[1 : 1 + n]).lower()
    counts = Counter(re.findall(r"[a-z0-9]+", text))
    ordered = sorted(counts.items(), key=lambda item: (-item[1], item[0]))
    sys.stdout.write("\\n".join(f"{w} {c}" for w, c in ordered) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PY04004",
    name: "LỚP PHÂN SỐ - 2",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "Class & Rút gọn Phân số tối giản",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04004",
    statement: [
      "Khai báo lớp <code>PhanSo</code> gồm hai thuộc tính tử số và mẫu số (các giá trị đều nguyên dương và không quá 18 chữ số).",
      "Nhập vào hai phân số $p$ và $q$. Tính tổng $p + q$, rút gọn về phân số tối giản và in ra kết quả."
    ],
    inputSpec: "Một dòng gồm 4 số nguyên dương lần lượt là tử số, mẫu số của $p$ rồi đến tử số, mẫu số của $q$.",
    outputSpec: "Ghi ra phân số tổng $p + q$ ở dạng tối giản <code>tu/mau</code>.",
    samples: [
      { input: "123 456 12 34", output: "1609/2584" }
    ],
    formula: "$$\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}, \\qquad \\text{Rút gọn bởi } g = \\gcd(ad + bc,\\; bd)$$",
    hints: [
      "Ngay trong hàm khởi tạo <code>__init__(self, tu, mau)</code>, tính <code>g = math.gcd(tu, mau)</code> và lưu <code>self.tu = tu // g</code>, <code>self.mau = mau // g</code> để mọi đối tượng <code>PhanSo</code> luôn ở dạng tối giản!",
      "Khi $b, d \\le 10^{18}$, tích $b \\times d$ có thể lên tới $10^{36}$ (tràn <code>long long</code> nếu code C++), nhưng BigInt của Python tính chính xác tuyệt đối không cần lo tràn số."
    ],
    trap: "Nhớ dùng phép chia nguyên <code>// g</code> (tuyệt đối không dùng <code>/ g</code> vì sẽ sinh số thực dạng <code>1609.0/2584.0</code> và mất độ chính xác với số 18 chữ số!).",
    solution: `from math import gcd

class PhanSo:
    def __init__(self, tu: int, mau: int):
        g = gcd(tu, mau)
        self.tu = tu // g
        self.mau = mau // g

    def add(self, other: "PhanSo") -> "PhanSo":
        return PhanSo(
            self.tu * other.mau + other.tu * self.mau,
            self.mau * other.mau,
        )

    def __str__(self) -> str:
        return f"{self.tu}/{self.mau}"

a, b, c, d = map(int, input().split())
print(PhanSo(a, b).add(PhanSo(c, d)))`
  },
  {
    code: "PY04015",
    name: "LẬP HÓA ĐƠN - 1",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Quản lý, Bậc thang & Làm tròn",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04015",
    statement: [
      "Tiền nước hàng tháng của thành phố ABC được tính theo biểu giá lũy tiến từng bậc sau:",
      "• Từ $0 \\to 50\\text{ m}^3$: đơn giá <strong>100</strong> đ/$\\text{m}^3$, phụ phí <strong>2%</strong> trên tổng tiền.<br/>• Từ $51 \\to 100\\text{ m}^3$: đơn giá <strong>150</strong> đ/$\\text{m}^3$ (cho phần vượt 50), phụ phí <strong>3%</strong> trên tổng tiền.<br/>• Trên $100\\text{ m}^3$: đơn giá <strong>200</strong> đ/$\\text{m}^3$ (cho phần vượt 100), phụ phí <strong>5%</strong> trên tổng tiền.",
      "Cho danh sách khách hàng cùng chỉ số đồng hồ cũ và mới. Hãy tính tổng tiền (làm tròn số nguyên) và sắp xếp hóa đơn theo <strong>tổng tiền giảm dần</strong>."
    ],
    inputSpec: "Dòng đầu ghi số khách hàng $N$ ($N \\le 20$). Mỗi khách hàng gồm 3 dòng: Tên khách hàng, Chỉ số cũ, Chỉ số mới (chỉ số mới $\\ge$ chỉ số cũ, không quá 4 chữ số).",
    outputSpec: "In danh sách đã sắp xếp giảm dần theo tổng tiền, mỗi dòng gồm: Mã KH (tự động từ <code>KH01</code>), Tên KH, Tổng số tiền làm tròn nguyên.",
    samples: [
      {
        input: "3\nLe Thi Thanh\n468\n500\nLe Duc Cong\n160\n230\nHa Hue Anh\n410\n612",
        output: "KH03 Ha Hue Anh 34545\nKH02 Le Duc Cong 8240\nKH01 Le Thi Thanh 3264"
      }
    ],
    formula: "Gọi $s = \\text{mới} - \\text{cũ}$. Tổng tiền trước làm tròn: $$T(s) = \\begin{cases} 100s \\times 1.02 & (s \\le 50) \\\\ (5000 + 150(s-50)) \\times 1.03 & (50 < s \\le 100) \\\\ (12500 + 200(s-100)) \\times 1.05 & (s > 100) \\end{cases}$$",
    hints: [
      "Định dạng mã khách hàng bằng f-string 2 chữ số: <code>f'KH{idx:02d}'</code>.",
      "Để tránh lỗi <code>round()</code> làm tròn về số chẵn (như $34544.5$), hãy tính bằng số nguyên nhân $102, 103, 105$ rồi chia nguyên làm tròn lên: <code>(goc * phuphi + 50) // 100</code> (hoặc <code>int(tien + 0.5 + 1e-9)</code>) — chính xác tuyệt đối 100% không bao giờ dính sai số số thực!",
      "Sắp xếp <code>customers.sort(key=lambda x: -x.total)</code>."
    ],
    trap: "Nhìn ngay khách hàng thứ 3 trong test mẫu: $s = 612 - 410 = 202 \\implies (12500 + 102 \\times 200) \\times 1.05 = 32900 \\times 1.05 = 34545$. Với các số lẻ kết thúc bằng $.5$, công thức nguyên <code>(goc * hs + 50) // 100</code> giúp tránh hoàn toàn bẫy <code>round()</code>!",
    solution: `class Customer:
    def __init__(self, idx: int, name: str, old_idx: int, new_idx: int):
        self.code = f"KH{idx:02d}"
        self.name = name.strip()
        used = new_idx - old_idx
        if used <= 50:
            base, factor = used * 100, 102
        elif used <= 100:
            base, factor = 50 * 100 + (used - 50) * 150, 103
        else:
            base, factor = 50 * 100 + 50 * 150 + (used - 100) * 200, 105
        # Làm tròn số học chuẩn bằng số nguyên, không lo sai số float hay round()
        self.total = (base * factor + 50) // 100

    def __str__(self) -> str:
        return f"{self.code} {self.name} {self.total}"

n = int(input())
customers = [
    Customer(i, input(), int(input()), int(input()))
    for i in range(1, n + 1)
]
customers.sort(key=lambda c: -c.total)
print("\\n".join(map(str, customers)))`
  }
];
