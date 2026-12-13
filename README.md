# 🐍 Python Thực Chiến & Cẩm Nang AC CodePTIT — E-Book Ôn Tập

Trang web E-Book tương tác hướng dẫn học **Python 3** từ con số 0 đến thực chiến giải thuật trên hệ thống chấm bài **CodePTIT (`code.ptit.edu.vn`)**.

🔗 **Truy cập trực tuyến (GitHub Pages):** [https://whitenessly.github.io/code-final/](https://whitenessly.github.io/code-final/)

---

## 📚 Nội dung chính

1. **Phần I — E-Book Nền Tảng Python 3 (8 Chương từ cơ bản đến OOP):**
   - Nhập/xuất chuẩn, kiểu số nguyên lớn `BigInt`, phép toán số học & `f-string`.
   - Cấu trúc rẽ nhánh, vòng lặp, mệnh đề `for...else` và khuôn mẫu xử lý $T$ bộ test.
   - Xử lý xâu ký tự (`str`), bảng mã ASCII và chuyển đổi mọi hệ cơ số ($2 \le b \le 36$).
   - Bộ tứ cấu trúc dữ liệu (`list`, `tuple`, `set`, `dict`) & bảng độ phức tạp Big-O.
   - Hàm, đệ quy có nhớ (`@lru_cache`) và sắp xếp nhiều tiêu chí bằng Tuple Key.
   - Toán học thi đấu (`math.gcd`, `math.isqrt`, Sàng Eratosthenes `bytearray`, đồng dư).
   - Vũ khí thư viện chuẩn (`collections`, `heapq`, `bisect`, `itertools`, `re`).
   - Lập trình Hướng đối tượng (OOP), xử lý thời gian (`datetime`) & đọc/ghi File.

2. **Phần II — Giải Phẫu Code AC vs `WA` · `TLE` · `MLE` · `RTE`:**
   - Cơ chế chấm thực tế trên DLab (độ lệch tốc độ worker, ký tự khoảng trắng ẩn `\u00a0`, giới hạn RAM).
   - 4 cấp độ tối ưu đọc/ghi I/O từ `input()` tới đọc luồng khối `20 KB – 64 KB` chống tràn `64.0 MB`.
   - Đối chiếu trực quan **❌ Code dễ lỗi** vs **✅ Code chuẩn AC** và **3 khung code mẫu** dùng ngay.

3. **Phần III — 40 Bài Tập Thuật Toán, Công Thức & Input Dị Đặc Trưng CodePTIT (Cơ Bản → Trung Bình):**
   - Đầy đủ đề bài, ràng buộc, testcase mẫu chính thức từ CodePTIT phủ kín mọi kiểu Input dị (EOF không có $T$/$N$, mảng/ma trận rớt dòng, File `DATA.in`, 1 dòng $10^5$ số chống nổ `64.0 MB MLE`) và các thuật toán kinh điển (Sàng nguyên tố, Legendre, Bitwise, Tổ hợp/Hoán vị, BFS `deque`, Monotonic Stack, Cặp ngoặc, Phần tử chốt, Ma trận, OOP `Decimal` / chuẩn hóa tên / `datetime`).
   - Công thức toán học (KaTeX), gợi ý từng bước, cảnh báo bẫy dễ sai và code mẫu chuẩn AC.
   - Tích hợp **Python 3 WebAssembly Sandbox (Pyodide)** chạy thử code ngay trên trình duyệt (hỗ trợ tự ánh xạ cả file `.in` ảo như `DATA.in`) & link nộp trực tiếp tới từng bài trên CodePTIT.
