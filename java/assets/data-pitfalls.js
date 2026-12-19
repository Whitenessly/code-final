window.EBOOK_GUIDES = [
  {
    id: "guide-1",
    num: "Chuyên đề 1",
    shortTitle: "1. Máy Chấm Java & 4 Cấp I/O",
    title: "Cơ Chế Máy Chấm Java DLab & 4 Cấp Độ Nhập/Xuất",
    lead: "Hiểu rõ mọi trạng thái chấm (AC, WA, TLE, MLE, RTE, CE) trên hệ thống Java CodePTIT và chọn đúng cấp độ I/O cho từng cỡ dữ liệu.",
    verdictTable: [
      { code: "AC", badge: "badge-easy", meaning: "Accepted — Đạt 100%", detail: "Biên dịch thành công và khớp chính xác toàn bộ bộ test chấm." },
      { code: "CE", badge: "badge-code", meaning: "Compile Error — Lỗi biên dịch", detail: "Quên xóa dòng package ...;, sai tên public class so với tên file, thiếu import hoặc dùng cú pháp JDK mới hơn bản máy chấm." },
      { code: "WA", badge: "badge-easy-med", meaning: "Wrong Answer — Sai kết quả", detail: "Trôi lệnh nextLine(), so sánh String/Integer bằng ==, tràn int 32-bit, làm tròn thiếu Locale.US hoặc sai thứ tự Comparator." },
      { code: "TLE", badge: "badge-med", meaning: "Time Limit Exceeded", detail: "Dùng Scanner đọc > 10^5 số, nối String bằng += trong vòng lặp, gọi System.out.println() hàng chục nghìn lần, hoặc thuật toán O(N^2)." },
      { code: "RTE", badge: "badge-med", meaning: "Runtime Error", detail: "NoSuchElementException (đọc lố EOF), NumberFormatException (parse chuỗi rỗng), FileNotFoundException (sai HOA/thường tên file .in)." },
      { code: "MLE", badge: "badge-med", meaning: "Memory Limit Exceeded", detail: "Cấp phát mảng đối tượng Integer[]/String[] khổng lồ hoặc gọi đệ quy quá sâu gây tràn Heap/Stack." }
    ],
    judgeFacts: [
      "<strong>Lỗi CE số 1 của sinh viên Java PTIT</strong>: Copy code từ NetBeans/IntelliJ rồi nộp thẳng mà quên xóa dòng <code>package xxx;</code> ở dòng đầu tiên!",
      "<strong><code>Scanner</code> chạy rất chậm với dữ liệu lớn</strong>: Đọc $10^5$ số bằng <code>Scanner.nextInt()</code> tốn ~0.7–1.2s, trong khi <code>BufferedReader</code> + <code>StringTokenizer</code> chỉ tốn ~0.08s (nhanh gấp 10 lần!).",
      "<strong><code>System.out.println()</code> trong vòng lặp</strong>: In 50.000 dòng bằng <code>println</code> sẽ tốn thời gian flush luồng rất lớn — hãy gom vào <code>StringBuilder</code> rồi in đúng 1 lần!",
      "<strong>Bẫy <code>Locale</code> khi dùng <code>printf(\"%.2f\")</code></strong>: Một số máy cấu hình vùng Việt Nam in dấu phẩy <code>8,50</code> thay vì dấu chấm <code>8.50</code> — luôn dùng <code>Locale.US</code> hoặc cẩn thận kiểm tra format!"
    ],
    ioTiers: [
      { level: "Cấp 1 (Cơ bản & OOP)", pattern: "Scanner sc = new Scanner(System.in);", when: "N <= 10^4, các bài J01–J05 OOP", pros: "Ngắn gọn, đọc đa kiểu tiện lợi", cons: "Chậm khi N >= 10^5; dễ trôi lệnh nextLine()" },
      { level: "Cấp 2 (Đọc nhanh)", pattern: "BufferedReader + StringTokenizer", when: "N = 10^5 .. 5*10^5 số hoặc xâu lớn", pros: "Nhanh gấp ~10 lần Scanner", cons: "Viết dài hơn 3–4 dòng" },
      { level: "Cấp 3 (Siêu tốc)", pattern: "FastScanner (InputStream byte[])", when: "N >= 5*10^5 số nguyên / đồ thị lớn", pros: "Tốc độ ngang scanf C++, cực nhẹ RAM", cons: "Tự viết hàm đọc số nguyên từng byte" },
      { level: "Cấp 4 (Gom Output)", pattern: "StringBuilder sb = new StringBuilder();", when: "Output nhiều dòng (>= 2000 dòng)", pros: "Ghi toàn bộ kết quả 1 phát cuối chương trình", cons: "Nhớ nối '\\n' sau mỗi dòng" }
    ]
  },
  {
    id: "guide-2",
    num: "Chuyên đề 2",
    shortTitle: "2. Chống TLE: StringBuilder & BufferedReader",
    title: "Giải Phẫu Lỗi TLE Trong Java: String +=, Scanner & println",
    lead: "Ba nguyên nhân chiếm 90% số lần TLE bằng Java dù thuật toán đã đúng độ phức tạp — và cách sửa triệt để.",
    cases: [
      {
        tag: "TLE #1 · Nối chuỗi O(N²)",
        title: "Dùng String += trong vòng lặp thay vì StringBuilder",
        why: "Vì String là bất biến, mỗi lần ans += s đều tạo 1 mảng char mới và sao chép toàn bộ nội dung cũ. Lặp 50.000 lần tốn hơn 1 tỷ phép sao chép → TLE ngay!",
        badTitle: "❌ Dễ TLE (O(N²))",
        badCode: `String ans = "";
for (int i = 1; i <= 50000; i++) {
    ans += i + " "; // Copy lại toàn bộ chuỗi mỗi vòng!
}
System.out.println(ans);`,
        goodTitle: "✅ Chuẩn AC (O(N) với StringBuilder)",
        goodStdin: "5",
        goodCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= n; i++) {
            if (i > 1) sb.append(' ');
            sb.append(i);
        }
        System.out.println(sb);
    }
}`
      },
      {
        tag: "TLE #2 · Scanner chậm trên 10^5 phần tử",
        title: "Đọc mảng lớn bằng BufferedReader + StringTokenizer",
        why: "Scanner phân tích từng token bằng Regex nên cực chậm với N = 10^5. BufferedReader + StringTokenizer cắt theo khoảng trắng trực tiếp nhanh hơn ~10 lần.",
        badTitle: "❌ Chậm với N = 10^5",
        badCode: `Scanner sc = new Scanner(System.in);
int n = sc.nextInt();
long sum = 0;
for (int i = 0; i < n; i++) {
    sum += sc.nextInt();
}
System.out.println(sum);`,
        goodTitle: "✅ Chuẩn AC nhanh gấp 10 lần",
        goodStdin: "5\n10 20 30 40 50",
        goodCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = null;
        long sum = 0;
        for (int i = 0; i < n; i++) {
            while (st == null || !st.hasMoreTokens()) {
                st = new StringTokenizer(br.readLine());
            }
            sum += Long.parseLong(st.nextToken());
        }
        System.out.println(sum);
    }
}`
      }
    ]
  },
  {
    id: "guide-3",
    num: "Chuyên đề 3",
    shortTitle: "3. Chống WA (1): Trôi nextLine() & == vs equals",
    title: "Chống WA Kinh Điển: Trôi Lệnh Scanner & Bẫy So Sánh ==",
    lead: "Hai cái bẫy làm 95% người mới học Java mất điểm oan ở các bài xử lý chuỗi và OOP trên CodePTIT.",
    cases: [
      {
        tag: "WA / RTE #1 · Trôi bộ đệm",
        title: "Gọi sc.nextLine() ngay sau sc.nextInt() / sc.nextDouble()",
        why: "sc.nextInt() không tiêu thụ dấu xuống dòng \\n ở cuối dòng số, nên sc.nextLine() kế tiếp đọc phải dòng rỗng \"\" và làm lệch toàn bộ các bản ghi phía sau!",
        badTitle: "❌ Bị trôi tên thành chuỗi rỗng",
        badCode: `int n = sc.nextInt();
for (int i = 0; i < n; i++) {
    String name = sc.nextLine(); // Đọc trúng "" ở vòng đầu!
    double gpa = sc.nextDouble();
}`,
        goodTitle: "✅ Chuẩn AC — đọc số qua parseInt(nextLine())",
        goodStdin: "2\nNguyen Van A\n3.6\nTran Thi B\n3.9",
        goodCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 1; i <= n; i++) {
            String name = sc.nextLine().trim();
            double gpa = Double.parseDouble(sc.nextLine().trim());
            System.out.printf(Locale.US, "%d. %s - %.2f%n", i, name, gpa);
        }
    }
}`
      },
      {
        tag: "WA #2 · So sánh địa chỉ nhớ",
        title: "So sánh String hoặc Integer (>= 128) bằng toán tử ==",
        why: "Java chỉ cache đối tượng Integer trong đoạn [-128..127]! Nên Integer a = 200, b = 200 thì (a == b) trả về FALSE! Tương tự với String đọc từ Scanner.",
        badTitle: "❌ Sai ngầm từ số 128 & mọi String",
        badCode: `String s = sc.next();
