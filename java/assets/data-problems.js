window.EBOOK_PROBLEMS = [
  {
    code: "J01001",
    name: "HÌNH CHỮ NHẬT",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Nhập xuất cơ bản & Kiểm tra biên <= 0",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01001",
    statement: [
      "Cho độ dài hai cạnh của hình chữ nhật là hai số nguyên $a$ và $b$. Hãy tính chu vi và diện tích của hình chữ nhật đó.",
      "Nếu độ dài cạnh không hợp lệ ($a \\le 0$ hoặc $b \\le 0$), in ra duy nhất số <code>0</code>."
    ],
    inputSpec: "Một dòng duy nhất ghi hai số nguyên $a, b$ (không quá $10^4$).",
    outputSpec: "Ghi ra chu vi và diện tích cách nhau 1 khoảng trắng, hoặc in <code>0</code> nếu dữ liệu không hợp lệ.",
    samples: [
      { input: "10 2", output: "24 20" },
      { input: "0 5", output: "0" }
    ],
    formula: "$$P = 2(a + b), \\qquad S = a \\cdot b \\quad (a > 0 \\land b > 0)$$",
    hints: [
      "Đọc hai số nguyên bằng <code>Scanner</code>: <code>int a = sc.nextInt(), b = sc.nextInt();</code>.",
      "Kiểm tra điều kiện biên trước: <code>if (a <= 0 || b <= 0) System.out.println(0);</code>."
    ],
    trap: "Nhiều bạn chỉ kiểm tra <code>a < 0 || b < 0</code> mà quên dấu bằng <code>== 0</code> (hình chữ nhật cạnh bằng 0 không hợp lệ → WA!).",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        if (a <= 0 || b <= 0) {
            System.out.println(0);
        } else {
            System.out.println(2 * (a + b) + " " + (a * b));
        }
    }
}`
  },
  {
    code: "J01004",
    name: "SỐ NGUYÊN TỐ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Kiểm tra nguyên tố O(√N) an toàn",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01004",
    statement: [
      "Viết chương trình kiểm tra xem một số nguyên dương $N$ có phải là số nguyên tố hay không."
    ],
    inputSpec: "Dòng đầu ghi số bộ test (không quá 20). Mỗi bộ test ghi một số nguyên dương $N$ ($N \\le 10^9$).",
    outputSpec: "Với mỗi bộ test, in ra <code>YES</code> nếu $N$ là số nguyên tố, ngược lại in <code>NO</code>.",
    samples: [
      { input: "3\n123456\n997\n111111111", output: "NO\nYES\nNO" }
    ],
    formula: "Kiểm tra ước $d$ chạy từ $2$ đến $\\lfloor \\sqrt{N} \\rfloor$ bằng điều kiện số nguyên <code>1L * d * d <= n</code> (không cần gọi <code>Math.sqrt</code> nhiều lần).",
    hints: [
      "Viết hàm <code>static boolean isPrime(int n)</code>: nếu <code>n < 2</code> trả về <code>false</code>.",
      "Tối ưu bước nhảy lẻ: kiểm tra <code>n == 2</code>, loại số chẵn, rồi duyệt <code>d = 3, 5, 7...</code> với <code>1L * d * d <= n</code>."
    ],
    trap: "Quên xử lý <code>n < 2</code> khiến $N = 1$ trả về <code>YES</code>, hoặc viết <code>d * d <= n</code> bị tràn <code>int</code> khi $N$ gần $2 \\times 10^9$!",
    solution: `import java.util.*;

public class Main {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        if (n == 2) return true;
        if (n % 2 == 0) return false;
        for (int d = 3; 1L * d * d <= n; d += 2) {
            if (n % d == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            int n = sc.nextInt();
            System.out.println(isPrime(n) ? "YES" : "NO");
        }
    }
}`
  },
  {
    code: "J01006",
    name: "TÍNH SỐ FIBONACCI",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Quy hoạch động mảng long[] F[1..92]",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01006",
    statement: [
      "Dãy số Fibonacci được định nghĩa $F_1 = 1,\\; F_2 = 1,\\; F_n = F_{n-1} + F_{n-2}$ với $n > 2$. Hãy tính số Fibonacci thứ $N$ ($1 \\le N \\le 92$)."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi bộ test ghi một số nguyên dương $N$ ($1 \\le N \\le 92$).",
    outputSpec: "Với mỗi bộ test, in ra giá trị $F_N$ trên từng dòng.",
    samples: [
      { input: "3\n2\n5\n19", output: "1\n5\n4181" }
    ],
    formula: "$$F_1 = F_2 = 1,\\quad F_i = F_{i-1} + F_{i-2},\\quad F_{92} = 7{,}540{,}113{,}804{,}746{,}346{,}429 < 2^{63} - 1$$",
    hints: [
      "Tiền xử lý mảng <code>long[] fib = new long[93];</code> đúng 1 lần trước vòng test.",
      "Mỗi test chỉ cần tra <code>fib[n]</code> trong $O(1)$!"
    ],
    trap: "Dùng kiểu <code>int</code> sẽ tràn ngay từ $F_{47}$; bắt buộc dùng <strong><code>long</code></strong> 64-bit!",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        long[] fib = new long[93];
        fib[1] = 1;
        fib[2] = 1;
        for (int i = 3; i <= 92; i++) {
            fib[i] = fib[i - 1] + fib[i - 2];
        }
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            System.out.println(fib[sc.nextInt()]);
        }
    }
}`
  },
  {
    code: "J01009",
    name: "TỔNG GIAI THỪA",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Cộng dồn giai thừa O(N) bằng long",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01009",
    statement: [
      "Viết chương trình tính tổng $S = 1 + 1\\cdot 2 + 1\\cdot 2\\cdot 3 + \\dots + 1\\cdot 2\\cdot 3\\cdots N$ với số nguyên dương $N \\le 20$."
    ],
    inputSpec: "Một dòng duy nhất ghi số nguyên dương $N$ ($1 \\le N \\le 20$).",
    outputSpec: "In ra giá trị tổng $S$.",
    samples: [
      { input: "3", output: "9" }
    ],
    formula: "$$S = \\sum_{i=1}^{N} i!, \\qquad 20! = 2{,}432{,}902{,}008{,}176{,}640{,}000 < 9.22 \\times 10^{18}$$",
    hints: [
      "Duy trì biến <code>long fact = 1, sum = 0;</code>, mỗi bước nhân <code>fact *= i</code> rồi cộng <code>sum += fact</code>."
    ],
    trap: "Từ $13!$ trở đi đã tràn <code>int</code> — cả <code>fact</code> và <code>sum</code> đều phải khai báo kiểu <code>long</code>!",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        long fact = 1, sum = 0;
        for (int i = 1; i <= n; i++) {
            fact *= i;
            sum += fact;
        }
        System.out.println(sum);
    }
}`
  },
  {
    code: "J01011",
    name: "BỘI SỐ CHUNG - ƯỚC SỐ CHUNG",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Euclid GCD & BCNN (a / gcd) * b chống tràn",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01011",
    statement: [
      "Tìm bội số chung nhỏ nhất (BCNN) và ước số chung lớn nhất (ƯCLN) của hai số nguyên dương $a$ và $b$."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi bộ test ghi trên một dòng hai số nguyên dương $a, b$ (không quá $10^9$).",
    outputSpec: "Với mỗi bộ test, in ra lần lượt <strong>BCNN trước, ƯCLN sau</strong>, cách nhau một khoảng trắng.",
    samples: [
      { input: "2\n5 10\n14 8", output: "10 5\n56 2" }
    ],
    formula: "$$\\gcd(a, b) = \\gcd(b,\\; a \\bmod b), \\qquad \\operatorname{lcm}(a, b) = \\frac{a}{\\gcd(a, b)} \\times b$$",
    hints: [
      "Dùng thuật toán Euclid đệ quy hoặc vòng <code>while (b != 0)</code>.",
      "Tính <code>lcm = (a / g) * b</code> với biến kiểu <code>long</code> để tránh tràn số khi $a, b = 10^9$."
    ],
    trap: "Hai lỗi hay gặp nhất: (1) In ngược thứ tự ƯCLN trước BCNN sau; (2) Khai báo <code>int a, b</code> khiến <code>a * b</code> tràn 32-bit!",
    solution: `import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        while (b != 0) {
            long r = a % b;
            a = b;
            b = r;
        }
        return a;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            long a = sc.nextLong();
            long b = sc.nextLong();
            long g = gcd(a, b);
            System.out.println((a / g) * b + " " + g);
        }
    }
}`
  },
  {
    code: "J01014",
    name: "ƯỚC SỐ NGUYÊN TỐ LỚN NHẤT",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Phân tích thừa số nguyên tố O(√N) với long 10¹⁰",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01014",
    statement: [
      "Cho số nguyên dương $N$ ($2 \\le N \\le 10^{10}$). Hãy đưa ra <strong>ước số nguyên tố lớn nhất</strong> của $N$."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi dòng tiếp theo ghi một số nguyên dương $N$ ($2 \\le N \\le 10^{10}$).",
    outputSpec: "Với mỗi bộ test, in ra ước nguyên tố lớn nhất của $N$ trên từng dòng.",
    samples: [
      { input: "2\n315\n31", output: "7\n31" }
    ],
    formula: "Chia hết $N$ cho lần lượt các ước $d = 2, 3, 5, \\dots \\le \\sqrt{N}$. Thừa số chia sau cùng (hoặc phần còn lại $N > 1$ sau vòng lặp) chính là ước nguyên tố lớn nhất!",
    hints: [
      "Vì $N \\le 10^{10}$ vượt quá <code>int</code>, bắt buộc dùng <code>long n = sc.nextLong();</code>.",
      "Chia sạch thừa số <code>2</code> trước, sau đó duyệt các ước lẻ <code>d = 3, 5, 7...</code> thỏa <code>d * d <= n</code>.",
      "Sau vòng lặp, nếu <code>n > 1</code> thì <code>ans = n</code>!"
    ],
    trap: "Quên kiểm tra <code>if (n > 1) ans = n;</code> sẽ sai với mọi số nguyên tố (vd $N = 31$) hoặc số có ước nguyên tố $> \\sqrt{N}$!",
    solution: `import java.util.*;

public class Main {
    static long maxPrimeFactor(long n) {
        long ans = 1;
        while (n % 2 == 0) {
            ans = 2;
            n /= 2;
        }
        for (long d = 3; d * d <= n; d += 2) {
            while (n % d == 0) {
                ans = d;
                n /= d;
            }
        }
        if (n > 1) ans = n;
        return ans;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            System.out.println(maxPrimeFactor(sc.nextLong()));
        }
    }
}`
  },
  {
    code: "J01018",
    name: "SỐ KHÔNG LIỀN KỀ",
    level: "easy",
    levelText: "Cơ bản",
    category: "Số học & Công thức",
    algoTag: "Xử lý chữ số trực tiếp trên String",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01018",
    statement: [
      "Cho số nguyên dương $N$ (có ít nhất 3 chữ số và không quá 18 chữ số). Kiểm tra xem $N$ có thỏa mãn đồng thời hai tính chất:<br/>1) Tổng tất cả các chữ số chia hết cho 10.<br/>2) Hai chữ số đứng cạnh nhau bất kỳ luôn chênh lệch nhau đúng <code>2</code> đơn vị."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$. Mỗi dòng sau ghi một số nguyên dương $N$.",
    outputSpec: "In ra <code>YES</code> nếu thỏa mãn cả hai điều kiện, ngược lại in <code>NO</code>.",
    samples: [
      { input: "3\n1353\n246864\n123435", output: "NO\nYES\nNO" }
    ],
    formula: "$$\\left(\\sum_{i=0}^{L-1} d_i\\right) \\bmod 10 = 0 \\quad \\land \\quad \\forall i:\\; |d_i - d_{i-1}| = 2$$",
    hints: [
      "Đọc trực tiếp dưới dạng chuỗi <code>String s = sc.next();</code> để lấy từng chữ số qua <code>s.charAt(i) - '0'</code> nhanh hơn chia lấy dư <code>% 10</code>.",
      "Cộng dồn tổng chữ số và kiểm tra <code>Math.abs(s.charAt(i) - s.charAt(i - 1)) != 2</code> trong đúng 1 vòng lặp."
    ],
    trap: "Trong mẫu <code>1353</code> có hiệu kề đều bằng 2 nhưng tổng $1 + 3 + 5 + 3 = 12$ không chia hết cho 10 nên phải ra <code>NO</code>.",
    solution: `import java.util.*;

