# Nhật ký bản vá — Nhất Kiếm

## 08/12/2026 — Thu nhỏ nhân vật người chơi

- Thu nhỏ sprite người chơi: 1.00 → 0.82 (−18%), giữ nguyên camera, va chạm và tầm đánh.
- Cây, cỏ và đạo cụ cảnh quan: 1.00 → 0.75; giữ nguyên ô va chạm.
- FX: giảm một nửa mật độ mưa và độ đậm sương/chớp; giảm hạt thời tiết Khai lò.
- Quái thường bỏ lao/vồ/phun, giữ đánh thường tại chỗ; tu sĩ bỏ lao/né lướt, tốc độ cơ sở 150 → 90.
- Đòn đánh đẩy quái thường tối đa 12 px qua kiểm tra va chạm; boss và tu sĩ miễn nhiễm.
- Luyện Khí đan: 3 → 2 linh dược; Thất Tinh Môn tối đa 4 → 6 dược viên. Công thức cảnh giới cao hơn giữ nguyên.
- Thay mũi tên chỉ hướng cổng rút lui ngoài màn hình bằng icon người chạy xanh lá, giữ hướng; không đổi cổng hay chỉ dẫn khác.

## 08/12/2026 — Logo Tiên Kiếm

- Thay logo Nhất Kiếm cũ tại `assets/logo.png` bằng logo **TIÊN KIẾM / ĐOẠT BẢO TU TIÊN / tienkiem.web.app**. Favicon và apple-touch-icon trang chủ dùng chung ảnh này.
- Trang chủ bỏ tiêu đề và phụ đề dạng chữ trong hero, chỉ còn logo; giữ nguyên tiêu đề tab.
- Trong game, logo thay chữ ở đầu Động phủ và tiêu đề lớn trong phần giới thiệu Sảnh bí cảnh (khi phần giới thiệu hiện).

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

## 08/12/2026 — Firebase cho Nhất Kiếm

- Tích hợp Firebase compat 10.14.1 (App, Auth, Firestore), tải không chặn game sau cổng nkSession; cấu hình Web App nhat-kiem-web của project nhat-kiem-dc819 được nhúng trong lac-gioi-2d-client/index.html. Không lưu bản save lên Firebase.
- Chat thế giới dùng lại giao diện sẵn có. Anonymous Auth; tên lấy từ nkSession, cảnh giới từ game, tin tối đa 200 ký tự, giãn 4 giây. Collection chat nhận name/realm/text/t (dấu thời gian máy chủ); hiển thị 50 tin gần nhất, mới ở cuối, khử trùng theo ID trên luồng snapshot.
- Thiên Bảng dùng bxh, 100 điểm cao nhất, hiển thị tên và cảnh giới. Mỗi UID ghi name/realm/score/t; lấy nguyên công thức offScore(), chỉ ghi khi tăng qua hook persist() và kiểm tra định kỳ, tối đa mỗi 30 giây khi hoạt động. Cố gắng chốt một lần khi ẩn/thoát, không đảm bảo nếu tab đóng ngay hoặc mất mạng.
- Khi Firebase không sẵn sàng, game vẫn chơi ngoại tuyến; chat báo mất kết nối. Anonymous UID gắn với phiên Firebase trong trình duyệt và không phải định danh tài khoản liên thiết bị. Điểm do client tính nên không chống được gian lận điểm nâng; chat chưa có kiểm duyệt, giới hạn gửi chỉ ở client.
- Giao diện chat khớp bản gốc trong phạm vi tin văn bản: dùng lại panel Kênh thế giới, nút cạnh Hộp thư, màu theo cảnh giới, bong bóng, avatar chữ, ghép tin và ticker gốc. Hiệu ứng danh hiệu cảnh giới lấy từ renderer gốc; không suy diễn VIP, danh hiệu trang bị, số online hay sự kiện. Khoe đồ, micro và trợ lý không được hỗ trợ bởi schema chat hiện tại.
- Thanh Kênh thế giới nằm ở đáy Sảnh, có nền đặc và chỉ hiện một dòng tin mới nhất (tên, cảnh giới, nội dung). Bấm để mở tab Kênh thế giới trong khung Động phủ của game, không dùng overlay; danh sách 50 tin cuộn độc lập, ô nhập và nút gửi ở cuối. Tab cũng dùng nền đặc. Chữ, màu cảnh giới, icon và hiệu ứng giữ renderer gốc trong phạm vi dữ liệu Firebase; cách bố trí đáy và tab trong game theo yêu cầu chủ game.

