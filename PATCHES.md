# Nhật ký bản vá — Nhất Kiếm

## 08/12/2026 — Đổi tên cảnh giới

Chuẩn hóa theo thuật ngữ tu tiên và bảng anh Nguyễn Hoài Huy đã duyệt. Bậc cuối là **Thiên Tiên** theo yêu cầu của anh.

| ID | Cảnh giới trước → sau | Danh hiệu trước → sau | Vật phẩm trước → sau |
|---:|---|---|---|
| 0 | Phàm Thai → Phàm Nhân | Phàm Thai Nhập Đạo → Phàm Nhân Nhập Đạo | — |
| 1 | Khai Mạch → Luyện Khí | Khai Mạch Tu Sĩ → Luyện Khí Tu Sĩ | Khai Mạch đan → Luyện Khí đan |
| 2 | Ngưng Châu → Trúc Cơ | Ngưng Châu Chân Nhân → Trúc Cơ Chân Nhân | Ngưng Châu quả → Trúc Cơ quả |
| 3 | Linh Thai → Kim Đan | Linh Thai Lão Tổ → Kim Đan Đạo Nhân | Thai Biến linh dịch → Kim Đan linh dịch |
| 4 | Thông Thần → Nguyên Anh | Thông Thần Tôn Giả → Nguyên Anh Lão Tổ | Thông Thần đan → Nguyên Anh đan |
| 5 | Hư Cảnh → Hóa Thần | Hư Cảnh Đạo Quân → Hóa Thần Tôn Giả | Hư Cảnh huyền đan → Hóa Thần huyền đan |
| 6 | Hợp Nguyên → Luyện Hư | Hợp Nguyên Đại Năng → Luyện Hư Đạo Quân | Hợp Nguyên linh châu → Luyện Hư linh châu |
| 7 | Thiên Nhân → Hợp Thể | Thiên Nhân Bán Tiên → Hợp Thể Đại Năng | Thiên Nhân đạo thai → Hợp Thể đạo thai |
| 8 | Kiếp Tôn → Độ Kiếp | Vạn Kiếp Thiên Tôn → Vạn Kiếp Thiên Tôn | Độ Kiếp lôi châu → Độ Kiếp lôi châu |
| 9 | Lạc Tiên → Thiên Tiên | Nhất Giới Phi Tiên → Nhất Giới Phi Tiên | Phi Tiên ấn → Thiên Tiên ấn |

Giữ nguyên Đạo quả **Thương Đạo Thông Thần** (hiệu ứng bán đồ, không phải tên một bậc), changelog lịch sử trong game và lỗi kỹ thuật hostname chứa **Lạc Giới 2D**. Không đổi các ID, khóa save, ngưỡng, tỷ lệ, chỉ số, công thức hoặc điều kiện mở khóa. Chỉ cập nhật câu chữ mô tả nguồn nguyên liệu, không đổi công thức.

## Trang chủ và đăng nhập Nhất Kiếm

- `index.html` ở gốc: cổng chơi trên điện thoại, ba tab Hướng dẫn / Sự kiện / Liên hệ; trang công cụ cũ chuyển nguyên vẹn sang `rip-tool.html`.
- `nkHomeAccounts`: map tên tài khoản → `{salt, hash}` (salt ngẫu nhiên, SHA-256 qua WebCrypto). `nkSession`: tên tài khoản đang đăng nhập; đăng xuất chỉ xóa phiên. Không có máy chủ hay đồng bộ thiết bị.
- `lac-gioi-2d-client/index.html`: kiểm tra `nkSession` ngay đầu head, chuyển về `../` nếu thiếu hoặc localStorage lỗi; không đổi kiểm tra hostname hay khóa save. Đây là chốt phía trình duyệt, không phải kiểm soát truy cập máy chủ.