public class Main {
    static boolean check(String s) {
        int sum = s.charAt(0) - '0';
        for (int i = 1; i < s.length(); i++) {
            if (Math.abs(s.charAt(i) - s.charAt(i - 1)) != 2) return false;
            sum += s.charAt(i) - '0';
        }
        return sum % 10 == 0;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            System.out.println(check(sc.next()) ? "YES" : "NO");
        }
    }
}`
  },
  {
    code: "J02004",
    name: "MẢNG ĐỐI XỨNG",
    level: "easy",
    levelText: "Cơ bản",
    category: "Mảng, Set & Map",
    algoTag: "Hai con trỏ đối xứng O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02004",
    statement: [
      "Nhập một dãy số nguyên dương $A$ có $N$ phần tử ($N \\le 100$). Kiểm tra xem mảng có phải là mảng đối xứng hay không ($A[i] = A[N - 1 - i]$ với mọi $i$)."
    ],
    inputSpec: "Dòng đầu là số bộ test $T$. Mỗi test gồm dòng đầu ghi $N$ và dòng tiếp theo ghi $N$ số nguyên dương.",
    outputSpec: "Ghi ra <code>YES</code> hoặc <code>NO</code> cho mỗi bộ test.",
    samples: [
      { input: "2\n4\n1 4 4 1\n5\n1 5 5 5 3", output: "YES\nNO" }
    ],
    formula: "Mảng đối xứng $\\iff \\forall i \\in [0, \\lfloor N/2 \\rfloor): A[i] = A[N - 1 - i]$.",
    hints: [
      "Chỉ cần duyệt nửa đầu mảng <code>for (int i = 0; i < n / 2; i++)</code> so sánh <code>a[i] != a[n - 1 - i]</code>."
    ],
    trap: "Chú ý chỉ số trong Java đánh từ <code>0</code> đến <code>n - 1</code> nên phần tử đối xứng với <code>i</code> là <code>n - 1 - i</code> (không phải <code>n - i</code>!).",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            int n = sc.nextInt();
            int[] a = new int[n];
            for (int i = 0; i < n; i++) a[i] = sc.nextInt();
            boolean ok = true;
            for (int i = 0; i < n / 2; i++) {
                if (a[i] != a[n - 1 - i]) {
                    ok = false;
                    break;
                }
            }
            System.out.println(ok ? "YES" : "NO");
        }
    }
}`
  },
  {
    code: "J03038",
    name: "ĐÁNH DẤU CHỮ CÁI",
    level: "easy",
    levelText: "Cơ bản",
    category: "Xâu & BigInteger",
    algoTag: "HashSet đếm ký tự phân biệt O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03038",
    statement: [
      "Cho một xâu ký tự $S$ chỉ gồm các chữ cái tiếng Anh viết thường (độ dài không quá 100). Hãy đếm xem có bao nhiêu ký tự <strong>khác nhau</strong> xuất hiện trong xâu $S$."
    ],
    inputSpec: "Một dòng duy nhất ghi xâu $S$ (không có số bộ test $T$).",
    outputSpec: "In ra số lượng ký tự khác nhau trong xâu $S$.",
    samples: [
      { input: "aabbcc", output: "3" }
    ],
    formula: "Đưa mọi ký tự vào <code>HashSet&lt;Character&gt;</code> (hoặc mảng đánh dấu <code>boolean[26]</code>) rồi in ra <code>set.size()</code>.",
    hints: [
      "Đọc xâu bằng <code>String s = sc.next();</code> rồi thêm từng <code>s.charAt(i)</code> vào <code>HashSet&lt;Character&gt;</code>."
    ],
    trap: "Bài này KHÔNG có số bộ test $T$ ở đầu — đọc thẳng xâu <code>sc.next()</code>!",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        Set<Character> set = new HashSet<>();
        for (int i = 0; i < s.length(); i++) {
            set.add(s.charAt(i));
        }
        System.out.println(set.size());
    }
}`
  },
  {
    code: "J07001",
    name: "ĐỌC FILE VĂN BẢN",
    level: "easy",
    levelText: "Cơ bản",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "Mở file DATA.in với Scanner & hasNextLine()",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07001",
    statement: [
      "Cho file văn bản <code>DATA.in</code> có không quá 1000 dòng. Hãy đọc toàn bộ nội dung file và in nguyên vẹn ra màn hình."
    ],
    inputSpec: "Đọc trực tiếp từ file <code>DATA.in</code> trong thư mục chạy. <em>(Trong khung Chạy thử trên web này, ô Input sẽ tự động tạo file <code>DATA.in</code> ảo cho bạn!)</em>",
    outputSpec: "In ra chính xác từng dòng của file <code>DATA.in</code>.",
    samples: [
      { input: "Lap trinh Huong doi tuong\nNgon ngu Java - CodePTIT", output: "Lap trinh Huong doi tuong\nNgon ngu Java - CodePTIT" }
    ],
    formula: "Khuôn mẫu mở file văn bản chuẩn nhất của Java PTIT: <code>Scanner sc = new Scanner(new File(\"DATA.in\"));</code> kết hợp <code>while (sc.hasNextLine())</code>.",
    hints: [
      "Nhớ khai báo <code>import java.io.*;</code> và thêm <code>throws Exception</code> sau <code>main(String[] args)</code>.",
      "Dùng <code>while (sc.hasNextLine()) System.out.println(sc.nextLine());</code>."
    ],
    trap: "Tên file trên máy chấm Linux phân biệt chữ hoa/thường: bắt buộc viết đúng <code>\"DATA.in\"</code> (viết <code>\"data.in\"</code> hoặc <code>\"DATA.IN\"</code> sẽ bị <code>FileNotFoundException</code> → RTE!).",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("DATA.in"));
        while (sc.hasNextLine()) {
            System.out.println(sc.nextLine());
        }
        sc.close();
    }
}`
  },
  {
    code: "J01021",
    name: "TÍNH LŨY THỪA",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Số học & Công thức",
    algoTag: "Lũy thừa nhị phân O(log b) · Dừng gặp 0 0",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J01021",
    statement: [
      "Cho hai số nguyên không âm $a$ và $b$ ($0 \\le a \\le 10^9,\\; 0 \\le b \\le 10^{18}$). Hãy tính $a^b \\bmod (10^9 + 7)$.",
      "Dữ liệu đầu vào gồm nhiều bộ test (không quá 20) và <strong>kết thúc khi gặp cặp <code>0 0</code></strong>."
    ],
    inputSpec: "Mỗi dòng ghi hai số $a$ và $b$. Dòng cuối cùng ghi <code>0 0</code> (không xử lý dòng này).",
    outputSpec: "Với mỗi bộ test, in ra $a^b \\bmod (10^9 + 7)$ trên một dòng.",
    samples: [
      { input: "2 3\n2 4\n3 2\n0 0", output: "8\n16\n9" }
    ],
    formula: "$$a^b = \\begin{cases} 1 & (b = 0) \\\\ (a^{b/2})^2 & (b \\text{ chẵn}) \\\\ a \\cdot (a^{(b-1)/2})^2 & (b \\text{ lẻ}) \\end{cases} \\pmod{10^9 + 7}$$",
    hints: [
      "Số mũ $b \\le 10^{18}$ phải đọc bằng <code>sc.nextLong()</code>! Dùng thuật toán lũy thừa nhị phân lặp <code>while (b > 0)</code> chỉ mất tối đa 60 phép nhân!",
      "Quy ước $a^0 = 1$ tự động đúng khi khởi tạo <code>res = 1</code>."
    ],
    trap: "Quên đọc <code>b</code> bằng <code>nextLong()</code> sẽ bị RTE <code>InputMismatchException</code> khi $b > 2\\cdot 10^9$, và quên <code>a %= MOD</code> trước vòng lặp sẽ làm <code>a * a</code> tràn <code>long</code> nếu $a$ lớn!",
    solution: `import java.util.*;

public class Main {
    static final long MOD = 1_000_000_007L;

    static long modPow(long a, long b) {
        long res = 1;
        a %= MOD;
        while (b > 0) {
            if ((b & 1L) == 1L) res = (res * a) % MOD;
            a = (a * a) % MOD;
            b >>= 1;
        }
        return res;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        while (sc.hasNextLong()) {
            long a = sc.nextLong();
            long b = sc.nextLong();
            if (a == 0 && b == 0) break;
            System.out.println(modPow(a, b));
        }
    }
}`
  },
  {
    code: "J02005",
    name: "GIAO CỦA HAI DÃY SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "TreeSet & Phép giao retainAll()",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02005",
    statement: [
      "Cho hai dãy số nguyên dương $a[]$ gồm $n$ phần tử và $b[]$ gồm $m$ phần tử ($n, m \\le 100$). Gọi $A, B$ lần lượt là tập hợp các phần tử khác nhau của hai dãy. Hãy in ra <strong>tập giao $A \\cap B$</strong> theo thứ tự tăng dần."
    ],
    inputSpec: "Dòng đầu ghi $n$ và $m$. Dòng 2 ghi $n$ số của mảng $a$. Dòng 3 ghi $m$ số của mảng $b$.",
    outputSpec: "Ghi ra các phần tử thuộc tập giao $A \\cap B$ tăng dần trên một dòng, cách nhau một khoảng trắng.",
    samples: [
      { input: "5 6\n1 2 3 4 5\n3 4 5 6 7 8", output: "3 4 5" }
    ],
    formula: "Dùng <code>TreeSet&lt;Integer&gt;</code>: tự động loại phần tử trùng VÀ duy trì thứ tự tăng dần; gọi <code>A.retainAll(B)</code> để lấy giao $A \\cap B$ trong 1 câu lệnh!",
    hints: [
      "Nạp mảng $a$ vào <code>TreeSet&lt;Integer&gt; A</code>, mảng $b$ vào <code>TreeSet&lt;Integer&gt; B</code>.",
      "Gọi <code>A.retainAll(B);</code> rồi in lần lượt các phần tử còn lại trong <code>A</code>!"
    ],
    trap: "Đừng nhầm <code>retainAll</code> (giao) với <code>addAll</code> (hợp — dùng cho bài <code>J02006</code>) hay <code>removeAll</code> (hiệu).",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(), m = sc.nextInt();
        TreeSet<Integer> a = new TreeSet<>();
        TreeSet<Integer> b = new TreeSet<>();
        for (int i = 0; i < n; i++) a.add(sc.nextInt());
        for (int i = 0; i < m; i++) b.add(sc.nextInt());
        a.retainAll(b);
        StringBuilder sb = new StringBuilder();
        for (int x : a) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(x);
        }
        System.out.println(sb);
    }
}`
  },
  {
    code: "J02007",
    name: "ĐẾM SỐ LẦN XUẤT HIỆN",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "LinkedHashMap giữ nguyên thứ tự xuất hiện",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02007",
    statement: [
      "Cho dãy số $A$ gồm $N$ số nguyên dương. Hãy đếm số lần xuất hiện của từng giá trị trong dãy và liệt kê theo <strong>đúng thứ tự xuất hiện đầu tiên</strong>."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$. Mỗi test gồm dòng đầu ghi $N$ ($N \\le 100$) và dòng thứ 2 ghi $N$ số nguyên dương ($\\le 10^5$).",
    outputSpec: "Với mỗi test thứ $k$, in dòng <code>Test k:</code> rồi lần lượt in <code>x xuat hien c lan</code> theo đúng thứ tự xuất hiện.",
    samples: [
      { input: "1\n10\n1 7 2 8 3 3 2 1 3 2", output: "Test 1:\n1 xuat hien 2 lan\n7 xuat hien 1 lan\n2 xuat hien 3 lan\n8 xuat hien 1 lan\n3 xuat hien 3 lan" }
    ],
    formula: "<code>LinkedHashMap&lt;Integer, Integer&gt;</code> kết hợp <code>map.put(x, map.getOrDefault(x, 0) + 1)</code> đếm trong $O(N)$ và bảo toàn 100% thứ tự xuất hiện ban đầu!",
    hints: [
      "Đừng dùng <code>HashMap</code> (lộn xộn thứ tự) hay <code>TreeMap</code> (tự sắp xếp tăng dần) — hãy dùng đúng <code>LinkedHashMap</code>!"
    ],
    trap: "Chú ý chính xác tiêu đề từng test: <code>Test 1:</code> (có dấu hai chấm, không dấu cách trước dấu hai chấm).",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        for (int tc = 1; tc <= t; tc++) {
            int n = sc.nextInt();
            LinkedHashMap<Integer, Integer> freq = new LinkedHashMap<>();
            for (int i = 0; i < n; i++) {
                int x = sc.nextInt();
                freq.put(x, freq.getOrDefault(x, 0) + 1);
            }
            System.out.println("Test " + tc + ":");
            for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
                System.out.println(e.getKey() + " xuat hien " + e.getValue() + " lan");
            }
        }
    }
}`
  },
  {
    code: "J02014",
    name: "ĐIỂM CÂN BẰNG",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "Tổng tiền tố (Prefix Sum) O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02014",
    statement: [
      "Cho dãy số $A[]$ gồm $N$ số nguyên ($1 \\le N \\le 10^5$, $|A[i]| \\le 1000$). Vị trí $i$ (đánh số từ <strong>1</strong> đến $N$) được gọi là <em>điểm cân bằng</em> nếu tổng các phần tử bên trái $i$ bằng tổng các phần tử bên phải $i$. Hãy tìm điểm cân bằng đầu tiên (nhỏ nhất); nếu không có in <code>-1</code>."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 10$). Mỗi test gồm dòng đầu ghi $N$ và dòng tiếp theo ghi $N$ số nguyên.",
    outputSpec: "Với mỗi bộ test, in ra chỉ số điểm cân bằng nhỏ nhất (tính từ 1) hoặc <code>-1</code>.",
    samples: [
      { input: "2\n7\n-7 1 5 2 -4 3 0\n5\n1 2 3 4 5", output: "4\n-1" }
    ],
    formula: "Gọi $S = \\sum A[i]$. Tại vị trí $i$, nếu tổng bên trái là $L$ thì tổng bên phải là $R = S - L - A[i]$. Điểm cân bằng thỏa $L = S - L - A[i]$.",
    hints: [
      "Vì $N = 10^5$, dùng <code>BufferedReader</code> + <code>StringTokenizer</code> để đọc siêu nhanh.",
      "Tính tổng toàn mảng <code>total</code> trong vòng 1, sau đó duyệt $i = 0 \\dots N - 1$ cập nhật <code>left</code> — chú ý đáp án in ra là <strong><code>i + 1</code></strong> (1-based)!"
    ],
    trap: "Quên cộng 1 cho chỉ số (in <code>3</code> thay vì <code>4</code>) hoặc tính lại tổng trái/phải trong vòng <code>for</code> ($O(N^2)$ gây TLE!).",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        StringTokenizer st = null;
        int t = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
            int n = Integer.parseInt(st.nextToken());
            int[] a = new int[n];
            long total = 0;
            for (int i = 0; i < n; i++) {
                while (!st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
                a[i] = Integer.parseInt(st.nextToken());
                total += a[i];
            }
            long left = 0;
            int ans = -1;
            for (int i = 0; i < n; i++) {
                if (left == total - left - a[i]) {
                    ans = i + 1;
                    break;
                }
                left += a[i];
            }
            sb.append(ans).append('\\n');
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J02017",
    name: "THU GỌN DÃY SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Stack, Queue & BFS",
    algoTag: "Ngăn xếp ArrayDeque O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02017",
    statement: [
      "Cho dãy $A[]$ gồm $N$ số nguyên dương ($N \\le 10^5$). Liên tục loại bỏ các cặp phần tử đứng kề nhau có <strong>tổng là số chẵn</strong> cho đến khi không còn cặp nào thỏa mãn. Hãy in ra số phần tử còn lại của dãy."
    ],
    inputSpec: "Dòng đầu ghi $N$ ($1 \\le N \\le 10^5$). Dòng thứ 2 ghi $N$ số nguyên dương ($\\le 100$).",
    outputSpec: "In ra một số nguyên duy nhất là số phần tử còn lại.",
    samples: [
      { input: "5\n2 3 4 5 6", output: "5" },
      { input: "10\n1 5 5 8 6 4 3 5 9 3", output: "2" }
    ],
    formula: "Duyệt từng $x$: nếu đỉnh ngăn xếp <code>st.peek()</code> cùng tính chẵn lẻ với $x$ (<code>((st.peek() + x) & 1) == 0</code>) thì <code>st.pop()</code>; ngược lại <code>st.push(x)</code>. Kết quả là <code>st.size()</code>.",
    hints: [
      "Dùng <code>Deque&lt;Integer&gt; st = new ArrayDeque&lt;&gt;();</code> (nhanh hơn <code>Stack</code>) cùng <code>BufferedReader</code> để chạy mượt $N = 10^5$!"
    ],
    trap: "Dùng <code>ArrayList.remove(i)</code> xóa phần tử giữa mảng tốn $O(N^2)$ sẽ TLE chắc chắn với $N = 10^5$!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        Deque<Integer> st = new ArrayDeque<>();
        StringTokenizer stz = null;
        for (int i = 0; i < n; i++) {
            while (stz == null || !stz.hasMoreTokens()) {
                stz = new StringTokenizer(br.readLine());
            }
            int x = Integer.parseInt(stz.nextToken());
            if (!st.isEmpty() && ((st.peek() + x) & 1) == 0) {
                st.pop();
            } else {
                st.push(x);
            }
        }
        System.out.println(st.size());
    }
}`
  },
  {
    code: "J02020",
    name: "LIỆT KÊ TỔ HỢP - 1",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "Quay lui sinh tổ hợp chập K của 1..N",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02020",
    statement: [
      "Cho hai số nguyên dương $N$ và $K$ ($1 < K < N < 10$). Hãy liệt kê tất cả các tổ hợp chập $K$ của tập $\\{1, 2, \\dots, N\\}$ theo thứ tự từ điển, cuối cùng in ra tổng số tổ hợp liệt kê được."
    ],
    inputSpec: "Một dòng ghi hai số nguyên $N$ và $K$.",
    outputSpec: "Mỗi dòng ghi một tổ hợp gồm $K$ số cách nhau một khoảng trắng. Dòng cuối ghi <code>Tong cong co X to hop</code>.",
    samples: [
      { input: "4 3", output: "1 2 3\n1 2 4\n1 3 4\n2 3 4\nTong cong co 4 to hop" }
    ],
    formula: "Hàm đệ quy <code>dfs(idx, start)</code> chọn giá trị $v \\in [\\text{start},\\; N - K + \\text{idx} + 1]$ cho vị trí <code>cur[idx]</code>.",
    hints: [
      "Java không có sẵn <code>itertools.combinations</code> như Python, nên hãy thuộc lòng hàm quay lui 8 dòng này — dùng cho toàn bộ bài sinh tổ hợp/hoán vị trên CodePTIT!"
    ],
    trap: "Đừng quên dòng tổng kết cuối cùng <code>Tong cong co X to hop</code> (viết đúng chính tả không dấu!).",
    solution: `import java.util.*;