if (s == "END") break; // LUÔN FALSE với chuỗi nhập vào!
Integer a = 200, b = 200;
if (a == b) ...        // FALSE vì 200 nằm ngoài [-128..127]!`,
        goodTitle: "✅ Luôn dùng .equals()",
        goodStdin: "PTIT\n200 200",
        goodCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        Integer a = sc.nextInt();
        Integer b = sc.nextInt();
        System.out.println("Chuoi khop? " + s.equals("PTIT"));
        System.out.println("Integer khop? " + a.equals(b));
    }
}`
      }
    ]
  },
  {
    id: "guide-4",
    num: "Chuyên đề 4",
    shortTitle: "4. Chống WA (2): Tràn int, Comparator & Float",
    title: "Chống Tràn Số 32-Bit, Lỗi Comparator & Làm Tròn Số Thực",
    lead: "Ba lỗi toán học rất tinh vi trong Java khiến test mẫu đúng nhưng nộp lên CodePTIT dính WA hoặc RTE TimSort.",
    cases: [
      {
        tag: "WA #3 · Tràn số int ngầm",
        title: "Tính BCNN = a * b / gcd(a, b) hoặc tích 2 số int",
        why: "Với a, b = 10^9, tích a * b = 10^18 tràn kiểu int (2.1*10^9) và ra số âm! Thậm chí với a, b kiểu long <= 10^12, tính (a / gcd) * b mới tránh tràn long.",
        badTitle: "❌ Tràn int ra số âm",
        badCode: `int a = 1000000, b = 1000000;