## 08/12/2026 — Đổi tên game Nhất Kiếm → Tiên Kiếm
- Đổi chuỗi hiển thị trên trang chủ, game và README; giữ nguyên repo, key lưu trữ và định danh code.

## 08/12/2026 — Tài khoản và lưu tiến độ

- Firebase Auth Email/Password thay hệ tài khoản local; chat và Thiên Bảng dùng UID của nick.
- Tiến độ theo UID trong Firestore `saves`: đồng bộ khi đăng nhập, bản cloud mới hơn thắng; lưu khi có thay đổi tối đa một lần mỗi 10 giây, thử lưu thêm khi rời trang.
- Save cũ chưa có UID chỉ được nhập khi cloud trống và người chơi chọn Có; nếu từ chối, bản cũ vẫn nằm riêng trên máy. Không chia sẻ save giữa các nick.
- Bỏ các dòng ghi chú cũ về lưu trữ.

- Tiên Kiếm yêu cầu có mạng; mất kết nối thì tạm dừng, không chơi offline.
- Mỗi nick chỉ chơi một nơi; đăng nhập mới đẩy phiên cũ qua Firestore sessions.
- Trang chủ có Thiên Bảng Top 10 theo điểm giảm dần; đọc công khai từ Firestore bxh.


## 09/12/2026 — Tạo đạo hiệu trên trang chủ (v13)

- Sau khi đăng ký, nick mới chưa có save đặt đạo hiệu và chọn một trong bốn nhân vật ngay trên trang chủ. Save cũ và nhập save giữ nguyên ưu tiên.
- Game nhận lựa chọn một lần theo UID, dùng save mới của game và điền nick, ch, hlSeen; không dùng tên mặc định. Có thể đổi nhân vật trong mục Chọn nhân vật.
- Nút Vào Game dùng ?v=13; không đổi tuning 08/12.

### PHỤ LỤC 09/12/2026 — v14

- Cân khung bốn hình chọn nhân vật theo vùng pixel nhìn thấy, giữ tỉ lệ gốc.
- Chặn game khi thiếu phiên hợp lệ hoặc thiếu cả save và lựa chọn lần đầu.
- Xoá tiến trình theo UID và phiên hiện hành, đăng xuất về trang chủ; tài khoản không còn save được hiện lại onboarding.
- Nút Vào Game dùng `?v=14`; giữ nguyên tuning 08/12.


### Phụ lục 09/12/2026 — v15: Xoá nhân vật và tài khoản

- Xác nhận hai lần; kiểm SID, xoá save/Thiên Bảng/phiên trong cùng transaction, dọn local rồi xoá Firebase Auth. Nếu cần đăng nhập lại, nhập mật khẩu ngay trong game; lỗi sau khi xoá cloud được báo riêng.
- Trang chủ mở form đăng ký sau khi xoá thành công; nút Vào Game dùng `?v=15`.
- Rules cho chủ UID xoá save, Thiên Bảng và phiên của chính mình. Chủ đích chấp nhận DELETE rồi CREATE lại dòng điểm của cùng UID; kiểm tra điểm không giảm vẫn áp dụng cho UPDATE dòng hiện có. Không dùng backend riêng hay nâng gói.

### Phụ lục 09/12/2026 — Đồng bộ giao diện trang chủ

- Áp dụng tông Động phủ/Sảnh cho trang chủ: panel, biểu mẫu, ô nhân vật, nút Vào Game, thông báo và Thiên Bảng; ưu tiên bố cục điện thoại 390 px.
- Thêm Chức Năng và Nâng Cấp; thay nội dung tab Sự kiện bằng Tiến độ, không công bố sự kiện mới.
- Giữ nguyên hai script, các ID hiện có, luồng đăng nhập/onboarding, dữ liệu và `lac-gioi-2d-client/?v=15`. Không sửa file game.