public class Main {
    static int n, k, count = 0;
    static int[] cur;
    static StringBuilder sb = new StringBuilder();

    static void dfs(int idx, int start) {
        if (idx == k) {
            for (int i = 0; i < k; i++) {
                if (i > 0) sb.append(' ');
                sb.append(cur[i]);
            }
            sb.append('\\n');
            count++;
            return;
        }
        for (int v = start; v <= n - k + idx + 1; v++) {
            cur[idx] = v;
            dfs(idx + 1, v + 1);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        n = sc.nextInt();
        k = sc.nextInt();
        cur = new int[k];
        dfs(0, 1);
        sb.append("Tong cong co ").append(count).append(" to hop\\n");
        System.out.print(sb);
    }
}`
  },
  {
    code: "J02101",
    name: "IN MA TRẬN",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "Mảng 2 chiều int[][] & Duyệt zic-zac con rắn",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02101",
    statement: [
      "Cho ma trận vuông $A[N][N]$. Hãy in các phần tử của ma trận theo hình con rắn: hàng chẵn ($0, 2, 4\\dots$) in từ trái sang phải, hàng lẻ ($1, 3, 5\\dots$) in từ phải sang trái."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi test gồm dòng đầu ghi $N$ ($N \\le 100$), dòng tiếp theo ghi $N \\times N$ phần tử của ma trận theo thứ tự hàng.",
    outputSpec: "Với mỗi bộ test, in ra $N^2$ phần tử trên một dòng, cách nhau một khoảng trắng.",
    samples: [
      { input: "2\n3\n45 48 54 21 89 87 70 78 15\n2\n25 27 23 21", output: "45 48 54 87 89 21 70 78 15\n25 27 21 23" }
    ],
    formula: "Hàng $i$ chẵn: duyệt $j = 0 \\to N-1$; hàng $i$ lẻ: duyệt $j = N-1 \\to 0$.",
    hints: [
      "Đọc ma trận bằng <code>sc.nextInt()</code> (tự bỏ qua mọi xuống dòng dù $N^2$ số nằm trên 1 dòng hay $N$ dòng!).",
      "Gom kết quả vào <code>StringBuilder</code> rồi in mỗi test 1 dòng."
    ],
    trap: "Test mẫu viết $N^2$ số trên cùng 1 dòng — không được giả định mỗi hàng nằm trên 1 dòng riêng để <code>split</code>!",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = sc.nextInt();
            int[][] a = new int[n][n];
            for (int i = 0; i < n; i++) {
                for (int j = 0; j < n; j++) {
                    a[i][j] = sc.nextInt();
                }
            }
            for (int i = 0; i < n; i++) {
                if (i % 2 == 0) {
                    for (int j = 0; j < n; j++) sb.append(a[i][j]).append(' ');
                } else {
                    for (int j = n - 1; j >= 0; j--) sb.append(a[i][j]).append(' ');
                }
            }
            sb.append('\\n');
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J02104",
    name: "DANH SÁCH CẠNH",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Mảng, Set & Map",
    algoTag: "Chuyển Ma trận kề sang Danh sách cạnh đồ thị",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J02104",
    statement: [
      "Cho đồ thị vô hướng $G = \\langle V, E \\rangle$ gồm $N$ đỉnh ($N \\le 1000$) biểu diễn bằng <strong>ma trận kề</strong> $A[N][N]$. Hãy chuyển sang biểu diễn <strong>danh sách cạnh</strong> $(u, v)$ với $u < v$ theo thứ tự từ điển."
    ],
    inputSpec: "Dòng đầu ghi số đỉnh $N$ ($N \\le 1000$). $N$ dòng tiếp theo, mỗi dòng ghi $N$ số <code>0</code> hoặc <code>1</code>.",
    outputSpec: "In ra từng cạnh theo mẫu <code>(u,v)</code> (không có khoảng trắng sau dấu phẩy) trên từng dòng.",
    samples: [
      { input: "6\n0 1 1 0 1 0\n1 0 1 0 1 0\n1 1 0 1 0 0\n0 0 1 0 1 1\n1 1 0 1 0 1\n0 0 0 1 1 0", output: "(1,2)\n(1,3)\n(1,5)\n(2,3)\n(2,5)\n(3,4)\n(4,5)\n(4,6)\n(5,6)" }
    ],
    formula: "Vì đồ thị vô hướng có ma trận đối xứng, chỉ cần lấy các ô nửa trên đường chéo chính ($j > i$) có $A[i][j] = 1 \\to$ in <code>(i,j)</code> (đánh số từ 1).",
    hints: [
      "Với $N = 1000$ có tới $10^6$ số <code>0/1</code>: bắt buộc dùng <code>BufferedReader</code> + <code>StringTokenizer</code> và gom output vào <code>StringBuilder</code> để tránh TLE!"
    ],
    trap: "Đồ thị vô hướng mà in cả $j < i$ sẽ lặp đôi số cạnh; và dùng <code>Scanner</code> + <code>System.out.println</code> cho $10^6$ ô dễ bị TLE!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            StringTokenizer st = new StringTokenizer(br.readLine());
            for (int j = 1; j <= n; j++) {
                int x = Integer.parseInt(st.nextToken());
                if (j > i && x == 1) {
                    sb.append('(').append(i).append(',').append(j).append(")\\n");
                }
            }
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J03004",
    name: "CHUẨN HÓA XÂU HỌ TÊN - 1",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Xâu & BigInteger",
    algoTag: "trim() + split(\"\\\\s+\") + StringBuilder",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03004",
    statement: [
      "Một xâu họ tên được coi là viết chuẩn nếu chữ cái đầu tiên mỗi từ viết hoa, các chữ cái khác viết thường, giữa các từ chỉ có đúng 1 khoảng trắng và không có khoảng trắng thừa ở đầu/cuối. Hãy chuẩn hóa $T$ xâu họ tên."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$. Mỗi dòng tiếp theo là một xâu họ tên chưa chuẩn hóa (độ dài không quá 80).",
    outputSpec: "In ra từng xâu họ tên đã chuẩn hóa trên từng dòng.",
    samples: [
      { input: "3\n   nGuYEN    vAN    naM\ntRan           TRUNG hiEU\n      vO le         hOA bINh", output: "Nguyen Van Nam\nTran Trung Hieu\nVo Le Hoa Binh" }
    ],
    formula: "Quy trình chuẩn 3 bước: <code>s.trim().toLowerCase().split(\"\\\\s+\")</code> $\\to$ viết hoa <code>charAt(0)</code> mỗi từ $\\to$ ghép bằng <code>StringBuilder</code>.",
    hints: [
      "Đọc số bộ test bằng <code>Integer.parseInt(sc.nextLine().trim())</code> để không bao giờ bị trôi lệnh!",
      "Luôn gọi <code>.trim()</code> trước <code>.split(\"\\\\s+\")</code>."
    ],
    trap: "Quên <code>.trim()</code> trước <code>.split(\"\\\\s+\")</code> khi đầu dòng có dấu cách sẽ tạo ra <code>words[0] = \"\"</code> $\\to$ gọi <code>words[0].charAt(0)</code> bị <code>StringIndexOutOfBoundsException</code> (RTE)!",
    solution: `import java.util.*;

public class Main {
    static String normalize(String s) {
        String[] words = s.trim().toLowerCase().split("\\\\s+");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            if (words[i].isEmpty()) continue;
            if (sb.length() > 0) sb.append(' ');
            sb.append(Character.toUpperCase(words[i].charAt(0))).append(words[i].substring(1));
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = Integer.parseInt(sc.nextLine().trim());
        while (t-- > 0) {
            System.out.println(normalize(sc.nextLine()));
        }
    }
}`
  },
  {
    code: "J03025",
    name: "XÂU ĐỐI XỨNG",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Xâu & BigInteger",
    algoTag: "Đếm cặp khác nhau & Bẫy xâu độ dài lẻ",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03025",
    statement: [
      "Cho trước một xâu $S$ ($1 \\le |S| \\le 20$). Bạn phải thay đổi <strong>đúng một ký tự</strong> trong xâu $S$ (bắt buộc thay sang ký tự khác!) để xâu mới thu được là xâu đối xứng. Hãy kiểm tra xem có thực hiện được hay không."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). Mỗi dòng sau ghi một xâu $S$.",
    outputSpec: "In ra <code>YES</code> nếu thực hiện được, ngược lại in <code>NO</code>.",
    samples: [
      { input: "3\nabccaa\nabbcca\nabcda", output: "YES\nNO\nYES" }
    ],
    formula: "Gọi $d$ là số cặp $(i, n - 1 - i)$ khác nhau ($0 \\le i < \\lfloor n/2 \\rfloor$). Kết quả là <code>YES</code> $\\iff (d == 1) \\lor (d == 0 \\land n \\text{ lẻ})$!",
    hints: [
      "Đếm số cặp đối xứng khác nhau <code>diff</code>.",
      "<strong>Bẫy logic cực hay của bài này:</strong> Nếu <code>diff == 0</code> (xâu ban đầu đã đối xứng rồi!), vì đề bắt buộc thay đổi <strong>đúng 1 ký tự</strong>:<br/>• Nếu độ dài $n$ <strong>lẻ</strong> (vd <code>aba</code>): đổi ký tự chính giữa <code>b</code> thành <code>z</code> vẫn đối xứng $\\to$ <code>YES</code>!<br/>• Nếu độ dài $n$ <strong>chẵn</strong> (vd <code>abba</code>): đổi bất kỳ ký tự nào cũng phá đối xứng $\\to$ <code>NO</code>!"
    ],
    trap: "Quên trường hợp <code>diff == 0 && n % 2 == 1</code> là lý do 80% bài nộp bị WA ở câu này!",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            String s = sc.next();
            int n = s.length(), diff = 0;
            for (int i = 0; i < n / 2; i++) {
                if (s.charAt(i) != s.charAt(n - 1 - i)) diff++;
            }
            boolean ok = (diff == 1) || (diff == 0 && n % 2 == 1);
            System.out.println(ok ? "YES" : "NO");
        }
    }
}`
  },
  {
    code: "J03032",
    name: "ĐẢO TỪ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Xâu & BigInteger",
    algoTag: "StringBuilder.reverse() từng từ",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03032",
    statement: [
      "Cho một xâu ký tự $S$ gồm nhiều từ phân tách bởi khoảng trắng. Hãy đảo ngược thứ tự các ký tự của <strong>từng từ</strong> nhưng <strong>giữ nguyên thứ tự các từ</strong> trong câu."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$. Mỗi dòng sau là một xâu $S$ độ dài không quá 1000.",
    outputSpec: "In ra xâu sau khi đã đảo từng từ cho mỗi bộ test.",
    samples: [
      { input: "2\nABC DEF\n123 456", output: "CBA FED\n321 654" }
    ],
    formula: "Tách từng từ bằng <code>split(\"\\\\s+\")</code> rồi đảo mỗi từ bằng <code>new StringBuilder(w).reverse()</code>.",
    hints: [
      "Đọc số test bằng <code>Integer.parseInt(sc.nextLine().trim())</code> để tránh trôi lệnh.",
      "Gom từng từ đã đảo vào một <code>StringBuilder</code> chung rồi in 1 lần."
    ],
    trap: "Đừng đảo ngược nguyên cả dòng (<code>ABC DEF</code> sẽ thành <code>FED CBA</code> — sai thứ tự từ!).",
    solution: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = Integer.parseInt(sc.nextLine().trim());
        while (t-- > 0) {
            String[] words = sc.nextLine().trim().split("\\\\s+");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < words.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(new StringBuilder(words[i]).reverse());
            }
            System.out.println(sb);
        }
    }
}`
  },
  {
    code: "J04003",
    name: "PHÂN SỐ",
    level: "easy-med",
    levelText: "Cơ bản - Khá",
    category: "Hướng đối tượng (OOP)",
    algoTag: "Class Phân số & Rút gọn bằng GCD (long 10¹⁸)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J04003",
    statement: [
      "Viết chương trình khai báo lớp <code>PhanSo</code> gồm hai thuộc tính private là tử số và mẫu số (các số nguyên dương không quá 18 chữ số). Nhập vào một phân số, thực hiện rút gọn về dạng tối giản và in kết quả."
    ],
    inputSpec: "Một dòng gồm hai số nguyên dương lần lượt là tử số và mẫu số ($\\le 10^{18}$).",
    outputSpec: "Ghi ra phân số tối giản theo định dạng <code>tu/mau</code>.",
    samples: [
      { input: "123 456", output: "41/152" }
    ],
    formula: "$$g = \\gcd(a, b) \\implies \\frac{a}{b} = \\frac{a / g}{b / g}$$",
    hints: [
      "Vì tử và mẫu tới 18 chữ số ($\\le 10^{18}$), bắt buộc khai báo kiểu <code>long</code> (hoặc <code>BigInteger</code> cho bài cộng 2 phân số <code>J04004</code> vì $10^{18} \\times 10^{18} = 10^{36}$ tràn cả <code>long</code>!).",
      "Rút gọn ngay trong constructor và ghi đè <code>toString()</code>."
    ],
    trap: "Khai báo tử/mẫu bằng <code>int</code> sẽ nổ <code>InputMismatchException</code> khi gặp số 18 chữ số!",
    solution: `import java.util.*;

