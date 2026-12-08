# Nhất Kiếm — Slice 1
Động phủ → Thất Tinh Môn → đánh quái/mở rương → về cổng và rút lui → mua kiếm/đột phá. Lưu tiến trình bằng localStorage (không lưu lượt đang chơi). WASD, chuột, Q/R/Space, F mở rương, M bản đồ, Tab nhân vật. Không có multiplayer/chat/nạp/xếp hạng, Huyết Ảnh, Đạo đồ hoặc săn bảo vật E.

## Bảng đối chiếu (08/12/2026)
Nguồn: ../lac-gioi-2d-client/index.html (script inline), trừ mục ảnh đọc manifest pack0–11. Chuỗi tra bên dưới là tên định danh chứ không phải bản sao hàm.

| Mục | Số cũ | Tìm thấy trong gốc | Remake / nơi tra |
|---|---|---|---|
| Máu, tốc chạy | 125; 190 | 125; 190 cơ bản | Giữ; CHARS.hanlap, let spd=190. Bảng nhân vật ×0,5 → ×0,6 (G.panel). |
| Kiếm Phàm/Linh/Bảo/Huyền | 90k/18; 220k/22; 420k/27; 950k/30 | Trùng bảng giá và sát thương; CD vũ khí .42/.40/.36/.36, swing .17, tầm 60/64/68/70 | Giữ giá/sát thương trong shop; HLW và bảng gán giá WEAPONS.hlw. Không nhầm CD vũ khí với đòn riêng Lăng Phong. |
| Đòn thường Lăng Phong | Cận chiến 18, CD .42, tầm 60 | Phi kiếm đi/về; CD .62s, tầm 150, 22/13 trước hệ số; cửa sổ 85–565ms | Đổi sang phi kiếm; HL.basicR, hlBasic, hlTick. Quỹ đạo và va chạm viết lại. |
| Q | 3,5s | 3,5s; 6 kiếm; tầm 270, vận tốc 950 | Giữ CD; cập nhật tầm/tốc, độ trễ 200ms +70ms/kiếm; TQ/tqQ. Hệ số sát thương và nổ vẫn xấp xỉ. |
| R | 10s/1,15s/0,15s | Trùng; tầm 230, ellipse 120×80 | Giữ thời gian, giới hạn vùng ngắm/đánh; TK/tkR. Hiệu ứng và sát thương vẫn giản lược. |
| Độn | 3s/0,2s/560 | Trùng trước bổ trợ | Giữ; actDash. |
| Khai Mạch | 3 triệu LT; 65%; mất LT kể cả hỏng | REALMS đặt 4 triệu rồi BAL.realmLt ghi đè 3 triệu; p=.85, trần .95; giữ LT khi hỏng | 3 triệu, 85% tối đa 95%, chỉ trừ LT khi đột phá thành công; tdChance/tdConfig, nhánh save.money-=nx.lt. Gốc còn cần Khai Mạch đan; slice chưa tái tạo hệ chế thuốc. |
| Cảnh giới/Đạo tâm | +12 HP, +4% dmg; +6 điểm % mỗi thất bại, tối đa +30 | Trùng | Giữ; BAL, DT_STEP, DT_MAX. |
| Đạo quả | +10 HP / +8% dmg / +15 tốc | +12 HP / +6% dmg / +5% tốc | Đổi ba hiệu ứng; DAOQUA.hp/dmg/spd, dqHP/dqM. Slice cố định bộ ba; gốc có pool rộng hơn. |
| Bí cảnh | 9 khu/50 rương/600s | TZONES 9 khu; RAID_TIME 600; 50 rương cố định chưa xác nhận | Giữ 9/50/600, dùng tên TZONES. Bố trí slice tự dựng. |
| Quái | 5/khu, HP 42+7×khu, LT 18k+2,5k×khu | ETYPES/qtMake/QT_ZONE có nhiều loài, hệ số máu bản đồ .8 và tỷ lệ spawn; chưa xác nhận 5/khu hay thưởng LT tương đương | Giữ hệ HP, mật độ và LT tự cân của quái thường; chưa tái tạo spawn/loot theo loài. |
| Vạn Độc Giao Vương | 930 HP/600k LT | qtBossMake: 1500 × .8 = 1200 HP, dmg 26, tốc 118, tầm 86, CD 1,5s; giá Độc Nang 2 triệu không đồng nghĩa thưởng LT trực tiếp | 1200 HP và các thông số trên; giữ 600k tự cân cho thưởng LT. AI độc và rương boss khóa chưa mô phỏng. |

## Hình ảnh
Đã giải mã PNG thật từ manifest băm của pack0–11 và bundle trong repo. Tích hợp các payload PNG nguyên dạng trong game/assets/sprites.js (Base64, không chứa loader gốc): Lăng Phong idle trái/phải/lên, phi kiếm, atlas Giao Vương (lật hướng), icon Q/R. Chưa tách được atlas đi/đánh/độn, hướng xuống, quái thường, tile, rương; các phần đó dùng hình khối. Có cả payload icon kiếm hlw0 nhưng chưa dùng riêng trong shop. Không tải từ site gốc.
