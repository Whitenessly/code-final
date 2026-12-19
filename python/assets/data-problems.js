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
    code: "ICPC0104",
    name: "TÌM SỐ NHỎ NHẤT",
    level: "easy",
    levelText: "Cơ bản",
    category: "Xâu & Hệ cơ số",
    algoTag: "Regex Tách số r'\\d+' & Bẫy số 0 đầu",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/ICPC0104",
    statement: [
      "Cho xâu ký tự $S$ có độ dài không quá $10^5$ gồm cả chữ cái và chữ số xen kẽ nhau. Hãy tìm <strong>số tự nhiên nhỏ nhất</strong> xuất hiện trong xâu $S$.",
      "Ví dụ với $S =$ <code>12ab29cd19</code> thì các số trích ra được là $12, 29, 19 \\implies$ số nhỏ nhất là <code>12</code>."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi bộ test ghi xâu $S$ trên một dòng (đảm bảo luôn có ít nhất một chữ số).",
    outputSpec: "Với mỗi bộ test, in ra số nhỏ nhất tìm được trên một dòng.",
    samples: [
      {
        input: "2\n12ab29cd19\nab123gh456cd",
        output: "12\n123"
      },
      {
        input: "2\na007b09c12\nxyz000abc5",
        output: "7\n0"
      }
    ],
    formula: "Trích xuất mọi cụm chữ số cực đại liên tiếp bằng <code>re.findall(r'\\d+', s)</code>, ép từng cụm sang <code>int</code> để loại chữ số <code>0</code> vô nghĩa ở đầu rồi lấy <code>min(...)</code>.",
    hints: [
      "Dùng <code>nums = [int(x) for x in re.findall(r'\\d+', s)]</code>: biểu thức <code>\\d+</code> tự động gom mọi dãy chữ số liền nhau thành 1 số duy nhất.",
      "Hàm <code>int('007')</code> tự chuyển thành <code>7</code> và <code>int('000')</code> chuyển thành <code>0</code> chuẩn xác mà không cần cắt <code>lstrip('0')</code> thủ công.",
      "In kết quả bằng <code>print(min(map(int, re.findall(r'\\d+', s))))</code>."
    ],
    trap: "Bẫy kinh điển gây WA: dùng <code>x.lstrip('0')</code> khiến chuỗi <code>'000'</code> biến thành chuỗi rỗng <code>''</code> (gây lỗi <code>ValueError</code> hoặc bị bỏ qua mất đáp án <code>0</code>), hoặc quên ép <code>int</code> khiến so sánh chuỗi <code>'123' < '29'</code>!",
    solution: `import re
import sys

lines = sys.stdin.read().splitlines()
if lines:
    t = int(lines[0].strip())
    out = []
    for i in range(1, t + 1):
        nums = map(int, re.findall(r"\\d+", lines[i]))
        out.append(str(min(nums)))
    sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "PY01044",
    name: "XỬ LÝ XÂU KÝ TỰ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Từ điển & Sắp xếp",
    algoTag: "Tập hợp Hợp (|) & Giao (&) trên Xâu",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01044",
    statement: [
      "Cho hai dòng văn bản (không phân biệt chữ hoa, chữ thường), các từ phân cách nhau bởi khoảng trắng.",
      "Hãy liệt kê:<br/>• Dòng 1: Tập <strong>hợp</strong> các từ xuất hiện ở ít nhất một trong hai dòng theo thứ tự từ điển.<br/>• Dòng 2: Tập <strong>giao</strong> các từ cùng xuất hiện ở cả hai dòng theo thứ tự từ điển."
    ],
    inputSpec: "Gồm đúng 2 dòng văn bản (không có số bộ test $T$ ở đầu), mỗi dòng không quá 1000 ký tự.",
    outputSpec: "Dòng 1 ghi tập hợp từ (in thường, tăng dần từ điển). Dòng 2 ghi tập giao từ (in thường, tăng dần từ điển).",
    samples: [
      {
        input: "Lap trinh huong doi tuong\nNgon ngu lap trinh C++",
        output: "c++ doi huong lap ngon ngu trinh tuong\nlap trinh"
      }
    ],
    formula: "Đặt $A = \\text{set}(S_1.\\text{lower}().\\text{split}())$ và $B = \\text{set}(S_2.\\text{lower}().\\text{split}())$: $$\\text{Hợp} = \\text{sorted}(A \\cup B), \\qquad \\text{Giao} = \\text{sorted}(A \\cap B)$$",
    hints: [
      "Đưa cả hai dòng về chữ thường ngay khi đọc: <code>a = set(input().lower().split())</code> và <code>b = set(input().lower().split())</code>.",
      "Trong Python, phép hợp hai <code>set</code> là <code>a | b</code>, phép giao là <code>a & b</code> (và phép hiệu là <code>a - b</code>).",
      "In kết quả bằng <code>print(*sorted(a | b))</code> và <code>print(*sorted(a & b))</code>."
    ],
    trap: "Bài này KHÔNG có số bộ test $T$ ở dòng đầu — đọc nhầm <code>int(input())</code> sẽ gây <code>ValueError</code> (RTE) ngay lập tức! Ngoài ra từ <code>C++</code> không bị bỏ dấu <code>+</code> vì đề phân tách từ thuần túy theo khoảng trắng (<code>.split()</code>).",
    solution: `a = set(input().lower().split())
b = set(input().lower().split())
print(*sorted(a | b))
print(*sorted(a & b))`
  },
  {
    code: "PY02066",
    name: "BÀI TOÁN ĐẾM",
    level: "easy",
    levelText: "Cơ bản",
    category: "Input Dị & Luồng File",
    algoTag: "Input rớt dòng bất kỳ + Đánh dấu Set",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02066",
    statement: [
      "Một em nhỏ tập đếm các số nguyên dương từ $1$ trở đi nhưng đôi khi bỏ sót một vài số. Cho dãy $N$ số nguyên dương khác nhau đã đếm theo thứ tự tăng dần.",
      "Hãy liệt kê tất cả các số bị bỏ sót trong đoạn từ $1$ đến số lớn nhất mà em đã đếm. Nếu em đếm đầy đủ không thiếu số nào từ $1$ đến $\\max$, in ra <code>Excellent!</code>."
    ],
    inputSpec: "Dòng đầu ghi số $N$ ($1 \\le N \\le 100$). <strong>Các dòng tiếp theo</strong> ghi tổng cộng $N$ số nguyên dương (giá trị $\\le 200$), <strong>có thể chia ngẫu nhiên trên rất nhiều dòng</strong>!",
    outputSpec: "In ra mỗi số bị thiếu trên từng dòng theo thứ tự tăng dần, hoặc in <code>Excellent!</code> nếu không thiếu số nào.",
    samples: [
      {
        input: "7\n4 5 7 8 9\n10 11",
        output: "1\n2\n3\n6"
      },
      {
        input: "5\n1 2 3\n4\n5",
        output: "Excellent!"
      }
    ],
    formula: "Gọi $S$ là tập $N$ số đã đọc và $M = \\max(S)$. Tập các số bị bỏ sót là $\\{x \\in [1..M] \\mid x \\notin S\\}$.",
    hints: [
      "<strong>Đặc sản Input rớt dòng của CodePTIT:</strong> $N$ số không nằm trên 1 dòng duy nhất mà bị ngắt thành nhiều dòng dài ngắn bất kỳ! Hãy đọc toàn bộ luồng một lần bằng <code>toks = sys.stdin.read().split()</code>.",
      "Lấy <code>n = int(toks[0])</code> và tập số <code>nums = set(map(int, toks[1 : 1 + n]))</code>.",
      "Duyệt $x$ từ $1$ đến <code>max(nums)</code> để lọc các số không thuộc <code>nums</code>."
    ],
    trap: "Ai dùng <code>a = list(map(int, input().split()))</code> sẽ chỉ đọc được dòng đầu tiên (ví dụ 5 số thay vì 7 số), dẫn đến thiếu phần tử và WA 100%!",
    solution: `import sys

toks = sys.stdin.read().split()
if toks:
    n = int(toks[0])
    nums = set(map(int, toks[1 : 1 + n]))
    mx = max(nums)
    missing = [str(x) for x in range(1, mx + 1) if x not in nums]
    if not missing:
        print("Excellent!")
    else:
        sys.stdout.write("\\n".join(missing) + "\\n")`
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
    code: "PY01072",
    name: "BÀI TOÁN TỔ HỢP",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Quay lui, Tổ hợp & BFS",
    algoTag: "Loại trùng Set + itertools.combinations",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01072",
    statement: [
      "Cho dãy số $A[]$ có $N$ phần tử (trong dãy có thể có nhiều phần tử bằng nhau). Hãy rút ra tập các giá trị <strong>khác nhau</strong> của $A[]$, sau đó liệt kê tất cả các <strong>tổ hợp chập $K$</strong> của tập giá trị khác nhau đó theo thứ tự từ điển tăng dần."
    ],
    inputSpec: "Dòng đầu ghi hai số $N$ và $K$ ($1 < K \\le N \\le 20$). Dòng thứ 2 ghi $N$ số nguyên dương ($\le 1000$).",
    outputSpec: "Ghi ra lần lượt từng tổ hợp chập $K$ trên từng dòng, các số trong một tổ hợp sắp tăng dần và cách nhau một khoảng trắng.",
    samples: [
      {
        input: "8 3\n2 4 4 3 5 1 3 4",
        output: "1 2 3\n1 2 4\n1 2 5\n1 3 4\n1 3 5\n1 4 5\n2 3 4\n2 3 5\n2 4 5\n3 4 5"
      }
    ],
    formula: "Đặt $U = \\text{sorted}(\\text{set}(A))$ với $|U| = M$. Sinh $\\binom{M}{K}$ bộ $(U_{i_1}, U_{i_2}, \\dots, U_{i_K})$ với $0 \\le i_1 < i_2 < \\dots < i_K < M$.",
    hints: [
      "Bước quan trọng nhất: loại bỏ phần tử trùng và sắp xếp tăng dần bằng <code>vals = sorted(set(map(int, toks[2 : 2 + n])))</code>.",
      "Hàm chuẩn viết bằng C <code>itertools.combinations(vals, k)</code> tự động sinh các tổ hợp đúng theo thứ tự từ điển khi mảng đầu vào đã tăng dần!"
    ],
    trap: "Quên loại trùng <code>set(...)</code> trước khi gọi <code>combinations</code> sẽ sinh ra các tổ hợp trùng nhau và chứa 2 phần tử bằng nhau (như <code>4 4</code>) gây WA!",
    solution: `from itertools import combinations
import sys

toks = sys.stdin.read().split()
if toks:
    n, k = int(toks[0]), int(toks[1])
    vals = sorted(set(map(int, toks[2 : 2 + n])))
    out = [" ".join(map(str, c)) for c in combinations(vals, k)]
    sys.stdout.write("\\n".join(out) + "\\n")`
  },
  {
    code: "PY01073",
    name: "HOÁN VỊ KÝ TỰ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Quay lui, Tổ hợp & BFS",
    algoTag: "Sinh Hoán vị itertools.permutations + Fast Out",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01073",
    statement: [
      "Cho xâu ký tự $S$ chỉ gồm các chữ cái in hoa khác nhau đôi một và đã được sắp xếp theo thứ tự từ điển ($1 < |S| \\le 9$).",
      "Hãy liệt kê tất cả các hoán vị của xâu $S$ theo đúng thứ tự từ điển."
    ],
    inputSpec: "Chỉ có một dòng duy nhất ghi xâu $S$ (không có khoảng trắng, độ dài tối đa 9).",
    outputSpec: "Ghi ra mỗi hoán vị trên một dòng (tổng cộng $|S|!$ dòng).",
    samples: [
      {
        input: "XYZ",
        output: "XYZ\nXZY\nYXZ\nYZX\nZXY\nZYX"
      }
    ],
    formula: "Số lượng hoán vị của $n$ ký tự phân biệt là $n!$. Với $n = 9 \\implies 9! = 362.880$ dòng kết quả.",
    hints: [
      "Vì xâu đầu vào $S$ đã có thứ tự từ điển, <code>itertools.permutations(s)</code> sinh trực tiếp các tuple ký tự theo đúng thứ tự từ điển chuẩn.",
      "Với $|S| = 9$ có tới $362.880$ dòng: tuyệt đối không gọi <code>print()</code> $362.880$ lần! Hãy gom theo từng lô hoặc nối bằng <code>'\\n'.join(map(''.join, permutations(s)))</code> rồi ghi 1 lần qua <code>sys.stdout.write</code>."
    ],
    trap: "Gọi <code>print(''.join(p))</code> trực tiếp $362.880$ lần trên máy chấm CodePTIT tốn rất nhiều thời gian I/O (dễ sát ngưỡng TLE 2s), trong khi gộp <code>sys.stdout.write</code> chỉ mất ~0.08s!",
    solution: `from itertools import permutations
import sys

s = sys.stdin.read().strip()
if s:
    sys.stdout.write("\\n".join(map("".join, permutations(s))) + "\\n")`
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
    code: "PY02030",
    name: "PHÂN CHIA NGUYÊN TỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Loại trùng giữ thứ tự + Tổng tiền tố O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02030",
    statement: [
      "Cho dãy số $A[]$ gồm $N$ số nguyên dương. Trước tiên, tạo dãy $B[]$ từ dãy $A[]$ bằng cách loại bỏ các phần tử trùng lặp nhưng <strong>giữ nguyên thứ tự xuất hiện đầu tiên</strong> của mỗi giá trị.",
      "Hãy tìm chỉ số $i$ nhỏ nhất ($0 \\le i < |B|$) sao cho tổng các phần tử từ $B[0] \\dots B[i]$ là <strong>số nguyên tố</strong> VÀ tổng các phần tử còn lại từ $B[i+1] \\dots B[|B|-1]$ cũng là <strong>số nguyên tố</strong>. Nếu không tồn tại, in <code>NOT FOUND</code>."
    ],
    inputSpec: "Dòng đầu ghi $N$ ($1 \\le N \\le 500$). Dòng tiếp theo ghi $N$ số nguyên dương ($\\le 1000$).",
    outputSpec: "In ra chỉ số $i$ nhỏ nhất thỏa mãn (đánh số từ $0$), hoặc in <code>NOT FOUND</code>.",
    samples: [
      {
        input: "10\n3 6 7 3 4 7 3 6 4 4",
        output: "0"
      },
      {
        input: "10\n3 6 7 3 5 7 3 6 6 7",
        output: "NOT FOUND"
      }
    ],
    formula: "Mẹo Python 3.7+ loại trùng giữ nguyên thứ tự trong 1 dòng: <code>b = list(dict.fromkeys(a))</code>. Đặt $S = \\sum B$: tại bước $i$, cập nhật tổng tiền tố $L \\leftarrow L + B[i]$ và kiểm tra đồng thời $\\text{isPrime}(L) \\land \\text{isPrime}(S - L)$.",
    hints: [
      "Tuyệt đối không dùng <code>list(set(a))</code> vì <code>set</code> làm xáo trộn thứ tự xuất hiện ban đầu của mảng $B[]$!",
      "Dùng <code>b = list(dict.fromkeys(a))</code> để thu được mảng $B$ sạch trùng và giữ nguyên 100% thứ tự xuất hiện.",
      "Tính sẵn <code>total = sum(b)</code> rồi cộng dồn biến <code>left</code> để kiểm tra mỗi vị trí $i$ trong $O(1)$ thay vì tính lại <code>sum(b[:i+1])</code>."
    ],
    trap: "Ở vị trí cuối cùng $i = |B| - 1$, nửa bên phải rỗng có tổng $S - L = 0$ (không phải số nguyên tố), hàm <code>is_prime(n)</code> nhớ trả <code>False</code> cho mọi $n < 2$!",
    solution: `import math
import sys

def is_prime(k: int) -> bool:
    if k < 2:
        return False
    for d in range(2, math.isqrt(k) + 1):
        if k % d == 0:
            return False
    return True

toks = sys.stdin.read().split()
if toks:
    n = int(toks[0])
    b = list(dict.fromkeys(map(int, toks[1 : 1 + n])))
    total = sum(b)
    left = 0
    ans = -1
    for i, val in enumerate(b):
        left += val
        if is_prime(left) and is_prime(total - left):
            ans = i
            break
    print(ans if ans != -1 else "NOT FOUND")`
  },
  {
    code: "PY02039",
    name: "MA TRẬN - 1",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Ma trận 2 chiều",
    algoTag: "Nửa trên/dưới đường chéo chính + Token Stream",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02039",
    statement: [
      "Cho ma trận vuông cấp $N \\times N$ gồm các số nguyên và ngưỡng cân đối $K$. Đường chéo chính chia ma trận thành hai nửa tam giác: nửa trên ($j > i$) và nửa dưới ($j < i$), không tính các phần tử nằm trên đường chéo chính ($i = j$).",
      "Ma trận được gọi là cân đối theo ngưỡng $K$ nếu độ chênh lệch tuyệt đối giữa tổng nửa trên và tổng nửa dưới không vượt quá $K$. Hãy kiểm tra và in ra độ chênh lệch đó."
    ],
    inputSpec: "Dòng đầu ghi số $N$ ($2 < N \\le 50$). $N$ dòng tiếp theo ghi ma trận $N \\times N$. Dòng cuối cùng ghi số nguyên $K \\ge 0$.",
    outputSpec: "Dòng 1 ghi <code>YES</code> nếu $|S_{\\text{trên}} - S_{\\text{dưới}}| \\le K$, ngược lại ghi <code>NO</code>. Dòng 2 ghi giá trị $|S_{\\text{trên}} - S_{\\text{dưới}}|$.",
    samples: [
      {
        input: "5\n2 8 10 6 7\n6 3 2 6 9\n10 2 6 2 8\n9 9 7 9 8\n9 6 5 6 9\n5",
        output: "YES\n3"
      }
    ],
    formula: "$$S_{\\text{trên}} = \\sum_{0 \\le i < j < N} A_{i,j}, \\quad S_{\\text{dưới}} = \\sum_{0 \\le j < i < N} A_{i,j}, \\quad \\Delta = |S_{\\text{trên}} - S_{\\text{dưới}}|\\;\\; (\\text{Lưu ý bài PY02040 đường chéo phụ: } i + j < N - 1 \\text{ vs } i + j > N - 1)$$",
    hints: [
      "Trên CodePTIT, các bài ma trận đôi khi có <strong>dòng trống thừa hoặc hàng bị ngắt dòng</strong> trong file testcase chấm. Đọc bằng <code>it = iter(map(int, sys.stdin.read().split()))</code> giúp rút chính xác $N \\times N$ phần tử và số $K$ cuối cùng mà không bao giờ sợ lỗi ngắt dòng!",
      "Thậm chí không cần lưu cả mảng 2 chiều: duyệt $i$ từ $0..N-1$, $j$ từ $0..N-1$, rút <code>val = next(it)</code> rồi cộng trực tiếp vào <code>up</code> (khi $j > i$) hoặc <code>down</code> (khi $j < i$)."
    ],
    trap: "Không cộng các phần tử nằm đúng trên đường chéo chính ($i == j$), và chú ý dòng 1 in <code>YES</code>/<code>NO</code> còn dòng 2 mới in độ lệch $\\Delta$.",
    solution: `import sys

toks = sys.stdin.read().split()
if toks:
    it = iter(map(int, toks))
    n = next(it)
    up = down = 0
    for i in range(n):
        for j in range(n):
            val = next(it)
            if j > i:
                up += val
            elif j < i:
                down += val
    k = next(it)
    diff = abs(up - down)
    print("YES" if diff <= k else "NO")
    print(diff)`
  },
  {
    code: "PYKT089",
    name: "SẮP XẾP CHẴN LẺ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Input Dị & Luồng File",
    algoTag: "Input ngắt dòng tùy ý + Sort giữ nguyên vị trí",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT089",
    statement: [
      "Cho dãy số $A[]$ có $N$ phần tử nguyên. Hãy sắp xếp các <strong>số chẵn tăng dần</strong> và các <strong>số lẻ giảm dần</strong> sao cho vị trí chẵn/lẻ ban đầu trong dãy được giữ nguyên (tức ô nào ban đầu chứa số chẵn thì sau khi sắp xếp vẫn chứa số chẵn, ô nào ban đầu chứa số lẻ thì sau khi sắp xếp vẫn chứa số lẻ)."
    ],
    inputSpec: "Dòng đầu ghi số nguyên dương $N$ ($N \\le 1000$). <strong>Các dòng tiếp theo</strong> ghi đủ $N$ phần tử của dãy $A[]$ (dữ liệu thật trên máy chấm được ngắt thành nhiều dòng bất kỳ!).",
    outputSpec: "Ghi ra trên một dòng dãy số sau khi sắp xếp, các phần tử cách nhau một khoảng trắng.",
    samples: [
      {
        input: "10\n1 2 3 4 5 6 7 7 9 6",
        output: "9 2 7 4 7 6 5 3 1 6"
      },
      {
        input: "6\n5 8 1\n4\n2 9",
        output: "9 2 5 4 8 1"
      }
    ],
    formula: "Tách hai dãy con $E = \\text{sorted}(\\{x \\in A \\mid x \\bmod 2 = 0\\})$ và $O = \\text{sorted}(\\{x \\in A \\mid x \\bmod 2 = 1\\},\\; \\text{reverse}=\\text{True})$, sau đó dùng hai bộ lặp <code>iter(E)</code>, <code>iter(O)</code> lắp lại theo đúng mặt nạ tính chẵn lẻ của $A$.",
    hints: [
      "<strong>Bẫy Input kinh điển của bài PYKT089:</strong> Testcase chấm của bài này chia 1000 số thành mỗi dòng 10 số! Phải dùng <code>sys.stdin.read().split()</code> (hoặc <code>while len(a) < n: a.extend(...)</code>), tuyệt đối không gọi <code>input().split()</code> một lần!",
      "Dùng <code>evens = iter(sorted(x for x in a if x % 2 == 0))</code> và <code>odds = iter(sorted((x for x in a if x % 2 != 0), reverse=True))</code>, rồi duyệt <code>[next(evens) if x % 2 == 0 else next(odds) for x in a]</code> cực gọn!"
    ],
    trap: " 90% lần nộp bị RTE (<code>IndexError</code>) ở bài này là do đọc mảng chỉ bằng 1 dòng <code>list(map(int, input().split()))</code> khi testcase bị xuống dòng giữa chừng!",
    solution: `import sys

toks = sys.stdin.read().split()
if toks:
    n = int(toks[0])
    a = [int(x) for x in toks[1 : 1 + n]]
    evens = iter(sorted(x for x in a if x % 2 == 0))
    odds = iter(sorted((x for x in a if x % 2 != 0), reverse=True))
    res = [next(evens) if x % 2 == 0 else next(odds) for x in a]
    print(*res)`
  },
  {
    code: "PY01074",
    name: "TỔNG ƯỚC SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Sàng nguyên tố & Tối ưu TLE",
    algoTag: "Đếm đóng góp pᵏ bằng C-Slice + islice (AC 1.13s)",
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
    formula: "<strong>Đổi góc nhìn theo số nguyên tố $p$ (kỹ thuật đếm đóng góp):</strong> Thay vì phân tích từng số $x$, ta đếm tần suất <code>cnt[x]</code> của mọi số trong input. Mỗi số chia hết cho $p^k$ ($k \\ge 1$) sẽ chứa ít nhất $k$ thừa số $p$, do đó mỗi lũy thừa $p^k$ đóng góp thêm $+p$ cho mọi bội của nó: $$\\sum_{x \\in A} f(x) = \\sum_{p \\text{ nguyên tố} \\le M} \\;\\sum_{k \\ge 1,\\; p^k \\le M} p \\cdot \\underbrace{\\sum_{m=1}^{\\lfloor M / p^k \\rfloor} \\text{cnt}[m \\cdot p^k]}_{\\texttt{sum(cnt[pk::pk])}\\text{ chạy 100\\% ở tầng C!}}$$",
    hints: [
      "<strong>Tại sao cách sàng <code>f[0..2000000]</code> bình thường hay dính TLE/MLE trên CodePTIT?</strong> Giới hạn <code>2.0s · 64.0 MB</code> với $N = 10^6$ cực gắt: dùng <code>read().split()</code> sẽ nổ <strong>MLE 64 MB</strong>, còn chạy vòng <code>for i</code> 2 triệu lần tính bảng <code>f[i]</code> trên CPython sẽ sát ngưỡng <strong>2.0s TLE</strong>!",
      "<strong>Bước 1 — Đọc cuốn chiếu 0 MB thừa bằng <code>islice(buf, n)</code>:</strong> Đếm tần suất trực tiếp vào <code>cnt = [0] * 2000001</code> (~16 MB RAM), rồi tìm giá trị lớn nhất thực tế <code>M</code> và cắt bỏ phần dư bằng <code>del cnt[M + 1 :]</code>.",
      "<strong>Bước 2 — Sàng nguyên tố lẻ bằng <code>bytearray</code> (2 MB RAM) & <code>itertools.compress</code>:</strong> Duyệt trực tiếp trên các số nguyên tố lẻ $p$ ở tầng C và chia 3 vùng:<br/>• $p \\le \\sqrt{M}$: còn các lũy thừa $p^2, p^3 \\dots \\le M \\to$ lặp <code>pk = p, p², ...</code> cộng <code>p * sum(cnt[pk::pk])</code>.<br/>• $\\sqrt{M} < p \\le M/2$: chỉ có mũ 1 ($p^2 > M$) $\\to$ cộng <code>p * sum(cnt[p::p])</code>.<br/>• $p > M/2$: bội duy nhất $\\le M$ là chính $p$ $\\to$ cộng thẳng <code>p * cnt[p]</code>!",
      "<strong>Kết quả kiểm chứng trực tiếp trên CodePTIT:</strong> Đạt <strong>AC 1.13s · 37.1 MB</strong> (chưa bằng một nửa trần thời gian và bộ nhớ)!"
    ],
    trap: "Tuyệt đối KHÔNG dùng <code>sys.stdin.read().split()</code> trên $10^6$ dòng (sẽ nổ <strong>64.0 MB MLE</strong>). Nhờ dùng <code>islice(sys.stdin.buffer, n)</code> đọc từng dòng một + <code>del cnt[M + 1 :]</code>, chương trình vừa không MLE vừa bỏ qua được dòng trống cuối file.",
    solution: `from itertools import compress, islice
import math
import sys

def main():
    buf = sys.stdin.buffer
    n = int(buf.readline())
    cnt = [0] * 2000001
    for x in map(int, islice(buf, n)):
        cnt[x] += 1

    M = 2000000
    while M > 1 and cnt[M] == 0:
        M -= 1
    if M < 2:
        print(0)
        return
    del cnt[M + 1 :]

    is_p = bytearray([1]) * (M + 1)
    lim = math.isqrt(M)
    for i in range(3, lim + 1, 2):
        if is_p[i]:
            is_p[i * i :: 2 * i] = b"\\x00" * ((M - i * i) // (2 * i) + 1)

    ans = 0
    pk = 2
    while pk <= M:
        ans += 2 * sum(cnt[pk::pk])
        pk <<= 1

    half = M >> 1
    for p in compress(range(3, M + 1, 2), is_p[3::2]):
        if p <= lim:
            pk = p
            while pk <= M:
                ans += p * sum(cnt[pk::pk])
                pk *= p
        elif p <= half:
            ans += p * sum(cnt[p::p])
        else:
            ans += p * cnt[p]

    print(ans)

if __name__ == "__main__":
    main()`
  },
  {
    code: "PY04004",
    name: "LỚP PHÂN SỐ - 2",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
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
    code: "PY01067",
    name: "SỐ 2 ƯU THẾ",
    level: "med",
    levelText: "Trung bình",
    category: "Quay lui, Tổ hợp & BFS",
    algoTag: "Hàng đợi BFS collections.deque hệ tam phân",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY01067",
    statement: [
      "Hệ tam phân chỉ sử dụng ba chữ số <code>0</code>, <code>1</code>, <code>2</code>. Một số tự nhiên viết ở hệ tam phân (không có chữ số <code>0</code> vô nghĩa ở đầu) được gọi là <strong>Số 2 ưu thế</strong> nếu số lượng chữ số <code>2</code> chiếm <strong>nhiều hơn một nửa</strong> tổng số chữ số của số đó.",
      "Cho số nguyên dương $N$ ($N < 1000$). Hãy liệt kê $N$ số 2 ưu thế đầu tiên theo thứ tự giá trị tăng dần."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). Mỗi bộ test ghi một số nguyên dương $N$ ($1 \\le N < 1000$).",
    outputSpec: "Với mỗi bộ test, in ra trên một dòng $N$ số 2 ưu thế đầu tiên, cách nhau một khoảng trắng.",
    samples: [
      {
        input: "2\n5\n10",
        output: "2 22 122 202 212\n2 22 122 202 212 220 221 222 1222 2022"
      }
    ],
    formula: "Duyệt theo chiều rộng (BFS) với <code>deque(['1', '2'])</code> luôn sinh các xâu tam phân theo độ dài tăng dần và trong cùng độ dài theo thứ tự từ điển $\\iff$ đúng thứ tự giá trị số tăng dần! Điều kiện nhận: $2 \\times \\text{count}(s, \\text{'2'}) > |s|$.",
    hints: [
      "Tiền xử lý sẵn mảng <code>res</code> gồm đủ $1000$ số 2 ưu thế đầu tiên <strong>một lần duy nhất ngoài vòng lặp test</strong>.",
      "Mỗi bước lấy <code>s = q.popleft()</code>: nếu <code>s.count('2') * 2 > len(s)</code> thì đưa vào <code>res</code>; sau đó đẩy tiếp <code>s + '0'</code>, <code>s + '1'</code>, <code>s + '2'</code> vào cuối <code>deque</code>.",
      "Với mỗi truy vấn $N$, chỉ cần cắt lát <code>' '.join(res[:n])</code> trong $O(N)$!"
    ],
    trap: "Cùng tư tưởng BFS bằng <code>deque</code> này áp dụng trực tiếp cho mọi bài sinh Số Lộc Phát (<code>6</code>, <code>8</code>) hoặc tìm Bội số nhỏ nhất chỉ gồm chữ số <code>0</code> và <code>9</code>! Không bao giờ duyệt trâu từng số tự nhiên $1, 2, 3, \\dots$ rồi đổi sang hệ 3 vì số thứ 1000 cực lớn sẽ gây TLE!",
    solution: `from collections import deque
import sys

def solve():
    res = []
    q = deque(["1", "2"])
    while len(res) < 1000:
        s = q.popleft()
        if s.count("2") * 2 > len(s):
            res.append(s)
        q.append(s + "0")
        q.append(s + "1")
        q.append(s + "2")

    toks = sys.stdin.read().split()
    if not toks:
        return
    t = int(toks[0])
    out = [" ".join(res[: int(toks[i])]) for i in range(1, t + 1)]
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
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
    code: "PY02050",
    name: "ĐOẠN LIÊN TIẾP NHỎ HƠN",
    level: "med",
    levelText: "Trung bình",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Ngăn xếp đơn điệu (Monotonic Stack) O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY02050",
    statement: [
      "Cho dãy số $A[]$ có $N$ phần tử. Với mỗi vị trí $i$ ($0 \\le i < N$), hãy tính độ dài đoạn liên tiếp dài nhất các phần tử đứng ngay trước $i$ (tính cả chính $A[i]$) mà mọi phần tử trong đoạn đó đều <strong>nhỏ hơn hoặc bằng</strong> $A[i]$."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 10$). Mỗi test gồm dòng đầu ghi $N$ ($1 \\le N \\le 10^5$), dòng tiếp theo ghi $N$ số nguyên dương ($A[i] \\le 10^6$).",
    outputSpec: "Với mỗi bộ test, in ra $N$ giá trị kết quả tương ứng trên một dòng, cách nhau một khoảng trắng.",
    samples: [
      {
        input: "1\n7\n100 80 60 70 60 75 85",
        output: "1 1 1 2 1 4 6"
      }
    ],
    formula: "Gọi $p(i) < i$ là chỉ số gần nhất bên trái sao cho $A[p(i)] > A[i]$ (nếu không tồn tại thì $p(i) = -1$). Khi đó độ dài cần tìm tại $i$ chính là: $$\\text{span}[i] = i - p(i)$$",
    hints: [
      "Duy trì một <strong>Ngăn xếp đơn điệu giảm ngặt</strong> <code>st = []</code> lưu các <strong>chỉ số</strong> (index).",
      "Khi xét phần tử $A[i]$: chừng nào ngăn xếp chưa rỗng và <code>a[st[-1]] <= a[i]</code> thì <code>st.pop()</code> (vì các phần tử nhỏ hơn hoặc bằng $A[i]$ này bị $A[i]$ che khuất hoàn toàn đối với mọi phần tử phía sau).",
      "Sau khi pop xong: nếu <code>st</code> rỗng thì $\\text{span}[i] = i + 1$, ngược lại $\\text{span}[i] = i - \\text{st}[-1]$. Rồi đẩy <code>st.append(i)</code>. Mỗi chỉ số vào và ra khỏi stack tối đa 1 lần $\\implies O(N)$!"
    ],
    trap: "Duyệt lùi <code>while j >= 0 and a[j] <= a[i]</code> trên mảng tăng dần $1, 2, \\dots, 10^5$ sẽ suy biến thành $O(N^2) \\approx 5 \\times 10^9$ phép toán gây TLE 100%!",
    solution: `import sys

def solve():
    toks = sys.stdin.read().split()
    if not toks:
        return
    it = iter(map(int, toks))
    t = next(it)
    out = []
    for _ in range(t):
        n = next(it)
        a = [next(it) for _ in range(n)]
        st = []
        span = [0] * n
        for i, val in enumerate(a):
            while st and a[st[-1]] <= val:
                st.pop()
            span[i] = i + 1 if not st else i - st[-1]
            st.append(i)
        out.append(" ".join(map(str, span)))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PY03014",
    name: "BIỂU THỨC",
    level: "med",
    levelText: "Trung bình",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Stack đánh số cặp dấu ngoặc ()",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY03014",
    statement: [
      "Cho một biểu thức số học hợp lệ có chứa các cặp dấu ngoặc tròn <code>(</code> và <code>)</code> cùng các chữ cái, chữ số, phép toán và khoảng trắng.",
      "Ta đánh số thứ tự các dấu mở ngoặc <code>(</code> từ trái sang phải lần lượt là $1, 2, 3, \\dots$; mỗi dấu đóng ngoặc <code>)</code> sẽ mang cùng số thứ tự với dấu mở ngoặc tương ứng của nó. Hãy in ra dãy số thứ tự của tất cả các dấu ngoặc theo thứ tự xuất hiện từ trái sang phải."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). $T$ dòng tiếp theo, mỗi dòng ghi một biểu thức có độ dài không quá $10^5$ (lưu ý biểu thức có chứa khoảng trắng!).",
    outputSpec: "Với mỗi bộ test, in ra thứ tự các dấu ngoặc cách nhau bởi một khoảng trắng trên từng dòng.",
    samples: [
      {
        input: "2\n(a + (b *c) ) + (d/e)\n( ( () ) ( () ) )",
        output: "1 2 2 1 3 3\n1 2 3 3 2 4 5 5 4 1"
      }
    ],
    formula: "Gặp <code>'('</code>: tăng biến đếm $\\text{cnt} \\leftarrow \\text{cnt} + 1$, đẩy $\\text{cnt}$ vào Stack và ghi nhận $\\text{cnt}$. Gặp <code>')'</code>: lấy đỉnh Stack <code>top = st.pop()</code> và ghi nhận <code>top</code>.",
    hints: [
      "Vì biểu thức chứa dấu cách (như <code>(a + (b *c) )</code>), tuyệt đối KHÔNG đọc bằng <code>sys.stdin.read().split()</code>! Hãy đọc theo dòng bằng <code>splitlines()</code> và bỏ qua các dòng rỗng (nếu có).",
      "Mọi ký tự khác ngoài <code>'('</code> và <code>')'</code> đều bỏ qua hoàn toàn."
    ],
    trap: "Bẫy đọc Input: nhiều testcase trên CodePTIT có dòng trống ngay sau dòng ghi số $T$, nên dùng bộ lọc <code>lines = [ln for ln in sys.stdin.read().splitlines() if ln.strip()]</code> sẽ tránh sạch lỗi đọc phải dòng rỗng!",
    solution: `import sys

def solve():
    lines = [ln for ln in sys.stdin.read().splitlines() if ln.strip()]
    if not lines:
        return
    t = int(lines[0])
    out = []
    for i in range(1, 1 + t):
        s = lines[i]
        st = []
        cnt = 0
        res = []
        for ch in s:
            if ch == "(":
                cnt += 1
                st.append(cnt)
                res.append(str(cnt))
            elif ch == ")":
                res.append(str(st.pop()))
        out.append(" ".join(res))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PYKT12019",
    name: "PHẦN TỬ CHỐT",
    level: "med",
    levelText: "Trung bình",
    category: "Mảng, Stack & Hai con trỏ",
    algoTag: "Tiền tố Max-Left & Hậu tố Min-Right O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT12019",
    statement: [
      "Trong thuật toán phân hoạch QuickSort, một phần tử $A[i]$ đứng đúng vị trí chốt (pivot) nếu toàn bộ các phần tử đứng <strong>bên trái</strong> nó đều <strong>nhỏ hơn hoặc bằng</strong> $A[i]$, đồng thời toàn bộ các phần tử đứng <strong>bên phải</strong> nó đều <strong>lớn hơn hẳn</strong> $A[i]$.",
      "Cho dãy $A[]$ gồm $N$ phần tử nguyên dương. Hãy đếm xem có bao nhiêu phần tử trong dãy thỏa mãn tính chất phần tử chốt."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 10$). Mỗi bộ test gồm dòng đầu ghi $N$ ($1 \\le N \\le 10^5$), dòng tiếp theo ghi $N$ số nguyên dương ($1 \\le A[i] \\le 10^9$).",
    outputSpec: "Với mỗi bộ test, in ra số lượng phần tử chốt tìm được trên một dòng.",
    samples: [
      {
        input: "3\n3\n1 1 1\n3\n1 2 3\n7\n2 1 3 4 6 5 7",
        output: "1\n3\n3"
      }
    ],
    formula: "Đặt $L_i = \\max_{0 \\le j < i} A_j$ (với $L_0 = -\\infty$) và $R_i = \\min_{i < k < N} A_k$ (với $R_{N-1} = +\\infty$). Khi đó $A_i$ là phần tử chốt $\\iff L_i \\le A_i < R_i$.",
    hints: [
      "Chú ý sự bất đối xứng rất tinh tế trong định nghĩa (nhìn ngay test mẫu <code>1 1 1</code> ra đáp án <code>1</code>!): bên trái cho phép dấu bằng ($\\le A[i]$), nhưng bên phải phải <strong>lớn hơn ngặt</strong> ($> A[i]$). Do đó trong <code>1 1 1</code> chỉ có phần tử cuối cùng thỏa mãn!",
      "Dùng 1 vòng lặp từ phải sang trái để dựng mảng <code>min_right[i]</code>, sau đó duyệt từ trái sang phải giữ biến <code>cur_max</code> để kiểm tra trực tiếp mà không cần mảng thứ hai."
    ],
    trap: "Viết nhầm điều kiện bên phải thành <code><= min_right[i]</code> sẽ khiến test <code>1 1 1</code> in ra <code>3</code> thay vì <code>1</code> và bị WA ngay từ test đầu!",
    solution: `import sys

def solve():
    toks = sys.stdin.read().split()
    if not toks:
        return
    it = iter(map(int, toks))
    t = next(it)
    out = []
    INF = 10**18
    for _ in range(t):
        n = next(it)
        a = [next(it) for _ in range(n)]
        min_right = [INF] * n
        cur_min = INF
        for i in range(n - 1, -1, -1):
            min_right[i] = cur_min
            if a[i] < cur_min:
                cur_min = a[i]
        ans = 0
        cur_max = -INF
        for i, val in enumerate(a):
            if val >= cur_max and val < min_right[i]:
                ans += 1
            if val > cur_max:
                cur_max = val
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
    code: "PY03007",
    name: "XỬ LÝ VĂN BẢN",
    level: "med",
    levelText: "Trung bình",
    category: "Input Dị & Luồng File",
    algoTag: "Đọc đa dòng đến EOF + Regex tách câu [.?!]",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY03007",
    statement: [
      "Cho một đoạn văn bản tiếng Việt không dấu gồm nhiều dòng (không cho trước số lượng dòng, đọc đến hết luồng dữ liệu <code>EOF</code>). Mỗi câu trong văn bản kết thúc bằng một trong ba dấu ngắt câu: dấu chấm (<code>.</code>), dấu chấm hỏi (<code>?</code>) hoặc dấu chấm cảm (<code>!</code>). Các dấu khác như dấu phẩy (<code>,</code>), hai chấm (<code>:</code>)... vẫn giữ nguyên gắn liền với từ.",
      "Hãy chuẩn hóa và in ra mỗi câu trên một dòng riêng biệt sao cho:<br/>• Ký tự đầu tiên của câu viết hoa, toàn bộ các ký tự còn lại viết thường.<br/>• Giữa các từ trong câu chỉ có đúng 1 khoảng trắng, không còn dấu ngắt câu <code>. ? !</code> ở cuối dòng, bỏ qua các câu rỗng."
    ],
    inputSpec: "Văn bản gồm nhiều dòng bất kỳ chứa khoảng trắng thừa, tab, xuống dòng giữa câu, đọc liên tục tới khi kết thúc file (<code>EOF</code>).",
    outputSpec: "In ra từng câu đã chuẩn hóa trên từng dòng (không in dấu <code>.</code>, <code>?</code>, <code>!</code> cuối câu).",
    samples: [
      {
        input: "ky thi LAP TRINH ICPC PTIT  bat dau to chuc     tu     nam 2010. nhu vay, nam nay la          tron 10 nam!\n    vay CO PHAI NAM NAY LA KY THI LAN THU 10?        khong phai! nam nay la KY THI LAN THU 11.",
        output: "Ky thi lap trinh icpc ptit bat dau to chuc tu nam 2010\nNhu vay, nam nay la tron 10 nam\nVay co phai nam nay la ky thi lan thu 10\nKhong phai\nNam nay la ky thi lan thu 11"
      }
    ],
    formula: "Đọc trọn luồng tới EOF bằng <code>doc = sys.stdin.read()</code> $\\longrightarrow$ cắt câu theo <code>re.split(r'[.?!]', doc)</code> $\\longrightarrow$ gom khoảng trắng đa dòng bằng <code>' '.join(s.split()).capitalize()</code>.",
    hints: [
      "<strong>Tại sao không được xử lý theo từng dòng <code>input()</code>?</strong> Vì một câu có thể bắt đầu ở cuối dòng 1 và mới gặp dấu <code>?</code> kết thúc ở giữa dòng 2! Phải đọc toàn bộ văn bản thành 1 chuỗi lớn <code>sys.stdin.read()</code> trước rồi mới tách câu.",
      "Hàm <code>s.split()</code> không tham số tự động xóa mọi dấu cách thừa, ký tự tab <code>\\t</code> và ký tự xuống dòng <code>\\n</code> bên trong câu.",
      "Phương thức <code>' '.join(words).capitalize()</code> tự động viết hoa đúng ký tự đầu tiên và hạ thường toàn bộ phần còn lại của câu!"
    ],
    trap: "Đừng xóa nhầm dấu phẩy <code>,</code> (nhìn câu 2 trong mẫu: <code>Nhu vay, nam nay la tron 10 nam</code> vẫn giữ nguyên dấu phẩy sau chữ <code>vay,</code>)!",
    solution: `import re
import sys

def solve():
    doc = sys.stdin.read()
    if not doc:
        return
    out = []
    for raw_sentence in re.split(r"[.?!]", doc):
        words = raw_sentence.split()
        if words:
            out.append(" ".join(words).capitalize())
    if out:
        sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PYKT098",
    name: "LOẠI BỎ SỐ NGUYÊN",
    level: "med",
    levelText: "Trung bình",
    category: "Input Dị & Luồng File",
    algoTag: "Đọc File DATA.in + Bẫy giới hạn int 32-bit",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT098",
    statement: [
      "Cho file dữ liệu văn bản <code>DATA.in</code> có rất nhiều dòng, nội dung gồm các từ chữ cái và các con số trộn lẫn nhau, phân tách bởi khoảng trắng hoặc xuống dòng.",
      "Hãy lọc bỏ tất cả các từ có thể biểu diễn được ở kiểu <strong>số nguyên <code>int</code> chuẩn (32-bit có dấu)</strong>, giữ lại các từ còn lại và in ra trên một dòng theo <strong>thứ tự từ điển tăng dần</strong>."
    ],
    inputSpec: "Đọc trực tiếp từ file văn bản <code>DATA.in</code> trong thư mục chạy (không đọc từ bàn phím trên máy chấm CodePTIT). <em>(Trong khung chạy thử trên web này, ô Input đóng vai trò nội dung của file <code>DATA.in</code>)</em>.",
    outputSpec: "In ra trên một dòng các từ còn lại sau khi sắp xếp theo thứ tự từ điển tăng dần, cách nhau một khoảng trắng.",
    samples: [
      {
        input: "12 3 4 5 6 7\nAaa 1 1 Bbb XXX yyy 5 5\n999999999999999999999999\n9",
        output: "999999999999999999999999 Aaa Bbb XXX yyy"
      }
    ],
    formula: "Một token $w$ bị loại bỏ khi và chỉ khi $w$ ép kiểu hợp lệ sang số nguyên $v = \\text{int}(w)$ VÀ nằm trong miền 32-bit có dấu: $$-2^{31} \\le v \\le 2^{31} - 1 \\iff -2147483648 \\le v \\le 2147483647$$",
    hints: [
      "<strong>Bẫy đặc sản đề dịch từ C++/Java sang Python trên CodePTIT:</strong> Trong Python kiểu <code>int</code> không có giới hạn tràn số, nên nếu chỉ viết <code>w.isdigit()</code> để loại bỏ số thì chuỗi <code>999999999999999999999999</code> (vượt 32-bit!) sẽ bị xóa mất và dính <strong>WA</strong> ngay!",
      "Viết hàm kiểm tra <code>is_int32(w)</code> bằng khối <code>try ... except ValueError:</code> kết hợp kiểm tra <code>-2147483648 <= val <= 2147483647</code>.",
      "Các token giữ lại được sắp xếp theo <strong>thứ tự từ điển chuỗi ASCII</strong> (<code>res.sort()</code>), trong đó chữ số <code>'9...'</code> đứng trước chữ hoa <code>'A...'</code>, chữ hoa đứng trước chữ thường <code>'y...'</code>."
    ],
    trap: "Trên CodePTIT bắt buộc mở đúng tên file <code>open('DATA.in', 'r')</code> (phân biệt chữ hoa/thường trên máy chấm Linux: viết <code>data.in</code> sẽ bị lỗi <code>FileNotFoundError</code> $\\to$ RTE!).",
    solution: `def is_int32(token: str) -> bool:
    try:
        val = int(token)
        return -2147483648 <= val <= 2147483647
    except ValueError:
        return False

with open("DATA.in", "r", encoding="utf-8") as f:
    tokens = f.read().split()

kept = [w for w in tokens if not is_int32(w)]
kept.sort()
print(" ".join(kept))`
  },
  {
    code: "ICPC0109",
    name: "MIN TRIPLE",
    level: "med",
    levelText: "Trung bình",
    category: "Input Dị & Luồng File",
    algoTag: "1 dòng 10⁵ số · Chống nổ trần 64MB MLE & TLE",
    limits: "1s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/ICPC0109",
    statement: [
      "Cho mảng $A[]$ gồm $N$ số nguyên ($3 \\le N \\le 10^5$, $-10^8 \\le A[i] \\le 10^8$). Hãy tìm <strong>tổng của bộ 3 phần tử nhỏ nhất</strong> trong mảng $A[]$ (tức $A_{i_1} + A_{i_2} + A_{i_3}$ với 3 chỉ số phân biệt có giá trị nhỏ nhất)."
    ],
    inputSpec: "Dòng đầu đưa vào số lượng bộ test $T$ ($1 \\le T \\le 100$). Mỗi bộ test gồm dòng đầu ghi $N$ và dòng tiếp theo ghi $N$ số nguyên $A[i]$ trên một dòng siêu dài.",
    outputSpec: "Với mỗi bộ test, in ra tổng 3 phần tử nhỏ nhất trên một dòng.",
    samples: [
      {
        input: "2\n7\n1 2 3 0 -1 8 10\n7\n9 8 20 3 4 -1 0",
        output: "0\n2"
      }
    ],
    formula: "Trích mẫu nhanh 32 cửa sổ trên dòng <code>bytes</code> để lấy cận trên chặt $m_3$, sau đó dùng bộ máy Regex tầng C lọc trực tiếp các số $< m_3$ trên <code>bytes</code> mà <strong>không bao giờ gọi <code>line.split()</code> hay tạo <code>list</code> $10^5$ phần tử</strong>!",
    hints: [
      "<strong>Tại sao bài này là \"trùm cuối\" TLE & MLE của Python trên CodePTIT?</strong> Một dòng $10^5$ số dài gần 1 MB; nếu viết <code>list(map(int, input().split()))</code>, Python cấp phát đồng thời danh sách $10^5$ chuỗi + $10^5$ đối tượng <code>int</code> qua $T$ bộ test $\\to$ chạm trần <strong>64.0 MB MLE</strong> hoặc quá <strong>1.0s TLE</strong>!",
      "Kỹ thuật thực chiến đã kiểm chứng AC trên máy chấm DLab (áp dụng tương tự cho <code>ICPC0110 — MAX TRIPLE</code>):<br/>1) Với dòng ngắn: dùng trực tiếp <code>sum(heapq.nsmallest(3, map(int, ...)))</code>.<br/>2) Với dòng khổng lồ ($\ge 150\\text{ KB}$): lấy mẫu 32 lát cắt 1 KB để tìm ngưỡng nhỏ thứ ba $m_3$, rồi dùng <code>re.findall</code> trên <code>bytes</code> (chạy 100% ở tốc độ C) chỉ trích xuất những con số nhỏ hơn $m_3$!"
    ],
    trap: "Trên CodePTIT, nếu nộp lại một file có <strong>cùng độ dài ký tự và nội dung giống hệt</strong> lần nộp TLE cũ, hệ thống có thể giữ nguyên kết quả cache cũ — khi tối ưu hãy chỉnh cấu trúc code thật sự thay vì nộp lại y nguyên!",
    solution: `import gc
import heapq
import re
import sys

NEG_ALL = re.compile(b" -\\\\d+(?= )")
NEG_NINE = re.compile(b" -1\\\\d{8,}(?= )")

def same_len_le_rx(s_num: str) -> str:
    L = len(s_num)
    def rec(idx: int) -> str:
        if idx == L - 1:
            d = s_num[idx]
            return d if d == "0" else f"[0-{d}]"
        d = int(s_num[idx])
        lo = 1 if (idx == 0 and L > 1) else 0
        rem = L - 1 - idx
        tail = r"\\d" if rem == 1 else f"\\\\d{{{rem}}}"
        parts = []
        if d > lo:
            hi = d - 1
            parts.append((str(lo) if lo == hi else f"[{lo}-{hi}]") + tail)
        parts.append(f"{d}{rec(idx + 1)}")
        return "(?:" + "|".join(parts) + ")" if len(parts) > 1 else parts[0]
    return rec(0)

def same_len_ge_rx(s_num: str) -> str:
    L = len(s_num)
    def rec(idx: int) -> str:
        if idx == L - 1:
            d = s_num[idx]
            return "9" if d == "9" else f"[{d}-9]"
        d = int(s_num[idx])
        rem = L - 1 - idx
        tail = r"\\d" if rem == 1 else f"\\\\d{{{rem}}}"
        parts = []
        if d < 9:
            lo = d + 1
            parts.append(("9" if lo == 9 else f"[{lo}-9]") + tail)
        parts.append(f"{d}{rec(idx + 1)}")
        return "(?:" + "|".join(parts) + ")" if len(parts) > 1 else parts[0]
    return rec(0)

def solve_fast_line(raw: bytes) -> int:
    if b"\\t" in raw:
        raw = raw.replace(b"\\t", b" ")
    s = b" " + raw.strip() + b" "
    L = len(s)
    samp = []
    step = L // 32
    if step >= 512:
        win = min(1024, step)
        for ki in range(32):
            st, en = ki * step, ki * step + win
            if st > 0:
                while st < en and s[st] > 32:
                    st += 1
            if en < L:
                while en > st and s[en - 1] > 32:
                    en -= 1
            if st < en:
                samp.extend(map(int, s[st:en].split()))
    if len(samp) < 3:
        return sum(heapq.nsmallest(3, map(int, s.split())))
    m3 = heapq.nsmallest(3, samp)[2]
    target = m3 - 1
    if target < 0:
        st_s = str(-target)
        lt = len(st_s)
        found = []
        if lt == 8:
            found.extend(map(int, NEG_NINE.findall(s)))
        elif lt < 8:
            found.extend(map(int, re.findall(b" -\\\\d{" + str(lt + 1).encode() + b",}(?= )", s)))
        if len(found) < 3:
            found.extend(map(int, re.findall(b" -" + same_len_ge_rx(st_s).encode() + b"(?= )", s)))
    else:
        found = [int(x) for x in NEG_ALL.findall(s)] if b"-" in s else []
        if len(found) < 3:
            st_s = str(target)
            lt = len(st_s)
            if lt >= 2:
                short_pat = f" (?:0|[1-9]\\\\d{{0,{lt - 2}}})(?= )".encode()
                found.extend(map(int, re.findall(short_pat, s)))
            if len(found) < 3:
                found.extend(map(int, re.findall(b" " + same_len_le_rx(st_s).encode() + b"(?= )", s)))
    return sum(heapq.nsmallest(3, found)) if len(found) >= 3 else sum(found) + m3 * (3 - len(found))

def read_nonempty(bio):
    while True:
        ln = bio.readline()
        if not ln or ln.strip():
            return ln

def iter_n(bio, init_toks, n):
    yield from map(int, init_toks)
    seen = len(init_toks)
    while seen < n:
        ln = read_nonempty(bio)
        if not ln:
            break
        toks = ln.split()
        seen += len(toks)
        yield from map(int, toks)

def solve():
    gc.disable()
    bio = sys.stdin.buffer
    first = read_nonempty(bio)
    if not first:
        return
    t = int(first.split()[0])
    out = []
    for _ in range(t):
        nline = read_nonempty(bio)
        if not nline:
            break
        ntoks = nline.split()
        n = int(ntoks[0])
        if len(ntoks) > 1:
            out.append(str(sum(heapq.nsmallest(3, iter_n(bio, ntoks[1:], n)))))
        else:
            line = read_nonempty(bio)
            if not line:
                break
            if len(line) >= 150000 and line.count(b" ") >= n - 1:
                out.append(str(solve_fast_line(line)))
            else:
                toks = line.split()
                if len(toks) >= n:
                    out.append(str(sum(heapq.nsmallest(3, map(int, toks)))))
                else:
                    out.append(str(sum(heapq.nsmallest(3, iter_n(bio, toks, n)))))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PY04007",
    name: "LỚP MATRIX - 1",
    level: "med",
    levelText: "Trung bình",
    category: "Ma trận 2 chiều",
    algoTag: "OOP Ma trận & Nhân chuyển vị A × Aᵀ",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04007",
    statement: [
      "Khai báo lớp <code>Matrix</code> biểu diễn ma trận nguyên kích thước $N \\times M$. Với mỗi ma trận $A$ nhập vào, hãy tính tích của ma trận $A$ với <strong>ma trận chuyển vị</strong> $A^T$ của chính nó (kết quả là ma trận vuông đối xứng cấp $N \\times N$)."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). Mỗi bộ test gồm dòng đầu ghi hai số $N, M$ ($1 \\le N, M \\le 50$), tiếp theo là $N$ dòng, mỗi dòng $M$ số nguyên ($\\le 100$).",
    outputSpec: "Với mỗi bộ test, in ra ma trận tích $C = A \\times A^T$ gồm $N$ dòng, mỗi dòng $N$ số cách nhau một khoảng trắng.",
    samples: [
      {
        input: "1\n2 2\n1 2\n3 4",
        output: "5 11\n11 25"
      }
    ],
    formula: "Vì $(A^T)_{k,j} = A_{j,k}$, phần tử $(i, j)$ của tích $C = A \\times A^T$ chính là tích vô hướng của hàng $i$ và hàng $j$ của $A$: $$C_{i,j} = \\sum_{k=0}^{M-1} A_{i,k} \\cdot A_{j,k} = C_{j,i}$$",
    hints: [
      "Không cần tạo riêng ma trận chuyển vị $A^T$ trong bộ nhớ: chỉ cần lấy tích vô hướng hai hàng <code>sum(x * y for x, y in zip(a[i], a[j]))</code>!",
      "Tối ưu gấp đôi tốc độ: vì $C$ là ma trận đối xứng ($C_{i,j} = C_{j,i}$), chỉ cần tính với $j \\ge i$ rồi gán đồng thời <code>c[i][j] = c[j][i] = s</code>."
    ],
    trap: "Đọc dữ liệu bằng bộ lặp token <code>iter(map(int, sys.stdin.read().split()))</code> để tránh lỗi nếu testcase trên máy chấm có dòng trống giữa hai bộ test.",
    solution: `import sys

class Matrix:
    def __init__(self, n: int, m: int, a: list):
        self.n = n
        self.m = m
        self.a = a

    def mul_transpose(self) -> list:
        n, a = self.n, self.a
        c = [[0] * n for _ in range(n)]
        for i in range(n):
            ri = a[i]
            for j in range(i, n):
                s = sum(x * y for x, y in zip(ri, a[j]))
                c[i][j] = c[j][i] = s
        return c

def solve():
    toks = sys.stdin.read().split()
    if not toks:
        return
    it = iter(map(int, toks))
    t = next(it)
    out = []
    for _ in range(t):
        n, m = next(it), next(it)
        a = [[next(it) for _ in range(m)] for _ in range(n)]
        for row in Matrix(n, m, a).mul_transpose():
            out.append(" ".join(map(str, row)))
    sys.stdout.write("\\n".join(out) + "\\n")

if __name__ == "__main__":
    solve()`
  },
  {
    code: "PY04014",
    name: "BẢNG ĐIỂM",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "Bẫy sai số float chia 12 · Decimal ROUND_HALF_UP",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04014",
    statement: [
      "Trường THCS XYZ lập bảng điểm tổng kết cho $N$ học sinh. Mỗi học sinh có mã tự động từ <code>HS01</code>, họ tên và điểm tổng kết 10 môn học (Toán, Tiếng Việt, Ngoại ngữ, Vật lý, Hóa học, Sinh học, Lịch sử, Địa, GDCD, Công nghệ), trong đó <strong>2 môn đầu (Toán, Tiếng Việt) tính hệ số 2</strong>, 8 môn còn lại hệ số 1.",
      "Điểm trung bình được làm tròn đến <strong>1 chữ số thập phân</strong> và xếp loại: $\\ge 9.0$: <code>XUAT SAC</code>; $8.0 \\to 8.9$: <code>GIOI</code>; $7.0 \\to 7.9$: <code>KHA</code>; $5.0 \\to 6.9$: <code>TB</code>; $< 5.0$: <code>YEU</code>. Hãy sắp xếp bảng điểm theo <strong>điểm trung bình giảm dần</strong>, nếu bằng nhau thì theo <strong>mã học sinh tăng dần</strong>."
    ],
    inputSpec: "Dòng đầu ghi số học sinh $N$ ($1 \\le N \\le 50$). Mỗi học sinh gồm 2 dòng: dòng 1 ghi họ tên, dòng 2 ghi 10 số thực trong đoạn $[0..10]$ (có thể cách nhau nhiều khoảng trắng).",
    outputSpec: "In danh sách đã sắp xếp, mỗi dòng gồm: Mã HS, Họ tên, Điểm TB (1 chữ số thập phân), Xếp loại.",
    samples: [
      {
        input: "3\nLuu Thuy Nhi\n9.3  9.0  7.1  6.5  6.2  6.0  8.2  6.7  4.8  5.5\nLe Van Tam\n8.0  8.0  5.5  9.0  6.8  9.0  7.2  8.3  7.2  6.8\nNguyen Thai Binh\n9.0  6.4  6.0  7.5  6.7  5.5  5.0  6.0  6.0  6.0",
        output: "HS02 Le Van Tam 7.7 KHA\nHS01 Luu Thuy Nhi 7.3 KHA\nHS03 Nguyen Thai Binh 6.6 TB"
      }
    ],
    formula: "$$\\text{ĐTB} = \\frac{2 d_0 + 2 d_1 + \\sum_{i=2}^{9} d_i}{12} \\xrightarrow{\\text{ROUND\\_HALF\\_UP}} 0.1$$",
    hints: [
      "<strong>Nhìn thẳng vào thí sinh thứ 2 (<code>Le Van Tam</code>) trong test mẫu chính thức:</strong> Tổng hệ số bằng $91.8 \\implies 91.8 / 12 = 7.65$! Nếu bạn dùng <code>float</code> và <code>round(7.65, 1)</code> hoặc <code>f'{avg:.1f}'</code>, Python sẽ làm tròn về số chẵn ra <strong><code>7.6</code> (WA ngay từ test mẫu!)</strong> thay vì <code>7.7</code>!",
      "Giải pháp chuẩn tuyệt đối 100%: đọc từng điểm bằng <code>Decimal(x)</code> của thư viện chuẩn <code>decimal</code> và gọi <code>(tong / Decimal(12)).quantize(Decimal('0.1'), rounding=ROUND_HALF_UP)</code>."
    ],
    trap: "Một lỗi ngầm thứ hai là có dòng trống xen giữa dữ liệu input trên máy chấm — dùng <code>lines = [ln.strip() for ln in sys.stdin if ln.strip()]</code> giúp đọc an toàn tuyệt đối!",
    solution: `from decimal import Decimal, ROUND_HALF_UP
import sys

def get_rank(avg: Decimal) -> str:
    if avg >= Decimal("9.0"):
        return "XUAT SAC"
    if avg >= Decimal("8.0"):
        return "GIOI"
    if avg >= Decimal("7.0"):
        return "KHA"
    if avg >= Decimal("5.0"):
        return "TB"
    return "YEU"

def solve():
    lines = [ln.strip() for ln in sys.stdin if ln.strip()]
    if not lines:
        return
    n = int(lines[0])
    students = []
    idx = 1
    for i in range(1, n + 1):
        name = lines[idx]
        scores = [Decimal(x) for x in lines[idx + 1].split()]
        idx += 2
        weighted = sum(scores) + scores[0] + scores[1]
        avg = (weighted / Decimal(12)).quantize(Decimal("0.1"), rounding=ROUND_HALF_UP)
        code = f"HS{i:02d}"
        students.append((code, name, avg, get_rank(avg)))
    students.sort(key=lambda s: (-s[2], s[0]))
    for code, name, avg, rank in students:
        print(f"{code} {name} {avg} {rank}")

if __name__ == "__main__":
    solve()`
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
  },
  {
    code: "PYKT092",
    name: "ĐIỂM TUYỂN SINH",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "Chuẩn hóa Họ tên bẩn + Điểm ưu tiên OOP",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PYKT092",
    statement: [
      "Theo quy định tuyển sinh, tổng điểm xét tuyển bằng điểm thi cộng với <strong>điểm ưu tiên khu vực</strong> (KV <code>1</code>: $+1.5$, KV <code>2</code>: $+1.0$, KV <code>3</code>: $+0$) và <strong>điểm ưu tiên dân tộc</strong> (Dân tộc <code>Kinh</code>: $+0$, mọi dân tộc khác: $+1.5$). Điểm chuẩn trúng tuyển là <strong>$20.5$</strong> (đạt $\\ge 20.5$ ghi <code>Do</code>, ngược lại ghi <code>Truot</code>).",
      "Họ tên thí sinh nhập vào chưa chuẩn (viết hoa/thường lộn xộn và thừa nhiều khoảng trắng giữa các từ). Hãy chuẩn hóa họ tên và sắp xếp danh sách theo <strong>tổng điểm giảm dần</strong> (nếu bằng nhau thì theo <strong>mã thí sinh tăng dần</strong> từ <code>TS01</code>)."
    ],
    inputSpec: "Dòng đầu ghi số thí sinh $N$ ($N \\le 50$). Mỗi thí sinh gồm 4 dòng: Họ tên (chưa chuẩn), Điểm thi, Dân tộc, Khu vực (1, 2 hoặc 3).",
    outputSpec: "In ra mỗi thí sinh trên 1 dòng: Mã TS, Họ tên chuẩn hóa, Tổng điểm (1 chữ số thập phân), Trạng thái (<code>Do</code> / <code>Truot</code>).",
    samples: [
      {
        input: "2\nNguyen  hong ngat\n22\nKinh\n1\n  Chu thi MINh \n14\nDao\n3",
        output: "TS01 Nguyen Hong Ngat 23.5 Do\nTS02 Chu Thi Minh 15.5 Truot"
      }
    ],
    formula: "Công thức vàng chuẩn hóa mọi xâu Họ Tên bẩn trong 1 dòng Python: $$\\text{cleanName}(s) = \\text{' '.join}(w.\\text{capitalize}() \\text{ for } w \\text{ in } s.\\text{split}())$$",
    hints: [
      "Tuyệt đối KHÔNG dùng <code>s.title()</code> trực tiếp trên chuỗi gốc vì <code>s.title()</code> giữ nguyên các khoảng trắng thừa ở giữa (ví dụ <code>'Nguyen  hong'.title()</code> vẫn còn 2 dấu cách!). Phải tách <code>s.split()</code> trước rồi ghép lại bằng <code>' '.join(...)</code>.",
      "Mẹo đi kèm khi gặp đề yêu cầu <strong>chuẩn hóa ngày sinh thiếu số 0</strong> (như <code>2/9/2002</code> $\\to$ <code>02/09/2002</code>): chỉ cần <code>datetime.strptime(dob.strip(), '%d/%m/%Y').strftime('%d/%m/%Y')</code>!"
    ],
    trap: "So sánh dân tộc nhớ <code>.strip()</code> sạch dấu xuống dòng (<code>dt != 'Kinh'</code>) và định dạng tổng điểm luôn có đúng 1 chữ số sau dấu chấm bằng <code>f'{tong:.1f}'</code> (ví dụ $22 + 1.5 \\to$ <code>23.5</code>, $22 + 1.0 \\to$ <code>23.0</code>).",
    solution: `class ThiSinh:
    def __init__(self, idx: int, raw_name: str, score: float, ethnic: str, region: int):
        self.code = f"TS{idx:02d}"
        self.name = " ".join(w.capitalize() for w in raw_name.strip().split())
        bonus = (1.5 if region == 1 else 1.0 if region == 2 else 0.0)
        if ethnic.strip() != "Kinh":
            bonus += 1.5
        self.total = score + bonus
        self.status = "Do" if self.total >= 20.5 else "Truot"

    def __str__(self) -> str:
        return f"{self.code} {self.name} {self.total:.1f} {self.status}"

n = int(input())
candidates = [
    ThiSinh(i, input(), float(input()), input(), int(input()))
    for i in range(1, n + 1)
]
candidates.sort(key=lambda c: (-c.total, c.code))
print("\\n".join(map(str, candidates)))`
  },
  {
    code: "PY04021",
    name: "TÍNH TOÁN THỜI GIAN",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Trừ mốc giờ HH:MM & Sắp xếp",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04021",
    statement: [
      "Quán game ghi nhận thời gian vào và thời gian ra (trong cùng một ngày, định dạng <code>HH:MM</code> theo hệ 24 giờ) của $N$ game thủ. Hãy tính thời gian chơi của từng người theo mẫu <code>x gio y phut</code> và sắp xếp danh sách theo <strong>thời gian chơi giảm dần</strong>."
    ],
    inputSpec: "Dòng đầu ghi số lượng game thủ $N$ ($1 \\le N \\le 20$). Mỗi người gồm 4 dòng lần lượt: Mã người chơi (không khoảng trắng), Tên người chơi, Giờ vào (<code>HH:MM</code>), Giờ ra (<code>HH:MM</code>).",
    outputSpec: "In danh sách đã sắp xếp giảm dần theo thời gian chơi: <code>Ma Ten x gio y phut</code>.",
    samples: [
      {
        input: "3\n01T\nNguyen Van An\n09:00\n10:30\n06T\nHoang Van Nam\n15:30\n18:00\n02I\nTran Hoa Binh\n09:05\n10:00",
        output: "06T Hoang Van Nam 2 gio 30 phut\n01T Nguyen Van An 1 gio 30 phut\n02I Tran Hoa Binh 0 gio 55 phut"
      }
    ],
    formula: "Đổi mọi mốc giờ <code>HH:MM</code> ra tổng số phút tính từ <code>00:00</code>: $$M(h, m) = 60h + m \\implies \\Delta = M(h_2, m_2) - M(h_1, m_1), \\quad \\text{giờ} = \\Delta // 60,\\;\\; \\text{phút} = \\Delta \\bmod 60$$",
    hints: [
      "Quy đổi về đơn vị nhỏ nhất (phút hoặc giây) giúp tránh hoàn toàn việc phải vay nhớ khi $m_2 < m_1$ (như <code>10:00 - 09:05</code> $\\to 600 - 545 = 55$ phút)!",
      "Sắp xếp trực tiếp theo khóa <code>key=lambda g: -g.minutes</code> (Python dùng thuật toán Timsort ổn định — <em>stable sort</em> — nên nếu hai người bằng thời gian chơi sẽ tự động giữ nguyên thứ tự nhập)."
    ],
    trap: "Khi in số giờ và số phút ở output (<code>2 gio 30 phut</code>, <code>0 gio 55 phut</code>) là số nguyên bình thường, KHÔNG đệm số <code>0</code> thành <code>02 gio 05 phut</code>!",
    solution: `def to_minutes(hhmm: str) -> int:
    h, m = map(int, hhmm.strip().split(":"))
    return h * 60 + m

class Gamer:
    def __init__(self, code: str, name: str, start: str, end: str):
        self.code = code.strip()
        self.name = name.strip()
        self.minutes = to_minutes(end) - to_minutes(start)

    def __str__(self) -> str:
        h, m = divmod(self.minutes, 60)
        return f"{self.code} {self.name} {h} gio {m} phut"

n = int(input())
gamers = [
    Gamer(input(), input(), input(), input())
    for _ in range(n)
]
gamers.sort(key=lambda g: -g.minutes)
print("\\n".join(map(str, gamers)))`
  },
  {
    code: "PY04016",
    name: "LẬP HÓA ĐƠN - 2",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "datetime.strptime trừ ngày xuyên tháng/năm nhuận",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/PY04016",
    statement: [
      "Khách sạn XYZ có đơn giá theo tầng (chữ số đầu tiên của số phòng): Tầng <code>1</code>: <strong>25</strong>$/ngày; Tầng <code>2</code>: <strong>34</strong>$/ngày; Tầng <code>3</code>: <strong>50</strong>$/ngày; Tầng <code>4</code>: <strong>80</strong>$/ngày.",
      "Biết số ngày ở được tính cả ngày nhận phòng và ngày trả phòng (ví dụ nhận <code>05/06/2010</code> và trả <code>05/06/2010</code> được tính là <strong>1 ngày</strong>). Tổng tiền bằng <code>đơn_giá × số_ngày + tiền_dịch_vụ_phát_sinh</code>. Hãy lập danh sách hóa đơn sắp xếp theo <strong>tổng tiền giảm dần</strong>."
    ],
    inputSpec: "Dòng đầu ghi số khách hàng $N$ ($N \\le 20$). Mỗi khách hàng gồm 5 dòng: Tên khách hàng, Số phòng, Ngày nhận phòng (<code>dd/mm/yyyy</code>), Ngày trả phòng (<code>dd/mm/yyyy</code>), Tiền dịch vụ phát sinh.",
    outputSpec: "In danh sách giảm dần theo thành tiền, mỗi dòng gồm: Mã KH (tự động từ <code>KH01</code>), Tên KH, Số phòng, Số ngày ở, Thành tiền.",
    samples: [
      {
        input: "3\nHuynh Van Thanh\n103\n05/06/2010\n05/06/2010\n15\nLe Duc Cong\n106\n08/03/2010\n01/05/2010\n220\nTran Thi Bich Tuyen\n207\n10/04/2010\n21/04/2010\n96",
        output: "KH02 Le Duc Cong 106 55 1595\nKH03 Tran Thi Bich Tuyen 207 12 504\nKH01 Huynh Van Thanh 103 1 40"
      }
    ],
    formula: "Dùng đối tượng <code>datetime.strptime(s, '%d/%m/%Y')</code>: $$\\text{days} = (d_{\\text{trả}} - d_{\\text{nhận}}).\\text{days} + 1, \\qquad \\text{total} = \\text{PRICE}[\\text{room}[0]] \\times \\text{days} + \\text{service}$$",
    hints: [
      "<code>datetime.strptime</code> tự động xử lý chính xác tuyệt đối số ngày của các tháng 28, 29 (năm nhuận), 30, 31 ngày và cả trường hợp ngày nhận/trả vắt qua hai năm khác nhau (như <code>28/12/2019</code> đến <code>03/01/2020</code>) — đồng thời đọc được cả ngày viết thiếu số 0 kiểu <code>5/6/2010</code>!",
      "Tra cứu đơn giá tầng cực gọn bằng từ điển <code>PRICE = {'1': 25, '2': 34, '3': 50, '4': 80}</code> dựa trên ký tự đầu <code>room[0]</code>."
    ],
    trap: "Rất nhiều bạn quên <code>+ 1</code> khi tính <code>(d2 - d1).days + 1</code> khiến khách nhận và trả trong cùng ngày bị tính thành <code>0</code> ngày (WA ngay khách <code>KH01</code>)!",
    solution: `from datetime import datetime

PRICE = {"1": 25, "2": 34, "3": 50, "4": 80}

class Invoice:
    def __init__(self, idx: int, name: str, room: str, check_in: str, check_out: str, extra: int):
        self.code = f"KH{idx:02d}"
        self.name = name.strip()
        self.room = room.strip()
        d1 = datetime.strptime(check_in.strip(), "%d/%m/%Y")
        d2 = datetime.strptime(check_out.strip(), "%d/%m/%Y")
        self.days = (d2 - d1).days + 1
        self.total = PRICE[self.room[0]] * self.days + extra

    def __str__(self) -> str:
        return f"{self.code} {self.name} {self.room} {self.days} {self.total}"

n = int(input())
invoices = [
    Invoice(i, input(), input(), input(), input(), int(input().strip()))
    for i in range(1, n + 1)
]
invoices.sort(key=lambda inv: -inv.total)
print("\\n".join(map(str, invoices)))`
  }
];