public class Main {
    static class PhanSo {
        private long tu, mau;

        PhanSo(long tu, long mau) {
            long g = gcd(tu, mau);
            this.tu = tu / g;
            this.mau = mau / g;
        }

        private static long gcd(long a, long b) {
            while (b != 0) {
                long r = a % b;
                a = b;
                b = r;
            }
            return a;
        }

        @Override
        public String toString() {
            return tu + "/" + mau;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println(new PhanSo(sc.nextLong(), sc.nextLong()));
    }
}`
  },
  {
    code: "J03013",
    name: "HIỆU SỐ NGUYÊN LỚN - 1",
    level: "med",
    levelText: "Trung bình",
    category: "Xâu & BigInteger",
    algoTag: "BigInteger |X − Y| + Đệm số 0 ở đầu",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03013",
    statement: [
      "Cho hai số nguyên lớn không âm $X$ và $Y$ có độ dài không quá $1000$ chữ số. Hãy tính giá trị tuyệt đối $|X - Y|$ và <strong>bổ sung các chữ số <code>0</code> ở đầu</strong> sao cho độ dài kết quả bằng độ dài lớn hơn giữa hai xâu đầu vào."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). Mỗi bộ test gồm 2 dòng ghi hai số $X$ và $Y$ (có thể chứa số <code>0</code> ở đầu).",
    outputSpec: "Với mỗi bộ test, in ra hiệu $|X - Y|$ đã đệm đủ số <code>0</code> ở đầu.",
    samples: [
      { input: "2\n978\n12977\n100\n1000000", output: "11999\n0999900" }
    ],
    formula: "Tính $D = |X - Y|$ bằng <code>BigInteger</code>, gọi $L = \\max(|s_1|, |s_2|)$, chừng nào $|\\text{str}(D)| < L$ thì chèn thêm <code>'0'</code> vào trước!",
    hints: [
      "Lưu độ dài chuỗi gốc trước khi tạo <code>BigInteger</code>: <code>int maxLen = Math.max(s1.length(), s2.length());</code>.",
      "Tính <code>String res = new BigInteger(s1).subtract(new BigInteger(s2)).abs().toString();</code> rồi đệm đủ <code>maxLen - res.length()</code> chữ số <code>'0'</code> ở đầu!"
    ],
    trap: "Nhìn ngay test mẫu #2: <code>1000000 - 100 = 999900</code> (6 chữ số) nhưng <code>maxLen = 7</code> nên BẮT BUỘC in <code>0999900</code> — nếu không đệm số 0 sẽ bị WA!",
    solution: `import java.math.BigInteger;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            String s1 = sc.next();
            String s2 = sc.next();
            int maxLen = Math.max(s1.length(), s2.length());
            String diff = new BigInteger(s1).subtract(new BigInteger(s2)).abs().toString();
            StringBuilder sb = new StringBuilder();
            for (int i = diff.length(); i < maxLen; i++) sb.append('0');
            sb.append(diff);
            System.out.println(sb);
        }
    }
}`
  },
  {
    code: "J03015",
    name: "HIỆU SỐ NGUYÊN LỚN - 2",
    level: "med",
    levelText: "Trung bình",
    category: "Xâu & BigInteger",
    algoTag: "BigInteger có dấu X − Y (không đệm 0)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J03015",
    statement: [
      "Cho hai số nguyên lớn không âm $X$ và $Y$ có độ dài không quá $1000$ chữ số (có thể chứa chữ số <code>0</code> vô nghĩa ở đầu). Hãy tính <strong>hiệu có dấu $X - Y$</strong> và in ra không có chữ số <code>0</code> vô nghĩa ở đầu (nếu bằng 0 thì in <code>0</code>)."
    ],
    inputSpec: "Chỉ gồm 2 dòng (KHÔNG có số bộ test $T$): dòng 1 ghi $X$, dòng 2 ghi $Y$.",
    outputSpec: "In ra giá trị $X - Y$ (có thể âm).",
    samples: [
      { input: "000123456789012345678901234567890\n00000000000000001234567890", output: "123456789012345678900000000000" }
    ],
    formula: "<code>new BigInteger(sc.next()).subtract(new BigInteger(sc.next()))</code> tự động bỏ số <code>0</code> thừa ở đầu và xử lý dấu âm chuẩn 100%!",
    hints: [
      "Chú ý sự khác biệt giữa <code>J03013</code> (có $T$ test, lấy trị tuyệt đối và đệm 0) với <code>J03015</code> (1 test duy nhất, hiệu có dấu, KHÔNG đệm 0)!"
    ],
    trap: "Rất nhiều bạn quen tay đọc <code>int t = sc.nextInt();</code> từ bài <code>J03013</code> sang bài này bị RTE/WA ngay!",
    solution: `import java.math.BigInteger;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BigInteger a = new BigInteger(sc.next());
        BigInteger b = new BigInteger(sc.next());
        System.out.println(a.subtract(b));
    }
}`
  },
  {
    code: "J04005",
    name: "KHAI BÁO LỚP THÍ SINH",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Cơ bản + Locale.US & printf %.1f",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J04005",
    statement: [
      "Xây dựng lớp <code>ThiSinh</code> gồm các thông tin: Họ tên, Ngày sinh, Điểm môn 1, Điểm môn 2, Điểm môn 3 và Tổng điểm. Hãy nhập thông tin 1 thí sinh và in ra kèm tổng điểm làm tròn 1 chữ số thập phân."
    ],
    inputSpec: "Gồm 5 dòng lần lượt: Họ tên, Ngày sinh, Điểm môn 1, Điểm môn 2, Điểm môn 3.",
    outputSpec: "In trên 1 dòng: <code>HoTen NgaySinh TongDiem</code> (làm tròn 1 chữ số thập phân).",
    samples: [
      { input: "Nguyen Hoang Ha\n11/10/2001\n4.5\n10.0\n5.5", output: "Nguyen Hoang Ha 11/10/2001 20.0" }
    ],
    formula: "Đóng gói thuộc tính trong class <code>ThiSinh</code> và trả về định dạng <code>String.format(Locale.US, \"%s %s %.1f\", name, dob, d1 + d2 + d3)</code> trong <code>toString()</code>.",
    hints: [
      "Đọc tất cả qua <code>sc.nextLine().trim()</code> kết hợp <code>Double.parseDouble(...)</code> để hoàn toàn miễn nhiễm trôi lệnh!"
    ],
    trap: "Quên định dạng <code>%.1f</code> (in thẳng <code>+ sum</code>) có thể in sai chữ số thập phân khi tổng là số lẻ như <code>19.55</code>!",
    solution: `import java.util.*;