### Phụ lục 09/12/2026 — Thiên Bảng đầu trang, Top 123

- Bỏ tab Tiến độ (t1/p1) vừa đổi hôm nay; nội dung vừa bỏ: “Tiến độ tu luyện — Tiến độ lưu online theo nick. Đăng nhập mới sẽ thay phiên chơi cũ của cùng nick.” Bỏ hai mục Chức Năng và Nâng Cấp, dọn CSS riêng của chúng; giữ theme game cho các khối còn lại.
- Để phục hồi: tại commit trước restyle `9c54e29c180997849be2693c116570d42d858712`, tab t1/p1 tên **Sự kiện**, có 4 dòng: (1) Giftcode: trong game vào Sự kiện → Giftcode. (2) Cửa hàng Nguyên liệu đột phá làm mới hạn mức tuần vào thứ Hai. (3) Bảo hạp M1 – Ngũ Sắc Thiên Y: 3 triệu LT/lượt, 30 triệu LT/10 lượt. (4) Quà khai đạo cho lần nạp đầu. Đây là ghi nhận lịch sử nội dung đã bỏ, không phải công bố sự kiện hiện tại.
- Đưa Thiên Bảng thành khối đầu tiên; tài khoản, onboarding và Vào Game nằm bên dưới. Giữ Hướng dẫn và Liên hệ; nút Thiên Bảng ở thanh thông tin cuộn về đầu bảng.
- Đọc bxh theo score giảm dần, giới hạn 123; chỉ hiển thị số dòng thực có và Top X/123. Huy chương CSS vàng/bạc/đồng cho top 3; danh hiệu riêng lần lượt Thiên Kiêu Đệ Nhất, Vô Song Kiếm Khách, Phong Vân Tử. Mọi nick có danh hiệu cảnh giới đủ 10 bậc với màu realm; danh hiệu tính khi hiển thị, không lưu thêm trường.
- Danh sách cuộn trong khung, kiểm tĩnh 390 px với 123 dòng mẫu không ghi dữ liệu. Hai script qua kiểm cú pháp; chỉ sửa renderer/query Thiên Bảng và điều hướng tab cần thiết. Không đổi luồng tài khoản, handoff, nkJustDeleted, offline hay ?v=15; không sửa game hoặc Firebase rules/dữ liệu.

### Phụ lục 09/12/2026 — Đính chính vị trí và badge Thiên Bảng

- Đính chính “hiển thị đầu tiên” là công khai luôn, không phải đầu trang. Trả logo và khối tài khoản/onboarding/Vào Game lên trên; Thiên Bảng là panel mở dưới khối Hướng dẫn/Liên hệ, trước footer. Hai bản 9c54e29 và bcbc841 trước đó đều đặt Thiên Bảng trong tab dưới khu tài khoản; nay không cần bấm tab và không cần đăng nhập để xem.
- Bỏ nút điều hướng Thiên Bảng dạng tab/cuộn; giữ query công khai bxh score giảm dần limit 123, huy chương và danh hiệu top 3, không thêm trường hay đổi rules.
- Badge cảnh giới lấy khung #hub .hb-rlhead trong CSS game: padding 2px 8px, viền rgba(227,200,142,.35), bo 999px, nền #080a0a99; nhóm realm 5–9 có viền #c8dcff73. Điều chỉnh cỡ chữ 11px, letter-spacing .04em cho mobile; viền realm 0–4 pha màu chữ realm, giữ màu .rlc0–9 ở span trong để không mất khung khi chữ gradient.
- Giữ nguyên auth/persistence LOCAL, onboarding/handoff, nkJustDeleted, offline, ?v=15 và blob game; chỉ đổi vị trí panel và renderer badge. Hai script kiểm cú pháp trước mỗi commit.

### Phụ lục 09/12/2026 — Danh xưng và màu lấy từ game

