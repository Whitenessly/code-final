window.EBOOK_CHAPTERS = [
  {
    id: "chapter-1",
    num: "Chương 1",
    shortTitle: "1. Lớp Main, Nhập/Xuất & Kiểu Số",
    title: "Cấu Trúc Lớp Main, Nhập/Xuất & Kiểu Số Trong Java",
    lead: "Nắm chắc bộ khung chuẩn nộp CodePTIT (tránh CE), các kiểu nguyên thủy int/long/double, định dạng printf và phòng tránh tràn số ngay từ dòng đầu tiên.",
    sections: [
      {
        heading: "1.1. Quy tắc bắt buộc khi nộp Java lên CodePTIT (Tránh CE)",
        html: `
          <p>Khác với Python chạy từng dòng từ trên xuống, mọi chương trình Java bắt buộc nằm trong một <code>class</code> có phương thức <code>public static void main(String[] args)</code>. Trên máy chấm DLab của CodePTIT, hãy tuân thủ <strong>3 quy tắc vàng</strong>:</p>
          <ul>
            <li><strong>KHÔNG khai báo <code>package ...;</code></strong> ở đầu file (nếu copy từ NetBeans/IntelliJ quên xóa dòng <code>package</code> sẽ dính <strong>CE</strong> hoặc <strong>RTE</strong> ngay lập tức!).</li>
            <li><strong>Tên lớp chứa <code>main</code> khớp tên file nộp</strong> (thông dụng nhất đặt tên file là <code>Main.java</code> với <code>public class Main</code>, hoặc bỏ từ khóa <code>public</code> trước <code>class</code>).</li>
            <li><strong>Nạp sẵn <code>import java.util.*;</code></strong> (và <code>java.io.*</code>, <code>java.math.*</code> khi cần) để có đủ <code>Scanner</code>, <code>Arrays</code>, <code>Collections</code>, <code>BigInteger</code>.</li>
          </ul>
          <div class="callout tip">
            <div class="callout-title">💡 Khi nào phải khai báo <code>throws Exception</code>?</div>
            Với mọi bài có đọc file (<code>new File("DATA.in")</code>) hoặc dùng <code>BufferedReader</code> / <code>SimpleDateFormat.parse()</code>, hãy thêm <code>throws Exception</code> sau <code>main(String[] args)</code> để đỡ phải bọc <code>try-catch</code> rườm rà!
          </div>
        `
      },
      {
        heading: "1.2. Miền giá trị kiểu số & Bẫy tràn int ngầm",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Kiểu dữ liệu</th>
                  <th>Kích thước</th>
                  <th>Miền giá trị tối đa</th>
                  <th>Khi nào dùng trên CodePTIT?</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>int</code></td><td>4 byte</td><td>$\\approx \\pm 2.14 \\times 10^9$ (9 chữ số)</td><td>Chỉ số mảng, vòng lặp, số $\\le 10^9$</td></tr>
                <tr><td><code>long</code></td><td>8 byte</td><td>$\\approx \\pm 9.22 \\times 10^{18}$ (18 chữ số)</td><td><strong>Tổng, tích, Fibonacci $\\le 92$, BCNN, diện tích</strong></td></tr>
                <tr><td><code>BigInteger</code></td><td>Không giới hạn</td><td>Hàng nghìn chữ số</td><td>Bài số nguyên lớn <code>J03013</code>, <code>J03015</code>, <code>J04003</code></td></tr>
                <tr><td><code>double</code></td><td>8 byte</td><td>~15–17 chữ số có nghĩa</td><td>Điểm trung bình, hình học, căn bậc hai</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout warn">
            <div class="callout-title">⚠️ Bẫy chết người: <code>long s = a * b;</code> vẫn TRÀN nếu <code>a, b</code> là <code>int</code>!</div>
            Java tính phép nhân <code>a * b</code> ở kiểu <code>int</code> trước rồi mới ép sang <code>long</code>! Muốn không tràn phải viết <code>long s = 1L * a * b;</code> (hoặc khai báo <code>a, b</code> kiểu <code>long</code> ngay từ đầu). Hằng số kiểu <code>long</code> nhớ thêm hậu tố <code>L</code> (vd <code>1000000007L</code>).
          </div>
        `,
        code: {
          title: "Nhập xuất cơ bản, tránh tràn int và định dạng printf",
          stdin: "100000 200000\n8.567",
          snippet: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt();
        int b = sc.nextInt();
        double gpa = sc.nextDouble();

        long prod = 1L * a * b; // Nhân 1L ở đầu để tính trong miền 64-bit
        System.out.println("Tich dung = " + prod);
        System.out.printf(Locale.US, "Diem 2 chu so = %.2f%n", gpa);
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-2",
    num: "Chương 2",
    shortTitle: "2. Rẽ Nhánh, Vòng Lặp & Bẫy nextLine()",
    title: "Rẽ Nhánh, Vòng Lặp, Đa Test & Bẫy Trôi Lệnh Scanner",
    lead: "Làm chủ mọi kiểu đọc nhiều bộ test (T test, đọc tới EOF, dừng gặp 0 0) và triệt tiêu hoàn toàn lỗi trôi lệnh nextLine() kinh điển của Java.",
    sections: [
      {
        heading: "2.1. Bốn khuôn mẫu vòng lặp đọc Testcase trên CodePTIT",
        html: `
          <ul>
            <li><strong>Dạng 1 — Cho trước $T$ bộ test</strong>: <code>int t = sc.nextInt(); while (t-- &gt; 0) { ... }</code></li>
            <li><strong>Dạng 2 — Đọc liên tục đến hết file (EOF)</strong>: <code>while (sc.hasNext())</code> (cho từ/số) hoặc <code>while (sc.hasNextLine())</code> (cho từng dòng văn bản).</li>
            <li><strong>Dạng 3 — Dừng khi gặp tín hiệu kết thúc</strong> (vd <code>0 0</code> hoặc dòng <code>"END"</code>): dùng <code>while (true)</code> kết hợp <code>if (...) break;</code>.</li>
            <li><strong>Dạng 4 — Bộ test trộn số và chuỗi có dấu cách</strong>: <strong>LUÔN</strong> đọc số bằng <code>Integer.parseInt(sc.nextLine().trim())</code> để không bao giờ bị trôi dòng!</li>
          </ul>
          <div class="callout warn">
            <div class="callout-title">⚠️ Giải thích dứt điểm bẫy trôi lệnh <code>sc.nextInt()</code> + <code>sc.nextLine()</code></div>
            <code>sc.nextInt()</code> chỉ lấy phần chữ số và <strong>bỏ lại ký tự xuống dòng <code>\\n</code></strong> trong bộ đệm. Lệnh <code>sc.nextLine()</code> kế tiếp sẽ nuốt ngay cái <code>\\n</code> thừa đó và trả về chuỗi rỗng <code>""</code>! Cách chữa chuẩn: gọi thêm <code>sc.nextLine();</code> ngay sau <code>nextInt()</code>, hoặc đọc toàn bộ bằng <code>Integer.parseInt(sc.nextLine().trim())</code>.
          </div>
        `,
        code: {
          title: "Xử lý đa test trộn số và dòng họ tên không bao giờ trôi lệnh",
          stdin: "2\nNguyen Van An\n8.5\nTran Thi Binh\n9.25",
          snippet: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int t = Integer.parseInt(sc.nextLine().trim());
        for (int i = 1; i <= t; i++) {
            String name = sc.nextLine().trim();
            double score = Double.parseDouble(sc.nextLine().trim());
            System.out.printf(Locale.US, "Test #%d: %s -> %.2f%n", i, name, score);
        }
    }
}`
        }
      },
      {
        heading: "2.2. Vòng lặp for-each, nhãn break & Toán tử 3 ngôi",
        html: `
          <ul>
            <li><strong><code>for (int x : arr)</code></strong>: Duyệt nhanh mọi phần tử của mảng hoặc <code>ArrayList</code> / <code>Set</code> mà không cần biến chỉ số.</li>
            <li><strong>Toán tử 3 ngôi</strong>: <code>System.out.println(ok ? "YES" : "NO");</code> ngắn gọn, rõ ràng.</li>
            <li><strong><code>switch</code></strong>: Cực tiện cho bảng đơn giá tầng/loại phòng/khu vực (nhớ <code>break;</code> ở mỗi <code>case</code> hoặc dùng cú pháp arrow <code>case '1' -&gt; 25;</code> từ Java 14+).</li>
          </ul>
        `
      }
    ]
  },
  {
    id: "chapter-3",
    num: "Chương 3",
    shortTitle: "3. String, StringBuilder & Regex",
    title: "Xử Lý Chuỗi String, StringBuilder & Biểu Thức Chính Quy",
    lead: "Hiểu vì sao nối String bằng += trong vòng lặp gây TLE, phân biệt == với .equals() và nắm trọn các thao tác chuẩn hóa xâu, tách từ trên CodePTIT.",
    sections: [
      {
        heading: "3.1. String bất biến vs StringBuilder & Bẫy so sánh ==",
        html: `
          <ul>
            <li><strong>Tuyệt đối KHÔNG dùng <code>==</code> để so sánh nội dung 2 chuỗi!</strong> Toán tử <code>==</code> so sánh <em>địa chỉ ô nhớ</em>; phải luôn dùng <code>s1.equals(s2)</code> hoặc <code>s1.equalsIgnoreCase(s2)</code>.</li>
            <li><strong><code>String</code> là bất biến (immutable)</strong>: Viết <code>s += ch</code> trong vòng lặp $10^5$ lần sẽ sao chép lại chuỗi $10^5$ lần $\\implies O(N^2)$ gây <strong>TLE</strong>! Hãy dùng <strong><code>StringBuilder</code></strong> (<code>sb.append(...)</code>, <code>sb.reverse()</code>, <code>sb.toString()</code>) chạy đúng $O(N)$.</li>
            <li><strong>Các hàm <code>String</code> phải thuộc lòng</strong>: <code>trim()</code>, <code>toLowerCase()</code>, <code>toUpperCase()</code>, <code>charAt(i)</code>, <code>substring(l, r)</code>, <code>split("\\\\s+")</code>, <code>startsWith()</code>, <code>indexOf()</code>, <code>compareTo()</code>.</li>
            <li><strong>Tách từ an toàn với <code>split("\\\\s+")</code></strong>: Luôn gọi <code>s.trim().split("\\\\s+")</code> — nếu không gọi <code>trim()</code> trước mà chuỗi có dấu cách ở đầu, <code>split</code> sẽ sinh ra phần tử rỗng <code>""</code> ở vị trí <code>[0]</code> gây WA/RTE!</li>
          </ul>
        `,
        code: {
          title: "Chuẩn hóa họ tên, đảo từng từ bằng StringBuilder và tách số Regex",
          stdin: "   nGuYen    vAn   bInH  ",
          snippet: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String line = sc.nextLine().trim();
        String[] words = line.split("\\\\s+");

        // 1. Chuẩn hóa họ tên: viết hoa chữ cái đầu mỗi từ
        StringBuilder norm = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            String w = words[i].toLowerCase();
            if (i > 0) norm.append(' ');
            norm.append(Character.toUpperCase(w.charAt(0))).append(w.substring(1));
        }
        System.out.println("Chuan hoa: " + norm);

        // 2. Đảo ngược từng từ giữ nguyên thứ tự từ
        StringBuilder rev = new StringBuilder();
        for (int i = 0; i < words.length; i++) {
            if (i > 0) rev.append(' ');
            rev.append(new StringBuilder(words[i]).reverse());
        }
        System.out.println("Dao tu   : " + rev);
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-4",
    num: "Chương 4",
    shortTitle: "4. Mảng, ArrayList, Set & Map",
    title: "Mảng, ArrayList & Bộ Sưu Tập Java Collections (Set / Map)",
    lead: "Chọn đúng cấu trúc dữ liệu giữa HashSet, TreeSet, HashMap, TreeMap và LinkedHashMap để vừa code ngắn vừa không bao giờ dính TLE hay sai thứ tự in.",
    sections: [
      {
        heading: "4.1. Bảng chọn nhanh Set & Map trên CodePTIT",
        html: `
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Cấu trúc</th>
                  <th>Độ phức tạp</th>
                  <th>Thứ tự phần tử / khóa</th>
                  <th>Bài CodePTIT điển hình</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><code>HashSet&lt;T&gt;</code> / <code>HashMap&lt;K,V&gt;</code></td><td>$O(1)$ trung bình</td><td>Không theo thứ tự</td><td>Đếm chữ cái (<code>J03038</code>), tra cứu nhanh</td></tr>
                <tr><td><code>TreeSet&lt;T&gt;</code> / <code>TreeMap&lt;K,V&gt;</code></td><td>$O(\\log N)$</td><td><strong>Tự động sắp xếp tăng dần!</strong></td><td>Giao/hợp 2 dãy (<code>J02005</code>), đếm số tăng dần (<code>J07004</code>)</td></tr>
                <tr><td><code>LinkedHashSet</code> / <code>LinkedHashMap</code></td><td>$O(1)$ trung bình</td><td><strong>Giữ nguyên thứ tự xuất hiện đầu tiên!</strong></td><td>Đếm tần suất theo thứ tự xuất hiện (<code>J02007</code>)</td></tr>
              </tbody>
            </table>
          </div>
          <div class="callout tip">
            <div class="callout-title">💡 Lợi thế tuyệt đối của Java so với Python: <code>TreeSet</code> &amp; <code>TreeMap</code></div>
            Java có sẵn cây Đỏ-Đen cân bằng <code>TreeSet</code> và <code>TreeMap</code> tự động loại trùng <strong>và tự sắp xếp tăng dần</strong>, cộng thêm các phép <code>retainAll()</code> (giao tập hợp), <code>addAll()</code> (hợp), <code>removeAll()</code> (hiệu)!
          </div>
        `,
        code: {
          title: "Dùng TreeSet lấy giao tăng dần & LinkedHashMap đếm giữ thứ tự xuất hiện",
          stdin: "6\n5 2 5 3 2 9",
          snippet: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        TreeSet<Integer> sortedUnique = new TreeSet<>();
        LinkedHashMap<Integer, Integer> freq = new LinkedHashMap<>();

        for (int i = 0; i < n; i++) {
            int x = sc.nextInt();
            sortedUnique.add(x);
            freq.put(x, freq.getOrDefault(x, 0) + 1);
        }

        System.out.println("TreeSet (tang dan): " + sortedUnique);
        System.out.println("LinkedHashMap (giu thu tu xuat hien):");
        for (Map.Entry<Integer, Integer> e : freq.entrySet()) {
            System.out.println("  " + e.getKey() + " xuat hien " + e.getValue() + " lan");
        }
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-5",
    num: "Chương 5",
    shortTitle: "5. Hàm, Đệ Quy & Comparator",
    title: "Hàm Static, Đệ Quy Quay Lui & Sắp Xếp Nhiều Tiêu Chí",
    lead: "Làm chủ Comparable, Comparator, Lambda trong Java và tuyệt đối tránh bẫy tràn số âm khi trừ hai số trong hàm so sánh.",
    sections: [
      {
        heading: "5.1. Comparable vs Comparator & Bẫy return a - b",
        html: `
          <ul>
            <li><strong>Cách 1 — Cài <code>implements Comparable&lt;T&gt;</code> ngay trên lớp</strong>: ghi đè <code>public int compareTo(T o)</code> rồi gọi thẳng <code>Collections.sort(list)</code>.</li>
            <li><strong>Cách 2 — Viết Lambda <code>Comparator</code> trực tiếp khi sort</strong>: <code>list.sort((a, b) -&gt; ...)</code>.</li>
            <li><strong>Quy ước giá trị trả về</strong>: số <strong>âm</strong> $\\implies a$ đứng trước $b$; bằng <code>0</code> $\\implies$ hòa; số <strong>dương</strong> $\\implies b$ đứng trước $a$.</li>
          </ul>
          <div class="callout warn">
            <div class="callout-title">⚠️ TUYỆT ĐỐI KHÔNG viết <code>return a.val - b.val;</code> với số lớn hoặc số thực!</div>
            Nếu <code>a.val = -2000000000</code> và <code>b.val = 2000000000</code>, phép trừ bị <strong>tràn <code>int</code></strong> đảo ngược dấu gây <strong>WA</strong> hoặc ném lỗi <code>IllegalArgumentException</code> (TimSort vi phạm tính bắc cầu)! Hãy luôn dùng <strong><code>Integer.compare(a, b)</code></strong>, <strong><code>Long.compare(a, b)</code></strong>, <strong><code>Double.compare(b, a)</code></strong> (giảm dần).
          </div>
        `,
        code: {
          title: "Sắp xếp đa tiêu chí an toàn bằng Integer.compare & Double.compare",
          stdin: "3\nSV01 An 8.5\nSV02 Binh 9.0\nSV03 Cuong 9.0",
          snippet: `import java.util.*;

public class Main {
    static class Student implements Comparable<Student> {
        String id, name;
        double gpa;
        Student(String id, String name, double gpa) {
            this.id = id; this.name = name; this.gpa = gpa;
        }
        @Override
        public int compareTo(Student o) {
            int cmp = Double.compare(o.gpa, this.gpa); // GPA giảm dần
            if (cmp != 0) return cmp;
            return this.id.compareTo(o.id);            // Hòa thì mã tăng dần
        }
        @Override
        public String toString() {
            return String.format(Locale.US, "%s %s %.1f", id, name, gpa);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        List<Student> ds = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            ds.add(new Student(sc.next(), sc.next(), sc.nextDouble()));
        }
        Collections.sort(ds);
        for (Student s : ds) System.out.println(s);
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-6",
    num: "Chương 6",
    shortTitle: "6. Toán Học, BigInteger & Sàng",
    title: "Số Học Thi Đấu, BigInteger & Sàng Eratosthenes Trong Java",
    lead: "Khai thác sức mạnh lớp java.math.BigInteger cho số hàng nghìn chữ số, lũy thừa nhị phân chia để trị và sàng nguyên tố boolean[] tốc độ C.",
    sections: [
      {
        heading: "6.1. Vũ khí BigInteger (Đặc sản nhóm bài J03013–J03016 & J04003)",
        html: `
          <p><code>java.math.BigInteger</code> cho phép tính toán chính xác tuyệt đối với số nguyên dài hàng nghìn chữ số mà không bao giờ tràn:</p>
          <ul>
            <li>Khởi tạo: <code>new BigInteger(sc.next())</code> hoặc <code>BigInteger.valueOf(longVal)</code>.</li>
            <li>Phép toán: <code>a.add(b)</code>, <code>a.subtract(b)</code>, <code>a.multiply(b)</code>, <code>a.divide(b)</code>, <code>a.mod(b)</code>, <code>a.abs()</code>.</li>
            <li>Số học tích hợp sẵn: <strong><code>a.gcd(b)</code></strong> (ƯCLN!), <strong><code>a.modPow(exp, mod)</code></strong> (lũy thừa modulo!), <strong><code>a.isProbablePrime(20)</code></strong> (kiểm tra nguyên tố!).</li>
          </ul>
        `,
        code: {
          title: "BigInteger GCD, Hiệu trị tuyệt đối và Lũy thừa nhị phân O(log b)",
          stdin: "12345678901234567890 98765432109876543210\n2 100",
          snippet: `import java.math.BigInteger;
import java.util.*;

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
        BigInteger x = new BigInteger(sc.next());
        BigInteger y = new BigInteger(sc.next());
        System.out.println("GCD BigInt = " + x.gcd(y));
        System.out.println("|x - y|    = " + x.subtract(y).abs());

        long a = sc.nextLong(), b = sc.nextLong();
        System.out.println(a + "^" + b + " mod 1e9+7 = " + modPow(a, b));
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-7",
    num: "Chương 7",
    shortTitle: "7. Stack, Queue & PriorityQueue",
    title: "Ngăn Xếp ArrayDeque, Hàng Đợi BFS & PriorityQueue",
    lead: "Nắm chắc cấu trúc ArrayDeque (nhanh hơn lớp Stack cũ của Java), BFS tìm số đặc biệt và Hàng đợi ưu tiên Min/Max Heap.",
    sections: [
      {
        heading: "7.1. Vì sao nên dùng ArrayDeque thay vì Stack & LinkedList?",
        html: `
          <ul>
            <li>Lớp <code>java.util.Stack</code> là lớp cổ (có <code>synchronized</code> khóa luồng trên mỗi thao tác <code>push/pop</code> nên chậm hơn rõ rệt!).</li>
            <li><strong><code>ArrayDeque&lt;T&gt;</code></strong> đóng vai trò được cả <strong>Stack</strong> (<code>push</code>, <code>pop</code>, <code>peek</code>) lẫn <strong>Queue / BFS</strong> (<code>offer</code>, <code>poll</code>, <code>peek</code>) trong $O(1)$ không có chi phí đồng bộ thừa!</li>
            <li><strong><code>PriorityQueue&lt;T&gt;</code></strong>: Mặc định là <strong>Min-Heap</strong>; muốn làm <strong>Max-Heap</strong> chỉ cần truyền <code>Collections.reverseOrder()</code>!</li>
          </ul>
        `,
        code: {
          title: "Kiểm tra ngoặc bằng ArrayDeque & Min/Max Heap với PriorityQueue",
          stdin: "{[()()]}\n5 1 9 3 7",
          snippet: `import java.util.*;

public class Main {
    static boolean isValid(String s) {
        Deque<Character> st = new ArrayDeque<>();
        for (int i = 0; i < s.length(); i++) {
            char c = s.charAt(i);
            if (c == '(' || c == '[' || c == '{') st.push(c);
            else {
                if (st.isEmpty()) return false;
                char top = st.pop();
                if ((c == ')' && top != '(') || (c == ']' && top != '[') || (c == '}' && top != '{'))
                    return false;
            }
        }
        return st.isEmpty();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String expr = sc.next();
        System.out.println("Ngoac dung? " + (isValid(expr) ? "YES" : "NO"));

        PriorityQueue<Integer> maxHeap = new PriorityQueue<>(Collections.reverseOrder());
        while (sc.hasNextInt()) maxHeap.offer(sc.nextInt());
        System.out.println("Phan tu lon nhat (Max-Heap): " + maxHeap.peek());
    }
}`
        }
      }
    ]
  },
  {
    id: "chapter-8",
    num: "Chương 8",
    shortTitle: "8. OOP, Ngày Giờ & File Nhị Phân",
    title: "OOP Chuyên Sâu, Xử Lý Ngày Giờ & Đọc File Văn Bản / Nhị Phân (J04–J07)",
    lead: "Chinh phục mảng bài nặng ký nhất môn Java PTIT: thiết kế class tự sinh mã, tính ngày bằng LocalDate / SimpleDateFormat, đọc DATA.in văn bản và đọc file nhị phân ObjectInputStream.",
    sections: [
      {
        heading: "8.1. Khuôn mẫu OOP + Tính ngày chuẩn bằng LocalDate & SimpleDateFormat",
        html: `
          <ul>
            <li><strong>Tự động cấp mã tăng dần</strong>: dùng <code>String.format("KH%02d", idx)</code> hoặc <code>String.format("B20DCCN%03d", idx)</code>.</li>
            <li><strong>Chuẩn hóa ngày sinh thiếu số 0</strong> (<code>2/9/2002</code> $\\to$ <code>02/09/2002</code>): dùng <code>SimpleDateFormat("dd/MM/yyyy")</code> parse rồi format lại, hoặc tách <code>split("/")</code> rồi <code>String.format("%02d/%02d/%04d", d, m, y)</code>!</li>
            <li><strong>Tính số ngày giữa 2 mốc <code>dd/MM/yyyy</code></strong> (xuyên tháng, xuyên năm nhuận): dùng <strong><code>java.time.LocalDate</code> + <code>ChronoUnit.DAYS.between(d1, d2) + 1</code></strong> — chính xác tuyệt đối, không bao giờ lệch 1 ngày do múi giờ DST như chia mili-giây!</li>
          </ul>
        `,
        code: {
          title: "Tính số ngày lưu trú chính xác bằng LocalDate & ChronoUnit.DAYS",
          stdin: "08/03/2010\n01/05/2010",
          snippet: `import java.time.*;
import java.time.format.*;
import java.time.temporal.ChronoUnit;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("d/M/yyyy");
        LocalDate d1 = LocalDate.parse(sc.next().trim(), fmt);
        LocalDate d2 = LocalDate.parse(sc.next().trim(), fmt);
        long days = ChronoUnit.DAYS.between(d1, d2) + 1;
        System.out.println("So ngay o (tinh ca ngay nhan & tra) = " + days);
    }
}`
        }
      },
      {
        heading: "8.2. Ba kiểu Đọc File đặc sản của Java CodePTIT (Nhóm J07xxx)",
        html: `
          <p>Khác với Python chủ yếu đọc file văn bản, môn Java trên CodePTIT có đủ cả <strong>3 định dạng file</strong>:</p>
          <ol>
            <li><strong>File văn bản (<code>DATA.in</code>, <code>DN.in</code>, <code>KHACHHANG.in</code>)</strong>: mở trực tiếp bằng <code>Scanner sc = new Scanner(new File("DATA.in"));</code> (nhớ thêm <code>throws Exception</code> ở hàm <code>main</code>).</li>
            <li><strong>File nhị phân chứa dãy số <code>int</code> nguyên thủy (<code>J07005</code> — <code>DATA.IN</code>)</strong>: đọc bằng <code>DataInputStream dis = new DataInputStream(new FileInputStream("DATA.IN"));</code> và gọi <code>dis.readInt()</code> đủ $10^5$ lần!</li>
            <li><strong>File nhị phân chứa đối tượng <code>ArrayList&lt;Integer&gt;</code> (<code>J07006</code>, <code>J07015</code>, <code>J07029</code>...)</strong>: đọc bằng <strong><code>ObjectInputStream</code></strong>:
              <pre class="language-java"><code class="language-java">ObjectInputStream ois = new ObjectInputStream(new FileInputStream("DATA.in"));
@SuppressWarnings("unchecked")
ArrayList&lt;Integer&gt; list = (ArrayList&lt;Integer&gt;) ois.readObject();
ois.close();</code></pre>
            </li>
          </ol>
          <div class="callout warn">
            <div class="callout-title">⚠️ Phân biệt HOA / THƯỜNG cực gắt ở tên file trên Linux DLab!</div>
            Bài <code>J07004</code> và <code>J07006</code> là <strong><code>DATA.in</code></strong>, nhưng riêng bài <strong><code>J07005</code></strong> lại là <strong><code>DATA.IN</code></strong> (viết hoa cả đuôi <code>.IN</code>)! Luôn đọc kỹ tên file trong đề bài để không dính <code>FileNotFoundException</code> (RTE)!
          </div>
        `
      }
    ]
  }
];