public class Main {
    static class ThiSinh {
        private String name, dob;
        private double total;

        ThiSinh(String name, String dob, double d1, double d2, double d3) {
            this.name = name;
            this.dob = dob;
            this.total = d1 + d2 + d3;
        }

        @Override
        public String toString() {
            return String.format(Locale.US, "%s %s %.1f", name, dob, total);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String name = sc.nextLine().trim();
        String dob = sc.nextLine().trim();
        double d1 = Double.parseDouble(sc.nextLine().trim());
        double d2 = Double.parseDouble(sc.nextLine().trim());
        double d3 = Double.parseDouble(sc.nextLine().trim());
        System.out.println(new ThiSinh(name, dob, d1, d2, d3));
    }
}`
  },
  {
    code: "J04015",
    name: "TÍNH THU NHẬP GIÁO VIÊN",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Tách chuỗi Mã ngạch (substring) + Phụ cấp",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J04015",
    statement: [
      "Mỗi giáo viên có mã ngạch gồm 4 ký tự: 2 ký tự đầu là chức vụ (<code>HT</code>: Hiệu trưởng phụ cấp <strong>2.000.000</strong>; <code>HP</code>: Hiệu phó phụ cấp <strong>900.000</strong>; <code>GV</code>: Giáo viên phụ cấp <strong>500.000</strong>), 2 ký tự sau là <strong>bậc lương</strong> (từ <code>01</code> đến <code>99</code>).",
      "Thu nhập = <code>Lương cơ bản × Bậc lương + Phụ cấp</code>. Hãy in ra: Mã ngạch, Họ tên, Bậc lương, Phụ cấp, Thu nhập."
    ],
    inputSpec: "Gồm 3 dòng: Mã ngạch, Họ tên, Lương cơ bản (nguyên dương $\\le 10^8$).",
    outputSpec: "In trên 1 dòng: <code>MaNgach HoTen BacLuong PhuCap ThuNhap</code>.",
    samples: [
      { input: "HP04\nTran Quoc Huy\n1578000", output: "HP04 Tran Quoc Huy 4 900000 7212000" }
    ],
    formula: "Chức vụ: <code>code.substring(0, 2)</code>; Bậc lương: <code>Integer.parseInt(code.substring(2))</code>; Thu nhập tính bằng kiểu <code>long</code>.",
    hints: [
      "Bậc lương in ra là số nguyên không có số <code>0</code> ở đầu (<code>HP04</code> $\\to$ in <code>4</code>, không in <code>04</code>) — <code>Integer.parseInt(code.substring(2))</code> tự xử lý sạch đẹp!"
    ],
    trap: "So sánh chức vụ bằng <code>code.substring(0, 2).equals(\"HT\")</code> — tuyệt đối không dùng <code>==</code>!",
    solution: `import java.util.*;

public class Main {
    static class GiaoVien {
        private String code, name;
        private int level;
        private long allowance, income;

        GiaoVien(String code, String name, long baseSalary) {
            this.code = code;
            this.name = name;
            String role = code.substring(0, 2);
            this.level = Integer.parseInt(code.substring(2));
            if (role.equals("HT")) this.allowance = 2_000_000L;
            else if (role.equals("HP")) this.allowance = 900_000L;
            else this.allowance = 500_000L;
            this.income = baseSalary * level + allowance;
        }

        @Override
        public String toString() {
            return code + " " + name + " " + level + " " + allowance + " " + income;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String code = sc.nextLine().trim();
        String name = sc.nextLine().trim();
        long base = Long.parseLong(sc.nextLine().trim());
        System.out.println(new GiaoVien(code, name, base));
    }
}`
  },
  {
    code: "J05003",
    name: "DANH SÁCH ĐỐI TƯỢNG SINH VIÊN - 1",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Tự tăng mã B20DCCN001 + Chuẩn hóa ngày dd/MM/yyyy",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J05003",
    statement: [
      "Nhập danh sách $N$ sinh viên, mỗi sinh viên gồm: Họ tên, Lớp, Ngày sinh (có thể viết thiếu số 0 như <code>2/2/2000</code>), Điểm GPA. Tự động cấp mã sinh viên từ <code>B20DCCN001</code>, chuẩn hóa ngày sinh về dạng <code>dd/MM/yyyy</code> và in GPA 2 chữ số thập phân."
    ],
    inputSpec: "Dòng đầu ghi $N$ ($0 < N < 50$). Mỗi sinh viên gồm 4 dòng: Họ tên, Lớp, Ngày sinh, GPA.",
    outputSpec: "In danh sách sinh viên, mỗi người trên 1 dòng: <code>MaSV HoTen Lop NgaySinh GPA</code>.",
    samples: [
      { input: "1\nNguyen Van An\nD20CQCN01-B\n2/12/2002\n3.19", output: "B20DCCN001 Nguyen Van An D20CQCN01-B 02/12/2002 3.19" }
    ],
    formula: "Chuẩn hóa ngày sinh không cần lo lỗi múi giờ: tách <code>dob.split(\"/\")</code> rồi định dạng <code>String.format(\"%02d/%02d/%04d\", d, m, y)</code>!",
    hints: [
      "Cấp mã tự động 3 chữ số: <code>String.format(\"B20DCCN%03d\", idx)</code>.",
      "Đọc số nguyên $N$ và số thực GPA bằng <code>Integer.parseInt(sc.nextLine().trim())</code> & <code>Double.parseDouble(sc.nextLine().trim())</code> để không bao giờ bị trôi lệnh."
    ],
    trap: "Bài <code>J05003</code> chỉ chuẩn hóa ngày sinh (chưa yêu cầu chuẩn hóa họ tên hay sắp xếp; còn <code>J05004</code> thêm chuẩn hóa họ tên và <code>J05005</code> thêm sắp xếp GPA giảm dần!).",
    solution: `import java.util.*;

public class Main {
    static class SinhVien {
        private String id, name, cls, dob;
        private double gpa;

        SinhVien(int idx, String name, String cls, String dob, double gpa) {
            this.id = String.format("B20DCCN%03d", idx);
            this.name = name;
            this.cls = cls;
            this.dob = fixDate(dob);
            this.gpa = gpa;
        }

        private static String fixDate(String s) {
            String[] p = s.trim().split("/");
            return String.format("%02d/%02d/%04d",
                Integer.parseInt(p[0]), Integer.parseInt(p[1]), Integer.parseInt(p[2]));
        }

        @Override
        public String toString() {
            return String.format(Locale.US, "%s %s %s %s %.2f", id, name, cls, dob, gpa);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 1; i <= n; i++) {
            SinhVien sv = new SinhVien(
                i,
                sc.nextLine().trim(),
                sc.nextLine().trim(),
                sc.nextLine().trim(),
                Double.parseDouble(sc.nextLine().trim())
            );
            System.out.println(sv);
        }
    }
}`
  },
  {
    code: "J05018",
    name: "BẢNG ĐIỂM HỌC SINH",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP + BigDecimal ROUND_HALF_UP & Comparable",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J05018",
    statement: [
      "Cho danh sách $N$ học sinh với điểm 10 môn học (2 môn đầu Toán, Tiếng Việt tính <strong>hệ số 2</strong>; 8 môn sau hệ số 1). Tính điểm trung bình làm tròn 1 chữ số thập phân và xếp loại: $\\ge 9.0$: <code>XUAT SAC</code>; $8.0 \\to 8.9$: <code>GIOI</code>; $7.0 \\to 7.9$: <code>KHA</code>; $5.0 \\to 6.9$: <code>TB</code>; $< 5.0$: <code>YEU</code>.",
      "Sắp xếp danh sách theo <strong>Điểm TB giảm dần</strong>; nếu bằng nhau thì theo <strong>Mã HS tăng dần</strong> (<code>HS01</code>, <code>HS02</code>...)."
    ],
    inputSpec: "Dòng đầu ghi $N$ ($N \\le 50$). Mỗi học sinh gồm 2 dòng: dòng 1 ghi Họ tên, dòng 2 ghi 10 điểm số thực.",
    outputSpec: "In ra danh sách đã sắp xếp: <code>MaHS HoTen DTB XepLoai</code>.",
    samples: [
      { input: "3\nLuu Thuy Nhi\n9.3  9.0  7.1  6.5  6.2  6.0  8.2  6.7  4.8  5.5\nLe Van Tam\n8.0  8.0  5.5  9.0  6.8  9.0  7.2  8.3  7.2  6.8\nNguyen Thai Binh\n9.0  6.4  6.0  7.5  6.7  5.5  5.0  6.0  6.0  6.0", output: "HS02 Le Van Tam 7.7 KHA\nHS01 Luu Thuy Nhi 7.3 KHA\nHS03 Nguyen Thai Binh 6.6 TB" }
    ],
    formula: "$$\\text{ĐTB} = \\frac{2 d_0 + 2 d_1 + \\sum_{i=2}^{9} d_i}{12} \\xrightarrow{\\texttt{RoundingMode.HALF\\_UP}} 0.1$$",
    hints: [
      "<strong>Bẫy kinh điển trên học sinh <code>HS02 Le Van Tam</code>:</strong> $91.8 / 12 = 7.65$, nhưng trong kiểu <code>double</code> lại là <code>7.6499999999999995</code> $\\to$ <code>printf(\"%.1f\")</code> sẽ in sai thành <code>7.6</code>!",
      "Dùng <code>BigDecimal</code> + <code>divide(BigDecimal.valueOf(12), 1, RoundingMode.HALF_UP)</code> giúp ra đúng <code>7.7</code> 100% không bao giờ dính sai số dấu phẩy động!"
    ],
    trap: "Chú ý xếp loại viết hoa không dấu đúng chuẩn đề: <code>XUAT SAC</code>, <code>GIOI</code>, <code>KHA</code>, <code>TB</code>, <code>YEU</code>.",
    solution: `import java.math.*;
import java.util.*;

public class Main {
    static class HocSinh implements Comparable<HocSinh> {
        String id, name, rank;
        BigDecimal avg;

