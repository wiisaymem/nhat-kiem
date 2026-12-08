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

## Đợt atlas và AI — 08/12/2026 (ghi đè các dòng cũ tương ứng)

| Mục | Trước | Theo client gốc / thay đổi |
|---|---|---|
| Loài theo khu | Một loại hình khối | QT_ZONE: Trúc, Hỏa, Hỏa, Nhũ, Lộc, Lộc, Lang, Trúc, Xà. Số 5/khu và tọa độ slice vẫn tạm. |
| HP quái | 42 + 7 × khu | ETYPES + mkEnemy + qtMake + BAL.map.tram: làm tròn HP cơ sở × 0,8 trước, rồi nhân hệ số QT và làm tròn lại: Trúc 43, Nhũ 59, Xà 138, Hỏa 84, Lộc 129, Lang 152. |
| Tốc/tầm/sát thương/niệm/hồi/tầm phát hiện | 65/26/9/0/1/144 | ETYPES: Trúc và Nhũ 92/38/11/0,4/1/300 (qtMake tăng dmg slime); Xà 82/62/17/0,5/1,35/430; Hỏa, Lộc, Lang 168/56/24/0,36/1,05/470. AI slice truy đuổi, báo đòn, đánh trong tầm, hồi và về điểm sinh; không sao nguyên AI, chưa lunge/độc, giới hạn đi xa 260 tự cân. |
| Đòn thường/Q/R | Hệ số slice, Q nổ trúng lại, R đánh lúc 1,15s | hlTick/tqTick/tqBoom/tkImpact: 22/13 lượt đi/về; Q 16/30, nổ 22 bán kính 70 chỉ trúng mục tiêu chưa dính kiếm cuối; R tâm/rìa 120/80 + 30 mỗi ấn chưa hết hạn, tiêu ấn, ra đòn sau 1,15 + 0,15s. skHit/skM: dùng 7,5% mỗi bậc kiếm, cảnh giới/Đạo quả, ±10% ngẫu nhiên, bạo kích cơ bản 12/14/20% ×1,6; không gồm bổ trợ ngoài scope. |
| Rương và LT | 50 rương, 42k +9k/khu +3k/ô; quái 18k +2,5k/khu, boss 600k | Chưa khớp genMap/lootFor/roll và cơ chế vật phẩm. Giữ số tự cân; chưa dùng Độc Nang 2 triệu thay tiền thưởng; chưa thêm Đan Khai Mạch vào vòng chơi. |

Assets thêm: PNG Base64 trong quai.js (sáu atlas 512×512, ô 128×128, lật theo hướng) và thanhtruc.js (1856×928, ô 232×232). Gắn icon hlw0 ở Phàm. Atlas Thanh Trúc dùng khung chạy/đánh, dùng khung chạy cho độn và phối cảnh trái/phải cho hướng xuống; các bundle run/idle_down riêng trả 404. Chưa đối chiếu tile Động phủ/Thất Tinh Môn, rương và HUD còn lại. Icon tcdan được giải mã nhưng chưa dùng.