- Bỏ ba danh hiệu tạm Thiên Kiêu Đệ Nhất, Vô Song Kiếm Khách, Phong Vân Tử. Dùng nguyên văn STIER của Giám Bảo Bảng trong `lac-gioi-2d-client/index.html` (`renderApBoard`/`tierOf`): hạng 1 Giám Bảo Thiên Tôn (.q6), hạng 2–3 Giám Bảo Đại Tông Sư (.q5), hạng 4–10 Giám Bảo Danh Gia (.q4); hạng 11–123 không có danh xưng xếp hạng phụ.
- Copy màu .q4 vàng #f0b23a, .q5 đỏ #ff4a4a và bóng đỏ, .q6 gradient ngũ sắc chuyển động 3 giây (tôn trọng giảm chuyển động). Chỉ scope CSS cho nhãn trang chủ.
- Thiên Bảng theo score trong game không có danh xưng xếp hạng riêng; tái sử dụng bộ danh xưng/hạng của Giám Bảo Bảng cho phần trình bày BXH trang chủ. Đây không phải trao danh hiệu mùa hoặc đọc danh hiệu đang trang bị: bxh chỉ có name/realm/score/t. Không ghi dữ liệu hay suy diễn title từ save.
- Đã kiểm thêm repo pham-nhan-tu-tien: bộ Mo/vo của Giám Bảo Bảng có cùng ba danh xưng và màu; nguồn áp dụng cuối cùng vẫn là nhat-kiem/STIER. Giữ badge cảnh giới, huy chương, query123, bảng mở công khai và logo/tài khoản ở trên; không sửa game, Firebase hay ?v=15.
- Theo yêu cầu bổ sung: thứ tự mới Logo → tài khoản/đăng ký/onboarding/Vào Game → Thiên Bảng mở công khai → Hướng dẫn/Liên hệ → footer; không đưa bảng lên trên tài khoản.
- Mục Liên hệ thay toàn bộ nội dung cũ bằng đúng dòng “Admin: Nguyễn Hoài Huy”; giữ tên mục và style panel, không thêm thông tin khác.

### Phụ lục 09/12/2026 — Bổ sung liên hệ theo yêu cầu

- Giữ dòng đầu “Admin: Nguyễn Hoài Huy”; ba dòng dưới lần lượt icon Zalo và số 0369482284 (tel:0369482284), icon mail và nguyenhoaihuy0409@gmail.com (mailto:nguyenhoaihuy0409@gmail.com), icon tick và nguyên văn “mọi đóng góp ý kiến xin gửi về mail cho mình, cảm ơn các bạn đã ủng hộ”.
- Icon SVG nội tuyến nhẹ, không emoji/thư viện/asset ngoài, chữ căn hàng và ngắt dòng ở 390 px. Không tạo link zalo.me. Giữ nguyên script, bảng và mọi luồng tài khoản.

### Phụ lục 09/12/2026 — Đưa giao diện Giám Bảo Bảng ra Thiên Bảng trang chủ

- Tái tạo cấu trúc renderApBoard (.apb, .apb-hd, .apb-me, .apb-tiers, ol.board.apl, .rk/.bn/.bs), CSS nền/viền/bo 14px lớp phủ --u-card/--u-line cuối game; đổi tên khung thành Thiên Bảng.
- Header giữ bố cục nguồn nhưng không bịa mùa, điểm cá nhân hay trạng thái online: thay bằng Xếp hạng đạo hữu và Top X/123. Giữ 3 ô danh xưng STIER, hiển thị hạng số vàng như nguồn (bỏ huy chương/podium tự thiết kế); điểm đầy đủ theo vi-VN.
- Giữ badge cảnh giới có khung cạnh tên; dòng điểm và danh xưng bên dưới tên theo hàng nguồn. Top1 q6, top2–3 q5, top4–10 q4; 11–123 không danh xưng. Danh sách cuộn có thể focus, fragment DOM để dựng 123 dòng; không tạo dòng giả.
- Vẫn công khai, score desc limit123, không tab. Logo → tài khoản/Vào Game → Thiên Bảng → Hướng dẫn/Liên hệ → footer. Giữ mục Liên hệ Admin/Zalo/mail/tick theo phụ lục trên và toàn bộ logic tài khoản; không đổi game/Firebase/?v=15.

### Phụ lục 09/12/2026 — Bảng gọn và nút tài khoản ở giữa