        HocSinh(int idx, String name, String[] tokens) {
            this.id = String.format("HS%02d", idx);
            this.name = name;
            BigDecimal sum = BigDecimal.ZERO;
            for (int i = 0; i < 10; i++) {
                BigDecimal d = new BigDecimal(tokens[i]);
                sum = sum.add(i < 2 ? d.multiply(BigDecimal.valueOf(2)) : d);
            }
            this.avg = sum.divide(BigDecimal.valueOf(12), 1, RoundingMode.HALF_UP);
            double v = this.avg.doubleValue();
            if (v >= 9.0) this.rank = "XUAT SAC";
            else if (v >= 8.0) this.rank = "GIOI";
            else if (v >= 7.0) this.rank = "KHA";
            else if (v >= 5.0) this.rank = "TB";
            else this.rank = "YEU";
        }

        @Override
        public int compareTo(HocSinh o) {
            int cmp = o.avg.compareTo(this.avg);
            return cmp != 0 ? cmp : this.id.compareTo(o.id);
        }

        @Override
        public String toString() {
            return id + " " + name + " " + avg + " " + rank;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        List<HocSinh> list = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            String name = sc.nextLine().trim();
            String[] toks = sc.nextLine().trim().split("\\\\s+");
            list.add(new HocSinh(i, name, toks));
        }
        Collections.sort(list);
        for (HocSinh hs : list) System.out.println(hs);
    }
}`
  },
  {
    code: "J05024",
    name: "LIỆT KÊ SINH VIÊN THEO NGÀNH",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "OOP Truy vấn lọc theo Mã ngành + Ngoại lệ lớp E",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J05024",
    statement: [
      "Cho danh sách $N$ sinh viên (Mã SV, Họ tên, Lớp, Email) và $Q$ truy vấn tên ngành học (<code>Ke toan</code> $\\to$ <code>DCKT</code>, <code>Cong nghe thong tin</code> $\\to$ <code>DCCN</code>, <code>An toan thong tin</code> $\\to$ <code>DCAT</code>, <code>Vien thong</code> $\\to$ <code>DCVT</code>, <code>Dien tu</code> $\\to$ <code>DCDT</code>).",
      "<strong>Quy tắc đặc biệt của PTIT:</strong> Riêng 2 ngành <strong>Công nghệ thông tin</strong> và <strong>An toàn thông tin</strong> phải <strong>LOẠI BỎ các sinh viên lớp bắt đầu bằng chữ <code>E</code></strong> (ví dụ <code>E15CQCN01-B</code>)!"
    ],
    inputSpec: "Dòng đầu ghi $N$ ($N \\le 1000$), tiếp theo $N$ sinh viên (mỗi sinh viên 4 dòng). Tiếp theo là số truy vấn $Q$ và $Q$ dòng tên ngành.",
    outputSpec: "Với mỗi truy vấn, in dòng tiêu đề <code>DANH SACH SINH VIEN NGANH &lt;TEN_NGANH_IN_HOA&gt;:</code> và các sinh viên thỏa mãn theo đúng thứ tự nhập.",
    samples: [
      { input: "4\nB16DCCN011\nNguyen Trong Duc Anh\nD16CNPM1\nsv1@stu.ptit.edu.vn\nB15DCCN215\nTo Ngoc Hieu\nD15CNPM3\nsv2@stu.ptit.edu.vn\nB15DCKT150\nNguyen Ngoc Son\nD15CQKT02-B\nsv3@stu.ptit.edu.vn\nB15DCKT199\nNguyen Trong Tung\nD15CQKT02-B\nsv4@stu.ptit.edu.vn\n1\nKe toan", output: "DANH SACH SINH VIEN NGANH KE TOAN:\nB15DCKT150 Nguyen Ngoc Son D15CQKT02-B sv3@stu.ptit.edu.vn\nB15DCKT199 Nguyen Trong Tung D15CQKT02-B sv4@stu.ptit.edu.vn" }
    ],
    formula: "Lấy mã ngành 4 ký tự từ mã SV: <code>major = id.substring(3, 7)</code>; nếu truy vấn là <code>DCCN</code> hoặc <code>DCAT</code> thì thêm điều kiện <code>!cls.startsWith(\"E\")</code>!",
    hints: [
      "Ánh xạ tên ngành in hoa sang mã ngành 4 chữ bằng <code>Map</code> hoặc <code>switch</code>.",
      "Đừng sắp xếp danh sách sinh viên — bài yêu cầu giữ nguyên thứ tự nhập!"
    ],
    trap: "Quên điều kiện loại trừ sinh viên lớp bắt đầu bằng <code>'E'</code> cho 2 ngành CNTT & ATTT là cái bẫy WA kinh điển nhất của bài <code>J05024</code>!",
    solution: `import java.util.*;

public class Main {
    static class SinhVien {
        String id, name, cls, email, major;

        SinhVien(String id, String name, String cls, String email) {
            this.id = id;
            this.name = name;
            this.cls = cls;
            this.email = email;
            this.major = id.substring(3, 7);
        }

        @Override
        public String toString() {
            return id + " " + name + " " + cls + " " + email;
        }
    }

    static String mapMajor(String upperName) {
        switch (upperName) {
            case "KE TOAN": return "DCKT";
            case "CONG NGHE THONG TIN": return "DCCN";
            case "AN TOAN THONG TIN": return "DCAT";
            case "VIEN THONG": return "DCVT";
            default: return "DCDT";
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        List<SinhVien> ds = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            ds.add(new SinhVien(
                sc.nextLine().trim(), sc.nextLine().trim(),
                sc.nextLine().trim(), sc.nextLine().trim()
            ));
        }
        int q = Integer.parseInt(sc.nextLine().trim());
        while (q-- > 0) {
            String query = sc.nextLine().trim().toUpperCase();
            String code = mapMajor(query);
            System.out.println("DANH SACH SINH VIEN NGANH " + query + ":");
            for (SinhVien sv : ds) {
                if (!sv.major.equals(code)) continue;
                if ((code.equals("DCCN") || code.equals("DCAT")) && sv.cls.startsWith("E")) continue;
                System.out.println(sv);
            }
        }
    }
}`
  },
  {
    code: "J05033",
    name: "SẮP XẾP THỜI GIAN",
    level: "med",
    levelText: "Trung bình",
    category: "Hướng đối tượng (OOP)",
    algoTag: "Comparable<Time> 3 tiêu chí (giờ, phút, giây)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J05033",
    statement: [
      "Cho $N$ giá trị thời gian biểu diễn bởi 3 số nguyên: giờ ($0 \\le h \\le 99$), phút ($0 \\le m \\le 59$), giây ($0 \\le s \\le 59$). Hãy sắp xếp các mốc thời gian theo thứ tự tăng dần."
    ],
    inputSpec: "Dòng đầu ghi $N$ ($N \\le 5000$). $N$ dòng tiếp theo, mỗi dòng ghi 3 số nguyên $h, m, s$.",
    outputSpec: "In ra $N$ mốc thời gian đã sắp xếp tăng dần trên từng dòng.",
    samples: [
      { input: "3\n11 20 20\n14 20 14\n11 15 12", output: "11 15 12\n11 20 20\n14 20 14" }
    ],
    formula: "Quy đổi sang tổng số giây $T = 3600h + 60m + s$ rồi so sánh trực tiếp <code>Integer.compare(this.totalSec, o.totalSec)</code>!",
    hints: [
      "Quy đổi 3 trường <code>(h, m, s)</code> về 1 số nguyên <code>totalSec = h * 3600 + m * 60 + s</code> giúp <code>compareTo</code> rút gọn chỉ còn đúng 1 dòng!"
    ],
    trap: "Đề ghi $N \\le 5000$, nên gom kết quả vào <code>StringBuilder</code> in 1 lần để tốc độ xuất nhanh và mượt.",
    solution: `import java.util.*;

public class Main {
    static class Time implements Comparable<Time> {
        int h, m, s, total;

        Time(int h, int m, int s) {
            this.h = h; this.m = m; this.s = s;
            this.total = h * 3600 + m * 60 + s;
        }

        @Override
        public int compareTo(Time o) {
            return Integer.compare(this.total, o.total);
        }