long lcm = a * b / gcd(a, b); // a * b đã tràn int trước khi gán sang long!`,
        goodTitle: "✅ Chia trước khi nhân + dùng long",
        goodStdin: "1000000 1000000",
        goodCode: `import java.util.*;

public class Main {
    static long gcd(long a, long b) {
        return b == 0 ? a : gcd(b, a % b);
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long a = sc.nextLong(), b = sc.nextLong();
        long g = gcd(a, b);
        long lcm = (a / g) * b; // Chia trước để tránh tràn!
        System.out.println(lcm + " " + g);
    }
}`
      },
      {
        tag: "WA #4 · Bẫy làm tròn điểm TB (J05018)",
        title: "Sai số float khi chia 12 (7.65 bị thành 7.6) & Comparator",
        why: "Khi tính điểm trung bình 10 môn hệ số 12 trong J05018, 91.8 / 12 = 7.6499999999999995 trong double → printf(\"%.1f\") làm tròn sai thành 7.6! Cần dùng Math.round(avg * 10.0) / 10.0 hoặc BigDecimal.",
        badTitle: "❌ Dễ lệch 0.1 điểm gây WA",
        badCode: `double avg = sum / 12.0;
System.out.printf("%.1f", avg); // 7.6499999999999995 -> in 7.6 (WA!)`,
        goodTitle: "✅ Dùng Math.round(sum / 12.0 * 10) / 10.0 hoặc BigDecimal",
        goodStdin: "9.3 9.0 7.1 6.5 6.2 6.0 8.2 6.7 4.8 5.5",
        goodCode: `import java.math.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        BigDecimal sum = BigDecimal.ZERO;
        for (int i = 0; i < 10; i++) {
            BigDecimal d = new BigDecimal(sc.next());
            sum = sum.add(i < 2 ? d.multiply(BigDecimal.valueOf(2)) : d);
        }
        BigDecimal avg = sum.divide(BigDecimal.valueOf(12), 1, RoundingMode.HALF_UP);
        System.out.println("DTB chuan HALF_UP = " + avg);
    }
}`
      }
    ]
  },
  {
    id: "guide-5",
    num: "Chuyên đề 5",
    shortTitle: "5. Chống RTE & File Nhị Phân (J07xxx)",
    title: "Phòng Tránh RTE, Ngoại Lệ Đọc File Văn Bản & File Nhị Phân",
    lead: "Cách viết an toàn cho toàn bộ nhóm bài File J07xxx (DATA.in, DATA.IN, ObjectInputStream) và xử lý chuỗi bẩn lẫn số.",
    cases: [
      {
        tag: "RTE #1 · NumberFormatException",
        title: "Lọc số nguyên int 32-bit trong file văn bản lẫn chữ (J07002)",
        why: "File DATA.in chứa cả chữ cái lẫn số dài 25 chữ số (vượt int 32-bit). Dùng sc.nextInt() sẽ chết RTE ngay; phải đọc bằng sc.next() và bọc try { sum += Integer.parseInt(s); } catch (NumberFormatException ignored) {}.",
        badTitle: "❌ Gặp chữ hoặc số 25 chữ số là RTE",
        badCode: `while (sc.hasNext()) {
    sum += sc.nextInt(); // Chết InputMismatchException ngay khi gặp "abc"!
}`,
        goodTitle: "✅ Chuẩn AC — bắt NumberFormatException",
        goodStdin: "12 3 4 5 6 7\nAaa 1 1 Bbb XXX yyy 5 5\n999999999999999999999999\n9",
        goodCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        long sum = 0;
        while (sc.hasNext()) {
            String tok = sc.next();
            try {
                sum += Integer.parseInt(tok);
            } catch (NumberFormatException ignored) {
            }
        }
        System.out.println(sum);
    }
}`
      },
      {
        tag: "RTE #2 · File Nhị Phân ObjectInputStream",
        title: "Đọc ArrayList<Integer> từ file nhị phân (J07006 / J07015)",
        why: "File nhị phân KHÔNG đọc được bằng Scanner hay BufferedReader! Phải dùng đúng ObjectInputStream (với đối tượng Java) hoặc DataInputStream (với kiểu nguyên thủy int).",
        badTitle: "❌ Dùng Scanner đọc file nhị phân",
        badCode: `Scanner sc = new Scanner(new File("DATA.in")); // Đọc ra ký tự rác nhị phân!`,
        goodTitle: "✅ Mẫu chuẩn đọc ObjectInputStream (J07006)",
        goodStdin: "",
        goodCode: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Minh họa tạo và đọc lại file nhị phân ObjectInputStream ngay trong Sandbox:
        ArrayList<Integer> sample = new ArrayList<>(Arrays.asList(10, 5, 10, 2, 5, 10));
        try (ObjectOutputStream oos = new ObjectOutputStream(new FileOutputStream("TEST.bin"))) {
            oos.writeObject(sample);
        }
        try (ObjectInputStream ois = new ObjectInputStream(new FileInputStream("TEST.bin"))) {
            @SuppressWarnings("unchecked")
            ArrayList<Integer> list = (ArrayList<Integer>) ois.readObject();
            int[] cnt = new int[1000];
            for (int x : list) cnt[x]++;
            for (int i = 0; i < 1000; i++) {
                if (cnt[i] > 0) System.out.println(i + " " + cnt[i]);
            }
        }
    }
}`
      }
    ]
  },
  {
    id: "guide-6",
    num: "Chuyên đề 6",
    shortTitle: "6. Ba Khung Code Mẫu Java Bất Tử",
    title: "Ba Khung Code Mẫu Java Dùng Ngay Khi Thi CodePTIT",
    lead: "Chọn đúng 1 trong 3 khung chuẩn bên dưới theo loại bài để tiết kiệm thời gian và tránh sạch CE/WA/TLE/RTE ngay từ phút đầu tiên.",
    templates: [
      {
        name: "Khung 1: Scanner chuẩn cho bài Cơ bản & OOP (J01xxx – J05xxx)",
        stdin: "2\nNguyen Van An\n8.5\nLe Thi Binh\n9.0",
        code: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = Integer.parseInt(sc.nextLine().trim());
        for (int i = 1; i <= n; i++) {
            String name = sc.nextLine().trim();
            double score = Double.parseDouble(sc.nextLine().trim());
            System.out.printf(Locale.US, "SV%02d %s %.1f%n", i, name, score);
        }
    }
}`
      },
      {
        name: "Khung 2: BufferedReader + StringTokenizer + StringBuilder chống TLE",
        stdin: "2\n5\n1 2 3 4 5\n3\n10 20 30",
        code: `import java.io.*;
import java.util.*;

public class Main {
    static BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    static StringTokenizer st;

    static String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) {
            String line = br.readLine();
            if (line == null) return null;
            st = new StringTokenizer(line);
        }
        return st.nextToken();
    }

    public static void main(String[] args) throws Exception {
        int t = Integer.parseInt(next());
        StringBuilder sb = new StringBuilder();
        while (t-- > 0) {
            int n = Integer.parseInt(next());
            long sum = 0;
            for (int i = 0; i < n; i++) sum += Long.parseLong(next());
            sb.append(sum).append('\\n');
        }
        System.out.print(sb);
    }
}`
      },
      {
        name: "Khung 3: Đọc File Văn Bản (DATA.in) & File Nhị Phân (ObjectInputStream)",
        stdin: "12 3 4\nhello 10 12",
        code: `import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws Exception {
        // Trên CodePTIT mở file văn bản:
        // Scanner sc = new Scanner(new File("DATA.in"));
        // Với file nhị phân chứa ArrayList<Integer>:
        // ObjectInputStream ois = new ObjectInputStream(new FileInputStream("DATA.in"));
        // ArrayList<Integer> list = (ArrayList<Integer>) ois.readObject();

        Scanner sc = new Scanner(System.in);
        TreeMap<Integer, Integer> map = new TreeMap<>();
        while (sc.hasNext()) {
            String s = sc.next();
            try {
                int x = Integer.parseInt(s);
                map.put(x, map.getOrDefault(x, 0) + 1);
            } catch (NumberFormatException ignored) {}
        }
        for (Map.Entry<Integer, Integer> e : map.entrySet()) {
            System.out.println(e.getKey() + " " + e.getValue());
        }
    }
}`
      }
    ]
  }
];
