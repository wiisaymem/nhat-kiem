# Nhất Kiếm — Slice 1
Vòng chơi offline: Động phủ → Thất Tinh Môn → quái/rương → rút lui → mua kiếm/đột phá. Tiến trình lưu trong localStorage (nhat-kiem-slice1-v1); lượt đang chơi không lưu. Không có multiplayer, chat, nạp, xếp hạng, Huyết Ảnh Cấm Địa, Đạo đồ hay săn bảo vật E.

## Điều khiển
WASD, ngắm và đánh bằng chuột; Q, R, Space; F mở rương gần; M bản đồ; Tab nhân vật (chậm 50%). Về gần cổng và bấm Rút lui. Có nút cảm ứng.

## Nguồn giá trị
| Mục | Giá trị và nguồn |
|---|---|
| Xác nhận trong client gốc | Tên Phong Hồi Kiếm Luân, sáu kiếm xuyên và thanh cuối nổ; tên Thiên Kiếm Lâm Thế; Kiếm Ấn tối đa 3 trong 6 giây; tên Thất Tinh Môn/Vạn Độc Giao Vương. HUD gốc hiện 10:00. |
| Theo đề bài/khảo sát, chưa xác minh số gốc | 125 HP, 18 sát thương, 0.42s, tầm 60, tốc 190; Q 3.5s; R 10s/tụ 1.15s/hiệu ứng 0.15s; Độn 3s/0.2s/tốc 560; 90k/18, 220k/22, 420k/27, 950k/30; Khai Mạch 3 triệu LT, +12 HP +4% sát thương, +6% Đạo tâm mỗi lần hỏng tối đa 30%; 9 khu, 50 rương, giữ một ô khi chết. |
| Tự cân | Lưới 3×3 mở sương theo khu, 5 quái/khu và một boss tại khu 9; sức quái tăng theo khu, boss 930 HP; LT tăng theo khu, boss 600k; xác suất cơ bản 65%; Đạo quả +10 HP / +8% sát thương / +15 tốc chạy; hệ số Q/R và R dùng Kiếm Ấn; giữ phần thưởng đầu tiên làm ô bảo mệnh; cổng rút lui ở điểm vào. |

Lưới giúp dễ định hướng; phần thưởng tăng theo độ sâu để tạo lựa chọn đi tiếp hay rút. Renderer dùng hình khối tạm. Client gốc tải assets/d/*.bin, biến đổi dữ liệu với seed rồi giải mã thành PNG bằng createImageBitmap; chưa xuất hay định danh sprite. Mã remake độc lập, gói vào một HTML cho triển khai tĩnh.