        @Override
        public String toString() {
            return h + " " + m + " " + s;
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Time> list = new ArrayList<>(n);
        for (int i = 0; i < n; i++) {
            list.add(new Time(sc.nextInt(), sc.nextInt(), sc.nextInt()));
        }
        Collections.sort(list);
        StringBuilder sb = new StringBuilder();
        for (Time t : list) sb.append(t).append('\\n');
        System.out.print(sb);
    }
}`
  },
  {
    code: "J07002",
    name: "TÍNH TỔNG",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "Đọc File DATA.in + Lọc int 32-bit bằng try-catch",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07002",
    statement: [
      "Cho file văn bản <code>DATA.in</code> chứa cả chữ cái, ký hiệu và các con số nguyên lớn nhỏ trộn lẫn nhau. Hãy tính tổng tất cả các số có thể biểu diễn bằng <strong>kiểu số nguyên <code>int</code> 32-bit</strong> có mặt trong file."
    ],
    inputSpec: "Đọc từ file <code>DATA.in</code> (tối đa 1000 dòng).",
    outputSpec: "Ghi ra một số nguyên duy nhất (kiểu <code>long</code>) là tổng tìm được.",
    samples: [
      { input: "12 3 4 5 6 7\nAaa 1 1 Bbb XXX yyy 5 5\n999999999999999999999999\n9", output: "58" }
    ],
    formula: "Duyệt từng token <code>sc.next()</code>: thử <code>Integer.parseInt(tok)</code> — nếu không ném <code>NumberFormatException</code> thì chắc chắn là số nguyên hợp lệ trong miền $[-2^{31},\\; 2^{31}-1]$ $\\to$ cộng vào biến <code>long sum</code>!",
    hints: [
      "Biến tích lũy <strong>phải là <code>long sum</code></strong> vì tổng nhiều số kiểu <code>int</code> có thể vượt $2.1 \\times 10^9$!",
      "Số <code>999999999999999999999999</code> trong mẫu tự động bị <code>Integer.parseInt</code> từ chối bằng ngoại lệ <code>NumberFormatException</code> và bị bỏ qua cực gọn!"
    ],
    trap: "Quên khai báo <code>long sum</code> (dùng <code>int sum</code>) sẽ tràn số trên test lớn gây WA!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("DATA.in"));
        long sum = 0;
        while (sc.hasNext()) {
            String tok = sc.next();
            try {
                sum += Integer.parseInt(tok);
            } catch (NumberFormatException ignored) {
            }
        }
        sc.close();
        System.out.println(sum);
    }
}`
  },
  {
    code: "J07004",
    name: "SỐ KHÁC NHAU TRONG FILE - 1",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "Đọc File DATA.in $10^5$ số + Mảng đếm int[1000]",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07004",
    statement: [
      "Cho file văn bản <code>DATA.in</code> có không quá $100.000$ số nguyên dương, các số đều <strong>nhỏ hơn 1000</strong>. Hãy liệt kê các số khác nhau xuất hiện trong file theo thứ tự tăng dần kèm số lần xuất hiện của chúng."
    ],
    inputSpec: "Đọc từ file văn bản <code>DATA.in</code>.",
    outputSpec: "Mỗi dòng ghi giá trị số và số lần xuất hiện, cách nhau một khoảng trắng, theo thứ tự giá trị tăng dần.",
    samples: [
      { input: "10 20 10 5 20 10", output: "5 1\n10 3\n20 2" }
    ],
    formula: "Vì mọi số đều $< 1000$, mảng đếm trực tiếp <code>int[] cnt = new int[1000]</code> chạy trong $O(N)$ nhanh hơn và tốn ít RAM hơn <code>TreeMap</code> rất nhiều!",
    hints: [
      "Dùng <code>BufferedReader</code> + <code>StringTokenizer</code> đọc <code>DATA.in</code> (hoặc <code>Scanner</code>) để đếm vào <code>cnt[x]++</code>.",
      "Duyệt <code>for (int i = 0; i < 1000; i++)</code> nếu <code>cnt[i] > 0</code> thì in <code>i + \" \" + cnt[i]</code>."
    ],
    trap: "Trên $10^5$ số nguyên, dùng <code>BufferedReader</code> đọc file sẽ nhanh hơn <code>Scanner</code> gần 10 lần và an toàn tuyệt đối với giới hạn 2s!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new FileReader("DATA.in"));
        int[] cnt = new int[1000];
        String line;
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line);
            while (st.hasMoreTokens()) {
                cnt[Integer.parseInt(st.nextToken())]++;
            }
        }
        br.close();
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 1000; i++) {
            if (cnt[i] > 0) sb.append(i).append(' ').append(cnt[i]).append('\\n');
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J07005",
    name: "SỐ KHÁC NHAU TRONG FILE - 2",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "File nhị phân DataInputStream · DATA.IN (viết hoa!)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07005",
    statement: [
      "Cho <strong>file nhị phân <code>DATA.IN</code></strong> gồm đúng $100.000$ số nguyên kiểu <code>int</code> (ghi bằng <code>DataOutputStream.writeInt()</code>), các giá trị đều dương và nhỏ hơn 1000. Hãy liệt kê các số khác nhau theo thứ tự tăng dần kèm số lần xuất hiện."
    ],
    inputSpec: "File nhị phân <strong><code>DATA.IN</code></strong> (chú ý cả phần mở rộng <code>.IN</code> viết hoa!). <em>(Chạy thử trên web sẽ tự tạo file nhị phân mẫu từ ô Input!)</em>",
    outputSpec: "Mỗi dòng ghi một số và số lần xuất hiện tăng dần.",
    samples: [
      { input: "10 20 10 5 20 10", output: "5 1\n10 3\n20 2" }
    ],
    formula: "Mở luồng nhị phân tầng đệm <code>DataInputStream dis = new DataInputStream(new BufferedInputStream(new FileInputStream(\"DATA.IN\")));</code> rồi đọc liên tục <code>dis.readInt()</code> cho tới khi gặp <code>EOFException</code>!",
    hints: [
      "Bọc thêm <code>BufferedInputStream</code> bên ngoài <code>FileInputStream</code> giúp đọc 100.000 số <code>int</code> nhanh hơn ~20 lần (chỉ tốn ~15ms thay vì gọi 100.000 syscall đĩa!).",
      "Dùng vòng <code>while (true) { cnt[dis.readInt()]++; }</code> bắt <code>EOFException</code> giúp chạy đúng cho cả file mẫu nhỏ lẫn file thật 100.000 số!"
    ],
    trap: "Bẫy kinh điển nhất bài <code>J07005</code>: tên file là <strong><code>DATA.IN</code></strong> (viết hoa <code>.IN</code>!), khác hẳn <code>DATA.in</code> của <code>J07004</code> và <code>J07006</code>!",
    solution: `import java.io.*;

public class Main {
    public static void main(String[] args) throws Exception {
        int[] cnt = new int[1000];
        try (DataInputStream dis = new DataInputStream(new BufferedInputStream(new FileInputStream("DATA.IN")))) {
            while (true) {
                cnt[dis.readInt()]++;
            }
        } catch (EOFException ignored) {
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 1000; i++) {
            if (cnt[i] > 0) sb.append(i).append(' ').append(cnt[i]).append('\\n');
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J07006",
    name: "SỐ KHÁC NHAU TRONG FILE - 3",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "File nhị phân ObjectInputStream · ArrayList<Integer>",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07006",
    statement: [
      "Cho <strong>file nhị phân <code>DATA.in</code></strong> lưu trữ một đối tượng <code>ArrayList&lt;Integer&gt;</code> (tối đa $100.000$ phần tử, mỗi số $< 1000$). Hãy đọc đối tượng đó và liệt kê các số khác nhau tăng dần cùng số lần xuất hiện."
    ],
    inputSpec: "File nhị phân <code>DATA.in</code> chứa đối tượng <code>ArrayList&lt;Integer&gt;</code>. <em>(Chạy thử trên web sẽ tự đóng gói dãy số ở ô Input thành <code>ArrayList&lt;Integer&gt;</code> trong <code>DATA.in</code>!)</em>",
    outputSpec: "Mỗi dòng ghi một số và số lần xuất hiện theo thứ tự tăng dần.",
    samples: [
      { input: "10 20 10 5 20 10", output: "5 1\n10 3\n20 2" }
    ],
    formula: "<code>ObjectInputStream ois = new ObjectInputStream(new BufferedInputStream(new FileInputStream(\"DATA.in\")));</code> $\\to$ <code>ArrayList&lt;Integer&gt; list = (ArrayList&lt;Integer&gt;) ois.readObject();</code>",
    hints: [
      "Khuôn mẫu <code>ObjectInputStream</code> này là nền tảng cho hàng loạt bài điểm cao trên CodePTIT Java: <code>J07015</code> (Số nguyên tố trong file nhị phân), <code>J07029</code>, <code>J07030</code>, <code>J07032</code>!"
    ],
    trap: "Quên thêm <code>throws Exception</code> (hoặc <code>IOException, ClassNotFoundException</code>) sẽ gây lỗi biên dịch <strong>CE</strong> ở dòng <code>ois.readObject()</code>!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    @SuppressWarnings("unchecked")
    public static void main(String[] args) throws Exception {
        int[] cnt = new int[1000];
        try (ObjectInputStream ois = new ObjectInputStream(new BufferedInputStream(new FileInputStream("DATA.in")))) {
            ArrayList<Integer> list = (ArrayList<Integer>) ois.readObject();
            for (int x : list) cnt[x]++;
        }
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < 1000; i++) {
            if (cnt[i] > 0) sb.append(i).append(' ').append(cnt[i]).append('\\n');
        }
        System.out.print(sb);
    }
}`
  },
  {
    code: "J07021",
    name: "CHUẨN HÓA XÂU HỌ TÊN TRONG FILE",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "Đọc File DATA.in dừng khi gặp \"END\"",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07021",
    statement: [
      "Cho file văn bản <code>DATA.in</code> chứa danh sách các xâu họ tên chưa chuẩn hóa (mỗi dòng 1 xâu, kết thúc bằng dòng chứa chữ <code>END</code>). Hãy chuẩn hóa và in ra tất cả các họ tên trước dòng <code>END</code>."
    ],
    inputSpec: "Đọc từ file <code>DATA.in</code>, kết thúc khi gặp dòng <code>END</code>.",
    outputSpec: "In ra từng họ tên đã chuẩn hóa trên từng dòng.",
    samples: [
      { input: "   nGuYEN    vAN    naM\ntRan           TRUNG hiEU\n      vO le         hOA bINh\nEND", output: "Nguyen Van Nam\nTran Trung Hieu\nVo Le Hoa Binh" }
    ],
    formula: "Kiểm tra điều kiện dừng bằng <code>if (line.equals(\"END\")) break;</code> (nhớ <code>trim()</code> trước khi so sánh!).",
    hints: [
      "Bỏ qua các dòng rỗng (nếu có) bằng <code>if (line.isEmpty()) continue;</code>."
    ],
    trap: "Quên dùng <code>.equals(\"END\")</code> mà viết <code>line == \"END\"</code> sẽ khiến chương trình không dừng ở dòng <code>END</code> và in ra cả chữ <code>End</code>!",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("DATA.in"));
        while (sc.hasNextLine()) {
            String line = sc.nextLine().trim();
            if (line.equals("END")) break;
            if (line.isEmpty()) continue;
            String[] words = line.toLowerCase().split("\\\\s+");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < words.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(Character.toUpperCase(words[i].charAt(0))).append(words[i].substring(1));
            }
            System.out.println(sb);
        }
        sc.close();
    }
}`
  },
  {
    code: "J07037",
    name: "DANH SÁCH DOANH NGHIỆP",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "OOP đọc File DN.in + Comparable theo Mã DN",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07037",
    statement: [
      "Cho file <code>DN.in</code> chứa danh sách $N$ doanh nghiệp tiếp nhận sinh viên thực tập, mỗi doanh nghiệp gồm 3 dòng: Mã doanh nghiệp, Tên doanh nghiệp, Số sinh viên có thể nhận. Hãy sắp xếp danh sách theo <strong>Mã doanh nghiệp tăng dần</strong> (thứ tự từ điển)."
    ],
    inputSpec: "File <code>DN.in</code>: dòng đầu là $N$, sau đó mỗi doanh nghiệp gồm 3 dòng.",
    outputSpec: "In danh sách đã sắp xếp: <code>MaDN TenDN SoSV</code>.",
    samples: [
      { input: "4\nVIETTEL\nTAP DOAN VIEN THONG QUAN DOI VIETTEL\n40\nFSOFT\nCONG TY TNHH PHAN MEM FPT - FPT SOFTWARE\n300\nVNPT\nTAP DOAN BUU CHINH VIEN THONG VIET NAM\n200\nSUN\nSUN*\n50", output: "FSOFT CONG TY TNHH PHAN MEM FPT - FPT SOFTWARE 300\nSUN SUN* 50\nVIETTEL TAP DOAN VIEN THONG QUAN DOI VIETTEL 40\nVNPT TAP DOAN BUU CHINH VIEN THONG VIET NAM 200" }
    ],
    formula: "Cài <code>implements Comparable&lt;DoanhNghiep&gt;</code> với <code>return this.code.compareTo(o.code);</code>.",
    hints: [
      "Đọc bằng <code>Scanner sc = new Scanner(new File(\"DN.in\"));</code> và luôn parse số qua <code>Integer.parseInt(sc.nextLine().trim())</code>."
    ],
    trap: "Tên file là <code>DN.in</code> (không phải <code>DATA.in</code>!).",
    solution: `import java.io.*;
import java.util.*;

public class Main {
    static class DoanhNghiep implements Comparable<DoanhNghiep> {
        String code, name;
        int slots;

        DoanhNghiep(String code, String name, int slots) {
            this.code = code;
            this.name = name;
            this.slots = slots;
        }

        @Override
        public int compareTo(DoanhNghiep o) {
            return this.code.compareTo(o.code);
        }

        @Override
        public String toString() {
            return code + " " + name + " " + slots;
        }
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("DN.in"));
        int n = Integer.parseInt(sc.nextLine().trim());
        List<DoanhNghiep> list = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            list.add(new DoanhNghiep(
                sc.nextLine().trim(),
                sc.nextLine().trim(),
                Integer.parseInt(sc.nextLine().trim())
            ));
        }
        sc.close();
        Collections.sort(list);
        for (DoanhNghiep dn : list) System.out.println(dn);
    }
}`
  },
  {
    code: "J07051",
    name: "TÍNH TIỀN PHÒNG",
    level: "med",
    levelText: "Trung bình",
    category: "File Văn Bản & Nhị Phân (J07xxx)",
    algoTag: "OOP File KHACHHANG.in + LocalDate + Chuẩn hóa tên",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J07051",
    statement: [
      "Đọc danh sách khách hàng từ file <code>KHACHHANG.in</code>: mỗi người gồm 5 dòng (Tên khách hàng chưa chuẩn, Số phòng, Ngày nhận phòng, Ngày trả phòng — ngày có thể thiếu số 0 như <code>5/6/2010</code>, Tiền dịch vụ phát sinh).",
      "Đơn giá theo chữ số đầu của phòng: Tầng 1: <strong>25</strong>, Tầng 2: <strong>34</strong>, Tầng 3: <strong>50</strong>, Tầng 4: <strong>80</strong>. Số ngày ở tính cả ngày nhận và ngày trả. Chuẩn hóa tên khách hàng và sắp xếp hóa đơn theo <strong>tổng tiền giảm dần</strong>."
    ],
    inputSpec: "File <code>KHACHHANG.in</code>: dòng đầu là $N$, sau đó mỗi khách hàng 5 dòng.",
    outputSpec: "In danh sách giảm dần theo thành tiền: <code>MaKH HoTenChuan SoPhong SoNgay ThanhTien</code>.",
    samples: [
      { input: "3\nhuynh VAN Thanh   \n103 \n5/6/2010   \n5/6/2010   \n15\nle   DUC cong  \n106 \n08/03/2010   \n1/5/2010   \n220\nTran Thi Bich Tuyen   \n207 \n10/04/2010   \n21/04/2010   \n96", output: "KH02 Le Duc Cong 106 55 1595\nKH03 Tran Thi Bich Tuyen 207 12 504\nKH01 Huynh Van Thanh 103 1 40" }
    ],
    formula: "Dùng <code>DateTimeFormatter.ofPattern(\"d/M/yyyy\")</code> parse được CẢ <code>5/6/2010</code> lẫn <code>08/03/2010</code>, rồi tính <code>days = ChronoUnit.DAYS.between(d1, d2) + 1</code>!",
    hints: [
      "<strong>Điểm ăn tiền của bài tổng hợp OOP + File + Date này:</strong> kết hợp cả 4 kỹ năng trong 1 bài: (1) Đọc file <code>KHACHHANG.in</code> + <code>trim()</code> mọi dòng; (2) Chuẩn hóa tên; (3) Parse ngày thiếu số 0 bằng mẫu <code>\"d/M/yyyy\"</code>; (4) Sắp xếp <code>Long.compare(o.total, this.total)</code>!"
    ],
    trap: "Rất nhiều bạn dùng <code>\"dd/MM/yyyy\"</code> với <code>LocalDate.parse</code> bị ném <code>DateTimeParseException</code> (RTE) khi gặp ngày <code>5/6/2010</code> — phải dùng mẫu <strong><code>\"d/M/yyyy\"</code></strong> (1 chữ <code>d</code>, 1 chữ <code>M</code>) mới nhận cả 1 và 2 chữ số!",
    solution: `import java.io.*;