- Bỏ ba ô tóm tắt hạng 1 / 2–3 / 4–10 đầu Thiên Bảng, dọn CSS apb-tiers; giữ nguyên list, danh xưng/màu trong hàng, badge cảnh giới và query công khai score desc limit123.
- Thay nút tĩnh VÀO GAME bằng nút canh giữa: khách chưa có phiên hợp lệ thấy “Đăng nhập hoặc Đăng ký”; bấm cuộn/mở form và focus tên tài khoản, không đổi chế độ đăng ký đang chọn (giữ nkJustDeleted). Khách offline vẫn mở được form nhưng không đi vào game.
- Khi đã có phiên đăng nhập hợp lệ, nút đổi “Vào Game”, giữ đường lac-gioi-2d-client/?v=15; khóa khi chờ onboarding hoặc offline như cũ. Giữ auth persistence LOCAL, handoff và mọi kiểm tra phiên.
- Giữ thứ tự Logo → tài khoản → Thiên Bảng → Hướng dẫn/Liên hệ → footer; liên hệ Admin/Zalo/mail/tick giữ nguyên. Không sửa game/Firebase/dữ liệu; hai script được kiểm cú pháp trước mỗi commit.


### Phụ lục 09/12/2026 — v16: Huyền Thiên Điện

#### Phạm vi và đối chiếu nguồn
- Chỉ mở **Huyền Thiên Điện** (ma). Không mở coc/ks hay ba bí cảnh khác; không thay cấu hình, loot, dị tượng, tiến trình của Thất Tinh Môn/Huyết Ảnh Cấm Địa. Không sửa game/, domain ngoài GitHub Pages, Firebase rules/dữ liệu hoặc thanh toán; không tạo tài khoản QA.
- Đọc trực tiếp https://github.com/wiisaymem/pham-nhan-tu-tien/blob/main/index.html — blob nguồn 51be0d31e24b9bfaab611003fd0869a46dc4d146. Lấy dt.ma và dữ liệu liên quan, không lấy art và không chép hàm nguồn.
- dt.ma → HTD_CONFIG; oi/yo/Es/Le → REALM_REQ/GATE/gateErr/startRaid và đăng ký MAPS.ma; o1/Ot → bộ sinh genMap/mkEnemy của Tiên Kiếm; lu/du/fu → pnGen mới riêng ma + pnTick/pnHarvest hiện có với ID loot riêng. **Kd/Qd/Rd là Lạc Ma Cốc**, không thêm sương độc/khe nứt/phong ấn cổ ma vào ma.
- Nền game trước sửa: blob a8e046b187ee1a955df60bcf63a2ee608ce364e6. Commit game: b20973e4bfe0acd9ed1aebaf773a061d50bf956b; blob sau commit 7c7d7dbd832f08df1c61fb80dd63884025dcea8f. GitHub chuẩn hóa đoạn thêm sang CRLF; đọc lại khớp toàn bộ bản vá khi chuẩn hóa xuống dòng.

#### Cổng, bản đồ và số nguồn
- Cổng/card dùng renderMapSel/renderLobby/gateErr của game, không thêm overlay hay nút điều khiển mới. **Kim Đan = REALMS[3]**, REALM_REQ.ma=3; pháp khí **và** pháp y tối thiểu phẩm tím (r3), đúng yo.ma.min=3. Phí **1.000.000 LT**, giữ cố định phí map (không nhân ecoK hay giảm VIP); đan phù/mua thêm/cầu phúc/bảo hiểm nếu chọn vẫn theo chi phí chuẩn bị của engine. Chặn trước chi tiền khi thiếu cảnh giới/trang bị/LT.
- Dữ liệu ma giữ nguồn: boost1.3, extraCont1, extraItems1, yard2, vault.65, extraScav1, extraGuards2, houseGuard.6, hpMul1.35, tier2, river/lava=true, bonus0, noQuest=true, empty.05, tint rgba(26,4,8,.7), dmgMul1.45, drop1.25, redMul.48, bots6, killReq3. **900 giây** (nguồn dùng Ge=900; đích mặc định600 nên gán time900 riêng ma). Không áp hệ số BAL.map.ma hp1.6/dmg1.2/drop1.3 lên số nguồn.
- Map vật lý 60×60 ô, T=48 (2.880×2.880 px), khung 3×3 vùng của engine; dung nham hàng19–20 và ba cầu, Liệt Hỏa đạo phía bắc/Huyền Băng đạo phía nam. Sát nham phía bắc (ty<19, lân cận 3×3 có ô4) mất **4 HP/s**; y>21T tốc độ **×.85**. Hai điểm Lam Phách ở ty>23, cách nhau >9T, có Hộ pháp; đứng cách <56px thu trong **3,4s**, mất **6 HP/s** (20,4 HP/điểm nếu không gián đoạn), rời ra giảm tiến độ .4/s, xong rơi 1 món/điểm để nhặt vào túi.
- Bổ sung chọn điểm băng từ toàn bộ ô hợp lệ/reachable, bù tu sĩ bị bộ sinh mật thất loại để đảm bảo **6 tu sĩ**. Vá riêng ma việc blds2 không ghi vào blds để nhóm Hộ pháp chính điện dùng đúng extraGuards. Đây là sửa độ tin cậy khi tích hợp, không tăng số nguồn. Dự phòng sinh boss/rương khi bộ sinh ngẫu nhiên không chọn được chỗ. Hai khu cũ không đi qua nhánh sửa này.

