window.EBOOK_CHAPTERS = [
  {
    id: "chapter-1",
    num: "Chương 1",
    shortTitle: "1. Nhập/Xuất, Biến & Kiểu Số",
    title: "Làm Quen Python, Nhập/Xuất Chuẩn & Sức Mạnh Số Nguyên Lớn",
    lead: "Nắm vững cú pháp tối giản của Python 3, cách đọc/ghi dữ liệu đúng định dạng bài thi và tận dụng vũ khí độc quyền Big Integer không bao giờ tràn số.",
    sections: [
      {
        heading: "1.1. Tư duy cú pháp Python cho người mới bắt đầu",
        html: `
          <p>Nếu bạn chưa từng học lập trình hoặc mới chuyển từ C/C++/Java sang, Python có 3 đặc điểm cốt lõi giúp tốc độ viết code nhanh gấp 3–4 lần:</p>
          <ul>
            <li><strong>Không cần khai báo kiểu dữ liệu trước</strong>: Biến tự động nhận kiểu khi gán giá trị (<code>x = 10</code> là số nguyên, <code>s = "PTIT"</code> là chuỗi).</li>
            <li><strong>Không dùng dấu <code>;</code> hay ngoặc nhọn <code>{ }</code></strong>: Python dùng dấu hai chấm <code>:</code> và <strong>thụt lề 4 dấu cách (spaces)</strong> để phân biệt khối lệnh.</li>
            <li><strong>Số nguyên <code>int</code> không giới hạn kích thước (Arbitrary-Precision BigInt)</strong>: Trong C++ kiểu <code>long long</code> chỉ chứa tối đa khoảng $9 \\times 10^{18}$ (19 chữ số), còn Python tính toán chính xác các số dài hàng trăm hay hàng nghìn chữ số (như $10^{250}$ ở bài <code>PY01076</code>) một cách tự nhiên!</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">💡 Quy tắc vàng về thụt lề</div>
            Luôn thống nhất dùng <strong>4 dấu cách (Spaces)</strong> thay vì trộn lẫn phím Tab và Space để tránh lỗi <code>IndentationError</code> khi nộp bài.
          </div>
        `
      },
      {
        heading: "1.2. Các phép toán số học & 3 điểm khác biệt sống còn",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Toán tử / Hàm</th>
                  <th>Ý nghĩa</th>
                  <th>Ví dụ & Kết quả</th>
                  <th>Lưu ý thực chiến trên CodePTIT</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>a + b</code>, <code>a - b</code>, <code>a * b</code></td>
                  <td>Cộng, trừ, nhân</td>
                  <td><code>10**30 * 9</code> → chính xác tuyệt đối</td>
                  <td>Không lo tràn số nguyên (overflow).</td>
                </tr>
                <tr>
                  <td><code>a / b</code></td>
                  <td>Chia số thực (<code>float</code>)</td>
                  <td><code>7 / 2</code> → <code>3.5</code>; <code>6 / 2</code> → <code>3.0</code></td>
                  <td>Luôn trả về <code>float</code> (chỉ chính xác ~15–17 chữ số thập phân).</td>
                </tr>
                <tr>
                  <td><code>a // b</code></td>
                  <td>Chia lấy phần nguyên (Floor)</td>
                  <td><code>7 // 2</code> → <code>3</code>; <code>-7 // 2</code> → <code>-4</code></td>
                  <td><strong>Rất quan trọng</strong>: Dùng <code>//</code> khi làm việc với số nguyên lớn để không mất độ chính xác!</td>
                </tr>
                <tr>
                  <td><code>a % b</code></td>
                  <td>Chia lấy số dư</td>
                  <td><code>17 % 5</code> → <code>2</code>; <code>-3 % 5</code> → <code>2</code></td>
                  <td>Kết quả luôn cùng dấu với <code>b</code> (tiện lợi khi xử lý modulo số âm!).</td>
                </tr>
                <tr>
                  <td><code>divmod(a, b)</code></td>
                  <td>Lấy cả thương & dư</td>
                  <td><code>q, r = divmod(17, 5)</code> → <code>(3, 2)</code></td>
                  <td>Rất gọn khi tách chữ số hoặc đổi hệ cơ số.</td>
                </tr>
                <tr>
                  <td><code>pow(a, b, mod)</code></td>
                  <td>Lũy thừa nhanh có chia dư</td>
                  <td><code>pow(2, 10**18, 10**9 + 7)</code></td>
                  <td>Chạy trong $O(\\log b)$ bằng C — <strong>tuyệt đối không viết</strong> <code>(a ** b) % mod</code> khi <code>b</code> lớn!</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        code: {
          title: "Thử nghiệm phép toán số nguyên lớn & lũy thừa nhanh",
          stdin: "",
          snippet: `a = 123456789012345678901234567890
b = 9876543210
print("Thương nguyên:", a // b)
print("Số dư:", a % b)

MOD = 10**9 + 7
# Tính 3^(10^18) % (10^9 + 7) chỉ trong vài micro-giây!
print("Lũy thừa modulo:", pow(3, 10**18, MOD))`
        }
      },
      {
        heading: "1.3. Nhập dữ liệu (input) & Định dạng kết quả (f-string)",
        html: `
          <p>Hàm <code>input()</code> luôn đọc <strong>1 dòng văn bản</strong> và trả về kiểu chuỗi <code>str</code>. Tùy theo cấu trúc đề bài, ta dùng 4 mẫu đọc phổ biến nhất:</p>
          <ul>
            <li><strong>Một số nguyên trên 1 dòng</strong>: <code>n = int(input())</code></li>
            <li><strong>Hai hay nhiều số trên cùng 1 dòng</strong>: <code>a, b = map(int, input().split())</code></li>
            <li><strong>Một dãy số trên 1 dòng thành danh sách</strong>: <code>arr = list(map(int, input().split()))</code></li>
            <li><strong>Chuỗi ký tự sạch khoảng trắng thừa đầu/cuối</strong>: <code>s = input().strip()</code></li>
          </ul>
          <p>Khi in kết quả, <strong><code>f-string</code></strong> (<code>f"..."</code>) là cách hiện đại, nhanh và dễ đọc nhất để căn chỉnh chữ số thập phân hoặc chèn số 0 đứng đầu mã sinh viên/khách hàng:</p>
        `,
        code: {
          title: "Các mẫu nhập/xuất & f-string hay gặp nhất trên CodePTIT",
          stdin: "3 7.5\n1 2 3 4 5",
          snippet: `# Đọc 1 số nguyên và 1 số thực trên cùng dòng
stt, diem = input().split()
stt = int(stt)
diem = float(diem)

# Đọc mảng số nguyên ở dòng tiếp theo
arr = list(map(int, input().split()))

# f-string định dạng mã KH03, làm tròn 2 chữ số thập phân, phân tách hàng nghìn
ma_kh = f"KH{stt:02d}"
print(f"Mã: {ma_kh} | Điểm: {diem:.2f}")
print("In mảng cách nhau bởi dấu cách:", *arr)
print(f"Định dạng dấu phẩy hàng nghìn: {1234567890:,}")`
        }
      }
    ]
  },
  {
    id: "chapter-2",
    num: "Chương 2",
    shortTitle: "2. Rẽ Nhánh, Vòng Lặp & Đa Test",
    title: "Cấu Trúc Rẽ Nhánh, Vòng Lặp & Khuôn Mẫu Xử Lý T Bộ Test",
    lead: "Hiểu rõ cách điều khiển luồng chương trình, các kỹ thuật duyệt dãy thông minh trong Python và cách tổ chức vòng lặp cho bài toán có nhiều bộ test.",
    sections: [
      {
        heading: "2.1. Rẽ nhánh if / elif / else & Biểu thức điều kiện ngắn gọn",
        html: `
          <p>Python hỗ trợ viết bất đẳng thức kép tự nhiên y hệt toán học (ví dụ <code>10 &lt;= n &lt;= 99</code> hoặc <code>a == b == c</code>) và dùng từ khóa tiếng Anh rõ nghĩa: <code>and</code>, <code>or</code>, <code>not</code>.</p>
        `,
        code: {
          title: "So sánh bắc cầu & Toán tử 3 ngôi trong Python",
          stdin: "8.2",
          snippet: `dtb = float(input())

if dtb >= 8.0:
    xep_loai = "GIOI"
elif 6.5 <= dtb < 8.0:
    xep_loai = "KHA"
elif 5.0 <= dtb < 6.5:
    xep_loai = "TRUNG BINH"
else:
    xep_loai = "TRUOT"

# Toán tử 3 ngôi gọn trên 1 dòng
trang_thai = "DAT" if dtb >= 5.0 else "HOC LAI"
print(xep_loai, "-", trang_thai)`
        }
      },
      {
        heading: "2.2. Vòng lặp for, range, enumerate, zip và mệnh đề for...else",
        html: `
          <p>Hàm <code>range(start, stop, step)</code> sinh dãy số từ <code>start</code> tới <strong>sát trước <code>stop</code></strong> (không bao gồm <code>stop</code>):</p>
          <ul>
            <li><code>range(n)</code>: <code>0, 1, ..., n - 1</code> (lặp đúng <code>n</code> lần).</li>
            <li><code>range(1, n + 1)</code>: <code>1, 2, ..., n</code>.</li>
            <li><code>range(n - 1, -1, -1)</code>: duyệt ngược từ chỉ số cuối <code>n - 1</code> về <code>0</code>.</li>
            <li><code>enumerate(arr)</code>: lấy đồng thời cả <code>(chỉ_số, giá_trị)</code> mà không cần viết <code>arr[i]</code>.</li>
            <li><strong>Đặc sản <code>for ... else</code></strong>: Khối <code>else:</code> gắn với <code>for</code> chỉ chạy khi vòng lặp kết thúc trọn vẹn mà <strong>không gặp lệnh <code>break</code></strong> (cực tiện khi kiểm tra tính chất dãy!).</li>
          </ul>
        `,
        code: {
          title: "Duyệt mảng thanh lịch & Khuôn mẫu T bộ test chuẩn CodePTIT",
          stdin: "2\n12345\n13245",
          snippet: `# Bài toán: Kiểm tra số không giảm (chữ số đứng sau >= chữ số đứng trước)
t = int(input())
for _ in range(t):
    s = input().strip()
    for i in range(len(s) - 1):
        if s[i] > s[i + 1]:
            print("NO")
            break
    else:
        # Chỉ chạy vào đây nếu không hề bị break ở trên
        print("YES")`
        }
      }
    ]
  },
  {
    id: "chapter-3",
    num: "Chương 3",
    shortTitle: "3. Xâu Ký Tự & Hệ Cơ Số",
    title: "Xử Lý Xâu Ký Tự (str), Bảng Mã ASCII & Chuyển Đổi Hệ Cơ Số",
    lead: "Khoảng 35% bài tập nhập môn và trung bình trên CodePTIT xoay quanh xử lý chuỗi, số lớn dạng xâu, kiểm tra thuận nghịch và đổi hệ đếm.",
    sections: [
      {
        heading: "3.1. Cắt lát xâu (Slicing) & Tính bất biến (Immutability)",
        html: `
          <p>Trong Python, xâu <code>str</code> là <strong>bất biến (immutable)</strong> — bạn không thể gán trực tiếp <code>s[0] = 'A'</code>. Thay vào đó, hãy chuyển thành <code>list(s)</code> hoặc dùng phép cắt lát <code>s[start:stop:step]</code>:</p>
          <ul>
            <li><code>s[-1]</code>: ký tự cuối cùng; <code>s[-2:]</code>: 2 ký tự cuối (ví dụ kiểm tra số tận cùng <code>86</code> ở <code>PY01020</code>).</li>
            <li><code>s[::-1]</code>: <strong>đảo ngược toàn bộ xâu</strong> trong 1 thao tác C siêu nhanh! Kiểm tra xâu/số thuận nghịch chỉ cần <code>s == s[::-1]</code>.</li>
            <li><strong>Chuẩn hóa khoảng trắng & họ tên</strong>: <code>" ".join(s.split()).title()</code> tự động xóa mọi dấu cách thừa đầu, cuối, giữa các từ và viết hoa chữ cái đầu mỗi từ!</li>
          </ul>
        `,
        code: {
          title: "Các thao tác chuỗi thần tốc cho bài tập CodePTIT",
          stdin: "   nGuYeN   dUc   aNh  \n123454321",
          snippet: `raw_name = input()
num_str = input().strip()

clean_name = " ".join(raw_name.split()).title()
is_palin = (num_str == num_str[::-1])
digit_sum = sum(map(int, num_str))

print("Họ tên chuẩn hóa:", clean_name)
print("Thuận nghịch:", "YES" if is_palin else "NO")
print("Tổng chữ số:", digit_sum)`
        }
      },
      {
        heading: "3.2. Bảng mã ASCII (ord, chr) & Chuyển đổi mọi hệ cơ số (2 → 36)",
        html: `
          <p>Hai hàm đối nghịch <code>ord(ch)</code> (ký tự → mã số ASCII) và <code>chr(code)</code> (mã số → ký tự) là chìa khóa cho mọi bài mã hóa Caesar và đổi hệ cơ số:</p>
          <ul>
            <li><code>'0'..'9'</code> có mã <code>48..57</code>; <code>'A'..'Z'</code> có mã <code>65..90</code>; <code>'a'..'z'</code> có mã <code>97..122</code>.</li>
            <li><strong>Từ hệ cơ số $b$ ($2 \\le b \\le 36$) sang hệ 10</strong>: Python có sẵn <code>int(s, b)</code>! Ví dụ <code>int("1F", 16) == 31</code>, <code>int("1010", 2) == 10</code>.</li>
            <li><strong>Từ hệ 10 sang hệ 2, 8, 16</strong>: Dùng <code>bin(n)[2:]</code>, <code>oct(n)[2:]</code>, <code>hex(n)[2:].upper()</code>.</li>
            <li><strong>Từ hệ 10 sang hệ $b$ bất kỳ ($2 \\le b \\le 36$)</strong>: Chia liên tiếp lấy thương và dư bằng <code>n, r = divmod(n, b)</code> và tra bảng chữ số <code>DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"</code>.</li>
          </ul>
        `,
        code: {
          title: "Đổi cơ số hai chiều tổng quát (2 ≤ b ≤ 36)",
          stdin: "31 16",
          snippet: `DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ"

def to_base(n: int, b: int) -> str:
    if n == 0:
        return "0"
    out = []
    while n > 0:
        n, r = divmod(n, b)
        out.append(DIGITS[r])
    return "".join(reversed(out))

n, b = map(int, input().split())
converted = to_base(n, b)
print(f"{n} (hệ 10) -> {converted} (hệ {b})")
print(f"Đổi ngược về hệ 10: {int(converted, b)}")`
        }
      }
    ]
  },
  {
    id: "chapter-4",
    num: "Chương 4",
    shortTitle: "4. List, Tuple, Set & Dict",
    title: "Bộ Tứ Cấu Trúc Dữ Liệu Cốt Lõi & Độ Phức Tạp Thời Gian",
    lead: "Chọn đúng giữa list, set và dict chính là ranh giới quyết định giữa một bài chạy 0.08s AC hay bị quá thời gian TLE.",
    sections: [
      {
        heading: "4.1. So sánh nhanh 4 cấu trúc dữ liệu & Độ phức tạp Big-O",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cấu trúc</th>
                  <th>Đặc điểm</th>
                  <th>Thêm / Xóa</th>
                  <th>Tra cứu <code>x in ...</code></th>
                  <th>Khi nào dùng?</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>list</code> <code>[1, 2, 3]</code></td>
                  <td>Có thứ tự, thay đổi được, cho phép trùng</td>
                  <td>Cuối: $O(1)$<br/>Đầu/giữa: <strong>$O(N)$ (chậm!)</strong></td>
                  <td><strong>$O(N)$ (rất chậm nếu lặp!)</strong></td>
                  <td>Lưu dãy số, sắp xếp, làm Ngăn xếp (Stack: <code>append</code>/<code>pop</code>).</td>
                </tr>
                <tr>
                  <td><code>tuple</code> <code>(1, 2)</code></td>
                  <td>Có thứ tự, bất biến (hashable)</td>
                  <td>Không đổi được</td>
                  <td>$O(N)$</td>
                  <td>Tọa độ <code>(x, y)</code>, làm key của <code>dict</code>/<code>set</code>, khóa <code>sort</code>.</td>
                </tr>
                <tr>
                  <td><code>set</code> <code>{1, 2, 3}</code></td>
                  <td>Không trùng lặp, bảng băm</td>
                  <td>Trung bình <strong>$O(1)$</strong></td>
                  <td>Trung bình <strong>$O(1)$ (siêu tốc!)</strong></td>
                  <td>Loại bỏ phần tử trùng, kiểm tra tồn tại nhanh, giao/hợp tập hợp.</td>
                </tr>
                <tr>
                  <td><code>dict</code> <code>{"a": 1}</code></td>
                  <td>Ánh xạ <code>key: value</code>, giữ thứ tự chèn (Py3.7+)</td>
                  <td>Trung bình <strong>$O(1)$</strong></td>
                  <td>Trung bình <strong>$O(1)$</strong> theo key</td>
                  <td>Đếm tần suất xuất hiện, tra cứu danh mục (mã môn, khách hàng).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="callout warn">
            <div class="callout-title">⚠️ Hai lỗi kinh điển với List & Set</div>
            <ol>
              <li>Tập rỗng phải viết là <code>s = set()</code>, vì <code>{}</code> là <code>dict</code> rỗng!</li>
              <li>Khởi tạo ma trận 2 chiều $N \\times M$ <strong>bắt buộc viết</strong> <code>mat = [[0] * m for _ in range(n)]</code>. Tuyệt đối không viết <code>[[0] * m] * n</code> vì cả $n$ hàng sẽ trỏ chung vào 1 danh sách duy nhất!</li>
            </ol>
          </div>
        `,
        code: {
          title: "Sức mạnh của Set (giao/hợp/hiệu) & Dict đếm tần suất giữ thứ tự",
          stdin: "1 2 2 3 4 4 5\n3 4 5 6 7",
          snippet: `a = list(map(int, input().split()))
b = list(map(int, input().split()))

sa, sb = set(a), set(b)
print("Giao A ∩ B tăng dần:", *sorted(sa & sb))
print("Hiệu A \\ B tăng dần:", *sorted(sa - sb))
print("Hợp A ∪ B tăng dần :", *sorted(sa | sb))

# Đếm tần suất xuất hiện theo đúng thứ tự xuất hiện ban đầu trong a
freq = {}
for x in a:
    freq[x] = freq.get(x, 0) + 1
for val, cnt in freq.items():
    print(f"Số {val} xuất hiện {cnt} lần")`
        }
      }
    ]
  },
  {
    id: "chapter-5",
    num: "Chương 5",
    shortTitle: "5. Hàm, Đệ Quy & Custom Sort",
    title: "Hàm, Đệ Quy Có Nhớ & Nghệ Thuật Sắp Xếp Nhiều Tiêu Chí",
    lead: "Làm chủ kỹ thuật viết hàm sạch, đệ quy an toàn và sắp xếp theo mọi yêu cầu phức tạp chỉ bằng 1 dòng Tuple Key.",
    sections: [
      {
        heading: "5.1. Sắp xếp nhiều tiêu chí bằng Tuple Key (sort + lambda)",
        html: `
          <p>Thuật toán <strong>Timsort</strong> tích hợp trong Python (<code>list.sort()</code> và <code>sorted()</code>) chạy bằng C trong $O(N \\log N)$ và có <strong>tính ổn định (stable)</strong>: hai phần tử có cùng khóa sẽ giữ nguyên thứ tự đứng trước/sau như ban đầu.</p>
          <p>Khi đề bài yêu cầu: <em>"Sắp xếp theo điểm giảm dần, nếu bằng điểm thì số bài làm đúng giảm dần, nếu vẫn bằng thì họ tên theo thứ tự từ điển tăng dần"</em>, ta chỉ cần trả về một <code>tuple</code> các tiêu chí (dùng dấu trừ <code>-</code> cho tiêu chí số muốn giảm dần!):</p>
        `,
        code: {
          title: "Kỹ thuật Tuple Key giải gọn mọi bài Bảng Xếp Hạng",
          stdin: "3\nAn 85 12\nBinh 90 10\nAnh 85 12",
          snippet: `n = int(input())
students = []
for _ in range(n):
    name, score, solved = input().split()
    students.append((name, int(score), int(solved)))

# Điểm giảm dần (-x[1]), số bài giảm dần (-x[2]), tên từ điển tăng dần (x[0])
students.sort(key=lambda x: (-x[1], -x[2], x[0]))

for name, score, solved in students:
    print(name, score, solved)`
        }
      },
      {
        heading: "5.2. Đệ quy, giới hạn Stack & Quy hoạch động có nhớ (lru_cache)",
        html: `
          <p>Mặc định Python giới hạn độ sâu đệ quy ở <strong>1000 tầng</strong>. Với các bài DFS trên đồ thị hoặc cây có $N \\le 10^5$, hãy gọi <code>sys.setrecursionlimit(200000)</code> (hoặc viết khử đệ quy bằng <code>stack</code> để tiết kiệm RAM nhất).</p>
          <p>Khi hàm đệ quy tính lặp lại nhiều bài toán con trùng nhau, decorator <code>@functools.lru_cache(maxsize=None)</code> sẽ tự động lưu bảng nhớ (Memoization) chỉ với 1 dòng!</p>
        `,
        code: {
          title: "Đệ quy có nhớ @lru_cache tính tổ hợp / quy hoạch động",
          stdin: "50",
          snippet: `from functools import lru_cache

@lru_cache(maxsize=None)
def ways(n: int) -> int:
    # Số cách bước lên cầu thang n bậc (mỗi lần bước 1, 2 hoặc 3 bậc)
    if n < 0:
        return 0
    if n == 0:
        return 1
    return ways(n - 1) + ways(n - 2) + ways(n - 3)

n = int(input())
print(f"Số cách lên {n} bậc:", ways(n))`
        }
      }
    ]
  },
  {
    id: "chapter-6",
    num: "Chương 6",
    shortTitle: "6. Toán Học & Sàng Nguyên Tố",
    title: "Toán Học Thi Đấu: GCD, isqrt, Sàng Nguyên Tố & Đồng Dư",
    lead: "Tổng hợp toàn bộ công thức và thuật toán số học xuất hiện dày đặc nhất trong đề thi Python PTIT.",
    sections: [
      {
        heading: "6.1. Căn bậc hai nguyên math.isqrt, ƯCLN gcd & BCNN lcm",
        html: `
          <ul>
            <li><strong>ƯCLN & BCNN</strong>: <code>math.gcd(a, b)</code> chạy thuật toán Euclid bằng C trong $O(\\log(\\min(a,b)))$. Bội chung nhỏ nhất: $\\text{lcm}(a, b) = \\frac{a \\times b}{\\gcd(a, b)}$ (hoặc <code>math.lcm(a, b)</code> từ Python 3.9+).</li>
            <li><strong>Căn bậc hai nguyên chính xác tuyệt đối</strong>: Luôn dùng <strong><code>math.isqrt(n)</code></strong> thay vì <code>int(math.sqrt(n))</code>! Khi $n \\ge 10^{16}$, số thực <code>float</code> bị làm tròn sai dẫn đến kiểm tra số chính phương bị <strong>WA</strong>, trong khi <code>math.isqrt(n)</code> chính xác với số dài hàng nghìn chữ số!</li>
          </ul>
        `,
        code: {
          title: "Kiểm tra số chính phương & số nguyên tố O(√n) chuẩn xác",
          stdin: "9999999999999999800000000000000001\n9999999967",
          snippet: `import math

def is_square(n: int) -> bool:
    if n < 0:
        return False
    r = math.isqrt(n)
    return r * r == n

def is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    limit = math.isqrt(n)
    i = 5
    while i <= limit:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

sq_candidate = int(input())
p_candidate = int(input())
print("Chính phương:", is_square(sq_candidate))
print("Nguyên tố:", is_prime(p_candidate))`
        }
      },
      {
        heading: "6.2. Sàng Eratosthenes bằng bytearray siêu tốc & siêu tiết kiệm RAM",
        html: `
          <p>Khi cần kiểm tra nguyên tố nhiều lần trong phạm vi $M \\le 10^7$: thay vì dùng <code>[True] * (M + 1)</code> (mỗi phần tử trong <code>list</code> tốn 8 byte con trỏ → $10^7$ phần tử tốn ~80 MB dễ gây <strong>MLE</strong>!), hãy dùng <strong><code>bytearray([1]) * (M + 1)</code></strong> kết hợp gán lát cắt (slice assignment) bằng C: chỉ tốn <strong>10 MB RAM</strong> và chạy nhanh gấp 4 lần!</p>
        `,
        code: {
          title: "Sàng Eratosthenes bytearray gán slice tốc độ C",
          stdin: "100",
          snippet: `import math

def sieve_primes(limit: int):
    is_p = bytearray([1]) * (limit + 1)
    is_p[0] = is_p[1] = 0
    for i in range(2, math.isqrt(limit) + 1):
        if is_p[i]:
            # Gán hàng loạt bội của i bằng 0 ngay ở tầng C!
            count = (limit - i * i) // i + 1
            is_p[i * i : limit + 1 : i] = b"\\x00" * count
    return [i for i in range(2, limit + 1) if is_p[i]]

n = int(input())
primes = sieve_primes(n)
print(f"Có {len(primes)} số nguyên tố <= {n}:")
print(*primes)`
        }
      }
    ]
  },
  {
    id: "chapter-7",
    num: "Chương 7",
    shortTitle: "7. Collections, Heapq, Bisect & Re",
    title: "Vũ Khí Thư Viện Chuẩn: collections, heapq, bisect, itertools, re",
    lead: "Những mô-đun có sẵn bằng C trong Python giúp bạn rút gọn hàng chục dòng cài đặt thủ công xuống còn 3–5 dòng cực nhanh.",
    sections: [
      {
        heading: "7.1. Hàng đợi deque, Thống kê Counter & Tìm kiếm nhị phân bisect",
        html: `
          <ul>
            <li><strong><code>collections.deque</code></strong>: Thêm/lấy ở cả hai đầu <code>append()</code>, <code>appendleft()</code>, <code>pop()</code>, <code>popleft()</code> đều **$O(1)$**. Bắt buộc dùng cho thuật toán loang <strong>BFS</strong> (không bao giờ dùng <code>queue.pop(0)</code> của <code>list</code>!).</li>
            <li><strong><code>collections.Counter</code></strong>: Đếm tần suất mọi phần tử trong 1 dòng <code>cnt = Counter(arr)</code>.</li>
            <li><strong><code>bisect.bisect_left</code> / <code>bisect_right</code></strong>: Tìm vị trí chèn nhị phân trên mảng đã tăng dần trong $O(\\log N)$ (tương đương <code>lower_bound</code> và <code>upper_bound</code> của C++ STL!):
              <ul>
                <li>Số phần tử $\\le x$ trong mảng tăng dần <code>a</code>: <code>bisect_right(a, x)</code>.</li>
                <li>Số phần tử $&lt; x$ trong mảng tăng dần <code>a</code>: <code>bisect_left(a, x)</code>.</li>
                <li>Số phần tử nằm trong đoạn $[L, R]$: <code>bisect_right(a, R) - bisect_left(a, L)</code>.</li>
              </ul>
            </li>
          </ul>
        `,
        code: {
          title: "Đếm nhanh số phần tử trong đoạn [L, R] bằng bisect O(log N)",
          stdin: "1 3 3 5 7 9 11\n3 8",
          snippet: `from bisect import bisect_left, bisect_right

a = sorted(map(int, input().split()))
L, R = map(int, input().split())

cnt_in_range = bisect_right(a, R) - bisect_left(a, L)
print(f"Mảng đã sắp: {a}")
print(f"Số phần tử thuộc [{L}, {R}]: {cnt_in_range}")`
        }
      },
      {
        heading: "7.2. Hàng đợi ưu tiên heapq & Biểu thức chính quy re",
        html: `
          <ul>
            <li><strong><code>heapq</code></strong>: Cài đặt Min-Heap ($O(\\log N)$ cho <code>heappush</code> / <code>heappop</code>). Muốn dùng Max-Heap cho số, chỉ cần đổi dấu <code>-x</code>! Đặc biệt <code>heapq.nsmallest(3, iterable)</code> và <code>heapq.nlargest(3, iterable)</code> tìm 3 số nhỏ nhất / lớn nhất trong $O(N)$ mà không vi phạm điều kiện cấm sắp xếp!</li>
            <li><strong><code>re.findall(pattern, text)</code></strong>: Trích xuất toàn bộ số nguyên (<code>r'-?\\d+'</code>) hoặc từ chữ-số (<code>r'[a-z0-9]+'</code>) khỏi văn bản lẫn dấu câu phức tạp chỉ trong 1 câu lệnh.</li>
          </ul>
        `,
        code: {
          title: "Trích xuất mọi số nguyên từ xâu lẫn chữ cái bằng re.findall",
          stdin: "ab12cd-35ef900gh07",
          snippet: `import re

s = input().strip()
# Lấy tất cả các cụm chữ số không âm (ví dụ bài ICPC0104 / ICPC0105)
unsigned_nums = [int(x) for x in re.findall(r"\\d+", s)]
# Nếu đề tính cả dấu trừ đứng trước số
signed_nums = [int(x) for x in re.findall(r"-?\\d+", s)]

print("Các số không dấu:", unsigned_nums, "-> Max:", max(unsigned_nums))
print("Các số có dấu   :", signed_nums, "-> Min:", min(signed_nums))`
        }
      }
    ]
  },
  {
    id: "chapter-8",
    num: "Chương 8",
    shortTitle: "8. OOP, Ngày Giờ & File",
    title: "Lập Trình Hướng Đối Tượng (OOP), Xử Lý Thời Gian & Đọc File",
    lead: "Chinh phục trọn vẹn nhóm bài Đối tượng (PY04xxx) và Quản lý danh sách (PYKT068–PYKT098) với thiết kế class gọn, sạch và chính xác.",
    sections: [
      {
        heading: "8.1. Khuôn mẫu Class chuẩn trên CodePTIT (__init__, __str__)",
        html: `
          <p>Các bài OOP trên CodePTIT thường yêu cầu: đọc danh sách $N$ đối tượng (Thí sinh, Nhân viên, Hóa đơn, Ca thi...), tự động cấp mã tăng dần (<code>SV01</code>, <code>KH001</code>...), tính toán điểm/tiền theo bậc thang, sắp xếp theo nhiều tiêu chí và in ra. Bạn chỉ cần nắm vững khuôn mẫu 3 phần sau:</p>
          <ol>
            <li><strong><code>__init__(self, idx, ...)</code></strong>: Lưu thuộc tính, chuẩn hóa tên, gán mã tự động <code>f"NV{idx:02d}"</code> và tính sẵn các trường dẫn xuất (tổng điểm, thành tiền, xếp loại).</li>
            <li><strong><code>__str__(self)</code></strong>: Trả về chuỗi đúng định dạng dòng kết quả để bên ngoài chỉ cần <code>print(obj)</code>.</li>
            <li><strong>Sắp xếp danh sách</strong>: <code>items.sort(key=lambda x: (-x.total, x.id))</code>.</li>
          </ol>
        `,
        code: {
          title: "Mẫu Class hoàn chỉnh kèm xử lý thời gian bằng datetime",
          stdin: "2\nNguyen Van A\n08:15\n10:05\nTran Thi B\n07:50\n10:10",
          snippet: `from datetime import datetime

class Gamer:
    def __init__(self, idx: int, name: str, t_in: str, t_out: str):
        self.code = f"GM{idx:02d}"
        self.name = " ".join(name.split())
        fmt = "%H:%M"
        delta = datetime.strptime(t_out, fmt) - datetime.strptime(t_in, fmt)
        self.minutes = int(delta.total_seconds() // 60)

    def __str__(self) -> str:
        h, m = divmod(self.minutes, 60)
        return f"{self.code} {self.name} {h} gio {m} phut"

n = int(input())
players = [
    Gamer(i, input(), input().strip(), input().strip())
    for i in range(1, n + 1)
]
players.sort(key=lambda g: (-g.minutes, g.code))
print("\\n".join(map(str, players)))`
        }
      },
      {
        heading: "8.2. Đọc dữ liệu từ File văn bản trên CodePTIT",
        html: `
          <p>Một số bài (như <code>PYKT090 - DANH SÁCH EMAIL</code>, <code>PYKT091 - TÌM TỪ THUẬN NGHỊCH DÀI NHẤT</code>, <code>PYKT098</code>) yêu cầu đọc từ file có tên cố định như <code>CONTACT.in</code> hay <code>VANBAN.in</code> thay vì <code>stdin</code>. Hãy luôn dùng <code>with open(..., "r", encoding="utf-8") as f:</code> để tự động đóng file an toàn:</p>
        `,
        code: {
          title: "Mẫu đọc file văn bản chuẩn (minh họa với io.StringIO)",
          stdin: "",
          snippet: `# Trên CodePTIT khi đề yêu cầu đọc từ file CONTACT.in:
# with open("CONTACT.in", "r", encoding="utf-8") as f:
#     emails = {line.strip().lower() for line in f if line.strip()}
# print("\\n".join(sorted(emails)))

# Minh họa chạy thử ngay trên trình duyệt:
sample_file_lines = ["B24DCCN027@stu.ptit.edu.vn", "abc@gmail.com", "b24dccn027@STU.PTIT.EDU.VN"]
emails = sorted({line.strip().lower() for line in sample_file_lines if line.strip()})
print("\\n".join(emails))`
        }
      },
      {
        heading: "8.3. Bonus: Python có struct không? (@dataclass, namedtuple & __lt__)",
        html: `
          <p>Python <strong>không có từ khóa <code>struct</code></strong> giống C/C++ — mọi thuộc tính trong <code>class</code> Python mặc định đều công khai (<code>public</code>) nên <code>class</code> đã đảm nhiệm luôn vai trò của <code>struct</code>.</p>
          <div class="callout warn">
            <div class="callout-title">⚠️ Tránh nhầm với thư viện <code>import struct</code></div>
            Thư viện chuẩn <code>struct</code> trong Python dùng để đóng gói/giải mã dữ liệu nhị phân (<code>bytes</code>), <strong>không phải</strong> kiểu bản ghi <code>struct</code> như C/C++!
          </div>
          <p>Thay vào đó, khi chỉ cần gom nhiều trường dữ liệu gọn gàng như <code>struct</code>, Python cung cấp thêm 2 công cụ có sẵn cực tiện:</p>
          <ul>
            <li><strong><code>@dataclass</code></strong> (<code>from dataclasses import dataclass</code>, từ Python 3.7+): Là một <em>decorator</em> gắn ngay trên <code>class</code> giúp Python <strong>tự sinh sẵn <code>__init__</code>, <code>__repr__</code> và <code>__eq__</code></strong> — không phải gõ lặp <code>self.x = x</code>. Vẫn sửa thuộc tính thoải mái, có thể thêm <code>@dataclass(order=True)</code> để tự so sánh <code>&lt;, &gt;</code> hoặc <code>slots=True</code> để tiết kiệm RAM.</li>
            <li><strong><code>namedtuple</code></strong> (<code>from collections import namedtuple</code>): Bản chất vẫn là một <strong><code>tuple</code> bất biến</strong> (tạo xong không sửa được), nhưng <strong>đặt tên cho từng vị trí</strong> (<code>e.u, e.v, e.w</code> thay vì nhớ chỉ số <code>e[0], e[1], e[2]</code>). Cực nhẹ RAM, rất hợp cho bài đồ thị/tọa độ hàng trăm nghìn phần tử sợ trần <code>64.0 MB</code>.</li>
            <li><strong>Nạp chồng toán tử (<code>__lt__</code>, <code>__add__</code>)</strong>: Trong <code>class</code> thường, cài thêm <code>def __lt__(self, other):</code> cho phép gọi thẳng <code>ds.sort()</code> hoặc đẩy đối tượng vào <code>heapq</code> mà không cần truyền <code>key=...</code>!</li>
          </ul>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Tiêu chí</th>
                  <th><code>class</code> thường</th>
                  <th><code>@dataclass</code></th>
                  <th><code>namedtuple</code></th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Sửa giá trị sau khi tạo?</strong></td>
                  <td>Có</td>
                  <td>Có (trừ <code>frozen=True</code>)</td>
                  <td><strong>Không</strong> (bất biến như <code>tuple</code>)</td>
                </tr>
                <tr>
                  <td><strong>Tự sinh <code>__init__</code> &amp; <code>==</code>?</strong></td>
                  <td>Không (phải tự viết)</td>
                  <td><strong>Có</strong> (tự sinh hoàn toàn)</td>
                  <td><strong>Có</strong></td>
                </tr>
                <tr>
                  <td><strong>Mức tiêu thụ RAM</strong></td>
                  <td>Cao nhất</td>
                  <td>Như <code>class</code> (nhẹ nếu <code>slots=True</code>)</td>
                  <td><strong>Rất nhẹ</strong> (gần bằng <code>tuple</code>)</td>
                </tr>
                <tr>
                  <td><strong>Khi nào nên chọn?</strong></td>
                  <td>Bài OOP xử lý phức tạp trong <code>__init__</code> (cấp mã, chuẩn hóa tên, bậc thang)</td>
                  <td>Tạo <code>struct</code> gọn đẹp, sửa được dữ liệu &amp; dự án thực tế</td>
                  <td>Lưu 10<sup>5</sup>+ cạnh đồ thị / tọa độ cố định cần tiết kiệm RAM</td>
                </tr>
              </tbody>
            </table>
          </div>
        `,
        code: {
          title: "Thực hành @dataclass và namedtuple giống struct C++",
          stdin: "",
          snippet: `from collections import namedtuple
from dataclasses import dataclass

# 1. @dataclass: giống struct C++, tự sinh __init__, __repr__, __eq__ và so sánh (order=True)
@dataclass(order=True)
class SinhVien:
    diem: float     # đặt tiêu chí sắp xếp lên trước nếu dùng order=True
    ma: str
    ten: str

sv1 = SinhVien(8.5, "SV01", "An")
sv2 = SinhVien(9.2, "SV02", "Binh")
sv1.diem = 9.0      # Sửa trực tiếp như struct C++
print("Danh sách @dataclass:", sorted([sv1, sv2], reverse=True))
print("So sánh == theo giá trị:", sv1 == SinhVien(9.0, "SV01", "An"))

# 2. namedtuple: tuple siêu nhẹ có đặt tên trường (không sửa được sau khi tạo)
Canh = namedtuple("Canh", ["u", "v", "w"])
e = Canh(1, 2, 15)
u, v, w = e         # Vẫn unpack được như tuple thường!
print(f"namedtuple: đỉnh {e.u} -> {e.v}, trọng số = {e.w} (e[2] = {e[2]})")`
        }
      }
    ]
  }
];