import java.time.*;
import java.time.format.*;
import java.time.temporal.ChronoUnit;
import java.util.*;

public class Main {
    static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("d/M/yyyy");

    static class KhachHang implements Comparable<KhachHang> {
        String id, name, room;
        long days, total;

        KhachHang(int idx, String rawName, String room, String dIn, String dOut, long extra) {
            this.id = String.format("KH%02d", idx);
            this.name = normName(rawName);
            this.room = room.trim();
            LocalDate d1 = LocalDate.parse(dIn.trim(), FMT);
            LocalDate d2 = LocalDate.parse(dOut.trim(), FMT);
            this.days = ChronoUnit.DAYS.between(d1, d2) + 1;
            long price = roomPrice(this.room.charAt(0));
            this.total = this.days * price + extra;
        }

        private static long roomPrice(char floor) {
            if (floor == '1') return 25;
            if (floor == '2') return 34;
            if (floor == '3') return 50;
            return 80;
        }

        private static String normName(String s) {
            String[] w = s.trim().toLowerCase().split("\\\\s+");
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < w.length; i++) {
                if (i > 0) sb.append(' ');
                sb.append(Character.toUpperCase(w[i].charAt(0))).append(w[i].substring(1));
            }
            return sb.toString();
        }

        @Override
        public int compareTo(KhachHang o) {
            return Long.compare(o.total, this.total);
        }

        @Override
        public String toString() {
            return id + " " + name + " " + room + " " + days + " " + total;
        }
    }

    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(new File("KHACHHANG.in"));
        int n = Integer.parseInt(sc.nextLine().trim());
        List<KhachHang> ds = new ArrayList<>();
        for (int i = 1; i <= n; i++) {
            ds.add(new KhachHang(
                i, sc.nextLine(), sc.nextLine(), sc.nextLine(), sc.nextLine(),
                Long.parseLong(sc.nextLine().trim())
            ));
        }
        sc.close();
        Collections.sort(ds);
        for (KhachHang kh : ds) System.out.println(kh);
    }
}`
  },
  {
    code: "J08020",
    name: "KIỂM TRA DÃY NGOẶC ĐÚNG",
    level: "med",
    levelText: "Trung bình",
    category: "Stack, Queue & BFS",
    algoTag: "Ngăn xếp ArrayDeque kiểm tra 3 loại ngoặc ()[]{}",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J08020",
    statement: [
      "Cho một xâu chỉ gồm các ký tự ngoặc <code>(</code>, <code>)</code>, <code>[</code>, <code>]</code>, <code>{</code>, <code>}</code> có độ dài không quá $10^5$. Hãy kiểm tra xem xâu đó có phải là dãy ngoặc đúng hay không."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). Mỗi dòng tiếp theo ghi một xâu ngoặc.",
    outputSpec: "Với mỗi bộ test, in ra <code>YES</code> nếu đúng, ngược lại in <code>NO</code>.",
    samples: [
      { input: "2\n[()]{}{[()()]()}\n[(])", output: "YES\nNO" }
    ],
    formula: "Gặp ngoặc mở $\\to$ <code>push</code> vào Stack; gặp ngoặc đóng $\\to$ Stack phải không rỗng và đỉnh <code>pop()</code> phải khớp đúng loại ngoặc tương ứng; cuối xâu Stack phải <strong>rỗng</strong>!",
    hints: [
      "Mẹo cực gọn không cần 3 điều kiện <code>if</code> dài: khi gặp <code>'('</code> thì đẩy luôn <code>')'</code> vào stack, gặp <code>'['</code> đẩy <code>']'</code>, gặp <code>'{'</code> đẩy <code>'}'</code>; khi gặp ngoặc đóng chỉ cần kiểm tra <code>st.isEmpty() || st.pop() != c</code>!"
    ],
    trap: "Quên kiểm tra <code>st.isEmpty()</code> ở cuối xâu sẽ làm các xâu thừa ngoặc mở như <code>\"(((\"</code> trả về <code>YES</code> sai!",
    solution: `import java.util.*;

public class Main {
    static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(') st.push(')');
            else if (c == '[') st.push(']');
            else if (c == '{') st.push('}');
            else if (st.isEmpty() || st.pop() != c) return false;
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = Integer.parseInt(sc.nextLine().trim());
        while (t-- > 0) {
            System.out.println(isValid(sc.nextLine().trim()) ? "YES" : "NO");
        }
    }
}`
  },
  {
    code: "J08021",
    name: "DÃY NGOẶC ĐÚNG DÀI NHẤT",
    level: "med",
    levelText: "Trung bình",
    category: "Stack, Queue & BFS",
    algoTag: "Stack lưu chỉ số mốc (-1) O(N)",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J08021",
    statement: [
      "Cho một xâu $S$ chỉ gồm các ký tự <code>(</code> và <code>)</code> có độ dài không quá $10^5$. Hãy tìm độ dài của <strong>dãy con liên tiếp là dãy ngoặc đúng dài nhất</strong> trong $S$."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 20$). $T$ dòng sau, mỗi dòng ghi một xâu $S$.",
    outputSpec: "Với mỗi bộ test, in ra độ dài lớn nhất tìm được.",
    samples: [
      { input: "3\n((()\n)()())\n()(()))))", output: "2\n4\n6" }
    ],
    formula: "Đặt sẵn mốc biên <code>st.push(-1)</code>. Gặp <code>'('</code>: đẩy chỉ số <code>i</code>. Gặp <code>')'</code>: <code>st.pop()</code>; nếu Stack rỗng thì đẩy <code>i</code> làm mốc biên mới, ngược lại cập nhật $\\text{ans} = \\max(\\text{ans},\\; i - \\text{st.peek()})$!",
    hints: [
      "Mốc <code>-1</code> ban đầu giúp tính độ dài hợp lệ ngay cả khi dãy đúng bắt đầu từ chỉ số 0 (vd <code>()</code> tại <code>i = 1</code> $\\to 1 - (-1) = 2$!).",
      "Khi gặp dấu <code>')'</code> dư thừa làm Stack rỗng, đẩy chính chỉ số <code>i</code> vào làm <em>\"vách ngăn mới\"</em> cắt đứt chuỗi cũ."
    ],
    trap: "Quên đẩy mốc <code>-1</code> ban đầu hoặc quên đẩy <code>i</code> khi <code>st.isEmpty()</code> sẽ bị <code>NoSuchElementException</code> hoặc sai độ dài nối qua dấu <code>')'</code> lỗi!",
    solution: `import java.util.*;

public class Main {
    static int longestValid(String s) {
        Deque<Integer> st = new ArrayDeque<>();
        st.push(-1);
        int best = 0;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                st.push(i);
            } else {
                st.pop();
                if (st.isEmpty()) {
                    st.push(i);
                } else {
                    best = Math.max(best, i - st.peek());
                }
            }
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = Integer.parseInt(sc.nextLine().trim());
        while (t-- > 0) {
            System.out.println(longestValid(sc.nextLine().trim()));
        }
    }
}`
  },
  {
    code: "J08024",
    name: "SỐ 0 VÀ SỐ 9",
    level: "med",
    levelText: "Trung bình",
    category: "Stack, Queue & BFS",
    algoTag: "BFS Hàng đợi ArrayDeque tìm bội chỉ gồm 0 & 9",
    limits: "2s · 64.0 MB",
    url: "https://code.ptit.edu.vn/submit/J08024",
    statement: [
      "Cho số tự nhiên $N$ ($1 \\le N \\le 100$). Hãy tìm số nguyên dương <strong>nhỏ nhất</strong> chia hết cho $N$ mà biểu diễn thập phân của nó chỉ gồm hai chữ số <code>0</code> và <code>9</code>."
    ],
    inputSpec: "Dòng đầu ghi số bộ test $T$ ($T \\le 100$). Mỗi bộ test ghi một số nguyên dương $N$ ($1 \\le N \\le 100$).",
    outputSpec: "Với mỗi bộ test, in ra số nhỏ nhất tìm được trên từng dòng.",
    samples: [
      { input: "2\n5\n7", output: "90\n9009" }
    ],
    formula: "Duyệt BFS từ <code>9</code> (nhánh con: <code>x * 10</code> và <code>x * 10 + 9</code>). Kết hợp đánh dấu số dư <code>visited[rem]</code> ($0 \\le \\text{rem} < N$) đảm bảo chỉ duyệt tối đa <strong>$N$ trạng thái</strong> thay vì bùng nổ $2^L$!",
    hints: [
      "<strong>Tối ưu cực quan trọng cho $N = 99$ (đáp án dài 18 chữ số!):</strong> Nếu BFS thuần không cắt nhánh theo số dư, hàng đợi sẽ phình tới $2^{18} = 262.144$ chuỗi cho mỗi test!",
      "Chỉ cần đánh dấu <code>boolean[] vis = new boolean[n]</code> theo số dư <code>rem = x % n</code>: hai số cùng số dư thì số nhỏ hơn (xuất hiện trước trong BFS) luôn tốt hơn $\\to$ mỗi bài chỉ tốn tối đa 100 bước BFS (< 1ms)!"
    ],
    trap: "Với $N = 99$, đáp án là <code>999999999999999999</code> (18 chữ số, vừa khít kiểu <code>long</code>!). Dùng <code>int</code> sẽ tràn ngay lập tức — lưu chuỗi kèm số dư <code>rem</code> hoặc <code>long</code> mới an toàn 100%!",
    solution: `import java.util.*;

public class Main {
    static String minZeroNine(int n) {
        if (9 % n == 0) return "9";
        boolean[] vis = new boolean[n];
        Deque<String> qStr = new ArrayDeque<>();
        Deque<Integer> qRem = new ArrayDeque<>();
        qStr.offer("9");
        qRem.offer(9 % n);
        vis[9 % n] = true;

        while (!qStr.isEmpty()) {
            String s = qStr.poll();
            int r = qRem.poll();
            int r0 = (r * 10) % n;
            if (r0 == 0) return s + "0";
            if (!vis[r0]) {
                vis[r0] = true;
                qStr.offer(s + "0");
                qRem.offer(r0);
            }
            int r9 = (r * 10 + 9) % n;
            if (r9 == 0) return s + "9";
            if (!vis[r9]) {
                vis[r9] = true;
                qStr.offer(s + "9");
                qRem.offer(r9);
            }
        }
        return "";
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = sc.nextInt();
        while (t-- > 0) {
            System.out.println(minZeroNine(sc.nextInt()));
        }
    }
}`
  }
];