#### Quái, boss và style
- Tên nguồn: **Tà tu, Hộ pháp, Yêu linh, Hổ tinh, Mãng xà; Huyền Âm lão tổ**. Tu sĩ giữ BOTNAMES nguồn (Tiêu Dao Tử, Huyền Minh, Lăng Tiêu, Bạch Ngọc Lang, Tử Vân, Hàn Sương Khách, Thiết Thạch, Thanh Mộc, Cửu U, Vân Hạc, Phong Linh, Mặc Trần, Lạc Hà, Kim Ô, Độc Cô Ảnh, Xích Diễm); nhánh **Hàn Mặc** 22%, tối đa một người theo logic nguồn.
- HP quái cơ sở nguồn: 60/125/34/190/230 ×1.35; sát thương cơ sở12/18/8/24/17; hệ số đánh thường map1.45. Boss **2.300 HP** cố định, dmg34, speed132; không để balBossK nhân HP thêm. Giữ chiêu **Huyền Âm Châm** (10/14 tia, cooldown7.5/5s), **Âm Hồn Vũ** (5/7 vùng,10/7s), **Huyền Âm Chấn Thiên** (7/5s), **Âm Ảnh Xung Kích** (9/6s), nhánh thường/cuồng nộ. Cuồng nộ dưới40% HP, speed×1.3, cd×.75; không tự thêm triệu quái.
- Style lấy từ **qtMake/drawQuaiThu/drawQuaiPix/HQ** của Huyết Ảnh và boss Vạn Độc Giao Vương/Huyết Liễu Mẫu Thụ, cùng drawEnemy/bossUnder/bossOver/bossRain: dùng wraith cho Tà tu/Hộ pháp/lão tổ, swarm cho Yêu linh, serp cho Mãng xà, sprite Hổ tinh sẵn có; khung tên, thanh HP, telegraph, chớp trúng đòn, vòng nền và hạt đều renderer Tiên Kiếm. Boss dùng bossTick bốn chiêu nguồn, **không** gọi bộ chiêu qtBossTick của Mẫu Thụ. Không tải ảnh/sprite nào từ repo nguồn.

#### Thích nghi engine / tự cân đối — không phải số nguồn
- Giữ bốn avatar và bộ kỹ năng tu sĩ hiện có của Tiên Kiếm (không mang hệ nhân vật/kỹ năng người chơi nguồn sang): nguồn dao/sword/healer/tank/jade/thuong → hanlap/loivan/hoadiep/uyen/hanlap/loivan; Hàn Mặc → hanlap. HP vẫn theo cơ sở nguồn100/90/100/160/95/105, nhân1.1×1.35×1.35×1.6; Hàn Mặc cơ sở115 và nhân thêm1.25. Sát thương cơ sở tu sĩ29 như nguồn; nguồn phân bố pháp khí giữ50/50 shock/hammer cho thể tu và6/24/25/25/20% phx/blood/frost/shock/hammer cho các tu sĩ khác, không dùng botWk tăng phẩm theo cảnh giới.
- **Tự cân đối tốc độ tu sĩ** theo tuning mobile hiện tại: 150×spd×1.12 của nguồn → **90×spd×1.12**, thường100.8px/s, thể tu90.72px/s. Không khôi phục lao/né của quái thường đã bỏ ở bản08/12; đánh thường/kỹ năng dùng engine realtime hiện có. Các thay đổi này được ghi comment cạnh mkEnemy adapter.
- **Chọn hình/kích thước hiển thị**, không phải dữ liệu quái nguồn: wraith scale1/1.2/1.75 cho Tà tu/Hộ pháp/boss, swarm.8, serp1; hue+175° tạo sắc băng, Hổ tinh dùng sprite sẵn. Không đổi collider riêng từ các scale mỹ thuật này.
- Hệ số đạn boss **×(.6/BOTM) = 1 với BOTM=.6 hiện tại** chỉ đổi đơn vị để giữ sát thương Châm nguồn, không là buff/nerf thêm. Các giảm sát thương, giáp, kỹ năng và trang bị của người chơi vẫn là hệ Tiên Kiếm.

#### Loot, rương và thoát
- 14 bảng loot cơ bản được đối chiếu từng bảng (trùng cấu trúc gốc Tiên Kiếm); ma có hàm rút riêng theo dữ liệu nguồn, không nhận tdDropExtra/tdBossDrop hay luck/realm-drop của khu khác. Base roll: lấp lánh.0005, đỏ.01, vàng.05, ngọc.004; nhân drop1.25, đỏ nhân.48; trọng số thường nhân(1+1.3×phẩm), rương boss 5–6 lượt với multiplier2. Boss chết mở phong ấn rương; nhánh thêm **Huyền Thiên đỉnh15%** độc lập, chỉ roll một lần lúc sinh map.
- Cổng **Sơn môn/Mật đạo** khóa tới khi hạ ít nhất **3 tu sĩ**. **Không bắt buộc hạ boss**, không cần Bí kíp thất truyền; boss chỉ giữ rương. Đứng truyền tống cơ sở5s; bị đánh trúng ngắt, rời vùng phải làm lại (bảo phù engine có thể giảm thời gian như cơ chế hỗ trợ nguồn).
- startRaid lưu raidLive={m:'ma',t} và trừ phí bằng persist chuẩn; loot nằm trong túi trận, chỉ vào stash khi thoát thành công. HP0 → THÂN TỬ ĐẠO TIÊU; hết900s → KẸT TRONG BÍ CẢNH, mất đồ trận/trang bị mang theo; ngoại lệ túi bảo mệnh/bảo hiểm giữ cơ chế như nguồn và engine. Đóng trang/ngắt trận dùng cùng xử lý vẫn lạc của hai khu cũ, không tạo migration.

#### Bảng ánh xạ loot
| Tên nguồn | Khóa nguồn → Tiên Kiếm | Xử lý |
|---|---|---|
| Hộ giáp phù | `arm` → `arm` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Linh thảo | `bolt` → `bolt` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Thiết tinh | `copper` → `copper` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Hương trầm | `torch` → `torch` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Phù chỉ | `cap` → `cap` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngọc tuỷ | `batt` → `batt` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Hồi xuân đan | `med` → `med` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| La bàn phong thuỷ | `meter` → `meter` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Lôi văn thạch | `relay` → `relay` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Long châu | `gold` → `gold` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Huyết liên | `lotus` → `lotus` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Hỗn Độn Châu | `chaos` → `chaos` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Truyền âm phù | `radio` → `radio` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Trận bàn | `card` → `card` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Tơ thiên tằm | `fiber` → `fiber` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngọc giản cổ | `hdd` → `hdd` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Đan lô mini | `laptop` → `laptop` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Phượng hoàng vũ | `phoenix` → `phoenix` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Long cốt | `dragon` → `dragon` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngưng huyết đan | `med2` → `med2` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Kim cang phù | `arm2` → `arm2` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Cửu chuyển hoàn hồn đan | `med3` → `med3` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Huyền thiên chân phù | `arm3` → `arm3` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Huyền băng tinh | `turbine` → `turbine` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Yêu đan | `jelly` → `jelly` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Lam Phách hàn diễm | `clhd` → `htd_clhd` | Tạo vật phẩm đúng tên nguồn; 3.200.000 LT, r5; dùng icon clhd Tiên Kiếm, không đổi U Lam cũ |
| Huyền Thiên đỉnh | `htdinh` → `htdinh` | Có sẵn; 22.000.000 LT, r6; thêm vào rương với xác suất 15% |
| Chìa khoá ngọc | `key` → `key` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Bàn Cổ phủ | `pangu` → `pangu` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Tạo hoá ngọc điệp | `jdie` → `jdie` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Xích Viêm ngọc | `gatk` → `gatk` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Lôi Quang ngọc | `gcrit` → `gcrit` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Huyền Quy ngọc | `gdef` → `gdef` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Sinh Mệnh ngọc | `ghp` → `ghp` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Kỳ lân giác | `qilin` → `qilin` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Tử kim hồ lô | `gourd` → `gourd` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Bát quái thiên kính | `mirror` → `mirror` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngũ hoả thần phiến | `fan` → `fan` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Linh lung bảo tháp | `pagoda` → `pagoda` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Hà đồ lạc thư | `hetu` → `hetu` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Cửu long đỉnh | `ding` → `ding` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Thiên niên linh chi | `zhi` → `zhi` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngọc như ý | `ruyi` → `ruyi` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Trấn hồn linh | `bell` → `bell` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Thanh đồng hổ phù | `tiger` → `tiger` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Ngọc tỷ cổ | `seal` → `seal` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Bàn đào | `peach` → `peach` | Có sẵn; giữ tên/giá trị/phẩm theo catalogue hiện có (trùng dữ liệu nguồn ban đầu) |
| Pháp khí/pháp y/túi tu sĩ và boss | g:<id> → g:<id> | Tái dùng catalogue pháp bảo Tiên Kiếm: club/sword/hammer/blood/frost/shock/phx, a2/a4/a5/a6/a7/a8, big/tech; giữ nhánh rơi trang bị của engine. |
- Lam Phách là ID riêng để không đổi tên/vật phẩm U Lam của Huyết Ảnh; có thể lưu, bán và dùng các thao tác bảo khố chuẩn. Không sửa công thức đột phá của hai khu cũ chỉ để tiêu thụ món mới.

#### Kiểm tra và phát hành
- Kiểm cú pháp trước commit:22 script inline game và2 script trang chủ. Kiểm unit vào/thoát (thiếu realm/trang bị/LT bị chặn, đủ1triệu trừ đúng1triệu,2kills không thoát,3kills thoát), hàn diễm3.4s/20.4HP, lava4HP/s, rương r=.149999 có đỉnh/r=.15 không có; boss10tia/5vùng và cuồng nộ.
-130 map ngẫu nhiên qua **chính bộ sinh hình học genMap/fixMap/tileReach** (chỉ stub mái/ảnh, không đăng nhập/không cloud): đủ6tu sĩ,2điểm băng,boss2300. Nhóm100 map kiểm điểm băng và2cửa đều có đường đi khi cửa mật thất đóng; nhóm30 kiểm thêm pháp khí tu sĩ thuộc đúng pool nguồn. Đây là kiểm logic/hình học, không phải chơi trận thật trên iPhone.
- Lấy game từ Git Data API trees/main?recursive=1 → git/blobs/<sha> base64; sửa trên blob mới nhất; dán nội dung vào CodeMirror và commit bằng giao diện GitHub, **không REST POST**. Cập nhật nút Vào Game gốc sang lac-gioi-2d-client/?v=16; không sửa UI/auth khác. Phụ lục này chỉ nối thêm, không ghi đè lịch sử.
- Cần kiểm thực tế iPhone390px: chọn cổng ở Kim Đan, phí/trang bị; joystick/đánh/Q/R và tên/HP không che nhau; vượt ba cầu/băng/nham; hai điểm thu; đếm3tu sĩ mở cả2cửa, giếtboss mở rương; rời app/quay lại, thoát/mấtđồ, thử hếtgiờ; kiểm Thất Tinh Môn và Huyết Ảnh vẫn như cũ. Không dùng nick QA hay thay save thật để kiểm thử.
