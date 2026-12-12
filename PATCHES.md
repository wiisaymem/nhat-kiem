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


### Phụ lục 09/12/2026 tối — tự rà soát và cân đối Huyền Thiên Điện v16

#### Kết luận và phạm vi
- Chủ giao tự rà/cân đối. Đã rà công thức thật của engine, không lấy số từ trí nhớ: startRaid, BAL/rlEff/balHP/balDmg, WS/skM/skHit, hlTick/lvTick/uyTick/hdiTick, hurtP/hurtE, gearUp/mkEnemy/updEnemy/botTick/botSkill/botShot/bossTick, update, pnTick/ccDot0/pnSlow, appraisal/sell.
- **Không đổi thêm số chiến đấu sau lượt rà này**: boss2300HP, dmg/cooldown/nham/băng/900s vẫn đứng vững với giả định dưới đây. Không đổi tên/phí/loot/cơ chế; không thêm scale realm. Game chỉ thêm comment lưu kết luận rà; phụ lục này nối sau lịch sử.
- Tự cân đối đã có: tốc tu sĩ nguồn150×spd×1.12 →90×spd×1.12 (100.8 thường/90.72 thể tu), giảm áp lực đuổi trên mobile; sáu archetype ánh xạ vào bốn avatar/bộ kỹ năng Tiên Kiếm, không phải giữ nguyên code kỹ năng nguồn. Hàn Mặc giữ tên/HP nguồn, không lấy bộ nhân vật người chơi nguồn.

#### Mẫu người chơi và công thức thật
Mẫu **không phải save của chủ**: Kim Đan realm3, nhân vật đã mở; pháp khí đúng dòng phẩm3 (hlw3 Tử Vân Kiếm/lvw3 Tử Điện chuỳ/uyw3 Tử Yên Phiến/hdw3 Tử Điệp Trâm), a4 Huyền giáp bào phẩm3 còn đủ110AP, block.6; không Đạo quả/Công pháp/ngọc/tinh luyện/trưng bày/linh thú/cầu phúc/phù/đan buff; trời không huyết nguyệt. Không giả định nhân vật nào của chủ hoặc sửa save.
- HP=CHARS.hp+12×realm, đầu trận P.hp=P.maxhp; realm3 +36HP. Dmg realm×1.12; W_TIER[3]=2 nên skM=1.15×1.12=1.372. Không cộng giả định +12% vào tốc/regen; cảnh giới không trực tiếp tăng hai chỉ số đó.
- skHit dùng base của animation chứ không lấy số30 trên vũ khí làm mọi hit; sát thương dao động.9..1.1, crit thường12%×1.6, riêng hdiBoom cb=.1. Bảng DPS kỳ vọng đã tính crit, chưa trừ giáp địch; bỏ Q/R, hiệu ứng phụ và mục tiêu lan, giả định các hit ghi rõ trúng.

| Nhân vật | HP Kim Đan / Nguyên Anh / Thiên Tiên | Tốc thường / nam băng px/s | Đánh thường kỳ vọng trước giáp |
|---|---|---|---|
| Lăng Phong |161 /173 /233|190 /161.5|(22+13)×1.372×1.072/.62 =83.03DPS; phải trúng cả lượt đi/về|
| Lôi Vân Tử |161 /173 /233|190 /161.5|30×1.372×1.072/.62 =71.17DPS; chưa Lôi Thể/Q/R/điện lan|
| Uyển |146 /158 /218|201.4 /171.19|22×(2+1.25)/3×1.372×1.072/.6 =58.42DPS; chỉ đạn chính, bỏ đạn phụ/ấn hoa|
| Hỏa Điệp |136 /148 /208|224.2 /190.57|(21+21+19)/3×1.372×1.06/.6 =49.29DPS; chỉ một đạn giữa mỗi lượt, bỏ cháy/nổ/đạn phụ|

- a4 không hồi tự nhiên. a7 (phẩm4) có120AP/block.7/regen1.5HP/s; a8 có250AP/block.75/regen2HP/s. Uyển Q có vòng hồi2+n mục tiêu mỗi tick khi đang bật, không coi là regen luôn có. Huyết Ảnh kiếm hút máu bị tier2×.5 (skHit còn×.5 nữa), nhưng mẫu không dựa vào hút máu.
- Hồi xuân đan45HP/1.6s, giá100.000LT; Ngưng huyết85HP/1.4s,300.000LT; Hoàn hồn160HP/1.2s,800.000LT. Thời gian dùng bị gián đoạn khi trúng đòn; không mặc định được hồi giữa đám quái.
- Người chơi dash.2s×560=112px, cooldown3s không nâng cấp; hurtP bỏ qua trong dash và trong.55s bất tử sau trúng. Nham/hàn diễm ccDot0 **bỏ qua AP, dash và hurtP**, không tính nhầm được giáp chặn.

#### Bảng quái và tu sĩ
Dmg dưới đây là raw trước a4/giảm khác, không huyết nguyệt. M.dmgMul1.45 chỉ áp nhánh đánh thường; không nhân thêm vào bossTick/botShot vốn đã TM/TB.

| Loại | HP | Tốc px/s | Đánh thường raw / chu kỳ bình quân gần đúng |
|---|---|---|---|
| Tà tu |81|120|17.4–20.01 theo vũ khí /1.925s|
| Hộ pháp |169|135|30.015–36.54 /1.465s, thêm.15s wind nếu chuỳ|
| Yêu linh |46|92|11.6 /1.5s|
| Hổ tinh |257|168|34.8 /1.515s|
| Mãng xà |311|82|24.65 /1.985s|
| Tu sĩ sáu vai |321/289/321/513/305/337; Hàn Mặc461|100.8; vai thể tu90.72|42.05–58.87 theo EW; khoảng1.2075s, chuỳ1.3575s|
| Huyền Âm lão tổ |2300 +150AP|132; rage171.6|59.16; wind.65s, lunge.14s, cd1.3×(.8..1.4), rage cd×.75|

- Giáp tu sĩ theo gearUp: AP110/120/150/180/250; giáp hấp thu.6 dmg tới khi hết AP, không phải giảm60% vô hạn. Có nhánh hồi vùng của avatar Uyển; botBrain chạy về/hồi một lần dưới30% có thể kéo dài giao chiến. Dự toán dùng thêm120HP/tu sĩ làm dự phòng, không gọi đó là HP nguồn.
- Tu sĩ avatar Lăng Phong: đạn đơn43.22–60.68raw, CD4.5/1.55≈2.90s; quạt3đạn CD10/1.55≈6.45s. Lôi Vân Tử: sét47.51–64.82raw, báo vùng.7s/bán kính62, CD5.5/1.55≈3.55s; chấn55.5raw, wind.5s, CD12/1.55≈7.74s. Uyển: quạt đạn27.51–38.62raw/tia, CD4/1.55≈2.58s; vùng5s hồi6HP/s và slow.6 người chơi, CD16/1.55≈10.32s. Hỏa Điệp không thuộc BOT_ROSTER của engine nên không tự có chiêu bot riêng, chỉ đánh thường — không bịa ra bộ skill nguồn cho vai này.
- Chu kỳ bảng chỉ là wind+cd trung bình; chase, range, cast, stun, đường đi có thể làm chậm hơn. Không coi DPS lý thuyết tất cả quái cùng đứng chém là trận thực.

#### Bốn chiêu boss, né và môi trường
- Châm:22×TB1.95×BOTM.6=25.74raw/tia. Khi cập nhật đạn engine nhân PVP.6, triệt /PVP trong công thức tạo đạn; không nhân nhầm .6 hai lần.10/14tia, CD7.5/5s, tốc360. Không có windup riêng cho vòng Châm: sát boss dễ ăn một tia; tầm150–360 của bốn nhân vật cho phép giữ khoảng cách, không nên đứng áp mặt. Không hứa mọi tia đều né bằng phản xạ ở cự ly0.
- Vũ:24×1.95=46.8raw/vùng,5/7vùng, vòng đầu trễ.95s, vùng60px; CD10/7s. Ở băng tốc161.5 vẫn đi153px trong.95s nếu không cast, hơn bán kính; phải nhìn telegraph, tránh cast đứng vùng.
- Chấn:36×1.95=70.2raw, bán kính160, wind.75/.55s, CD7/5s. Xung:30×1.95=58.5raw, wind.55/.4s rồi lao720px/s trong.45s, CD9/6s. Dash hồi3s ngắn hơn cooldown chiêu, đi ngang đường lao hoặc dash qua thời điểm nổ. Nếu đứng sát rồi đang cast/slow có thể không chạy bộ ra kịp — đó là tình huống cần dash, không phải đòn chết bắt buộc.
- a4 tier2 chặn d2×.6×.85=.51d2 khi còn AP, nên các chiêu trên lấy HP lần đầu12.61/22.93/34.40/28.67; melee28.99. Đã chạy chính hurtP: nhân vật thấp nhất136HP+a4 chịu3Chấn riêng liên tiếp còn32.806HP/2.594AP, Chấn thứ4 chết (bỏ inv giữa hit để kiểm). Không có one-shot với bộ tím mẫu. Khi hết AP,2Chấn140.4 có thể giết136HP: vẫn phải né/hồi, không phải đứng tank boss.
- Hàn diễm6×3.4×2=40.8HP, còn95.2HP cho Hỏa Điệp nếu bắt đầu đầy; một Hồi xuân45 đủ bù môi trường hai điểm. Có thể dừng/rời rồi hồi trước điểm thứ2, không nên thu khi <20.4HP. Nham4HP/s, không phải vùng bắt buộc phải đứng lâu. Phía nam tốc×.85.
- Hổ168 nhỉnh hơn Lăng Phong/Lôi Vân Tử trên băng161.5; nhưng quái thường không còn lunge, có wind.36s để rời tầm, có dash. Boss rage171.6 cũng có thể đuổi kịp nếu vừa đi lùi vừa spam cast chậm chân: phải ngừng đánh/di chuyển lại, không khẳng định kite bất tử. Huyết nguyệt có thể tăng hurtP×1.2, AP không nhân thêm theo; mức nguy hiểm cao hơn bảng. Dị tượng dt chỉ khởi tạo cho dam, không tự cộng buff/dmg dt cho ma.

#### Timer và tăng cảnh giới
- Chạy thêm100 seed bằng genMap/fixMap/tileReach thật, stub mái/ảnh và phần ngoài hình học:0 lỗi; mỗi map6tu sĩ/2điểm/boss2300, hai cửa và các điểm đều reachable khi mật thất đóng. Tuyến tham lam spawn→3tu sĩ gần nhất→2điểm→boss→cửa gần nhất130–295ô (6.240–14.160px), trung bình201.41ô; map có38–50địch tổng. Đây là đường ô, không phải bot chơi qua va chạm/đánh thật.
- Dự toán bảo thủ: lấy45DPS cơ sở (thấp hơn bốn mẫu), chỉ50% thời gian đánh hiệu quả =22.5DPS;3tu sĩ tối đa(513+250AP+120dự phòng) mất117.73s; boss2450 mất108.89s;15quái phụ mỗi con dự toán461effectiveHP (cố tình dư cả AP cho thú) mất307.33s; đường dài87.68s ở tốc161.5; lục đồ60s, thu6.8s, thoát5s, hồi12s: tổng≈705.43s, dư≈194.57s so900.
- Đây là ngân sách theo giả định, **không phải thời gian clear đo trực tiếp hay bảo đảm mọi map/đứng đánh sai vẫn thắng**. Chỉ3tu sĩ+thoát còn nhẹ hơn; giết sạch38–50địch, lục toàn bộ phòng, né kém hoặc bỏ DPS nhiều có thể hết giờ. Không cần giết boss để thoát, đúng nguồn.
- Nguyên Anh cùng đồ chỉ×1.16/1.12=1.0357 damage (+3.57%), thêm12HP; tốc/regen không tăng. Realm9 so3:damage×1.2143,HP thêm72. Không trở nên miễn nguy hiểm chỉ bởi tăng1realm. Đồ/buff tốt hơn sẽ farm dễ hơn, hợp tiến trình bí cảnh Kim Đan cố định; không bí mật scale boss theo realm làm mất tác dụng tiến bộ.

#### Kinh tế và quyết định giữ nguồn
- Không gọi mặt giá3.2m của hàn diễm là tiền chắc chắn: htd_clhd r5 đi qua APP, fake15%, chất lượng đều1..100 → mean qMul1.005, phí giám định cơ sở150k. Không perk/giảm phí/buff bán: EV mỗi món=.85×3.2m×1.005−.15m=2.5836m; hai món5.1672m, trừ phí vào1m còn4.1672m nếu đem ra đủ cả2 (chưa tiêu hao/hỏng/mất trang bị). Đây là EV có điều kiện thoát, có thể ra đồ giả.
- Đỉnh r6: nhánh15%,fake5%,giám định500k → EV gia tăng .15×(.95×22m×1.005−.5m)=3.075675m, chỉ khi lấy được rương và thoát; không có nghĩa15% trận được nhận tiền22m.
- Rút giải tích từ chính HTD_TABLES/htdLoot: cultHi≈159.528LT/món mặt giá, bossChest(mult2)≈230.340LT/món mặt giá;3tu sĩ3–4món/con trung bình1.675m và một rương5–6món≈1.267m, **chưa giám định, ô túi, trang bị rơi, phí hay mất trận**. Không cộng tất cả thành lợi nhuận chắc chắn. Túi nhỏ6ô đòi hỏi chọn đồ; không giả định nhặt hết.
- Riêng phí vào,2hàn diễm EV trên cần xác suất mang đủ ra >19.35% mới hòa1m (bỏ mọi chi phí khác, chỉ là ngưỡng minh họa). Với rơi trang bị/nham/tu sĩ mạnh, đây là khu farm nguyên liệu lời cao/rủi ro, không phải thu nhập an toàn. **Giữ phí, loot và15% đúng nguồn**, không nerf kinh tế trái phạm vi cho phép. Không đổi cửa hàng/thu nhập hai khu cũ.

#### Kiểm lại và giới hạn
- Kiểm cú pháp22script inline game; comment audit không đổi executable code. Gate thật gateErr/gateOk: realm2 chặn,3/4/9 cho realm; cả weapon/armor r2 bị từ chối, r3 được. Fixture adapter kiểm đúng1m, thiếu tiền chặn,2kills chưa thoát/3kills được; tách bạch fixture với kiểm gate nguyên hàm.
- Geometry100map như trên; bộ kiểm trước đó130map vẫn là kết quả ở phụ lục trước. Rà bảng số bằng các phép tính JS; chạy hurtP thật trong harness không DOM/cloud để kiểm AP/HP. Không đăng nhập, không QA, không thay Firebase/save. Browser live không nạp Firebase (typeof firebase undefined); không tuyên bố đây là full trận chơi tự động.
- Phần cân bằng do Boba tự chốt theo rà này, không giao chủ làm lại. Phần chủ chỉ cần xem trên iPhone390px: cảm giác joystick/cast/né, độ rõ telegraph/tên/HP, đẹp và hiệu năng; nếu khác mô hình thực tế có thể tinh chỉnh ma tiếp theo phản hồi. Link vẫn ?v=16; khi deploy dùng cache-buster để đối chiếu byte.


## PHỤ LỤC v16 · 09/12/2026 — Huyền Thiên Điện: bố trí và sáu hình tu sĩ

### Phạm vi chốt
Chỉ khu ma (Huyền Thiên Điện). Pool sáu lớp mới + bốn nhân vật Tiên Kiếm là định hướng cho sáu bí cảnh MỚI; không rải vào hai khu cũ. Thất Tinh Môn và Huyết Ảnh Cấm Địa giữ nguyên, không thêm tu sĩ/đổi hình/đổi số liệu. Không mở năm bí cảnh còn lại.

### Đối chiếu bố trí với hai khu cũ
Đọc genMap, nhánh TRAM_V2/QT_ZONE và hqGen trong game hiện hành. Cả tuyến dùng lưới 3×3 khu, mỗi khu20×20 ô: bỏ khu xuất phát; khu kề nhẹ (1 Tà tu và0–2 quái nhỏ); khu xa tăng quái/tu sĩ; trung tâm có hộ pháp trong nhà và ngoài sân. Thất Tinh Môn bổ sung hộ pháp khu canh rương ở vùng cao, quần thể quái2–3 theo vùng và hệ số độ khó theo vùng. Huyết Ảnh chủ yếu chuyển hình/loại trên các vị trí sinh sẵn qua hqGen.
Ma giữ bộ sinh này với config nguồn6 tu sĩ, extraGuards2, extraScav1; tu sĩ rải vòng qua vùng xa, không dồn cả sáu tại spawn. Boss canh rương ở vùng xa; bộ sinh gốc chủ động cách cửa thoát>420px. Hai điểm hàn diễm có thêm hộ pháp canh điểm (ngoài khoảng an toàn spawn/cửa). Không ép thêm quái đứng đè cửa thoát vì lệch pattern an toàn của hai khu cũ. Kết luận: giữ bố trí hiện có, không thay vị trí/số lượng do đổi asset; mật độ cao hơn là config nguồn của ma. Nhánh ma riêng sửa blds2→blds cho hộ pháp trung tâm; không sửa nhánh khu cũ.

### Nguồn và cách trích ảnh (không chép game/code nguồn)
Repo thuộc chủ game: https://github.com/wiisaymem/pham-nhan-truyen — khảo sát ref48b0a16d2813c8ee858c808d78ee512547eb082a.
Ảnh: assets/atlas.webp (2048×4930,5.410.528byte, blobfe509c0a1105f884f06b1723ef6d8594c6fa3618).
Tọa độ: js/art.js, ART_MAN r:[x,y,w,h] và ww/wh/ax/ay; nhận diện lớp ở js/data.js, đối chiếu cách cắt ở js/render.js. Chỉ lấy ảnh và số đo cắt; renderer Tiên Kiếm tự viết lại.
Ghi chú gốc art.js: **“sprite tạm (đổi màu từ Vùng Thả Dù) — tạo bởi tools/build_atlas.py”**. Ghi nguồn này để minh bạch, không khẳng định quyền của nguồn gốc ngoài lời ghi chú đó.
Không đưa atlas5,4MB vào nhat-kiem. Công cụ lưu ảnh trung gian thu xuống851×2048; khi trích đã quy đổi tọa độ từ2048×4930 theo kích thước thực, chuẩn hóa chân tại(40,74) trong ô80×80. Có giảm độ nét do ảnh trung gian, cần xem cảm giác trên iPhone; không tuyên bố trích nguyên độ phân giải gốc.
File mới duy nhất: **lac-gioi-2d-client/htd-cultists-pnt-v16.png**,960×480,72frame, **85.211byte sau làm sạch viền** (bản xuất đầu107.705byte). Upload files giữ PNG, không REST POST. Không chép nguyên atlas hay file JS của game nguồn.
Bố cục6 hàng ×12 cột; mỗi hướng D/U/R lấy walk0,walk4,attack0,attack2. Idle dùng walk0, hướng trái lật R. Nguồn còn có idle/cast/hurt/die và8frame đi; bản nhẹ này không đưa toàn bộ vào. Nền magenta xuất ảnh được chuẩn hóa ở viền, rồi renderer xóa màu matte một lần khi nạp vào canvas960×480 (~1,84MB RGBA), không đọc/xử lý pixel mỗi frame. Một request ảnh cùng origin, fallback hình Tiên Kiếm nếu không nạp được.

| Thứ tự tu sĩ sau sinh map | Lớp hình nguồn | Prefix | Dáng / hướng |
|---|---|---|---|
|1|Lâm Phong · Kiếm tu|lp|nam áo xanh/xám cầm kiếm; D/U/R, trái lật|
|2|Tô Linh Nhi · Đan tu|ln|nữ áo hồng/xanh; D/U/R, trái lật|
|3|Hàn Băng · Băng tu|hb|tóc trắng, áo xanh băng; D/U/R, trái lật|
|4|Lôi Chấn · Thể tu|lc|nam lực lưỡng áo nâu; D/U/R, trái lật|
|5|Mộ Dung Yên · Phù sư|md|nữ áo đỏ/cam; D/U/R, trái lật|
|6|Bạch Hồ · Yêu tu|bh|tóc trắng, tai/đuôi hồ ly; D/U/R, trái lật|

Các lớp trên chỉ là hình, **không thay tên hiển thị** BOTNAMES/Hàn Mặc, không buộc đổi e.ch/chiêu của sáu tu sĩ. Mỗi tu sĩ một hình, không trùng trong lượt. Boss Huyền Âm lão tổ giữ HQ wraith xanh lạnh ps1.75 của Tiên Kiếm: sáu lớp là các nhân vật trẻ/nữ/thú nhân, không có dáng lão tổ phù hợp; không ép lớp tóc trắng thành ông lão. Quái phụ giữ sprite Tiên Kiếm hiện hành.
Hook htdDrawCult chỉ chạy e.htd && type cult && M===ma; bỏ qua thân cũ nhưng giữ ô tên/HP/AP, telegraph, hit-flash và botDraw của Tiên Kiếm. Hình đánh là phản hồi hoạt họa, không đổi hitbox/chiêu/timing AI. Không có buff/nerf do gắn hình.

### Kiểm tra bổ sung
22 inline script kiểm cú pháp đạt. Harness bộ sinh map thật (chỉ stub hình/terrain hiển thị) chạy thêm100 lượt: không lỗi,6 tu sĩ/6 skin khác nhau,2 hàn diễm,1 boss2300HP, hai điểm và cửa đều tới được khi phòng bí mật đóng; tổng38–50 địch.48 ca vẽ6skin×4hướng×đi/đánh đều trong bounds sheet,12 ca lật trái; nhánh ngoài ma không dùng renderer mới.
Rà cân bằng giữ kết luận phụ lục trước: tuyến mục tiêu mô hình~705,43/900s, không phải chơi thực tế; không đổi HP/dmg/tần suất/loot/phí lần asset này. Hình preview390px là kiểm hình độc lập, không giả làm ảnh gameplay live. Browser chưa nạp được Firebase SDK nên chưa khẳng định chơi trọn trận/iPhone; phần chủ game còn xem là cảm giác điều khiển/đẹp/hiệu năng thực máy.

### Dấu vết triển khai
Bản thêm ảnh: b777e7156aef01141799b158df36be272da2b6e6.
Gắn renderer riêng ma: a3a8e08db71aa4ed53da990f3163e86590740f61.
Làm sạch matte, ảnh85.211byte: e3ecd49db0f29d7f50240623843d57057a4e6b12.
Giữ link vào game ?v=16 (nút trang chủ đã bump ở3fde285e89f6fc9f134ad3a085377d0f1293696e). Kiểm Pages byte-for-byte được ghi trong báo cáo kết thúc sau khi build hoàn tất, không ghi trước kết quả chưa quan sát.


## PHỤ LỤC v16 · 09/12/2026 — Đồng bộ thông báo/cấu trúc Tiên Kiếm
Theo chỉ thị cuối: chỉ nội dung ma mới, lối chơi/menu/cổng/HUD/save/thông báo vẫn thuộc Tiên Kiếm. Rà startRaid, gateErr/gateNote, killEnemy, exLocked/killsOk, toast/logE, timer warning và endRaid/result: ma dùng lại trực tiếp, không đưa popup/menu/HUD/save của game nguồn sang.
- Vào khu dùng câu chung: “Đã vào Huyền Thiên Điện. Hạ 3 tu sĩ để mở truyền tống.”
- Hạ địch/tu sĩ dùng logE và bộ đếm chung. Đủ ba tu sĩ dùng toast chung: “Đã hạ đủ tu sĩ! Truyền tống trận đã mở.”
- Cảnh báo còn một phút, đếm ngược, hết giờ “KẸT TRONG BÍ CẢNH”, thất bại “THÂN TỬ ĐẠO TIÊU”, bảng kết quả/giám định/kho/raidLive theo engine cũ.
- Chỉnh câu kiểm tra thiếu phí riêng ma từ “Thiếu linh thạch để vào Huyền Thiên Điện.” về đúng nhãn hiện có “Thiếu linh thạch”. Mô tả ma bỏ chữ “bot cực mạnh, quái đánh đau gấp rưỡi”, thay “Sáu tu sĩ trấn giữ các lối đi.”; đây chỉ là câu chữ trình bày, dmgMul1.45 và mọi số liệu giữ nguyên.
- Chặn thoát khi chưa đủ ba tu sĩ giữ pattern toast có tên khu như nhánh cổng khác; không tạo component mới.
- Chỉnh comment dung lượng ảnh sang85.211byte sau cleanup. Không thay asset hay số chiến đấu.
Commit game kiểm câu chữ:64e0adc671f672faec4ab042f1f79583e3437f59; blobeb36ba2e84638ef9d2e676b3fa59260caf4e117c.22 script kiểm cú pháp đạt, mã trước HTD_CONFIG giữ nguyên từng ký tự so với bản đã triển khai trước đợt polish. Nguyên tắc chung cho các đợt sau được ghi nhận, KHÔNG triển khai thêm bí cảnh nào ở đợt này.


## PHỤ LỤC v17 · 09/12/2026 — HTĐ: hoạt họa nội bộ, boss nguồn và điểm giàu

### Phạm vi / nền vá
- Chỉ Huyền Thiên Điện (ma), hình/loot/quái của khu này. Không mở năm bí cảnh còn lại. Không sửa game/, domain ngoài GitHub Pages, Firebase, thanh toán hay tạo nick QA.
- Đọc Git Data API trees/main?recursive=1 → git/blobs base64 trên HEAD37c4e5c899b03dfe390d41887c576d371900b1f0 trước sửa; game blobeb36ba2e84638ef9d2e676b3fa59260caf4e117c đúng commit64e0adc671f672faec4ab042f1f79583e3437f59. Kiểm lại trước commit không có thay đổi game chen vào; mỗi lượt hoàn thiện dựa trên blob vừa commit, không ghi đè bản mới của người khác.
- Code trước HTD_CONFIG và sau phần visual ma giữ nguyên (so ký tự sau chuẩn hóa CRLF). Chỉ thay HTD_CONFIG.drop/redMul, htdLoot và bộ visual/populate riêng ma; hook drawEnemy đã có từ v16, không sửa nhánh vẽ hai khu cũ.

### Verify bốn phản hồi (không suy diễn trải nghiệm thành số liệu)
1. **Animation có lỗi nhịp thật**, nhưng không phải hoàn toàn thiếu code đổi frame. v16 htdDrawCult lấy hai frame walk, nhân (e.anim||G.time) thêm7; trong khi updEnemy đã tăng e.anim theo dt×8 lúc đi (và dt×14 khi lao). Thành56 lần chọn frame/giây với modulo2, bước chân quá nhanh, có thể alias/đứng pha ở28fps; nhánh đánh lại nhân10. Quái HQ cũ dùng đồng hồ G.time theo giây, drawChar cũ dùng floor(anim) mà không nhân thêm như vậy; nhân vật mới nhận thời gian ms của clip. Không khẳng định đây là đo FPS iPhone của chủ. Kiểm pixel sheet cũ cho18cặp walk đều có khác pixel, nên **không đổ lỗi hai ảnh giống hệt**. ART_MAN hiện hành chỉ có _w_D0..3 cho sáu lớp; ghi chú walk4/8frame ở phụ lục v16 không mô tả đúng bộ key nguồn hiện tại. V17 bỏ hẳn sheet đó.
2. **Boss dùng hình cũ: đúng**. QT.htd_boss trước đây pix:wraith, ps1.75. Nay dùng boss3 của pham-nhan-tu-tien, chính e.spr mà nguồn chọn cho tier2/Huyền Âm; không dùng sáu lớp nhân vật trẻ làm lão tổ. Đã bỏ descriptor wraith của riêng boss. Không đổi bossTick, hurtP/hurtE, HP2300, AP150, dmg34, speed132, 4chiêu, rage<40%, hồi chiêu hay hitbox.
3. **Thêm quái: yêu cầu nội dung mới**, không phải khẳng định lỗi. Băng Hồ và Dung Nham Cự Nhân có đủ walk0..3/atk0..3 trong ART_MAN, giữ nguyên tên nguồn; không dùng lại sáu lớp tu sĩ làm quái.
4. **“Ít quái/đồ hiếm hơn”: chỉ đúng một phần theo code.** Mẫu100map v16: ma37–48địch, TB43,76; dam32–42, TB36,27. Đây là đầu trận, không phải tổng quái cả lượt. Huyết Ảnh có5điểm Huyết Linh Chi, dị tượng/Huyết tế đàn, nhánh tiếp viện sdTick (mốc50/70/87% thời lượng; chu kỳ30/22/16s, số2/3/3, còn điều kiện gần/boss/ô trống) và các nguồn thưởng phụ; ma chỉ2hàn diễm, không có tương đương những cụm quý này. Mỗi ô thường không buff, nhánh Vàng+Đỏ+Hỗn Độn của ma cũ6,9125% vốn lớn hơn dam6,3825%; vì vậy không ghi sai thành tỉ lệ ô thấp hơn. Không bảo đảm tổng loot thực nhận bằng xác suất ô: còn đường đi, giao chiến, dị tượng, túi, giám định và thoát trận.

### Sáu tu sĩ: nhân vật + skin Tiên Kiếm theo chỉ thị mới nhất
| Vị trí trong mảng sáu tu sĩ sau sinh map | Hình nội bộ |
|---|---|
|0|Lăng Phong gốc (hanlap)|
|1|Lôi Vân Tử (loivan)|
|2|Uyển (uyen)|
|3|Hỏa Điệp (hoadiep)|
|4|Lăng Phong · Bạch Y Kiếm Tiên (bachy)|
|5|Lăng Phong · Huyết Y Ma Tôn (huyety)|
- Chỉ hình, không gán lại e.ch, bname/BOTNAMES/Hàn Mặc, HP, tốc độ, gear, AI/vai chiêu hoặc vị trí. Việc vị trí có hình khác vai chiến đấu là chủ đích skin-only, không tự thêm chiêu cho Hỏa Điệp.
- Dùng ntBody/HLART.body, uyBody, hdiBody và hiệu ứng ngoại trang SKINFX vốn có. Đi/đứng/đánh chọn run/idle/basic hoặc atk đúng API nhân vật. Hướng và lật trái theo bộ gốc; Thanh Trúc/Lăng Phong HD vốn là bộ trái/phải, không bịa khung lưng chưa có. Giữ hướng nhớ riêng từng tu sĩ, hoàn trả TT.lr của context để không nhiễm hướng nhân vật chơi.
- htdMotion đo dịch chuyển thật, đồng hồ giây delta≤.12, reset clip khi đổi trạng thái; không dùng e.anim làm giây. Uyển/Hỏa Điệp dùng pha chân theo quãng đường/STR gốc. Đánh cho phép clip đi tới khung cuối (Lôi Vân: mốc404ms; Thanh Trúc: mốc450ms), không kẹp380ms. Không đổi thời điểm gây sát thương.
- Giữ tên/HP/AP, telegraph/hit-flash/botDraw/weapon của renderer chung. Không đọc hoặc thay ngoại trang đang mặc trong save người chơi.
- Bỏ mọi tham chiếu runtime và đã xóa lac-gioi-2d-client/htd-cultists-pnt-v16.png bằng Delete file web; lịch sử phụ lục cũ không xóa.

### Boss/quái: nguồn và sheet nhỏ
- Boss: https://github.com/wiisaymem/pham-nhan-tu-tien/blob/cdc3f0ec55a50ad26f4d7c11ac4f3afbd58a55b5/index.html . Trích ma trận kf/Mf/vf + Tf/wf và palette Sf.boss3 của Un('boss3'), không mang toàn bộ game nguồn. Lão tổ áo tím đen/mặt xám/ma quang tím. Nguồn có3frame xuống,3lên,2ngang; trái lật ngang. Không có clip đánh riêng trong bộ này: v17 cho chuyển động7fps khi đi/ra chiêu, giữ telegraph4chiêu để thể hiện đánh, không nhận là có frame tấn công nguồn. Khi ảnh chưa sẵn sàng dùng pixel boss3 nội bộ tương ứng, **không wraith**.
- Quái: https://github.com/wiisaymem/pham-nhan-truyen/blob/48b0a16d2813c8ee858c808d78ee512547eb082a/js/quaimap.js ; tọa độ js/art.js, cách cắt js/render.js, ảnh assets/atlas.webp2048×4930. Prefix e_banghoho/e_dungthach, mỗi loại8frame (4đi+4đánh).
- Ghi chú gốc art.js: “sprite tạm (đổi màu từ Vùng Thả Dù) — tạo bởi tools/build_atlas.py”; quaimap.js còn ghi hình Google Flow/tools/art_src/m_*.png. Chép ghi chú để minh bạch, không tự khẳng định giấy phép bên thứ ba.
- Không đưa atlas5,4MB vào repo. Ảnh trung gian của công cụ bị thu nhỏ; tọa độ được quy đổi theo kích thước thực so2048×4930, không tuyên bố trích nguyên độ phân giải. Boss dựng trực tiếp từ pixel nguồn; quái chuẩn chân theo ax/ay, scale xuất2,3, không lấy ma trận AI/chỉ số nguồn.
- PNG mới lac-gioi-2d-client/htd-creatures-v17.png **768×288,38.297byte**,3hàng×8ô96px; hàng0Băng Hồ,1Cự Nhân,2boss D0..2/U0..2/R0..1. Matte magenta làm sạch một lần khi nạp canvas (~0,844MiB RGBA), không quét pixel mỗi frame. Bỏ đường kẻ dư ở rìa frame; request cùng origin ?v=17. Upload files web giữ PNG. Mất ảnh có fallback hình cơ sở để không có địch vô hình; không đổi collider.

### Quái thêm — số TỰ CÂN ĐỐI, không phải số nguồn
| Quái / sprite | HP | dmg cơ sở → raw trước AP (M.dmgMul1,45) | px/s | wind / cd | reach / bán kính cơ sở |
|---|---:|---|---:|---|---|
|Băng Hồ / e_banghoho|150|15→21,75; nếu nhánh vồ tiger×1,5:32,625|142|.42s/1.25s|50/16|
|Dung Nham Cự Nhân / e_dungthach|260|22→31,9|96|.55s/1.5s|60/20|
- Dùng AI tiger/guard của Tiên Kiếm, không nhập AI nguồn. Không AP/áo/vũ khí/túi riêng, nên không vô tình nhân EW vũ khí lên dmg. mobScale.8 và cách tính r hiện có giữ nguyên. Drop theo bảng tiger/guard của HTĐ.
- Mẫu Kim Đan gốc125/125/110/100+36HP=161/161/146/136HP; đồ tím đúng dòng, không giả định save chủ. Đòn thường kỳ vọng theo engine bốn mẫu khoảng83,03/71,17/58,42/49,29DPS trước giáp. HP150/260 là khoảng1,8–3,0s /3,1–5,3s trúng liên tục, không phải đo trận thật. Tốc142/96 thấp hơn mẫu người chơi190–224,2; nhóm canh vẫn cần né và hồi. Không tăng boss/tu sĩ để bù mật độ.

### Ba điểm giàu / bảng cũ → mới
- Chọn3trong4góc (ưu tiên xa spawn), trên ô clearAround, floor0, tileReach khi mật thất đóng; xa spawn>7ô, xa cửa>4ô, xa các rương nền>3ô, cách nhau>12ô, cách hàn diễm≥3ô. Vì vật cản ngẫu nhiên, tọa độ thực là ô hợp lệ gần góc, không hứa cố định mọi seed. Không di chuyển tu sĩ cũ.
- Mỗi điểm:2Bảo hạp(vault)+1Hộp ngọc(safe), mỗi hộp4món từ htdLoot tương ứng, mul1,3. Ô đầu của safe thay bằng **1món đỏ r5** chọn trong đúng HTD_TABLES.vault (phoenix/dragon/lotus), không chèn đồ khu khác. Tổng9hộp/36ô, trong đó3ô đỏ bảo đảm; không phải thêm36món ngoài số đã đếm. Cộng2hàn diễm là5món r5cố định nếu thu/nhặt được, chưa tính rương boss/roll khác; Huyết Ảnh còn có thưởng phụ nên không gọi đây là bảo đảm lợi nhuận bằng nhau.
- Mỗi điểm3quái mới canh trong bán kính1,5–3,5ô, trên ô đi được/không trùng địch. Thêm bù tuần tra tới mục tiêu≥52địch đầu trận khi có ô hợp lệ; không rải mọi nơi đều có loot đỏ. Lục/nhặt qua conts, tên hộp/toast/giám bảo/bag/chết-thoát chung, không UI popup mới.

| Hạng mục HTĐ | v16 → v17 | Lý do / đối chiếu Huyết Ảnh |
|---|---|---|
|Mật độ đầu trận mẫu|37–48(TB43,76/100) →52–59(TB53,36/100bản cuối)|Thêm9quái canh +bù tới52; mẫu không phải giới hạn toán học mọi seed. Dam32–42(TB36,27), nhưng có tiếp viện theo thời gian|
|Tu sĩ / boss / hàn diễm|6/1/2 →giữ nguyên|Không thay tiến trình/hp2300|
|Nhóm hộ pháp trung tâm nền|HTĐ6,dam5 →giữ nền; thêm3nhóm canh kho|Nền:3+extraGuards+1 ngoài; HTĐextraGuards2,dam1|
|Scav xa/nhà canh/thú nền|xa2–3; nhà.60 vs dam.45; thú.55 vs dam.42 →giữ|Không báo HTĐ nền ít hơn; tăng có chủ đích ở điểm khám phá|
|Điểm quý tập trung|0 →3,9hộp,3món đỏ cố định|Bù thiếu so5điểm Huyết Linh Chi/dị tượng của dam|
|drop|1,25→1,6|HTĐ riêng, cùng balLuck có cap engine2,5|
|redMul|.48→.55|Tăng nhẹ nhánh đỏ, không đổi bảng/giá vật phẩm|
|Vàng/Đỏ/Hỗn Độn mỗi ô thường, không luck/pet/mul|6,25%/.6%/.0625% →8%/.88%/.08%|Tổng6,9125→8,96%; dam5,75/.575/.0575 tổng6,3825; Huyết Nguyệt×1,4 tổng8,9355 khi cùng giả định khác|
|Ngọc nhánh riêng mỗi ô|.5%→.64%|Không gộp nhầm vào ba nhánh trên|
|Rương boss mul2|13,825%→17,92% tổng ba nhánh/ô|Tỉ lệ ô, không phải tỉ lệ cả lượt có món quý|
|Huyền Thiên đỉnh ở bảo rương|15%→15%|Đặc trưng nguồn giữ nguyên|
|Phí/cổng/thời lượng/nguy hiểm|1M LT/Kim Đan3+/900s/6HPs hàn diễm/4HPs nham →giữ|Không thay hai khu cũ hoặc kinh tế chung|
- Số tỉ lệ ở bảng là nhánh roll, trước các giả mạo/giám định và điều kiện mang ra. Buff luck/pet, mul của loại rương và các nguồn thưởng ngoài roll có thể thay kết quả thực tế. Không tuyên bố mọi trận HTĐ phải rơi nhiều hơn mọi trận dam.

### Kiểm / triển khai
- 22script inline kiểm cú pháp trước mỗi commit game;2script trang chủ đạt. Dán CodeMirror bằng web sau lấy blob, copy ngược toàn editor khớp bản vá khi chuẩn hóa CRLF, không REST POST. Bump nút Vào Game gốc sang lac-gioi-2d-client/?v=17; tham chiếu PNG nội bộ ?v=17, không còn tham chiếu sheet cũ.
- Harness tách hàm thật bằng AST, không DOM/cloud/save thật; stub mái/ảnh và hệ ngoài hình học.100map bản cuối:0lỗi,6tu sĩ/6hình khác,2hàn diễm,1boss2300,2cửa,3điểm/9hộp; các mục tiêu/quái mới reachable khi mật thất đóng.20map bổ sung kiểm mỗi cụm có≥3quái mới canh:0lỗi. Mẫu đầu bản cuối52–59địch,9–15quái mới; số mẫu không phải phạm vi tuyệt đối.
-96ca6hình×4hướng×4FPS(28/30/60/120) đi/đánh, clip tới>450ms:0lỗi;3.600ca chỉ số frame boss/quái trong bounds. Kiểm hướng nhớ riêng và hoàn trả cache người chơi. Hai khu cũ cho grid/floor/địch/loot/cửa giống hệt trước/sau trên10seed/khu; không chỉnh nhánh của chúng.
- Gate fixture dùng gateErr/gateOk/killsOk/cost thật, chỉ stub đầu vào:realm2chặn,3/4/9cho; cảpháp khí/pháp y r2chặn,r3/r4cho;2killschưa mở,3killsmở;chi phí1.000.000LT,900s. Không giả làm test đăng nhập/chơi trọn trận.
- PNG commit a894d5c0dd0bdc5b5d26d7eb4c24aea75b935728; homepage9ad5cf0bc8d0c5b8f2a8111b2f41ae654506e3e8; xóa sheet cũa511257fd5f906fb21d41d4aea23493d916c3487. Các hash game cuối, PATCHES và kết quả byte live được ghi trong báo cáo nghiệm thu sau build (không ghi trước kết quả chưa thấy).
- Cần xem thực trên iPhone390px: sáu dáng/ngoại trang, chân bước/đòn đánh/lật trái, tên-HP/telegraph không che nhau; boss áo tím đen thay wraith; hai loài băng/nham; khám phá3cụm kho; FPS khi đông; hạ3tu sĩ rồi thoát, boss và hàn diễm, xoay/app nền/quay lại. Đây là cảm giác/độ đẹp/hiệu năng thực máy, không giao chủ làm lại phép cân số. Không dùng nick QA hay sửa save thật để kiểm.


## PHỤ LỤC v18 — 09/12/2026: vá khẩn vào Huyền Thiên Điện và thứ tự thu phí

### Lỗi gốc đã tái hiện
- `startRaid` gọi `genMap()` trước khi khởi tạo `P` và `G`. Hook v17 gọi `htdV17Populate(sp)` ngay trong `genMap`; dòng `G.htdRich=rich` vì thế ghi vào `G` chưa tồn tại ở lần vào đầu, gây lỗi Safari `undefined is not an object (evaluating 'G.htdRich=rich')`. Nếu đã có trận trước, dòng này có thể ghi nhầm G cũ rồi bị G mới ghi đè.
- Trước: `G.htdRich=rich;`. Sau: bỏ phép gán thừa, không tạo G giả, không nuốt lỗi bằng try/catch. Không có nơi đọc `G.htdRich`; mã cụm vẫn nằm ở `conts[].htdRich`. Giữ nguyên ba cụm, mỗi cụm hai vault + một safe, chín hộp/36 ô loot, ba ô đỏ bảo đảm và logic quái canh v17.

### Thu phí sau sinh map — chỉ HTĐ
- Trước: `save.money-=spent`, tiêu trang bị/thuốc, tăng raids và `persist()` đều xảy ra trước `genMap()`. Chủ game xác nhận ba lần bấm v17 đều crash và vẫn bị trừ. Đây là lỗi thứ tự có thật, không phải chỉ lỗi nhãn tiền.
- Sau: với `sel.map==="ma"`, `htdPrepareRaidMap(mpj)` chạy sau kiểm cổng và trước trừ tiền/tiêu đồ/lưu. Helper giữ nguyên nhánh solo và nhánh seed/spawn multiplayer của engine. Map/spawn thành công được dùng lại đúng một lần; không sinh lần hai. Lỗi sinh map được ném lại để báo lỗi, đồng thời khôi phục M/LB/curBless trước đó; chưa thu tiền/chưa consume/chưa persist. Phí cơ bản không đổi 1.000.000 LT; không thay mô hình phí multiplayer có sẵn.
- Chặn gọi vào HTĐ thêm khi `state==="raid"`. Tắt auto-retry riêng HTĐ ở `#hbGo`; hai khu cũ giữ nguyên nhánh retry và thứ tự vào trận cũ. Không thay số tiền của bất kỳ save nào.
- Hai lời gọi tileReach của phần bổ sung riêng HTĐ đổi `true` thành `false`: tham số true cho phép đi xuyên ô5/cửa mật thất đóng. Nay cụm mới, quái mới và điểm hàn diễm chọn theo đường đi khi cửa đóng. Không sửa thuật toán/nhánh sinh hai khu cũ.

### Điều tra 158k / khoản thiếu 17 triệu — không khẳng định lịch sử chưa đọc
- Save local nhận money kiểu number rồi Object.assign, HUD `#hbMoney` dùng `fmtC(save.money)`; kiểm phí dùng cùng `save.money` và `cost()`. fmtC chia triệu thành `tr`, không bỏ phần triệu: 17.158.000 thành khoảng `17,2 tr`; 158.000 thành `158k`. Không tìm thấy lỗi v17 cắt hàng triệu ở đường này. Nhãn 158k phản ánh giá trị runtime đang đọc, không phải xác nhận số dư cloud hay tài khoản cụ thể.
- Tìm thấy đường gọi lặp thật: fail() của nút sảnh `#hbGo` tự gọi lại `#deploy.onclick()` một lần khi lỗi trước state raid. V17 có thể thu hai lần cho một lần bấm. Một handler `#deploy.onclick` và các nút chuyển tiếp đã được rà; không tìm thấy bằng chứng đăng ký đôi giải thích riêng khoản thiếu.
- `cost()` còn cộng đồ phải mua, thuốc thiếu, bảo hiểm, chúc phúc; không được đồng nhất mọi lần trừ với đúng phí cổng. Ba lần bấm được xác nhận có thể dẫn tới tối đa sáu phí cơ bản do retry, nhưng chưa chứng minh nguyên nhân toàn bộ 17.000.000 LT. V16 cũng có fee1.000.000, thu trước genMap và retry này (đọc blob eb36ba2e84638ef9d2e676b3fa59260caf4e117c); chưa có số lần test v16 được xác nhận. Không kết luận 14+3 hay 17 lần vào. Không truy cập/chỉnh save thật hoặc Firebase, không hoàn tiền tự động.

### Rà v17 và kiểm logic trước commit
- Rà htdLoadV17, htdMotion, htdSpriteFrame, htdDrawCult (ntBody/HLART/UYH/HDI), boss3, htdNewMob, vault population, htdLoot và các hook. Các G.time còn lại nằm trong đường vẽ sau khởi tạo trận; các object ảnh/descriptor/avatar được tạo trước khi dùng. Không tìm thấy thêm phép ghi G trong sinh map theo pattern lỗi này. Không thay PNG hoặc chỉ số/loot đã duyệt; fallback hình vẫn giữ nguyên. Đây là rà mã và fixture, không phải tuyên bố đã chạy Safari iPhone thật.
- 22 script inline game kiểm cú pháp; bản copy ngược từ CodeMirror khớp bản vá khi chuẩn hóa CRLF/LF trước commit. Không REST POST; commit bằng web editor trực tiếp main.
- Harness tách hàm thật, dùng save giả và stub DOM/ảnh/bonus/persist, không tài khoản QA/cloud/save thật. Tái hiện v17 lỗi ghi htdRich trên G undefined; bản sửa đi qua bước này tới tạo P/G.
- 100 seed HTĐ: 0 lỗi các điều kiện 6 tu sĩ/6 skin, 1 boss2300HP, 2 hàn diễm, 2 cửa, 3 cụm/9 hộp; hộp mới/điểm hàn diễm/cửa/quái mới reachable khi mật thất đóng. Đây là kiểm logic mẫu seed, không bảo đảm mọi seed có thể có.
- Fixture entry dùng prefix startRaid thật tới gán G, selection đã chuẩn hóa, stub các phần DOM/bonus: genMap ném lỗi thì JSON save giả không đổi (tiền/gear/raids), persist0; thành công với đồ đã sở hữu và không extras thì 5M→4M, gen1/persist1/raids1, G tạo thành công, solo900s. Gọi tiếp khi đang raid không thu thêm. Nhánh mpj cũng gen1/persist1 trong fixture, không phải kiểm multiplayer live.
- Fixture cổng: realm2 bị chặn, realm3 đạt; vũ khí r2/áo r1 không đạt, vũ khí r3/áo r3 đạt; 999.999 LT bị chặn không gen/persist; 0 hoặc2 botKills không thoát, 3 đạt.
- Hồi quy hai khu cũ 10 seed/khu: grid/floor/enemy/loot/exit snapshot bằng nhau trước/sau trong harness dùng cùng stable insertion sort xác định. Lý do ổn định sort trong harness: comparator gốc `.sort(()=>Math.random()-.5)` không nhất quán, native engine có thể dùng số lần so sánh khác dù cùng seed. Không đổi Array.sort hay thuật toán sort trong game triển khai. Stub mái/ảnh và hệ ngoài hình học như mô tả trên; không nhận là test render/iPhone end-to-end.

### Triển khai và phạm vi
- Game commit: 43f4914d603e9e872d841cd46a4cd3ffa235e2a5; blob78954e3ed1f3c4bec47f13e942467adc7c571c78, 2.323.238 byte. Nội dung đọc lại từ Git blob khớp bản vá sau chuẩn hóa xuống dòng; byte live/Pages phải kiểm riêng sau build.
- Trang chủ gốc đổi nút Vào Game sang `lac-gioi-2d-client/?v=18`. PNG `htd-creatures-v17.png?v=17` giữ nguyên vì ảnh không đổi. Phụ lục này nối tiếp, không xóa lịch sử cũ.
- Không sửa `game/`, domain khác, bí cảnh khác, thanh toán, Firebase hoặc save người chơi. Cần chủ thử lại iPhone/Safari: tải v18, vào HTĐ, kiểm tiền trước/sau đúng phí+extras đã chọn, đi ba cụm, thoát sau ba tu sĩ. Không bấm lại nhiều lần nếu còn lỗi; ghi số dư và lỗi để đối chiếu, không suy diễn số lượt từ chênh lệch tiền.

## PHỤ LỤC — 09/12/2026 tối: ghi nhớ đăng nhập ở trang chủ

### Hiện trạng trước sửa
- `index.html` gốc đã dùng Firebase Auth compat 10.14.1, app `nhat-kiem-online`, `setPersistence(LOCAL)` và `onAuthStateChanged`. Khối khôi phục chỉ sync khi `sessionStorage.nkPlaySid` còn và trùng localStorage: tab/lần truy cập mới có thể còn Firebase user nhưng không phục hồi được giao diện.
- Form Đăng nhập/Đăng ký có sẵn trong Tài khoản/Động phủ; nút lớn “Đăng nhập hoặc Đăng ký” chỉ cuộn đến form đối với khách.

### Thay đổi trang chủ
- Khách thấy thẳng form Đăng nhập/Đăng ký, thêm checkbox “Ghi nhớ đăng nhập” mặc định bật. Không còn nút chính ở cuối khối tài khoản. Lối đăng ký và nhập lại mật khẩu được giữ nguyên.
- Sau đăng nhập/khôi phục hợp lệ: Động phủ hiện “Xin chào, <nick>!”, nút “Vào Game” ngay trong `#profile` và Đăng xuất. Không tự chuyển trang. Nút vào `lac-gioi-2d-client/?v=18`, cao tối thiểu 48px; khóa khi offline hoặc chưa tạo đạo hiệu/chọn nhân vật. Khách không thấy nút này.
- Key lựa chọn riêng: `nkHomeRememberLogin`, chuỗi `true`/`false` trong localStorage. Không có key mặc định coi là bật. Checkbox giữ lựa chọn qua reset form. Không đổi key save `bctb-con-khu-la-phong-test-v1`.
- SDK đang dùng compat, nên bật gọi `firebase.auth.Auth.Persistence.LOCAL`, tắt gọi `.SESSION` qua `auth.setPersistence`; đây là tương đương browserLocalPersistence/browserSessionPersistence của modular SDK. Áp dụng khi khởi tạo Auth và trước đăng nhập/đăng ký. SESSION chỉ sống theo phiên tab; không xóa mật khẩu vì không lưu mật khẩu trong key lựa chọn.
- Khôi phục dùng Firebase user + nick/chủ save cũ, đọc server `sessions/<uid>` và so sid với localStorage; nếu hợp lệ thì tái tạo sessionStorage sid và sync trước khi hiện profile. Không cần sessionStorage tồn tại từ trước, không chiếm lại phiên đã bị thiết bị khác thay. Giữ kiểm nick/email và các chốt đồng bộ/onboarding.
- Không sửa game: nếu game tự đặt lại LOCAL thì persistence sau khi vào game vẫn theo code game hiện có; checkbox task này điều khiển trang chủ, không tuyên bố đã đổi policy trong game.

### Kiểm tra / phạm vi
- Hai script inline kiểm cú pháp trước commit; harness browser 390px dùng Auth/Firestore và storage giả, không nick QA: khách mặc định LOCAL; lựa chọn false gọi SESSION; toggle lưu đúng key; Đăng ký vẫn hiện nhập lại mật khẩu; user giả với sessionStorage trống phục hồi sid, lời chào và nút đúng trong profile. Không tràn ngang, không lỗi JS ở ba fixture. Không coi fixture là đăng nhập tài khoản thật/iPhone thật.
- Commit trang chủ: `d7ea7bdd7bd6e8dd810a8b0aec90ff44e080b88a`. Chỉ sửa root index và nối phụ lục này bằng web editor trực tiếp main, không REST POST. Thiên Bảng top123/orderBy score desc, Hướng dẫn/Liên hệ/footer/màu danh hiệu giữ nguyên; không sửa game, console/rules Firebase hay save thật.
- Cần kiểm live sau Pages build và chủ thử iPhone/Safari: đóng/mở tab khi bật/tắt ghi nhớ, đăng nhập/đăng ký nick của chủ, kiểm offline và onboarding. Không tạo tài khoản test để nghiệm thu.


## PHỤ LỤC v19 — 09/12/2026 đêm: mở Lạc Ma Cốc bằng tài nguyên nội bộ

### Phạm vi duyệt mới và nguyên nhân
- Áp dụng chỉnh lớn sau đề án: quái cùng Huyết Ảnh Cấm Địa; boss cùng sprite/khung Vạn Độc Giao Vương của Thất Tinh Môn, mạnh hơn; đúng 4 tu sĩ bốn lớp gốc. BỎ phương án 6 tu sĩ/ngoại trang, boss4 và bộ bảy chiêu từ repo khác. Không thêm PNG, không nhập atlas/sprite/code từ repo ngoài vào v19.
- coc đã có cơ chế nội bộ nhưng bị MAP_OFF_K ẩn; BAL cũ còn hp1,9/dmg1,3/drop1,35. Khôi phục bằng COC19_CONFIG riêng: hpMul1, eDmg1, dmgMul1,45, drop1,6, redMul0,55; không chồng BAL.coc cũ. drop1,6/redMul0,55 ngoài cốc là **tự cân đối**; các con mới có HP/dmg/speed tuyệt đối sau mkEnemy/qtMake. Không đổi BAL hay hai khu cũ/HTĐ.
- Game nền: commit 43f4914d, blob78954e3ed1f3c4bec47f13e942467adc7c571c78. HEAD trước sửa9742c345f8cd184cf64335efc0227eb22d7e3207 có trang chủ d7ea7bd và phụ lục ghi nhớ đăng nhập; giữ toàn bộ.

### Cổng, tiền và giới hạn
- 1.500.000 LT cơ bản, 900 giây; REALMS.findIndex theo tên Kim Đan (hiện là3), không dùng index2 của game khác. CẢ pháp khí và pháp y phải vàng r4 trở lên. 3/4 tu sĩ mở cửa ngoài: giữ ngưỡng3 đã duyệt, nay có4 đối thủ; đây là quyết định **tự cân đối** theo đội hình mới.
- coc đi qua preflight giống fix v18: kiểm realm/đồ/tiền trước genMap, genMap xong và spawn hữu hạn mới trừ tiền, tiêu gear/pots, tăng raids và persist. Lỗi/nil spawn không mất tiền/đồ. Chặn reentry khi state raid; không thêm retry. Phí coc không nhân VIP (như ma); extras đã chọn vẫn được cost() cộng riêng, không gọi mọi hóa đơn là chỉ1,5M.

### Quái — mọi số bảng này là TỰ CÂN ĐỐI, không nhận là thông số repo ngoài
| Loài nội bộ / QT id / sprite | HP | dmg cơ sở | raw đòn thường trước giáp (dmg×1,45) | px/s |
|---|---:|---:|---:|---:|
|Huyết Huỳnh Quần / hhq / swarm|180|16|23,2|125|
|Huyết Đằng Xà / hdx / serp|240|18|26,1|90|
|Huyết Vụ Ma / hvm / wraith|200|17|24,65|96|
|Huyết Ảnh Chu / hac / spider|260|20|29|132|
|Huyết Liễu Thụ Yêu / hlty / tree|340|22|31,9|78|
- Cùng QT descriptors, HQ pixel renderer, hành vi base tiger/snake và animation sẵn có của Huyết Ảnh; không thêm e_* ngoài game. Phân các vị trí quái thường của generator theo chu kỳ5 loại; số lượng vẫn theo spawn/secret/điều kiện nguồn nội bộ, KHÔNG đặt một tổng cứng. Mẫu cuối30seed có29–40địch kể cả4tu sĩ+boss, không phải khoảng tuyệt đối.
- Mốc so sánh HTĐ giữ nguyên Băng Hồ150HP/dmg15, Cự Nhân260HP/dmg22. Tăng độ bền có chọn lọc, quái lớn chậm hơn để chừa nhịp né trên mobile; không đồng loạt nhân1,9HP/1,3damage.

### Bốn tu sĩ — hình gốc, không skin/aura mới
| Tên bot | Lớp/hình gốc | HP tự cân đối | dmg cơ sở tự cân đối | tốc tự cân đối |
|---|---|---:|---:|---:|
|Hàn Mặc|Lăng Phong (hanlap), Thanh Sam gốc|280|22|100,8|
|Lôi Chấn|Lôi Vân Tử (loivan)|280|22|100,8|
|Tô Uyển|Uyển (uyen)|250|22|100,8×spd lớp|
|Diệp Hồng|Hỏa Điệp (hoadiep)|230|22|100,8×spd lớp|
- AP120 tự cân đối; pháp khí dòng của đúng lớp r4 nếu registry hiện có, bộ chiêu bot của đúng ch được giữ. Xóa đội cult ngẫu nhiên sau sinh map rồi đặt đúng4 lớp, không trùng nội bộ. Tên do bản vá tự chọn theo phong cách Hàn Mặc.
- Dùng lại htdMotion/đường vẽ bốn lớp với outfit=null, bổ sung nhánh coc19Cult nhỏ; không sửa HTD_AVATARS, registry char/outfit/aura hay hình người chơi. Cache TTART/UYH/HDI vẫn được helper khôi phục như v17. Sáu hình HTĐ không đổi.

### Boss — TỰ CÂN ĐỐI chỉ số, giữ khung chiêu nội bộ Thất Tinh Môn
- Huyết Viêm Cổ Ma: qt=docgiao, sprite PNG Vạn Độc Giao Vương sẵn có; 3000HP,150AP, dmg30 (raw thường43,5), speed126px/s, wind0,6s, cd thường1,4s, reach86/lunge320/sight520 của qtBossMake. 3000 nằm giữa HTĐ2300 và đề án cũ3400; AP150 và các số tăng trên là **tự cân đối**. Không dùng boss4/e_maton, không tái sử dụng bộ bảy chiêu cũ.
- Giữ đúng4 nhánh qtBossTick (không thêm chiêu):
  1. Giao Vĩ Tảo: dưới150px, báo0,7s, raw58,5; hồi6,5s / rage4,5s.
  2. Vạn Độc Vũ: dưới480px, cast0,3s, 5 dấu / rage8; mỗi dấu nổ sau1+i×0,12s, bán kính58, raw39; hồi8,5s / rage6s. Để lại độc trì4s.
  3. Độc Long Tức: khoảng120–460px, báo0,9s, phun0,45s / rage0,9s; mỗi đợt5đạn/0,07s, raw23,4 mỗi đạn, đạn sống1,1s. Hồi6s / rage4s; cuối đợt để3 độc trì5s. Độc trì tick11,7raw mỗi0,5s, chịu hurtP/i-frame thông thường, không phải sương địa hình xuyên giáp.
  4. Triệu Huyết Vụ: ở ngưỡngHP<60% và<30%, mỗi lần báo0,9s rồi tối đa3 Huyết Vụ Ma200HP tại ô không kẹt. Đổi call target docnhu thành hvm để đồng bộ Huyết Ảnh, **tự cân đối**. Không hồi máu boss theo Thi khôi; phương án đó đã bị yêu cầu mới thay thế.
- Rage<30%: tốc×1,25=157,5; các hồi chiêu/đợt nêu trên giữ khung gốc. Boss bị phong ấn không đánh và hồi đầyHP; phá đủ4nhãn mới thức tỉnh. Không bắt buộc hạ boss để thoát.

### Bản đồ, nhiệm vụ và sương độc
- Giữ lưới60×60/T48, bố cục3×3, Huyết Chú Môn2ô, khe nứt, sương có từ đầu. Bảo đảm6đống hài cốt và3mảnh lộ đồ ở3đống đầu;3hài cốt tiêu khi mở môn;4nhãn đứng3,2s/nhãn. Lộ đồ chỉ tuyến ít nguy hiểm, không miễn độc; sửa chữ “an toàn” dễ gây hiểu nhầm.
- Cửa ngoài cần3kills; truyền tống nội cốc sinh ở600s hoặc boss chết, không đòi boss. Giữ độc nuốt cửa ngoài và thời gian truyền tống tùy giá túi nội bộ. Hvan vẫn có nguyền1HP/s và hộ ấn khi truyền tống như nhánh coc cũ; hộ ấn nay vẽ Huyết Vụ Ma nội bộ, không sprite lạc tone. Không có hvan bảo đảm.
- **Tự cân đối hình học:** riêng coc mở mật thất ngẫu nhiên sau gen, không để đồ nhiệm vụ bị giam sau cửa phụ; Huyết Chú Môn vẫn đóng. Nối mục tiêu với thành phần đi được riêng ngoài/trong cốc, không xuyên ring hoặc tile5; dọn cây/trụ trùng hành lang. Thêm hài cốt còn thiếu ở ô ngoài cốc reachable; dời quái kẹt/đè vùngspawn ra vị trí hợp lệ. Dùng tileReach(...,false), không coi cửa đóng là đi được. Nối xong mới thu phí; thiếu điểm hợp lệ ném lỗi trước thu phí, không retry.
- Sương địa hình: o=fog−[0,53+0,07sin(G.time×0,157)], o>0,02 mất(3+14o)dtHP. ccFogAt tính ngưỡng chính xác mỗi tick, texture vẫn cache. Reset inFog mỗi tick, độc tràn xử lý trước và bỏ độc địa hình cùng tick; ccDot trừHP trực tiếp, bỏ nhánh giảm nửa bpPoi cũ, không dùng AP/dash/inv.
- Cảnh báo540s;600s co vòng Chebyshev quanh29,5: k=min(1,(elapsed−600)/300),R=30,5−20k; ngoài vòng mất(6+9k)dtHP. R tại600/750/900 là30,5/20,5/10,5; raw10,5HP/s ngoài vòng ở750s,15HP/s ở900s. Không biến lộ đồ thành miễn độc.

### Loot — ID/tên/giá có sẵn, không tạo mới
- macot Cổ Ma chỉ cốt4.400.000; lkchau Liệt Không châu4.000.000; dhdang Dẫn Hồn đăng3.600.000; mahach Cổ Ma huyết tâm26.000.000; hvan Huyết Viêm phong ấn30.000.000; haicot Hài cốt cổ tu0; lodo Cổ Huyền lộ đồ(mảnh)0 LT. Không đổi giá/chỉ số ITEMS của các khu khác.
- Giữ ánh xạ coc nội bộ: REDS_C=REDS+[macot,lkchau,dhdang]; SHINY_C=SHINY+[mahach]; haicot/lodo là mission. ccLoot nội cốc giữ drop2,3/redMul0,62/LB1,7; đồ thường lấy TABLES loại hộp, trọng số w×(1+1,7r) cho r<4, balLuck/pet/mul vẫn tác động như core. Không chồng drop1,35 BAL cũ. Ví dụ guard có arm8/med2=22/arm2=22/med3=7,32/arm3=7,32/med20/radio48,6/card66/hdd61/laptop36,6 sau nhân trọng số.
- Prize giữ nhánh nội bộ:6% chia đều mahach/hvan(3%mỗi món),14% SHINY,40% REDS_C,40% GOLDS+NEW_G; chọn đều trong pool. Hvan không có trong pool roll thường, không thêm chắc vào boss/chest. Đây là tỷ lệ nhánh prize, không hứa tỷ lệ lợi nhuận hay mọi trận phải nhặt được.

### Kiểm trước commit (fixture cô lập, không nick QA/save thật)
-22script inline parse Acorn8.14 trước commit; copy ngược toàn editor so bản vá khi chuẩn hóa CRLF/LF rồi parse lại22script. Không REST POST.
-30seed coc cuối:0lỗi4tu sĩ/4lớp, boss3000HP150AP/docgiao,6bones,4eyes,3container lodo, môn2tile đóng5/mở0. Kiểm cont/enemy/eyes/exits/gate reachable theo miền ngoài/trong khi môn đóng và nối liền khi mở. Đây là mẫu30seed, không bảo đảm mọi seed vũ trụ.
-10seed/khu tram/dam/ma: snapshot grid/floor/enemy/loot/exit/spawn trước/sau bằng nhau. Harness lấy hàm/declarations thật từ AST, dùng loot roll thật, HXA.postGen hình học thật, ponds đúng3/0/0/4. Stub canvas/roof/ảnh, biến thể cây HXA không ảnh hưởng hình học, hệ ngoài map/cloud/save/bonus; stable insertion sort chỉ trong harness vì comparator random core không nhất quán, KHÔNG đổi Array.sort game triển khai. Không nhận đây là end-to-end toàn gameplay.
-8fixture entry: realm2chặn,3/4đạt; r3weapon hoặc r3armor chặn; tiền1.499.999 chặn; gen ném lỗi/nullspawn không đổi JSONgear/money/raids,persist0; thành công5M→3,5M,gen1/persist1/raids1,tiêu mỗi gear1,G.t900; state raid gọi lại không thu thêm. Stub selection hợp lệ, ownedgear/noextras/DOM/bonus/persist, không đọc tiền thật.
-9fixture độc ở0/539/540/600/750/900s: công thứcHP khớp;540cảnh báo,600sinhtruyềntống; giáp120/dash/inv/bpPoi đều không giảm sương;750ngoàivòng chỉ10,5HP chứ không cộng thêmđộcđịahình. Float32 fog được tính đúng sai số lưu trữ.
-Fixture nhiệm vụ:2boneschặn/3tiêu mở,4nhãn×32tick0,1s giảiấn; outer0/2killskhóa/3mở;innerkhôngcầnbossvàreachable. Sáu fixture boss sealed/tail/rain/breath/call/rage đạt, raw58,5/39/23,4 đúng core tier2, gọi3hvm200HP, rage157,5.
-Loot:10.000fixture phân tầng prize cho300hvan+300mahach;10ô trọng số guard lấy đúng món; pool thường khônghvan. Đây là kiểm ranhgiới/nhánh, không phải10.000trận live.
-Fixture HTML gốc/bản vá chạy trong iframe sandbox390×844 với storage trongRAM, bỏ auth/cloud và chặn mạng ngoài asset. Vào raid thành công, tiền giả3,5M,boss3000,bốnch,giao diệnkhôngtrànngang;đặt4tu sĩcạnhngườichơichạyframekhôngnhậnlỗiJS. Không đăng nhập/tạo nick, không ghi save thật. Không khẳng định đã đo FPS/Safari iPhone thật hoặc kiểm bằng mắt mọi frame.
-Mô hình712/695/1184s của đề án cũ dùng quái/boss khác, KHÔNG coi là dự báo v19 mới. Giữ900s và đường thoát không đòi fullclear; không hứa quét sạch trong900s.

### Triển khai, giới hạn và nghiệm thu điện thoại
-Game commit f0300dedf4a6e1ae541e675801e7a3441943d061;blobf221e1e42744610cdcf16e58a4056eb0ed198c76,2.330.009byte. SHA2564ea21403b74075b5e06e3970985f1993dc25cfa367f37edc7590b49b641dedd4. Git blob đọc lại khớp nội dung editor/bản vá sau chuẩn hóa xuống dòng; live phải kiểm từngbyte riêng sau Pages build.
-Không PNG mới. Root index.html chỉ đổi một href động phủ lac-gioi-2d-client/?v=18→?v=19; không đổi form/login/ghi nhớ, không sửa Firebase console/rules,save,game/,domainkhác,thanh toán. Phụ lục nối tiếp không xóa lịch sử.
-Hash PATCHES/root và Pages/live byte verify ghi ở báo cáo nghiệm thu sau khi quan sát, không ghi trước kết quả.
-Thứ tự chủ thử iPhone/Safari390px:1mởtrangchủkiểmkhách/ghinhớ/lờichào/nútv19;2kiểmcổngđồvàng+KimĐanvàsốdư;3vàomộtlầnđốichiếuphí+extras,đibộ/né/quáiHA/bốnđúnghìnhgốc;4gom3bones/phámôn/4nhãn/lộđồkhôngmiễnđộc;5tùychọnboss4chiêu/dấuné/triệuhvm;6thửthoát3tu sĩhoặcđợi600sraởnộicốckhônggiếtboss;7xoaymáy/đưanềnquaylại/FPSđôngquái. Không bấm lặp nếu lỗi; ghi lỗi và sốdư để đốichiếu. Đây là nghiệm thu cảm giác/hiệu năng thiết bị, không giao chủ làm lại phép kiểm số.


## PHỤ LỤC v20 — 09/12/2026 đêm: khôi phục phiên standalone, giữ trận khi mất mạng, giảm bộ nhớ

### Triệu chứng thật và phạm vi
- Chủ game Nguyễn Hoài Huy (wiisaymem) chơi HTĐ trên iPhone bằng Thêm vào Màn hình Chính, standalone không có thanh Safari: (A) chơi lâu, iOS diệt tiến trình, mở lại kiểm mạng rồi bị đưa im lặng về trang chủ; (B) mất mạng giữa trận, hết màn kiểm kết nối lại về chuẩn bị, vào lần nữa mất phí 1.000.000 LT. Đây là phản ánh thiết bị thật; harness dưới đây không được gọi là thử iPhone thật.
- Nền main lấy lại từ Git Data API: 736b5b6a97e06372ac8aa28ee5d4a520f9391eb5; game blob f221e1e42744610cdcf16e58a4056eb0ed198c76 (v19). Không sửa save thật, không nick QA, không đăng nhập game, không sửa rules/Firebase console, game/, lacgioi2d.io.vn, tienkiem.web.app hay thanh toán.

### 1. Phiên và màn lý do
- Nguyên nhân chắc chắn trong code: guard và boot còn bắt sessionStorage.nkPlaySid dù trang chủ đã dùng hợp đồng lưu bền; iOS mở lại standalone có thể mất sessionStorage. Bỏ toàn bộ đọc/ghi/xóa nkPlaySid trong sessionStorage. Guard đầu chỉ đọc nkSaveOwner; không redirect. gameSid lấy localStorage, Firebase Auth đặt Persistence.LOCAL rõ ràng, xác minh UID/owner/nkSession và probe sessions/{uid} từ server trước khi giải màn chặn. Giữ listener SID và kiểm local SID ở boot/storage/save, không bỏ một nick một phiên.
- Auth mất/sai chủ/thiếu thông tin, SID server khác và lỗi khởi tạo save đều hiện lý do, khóa chơi và ghi bct-rlReason. Hai lựa chọn: Ở lại màn này (vẫn khóa, không vượt xác thực) hoặc Đăng xuất / Về trang chủ (chỉ người chơi bấm mới rời, signOut và dọn marker phiên cũ nếu còn cùng SID). Không tự xóa phiên mới của thiết bị khác. Không tự đăng nhập hay tạo SID server mới.
- Những đường hợp pháp vẫn giữ: onboarding không có save/starter, cần đồng bộ cloud save ở trang chủ, xóa tài khoản ../?deleted=1. Đều qua nkLeave ghi lý do trước điều hướng. Tất cả reload nội bộ cũng ghi bct-rlReason qua nkReload; link Zalo có sẵn không thay đổi.
- Khôi phục sau iOS diệt tiến trình nghĩa là vào game nếu phiên bền còn hợp lệ; KHÔNG hứa phục dựng nguyên trận đã mất RAM. V20 giữ trận đang còn tiến trình khi mất mạng; không thêm lưu trạng thái toàn trận xuống cloud.

### 2. Đóng băng trận
- Khung frame v19 đã có nkNetPaused và cập nhật last lúc khóa, update dùng dt cho G.time/G.t, boss, quái, độc, vòng co. Không tìm thấy bằng chứng đủ để khẳng định phRecover là nguyên nhân duy nhất của B; các redirect phiên ở trên là đường rời thật. Không bịa rằng v19 chưa có pause.
- Tự chọn hardening: update(dt) và mpTick(dt) tự chặn khi nkNetPaused, không chỉ trông frame; phRecover không chạy khi đang khóa mạng để tránh reload/phục hồi hình xen vào lúc chờ. Khi probe SID hợp lệ về, mở khóa như cũ; nkNetResume đặt lại last=performance.now(), xóa phím/đòn giữ cũ, persist() rồi sendSave(true). Không gọi startRaid/genMap/endRaid/renderLobby khi nối lại. Không tự thu lại phí.
- Giữ nguyên snapshot RAM trận; không tăng G.time/G.t, sương và vòng co khi mất mạng. Các lịch cloud/chat/âm thanh ngoài mô phỏng không phải tick chiến đấu. Không thêm auto-retry. Multiplayer live chưa được thử với tài khoản; không hứa server/đối thủ cũng dừng đồng bộ theo client.

### 3. Bộ nhớ — tất cả giá trị sau do bản vá TỰ CÂN ĐỐI
- ImageBitmap: close bitmap đang giữ trước mọi lần đổi src; tăng generation token để cả hai lần nạp cùng URL cũng loại/close kết quả đến muộn; close bitmap bị thay thế khi promise hoàn tất. Không sửa nội dung PNG hay đường giải mã.
- UHD: tắt phóng 4x trên iPhone/iPad/iPod; cả iPad desktop UA (MacIntel + maxTouchPoints>1), hoặc deviceMemory có và <=4 GiB; kiểm LOWGFX nếu có trong scope. iOS không công bố deviceMemory vẫn được bắt qua UA/platform. Đây là lựa chọn thấp an toàn, dùng renderer fallback gốc, không đổi map hay combat.
- Desktop còn UHD: tổng canvas cache tối đa 16 MiB RGBA (16*1024*1024 byte), LRU tối đa 256 mục (kể cả fail/empty); loại mục cũ bằng xóa Map và đưa canvas về 0x0. Chặn build nếu sw*sh*64 vượt ngân sách, giữ giới hạn 4 build/frame sẵn có. Byte budget là kích thước backing RGBA ước tính, không phải phép đo toàn bộ heap/GPU của Safari; buffer tạm chưa tính. 16 MiB chọn để không giữ nhiều canvas 4x lâu dài, 256 ngăn mục rỗng tăng vô hạn.
- Không đổi terrain 2880x2880, beastCache/scaleCache: đây là phần (c) tùy chọn, chưa giới hạn vì cần xác minh vòng đời hình dùng chung để không xóa hình đang vẽ. Không hứa iOS không bao giờ diệt app.

### Harness cô lập, kết quả trước commit
- Không cloud/auth thật; DOM/canvas/ảnh/renderer được stub trong bộ chạy JS RAM, localStorage/sessionStorage giả; không tạo nick hay tài khoản. Code mô phỏng game thật được chạy sau khi tách boot Firebase, thêm export debug CHỈ TRONG HARNESS; không đưa debug/stub vào bản deploy.
- Phiên: sessionStorage.getItem bị đặt ném lỗi khi bị đọc, số lượt đọc thực tế 0. UID/owner/nkSession/local SID hợp lệ + server SID khớp: boot hoàn tất, paused=false, redirect0. SID server khác: boot không vào, paused=true, có màn lý do/bct-rlReason, redirect0. Auth null: màn lý do, paused=true, redirect0. Có kiểm Persistence.LOCAL với Firebase giả.
- Mất mạng HTĐ và Cốc: tạo trận bằng startRaid thật (fixture bỏ cổng realm/gear, tiền giả, không extras), đặt G.time300/G.t600, HP giả1e8 và botKills3 để kiểm kết thúc thoát có kiểm soát. 3600 frame trong60s + gọi update(60) trực tiếp khi paused: toàn digest G/P/enemies/traps/CC không đổi; vẫn raid, time300/t600/HP không đổi. Resume frame đầu: time300,0166667/t599,9833333 (KHÔNG nhảy60s); thêm100tick0,05s rồi endRaid(true): result thắng ở305,0166667s, không trở về chuẩn bị/tạo lại trận. Đây không phải trận đánh live hoặc dự báo cân bằng với HP thường.
- Không dồn độc: digest CC/fog và bộ đếm trận không đổi suốt60s; update/resume đi qua ccTick thật với dt mới. Không mô phỏng offline gameplay tiến lên rồi hoàn tác.
- Map: 10seed(1..10)/khu tram,dam,ma,coc =40 snapshot grid/floor/conts/enemies/exits/trees/houses/CC/spawn trước/sau bằng nhau. genMap/loot/populate thật, DOM/canvas/ảnh stub; comparator random core không nhất quán nên stable insertion sort chỉ trong harness giống cả hai phía; KHÔNG sửa Array.sort game. So sánh vòng tham chiếu bằng ID ổn định. Không bảo đảm mọi seed vũ trụ.
- Bộ nhớ: iPhone fixture UHD.on=false/0byte; desktop300lượt build64x64 có tick reset budget giữ đúng16.777.216byte/64canvas, LRU không tăng thêm. ImageBitmap fixture hai lượt cùngsrc giải mã đến muộn rồi đổi sang src thường: close cả stale/current, __bm=null.
- 22script inline game parse bằng new Function trước commit; copy ngược toàn bộ từ CodeMirror khớp bản vá khi chuẩn hóa CRLF/LF, 22script copy parse lại đạt. Các điều kiện v18/v19 về gate, preflight genMap trước phí, loot và chặn thu phí khi còn trận giữ nguyên; lớp phục hồi UI/reentry bổ sung được mô tả ở mục con tin cuối phụ lục.

### Triển khai và nghiệm thu
- Game commit 02d0be5b9a4c77c69223d10a0d6858760eb52591; blob40c9a1fb78674f90650b1adb69c838993730ecb5, 2.332.939byte; Git blob đọc lại khớp nội dung editor sau chuẩn hóa newline. Commit thẳng main qua web editor bút chì, không REST POST.
- Trước mỗi commit lấy lại git/trees/main?recursive=1 (thêm cache-buster sau commit để tránh cache HEAD cũ). PATCHES chỉ nối phụ lục này, không ghi đè phần cũ. Trang chủ gốc CHỈ đổi href động nút Vào Game ?v=19→?v=20, không đổi login/ghi nhớ. Hash PATCHES/root, Pages build, live byte verify và console được ghi trong báo cáo SAU khi quan sát, không ghi trước kết quả.
- Thứ tự chủ thử iPhone standalone: (1) vào game bình thường từ nútVào Game; (2) chơi lâu, khóa màn hình rồi mở lại, xác minh phiên còn hợp lệ thì vẫn vào game, không bị đưa im lặng ra trang chủ; iOS diệt RAM không bảo đảm giữ nguyên trận; (3) giữa trận HTĐ bật chế độ máy bay60s rồi tắt: còn màn trận, đồng hồ/HP/quái/độc không trôi trong lúc khóa và tiếp tục khi server SID được xác minh; không bấm vào trận lần nữa/không trừ phí mới. Thử tương tự Cốc sau HTĐ. Nếu phiên thật hết hiệu lực phải thấy màn lý do, không redirect im lặng.

### Bổ sung cùng v20: con tin trong CẢ HTĐ và Cốc, không mắc cờ raid
- Bằng chứng mới từ chủ: giải cứu con tin Cốc bị out về màn chuẩn bị3/3; hai lần out HTĐ có khả năng cùng thời điểm cứu. Không phải về trang chủ/login. Sau out cả hai nút vào bị chặn, tiền không giảm. Chủ đã vào được Cốc trước khi lỗi, không quy lỗi cổng.
- Tìm đúng nhiệm vụ MSDEF.save “Giải cứu và hộ tống con tin” sinh bởi genMissions trong raid, KHÔNG phải bốn tu sĩ. Chuỗi actLoot→msFree→msTick/msDrawHostage→msReward không có lệnh về trang chủ/showHub/openPage. Chạy handler thật trong fixture chưa tái hiện được trigger out iPhone; CHƯA XÁC MINH nguyên nhân gốc của3/3, không tuyên bố đã sửa dứt trigger đó.
- Đường lỗi có thật trong mã: openPage/showHub/hubGo/#back không chặn active raid; các overlay chuẩn bị có thể xuất hiện trong khi state vẫn raid, rồi guard v18 chặn lần vào tiếp. Chưa chứng minh con tin gọi đường này. Thêm chặn chuyển màn khi G còn trận hợp lệ, luôn khôi phục HUD; cả nút #deploy và #hbGo kiểm khôi phục TRƯỚC kiểm phí/cổng (kể cả tiền còn0). startRaid active raid trở về trận cũ, không genMap/thu phí. Cờ state raid mà G đã over/không có G thì dọn raidLive/state trước lần vào thật; không xóa trận hợp lệ.
- TỰ CHỌN lớp phòng vệ: bọc tương tác, tick nhiệm vụ, vẽ con tin và frame. Lỗi không xé trận/không tự rút lui: giữ G/P/map, khóa tick bằng G.v20Fault và hiện lý do trong game, ghi bct-raidFault (reason/map/time). Nút Tiếp tục trận hiện tại không thu phí; nút Rút lui có confirm, mất đồ theo luật hiện có, dọn G.over/raidLive/state và lưu rồi về chuẩn bị. Không hoàn tiền, không cho nhận thưởng thành công khi rút lui. Phím/last được reset khi tiếp tục; rAF không chết sau một exception. Không phải mọi lỗi hiển thị có thể tiếp tục thành công: nếu lỗi lặp, có lối rút lui sạch thay vì kẹt.
- Bitmap asset404 trước đây có nhánh reload một lần: bỏ tự reload, ghi chẩn đoán và fallback ảnh. Đây là đường rời trận nguy hiểm tìm thấy, KHÔNG khẳng định đã thấy404 con tin trên điện thoại. Bỏ nhánh tự retry #hbGo còn lại cho mọi map (v18 chỉ loại ma), tránh sinh/thu phí tự lặp ở Cốc/khu cũ. Không đổi phí, loot, chỉ số, map.
- Fixture mới trong state=raid thật:3HTĐ+3Cốc, có G/P/quái/HUD/timer, đặt một quái cạnh người cứu, bấm actLoot12lần nhanh; gọi update thật và HUD/vẽ con tin thật, HLART nguồn thật với ảnh/canvas stub. Điều khiển người chơi theo waypointBFS cố định (không mô phỏng điều khiển ngón tay/knockback), HP giả1e8 để đủ thời gian kiểm chuỗi; quái/độc vẫn gây mất HP. Cả6đã cởi trói, đi hết lộ trình và nhận thưởng, vẫn raid/HUD hiện, fault=false, phí/raidsDelta0 trong tương tác. Thời gian mô phỏng24,35–38,95s, đường28–70ô. Mẫu điều khiển thô trước đó có1Cốc đi không hết đường do fixture di chuyển, vẫn raid/không out; không dùng nó để kết luận lỗi hộ tống đã biến mất.
-4/6fixture xen trạng thái mất mạng60s trong khi hộ tống: digest G/P/enemies/traps/CC không đổi, resume tiếp tục hoàn thành. Đây là pause/network gate giả lập, không đo sóng mạng iPhone/Firebase live. Các mẫu này giữ nguyên hành vi spawn và chiến đấu nguồn, chỉ bỏ cổng realm/gear trong fixture và dùng tiền giả.
- Fixture UI bị phủ chuẩn bị khi state raid: vào lại khôi phục trận, tiềnDelta0/raidsDelta0. Nút #deploy với tiền giả0 cũng khôi phục được trước kiểm tiền. Cưỡng bức hostage.h=null làm lỗi tương tác: được giữ trong overlay không throw ra ngoài, không chuyển chuẩn bị. Continue giữ trận; chọn rút lui dọn về lobby; vào thật tiếp theo thành công. Với lựa chọn fixture mặc định hóa đơn1.600.000LT (phíCốc1.500.000 +100.000extras), active reentry trừ0/tăng0; sau rút lui entry thật trừ đúng1.600.000/tăng raids đúng1, không tựretry. Không gọi hóa đơn1,6M là phí cổng.
- Sau bổ sung chạy lại40snapshot map khớp và pauseHTĐ/Cốc60s ở300s khớp;22script editor cuối parse đạt, nội dung copy khớp LF. Wrapper startRaid/khung frame và điều hướng UI có thay đổi bảo vệ như trên; phần thân genMap/loot/thu phí/sinh map của v18/v19 giữ nguyên.
- Commit game bổ sung eb52cfb12d05b64f596036ff03747c362ee3c4fb; blob7f8814b5936faa2a1807d6084b24abd5760a64d6,2.335.833byte. Đây là game cuối của v20 thay cho commit nền02d0be5. API blob đọc lại khớp editor sau chuẩn hóa newline; chưa dùng đó thay cho byte verify live.
- Thử iPhone bổ sung sau kiểm phiên/mạng: cứu và hộ tống trong HTĐ rồi Cốc, lúc có quái, bấm nhanh; nếu còn lỗi phải thấy màn giữ trận với lý do/Continue/Rút lui, không tự mất trận/khóa nút mãi. Trigger iPhone vẫn cần nghiệm thu thiết bị; log mới giữ bằng chứng thay vì redirect im lặng.


## PHỤ LỤC v21 — Côn Khư Sơn (ks), đêm 09 → rạng sáng 10/12/2026

### Phạm vi, nền và lý do
- Nền main Git Data API e20d46a484d0f8977278ffd906f21a076832580d, game blob 7f8814b5936faa2a1807d6084b24abd5760a64d6. Đọc cây main và blobs base64; sửa bằng web pencil editor, không REST POST. Trước từng commit đọc lại cây main. Phụ lục này NỐI TIẾP, không bỏ phụ lục v16–v20.
- ks bị ẩn trong Tiên Kiếm là biến thể tuyết sơn 720s, 1 boss ngẫu nhiên + 3 tu sĩ, không phải thiết kế ba tầng đã duyệt. V21 dùng nhánh KS21_CONFIG riêng, không mở lại cấu hình BAL.ks cũ (hp2,2/dmg1,45/drop1,8/extra0,8). Không sửa BAL của bốn khu đang mở. Phản hồi chủ: ít quái và quá nhanh chết; vì vậy số lượng, HP và nhịp giao chiến ks bên dưới là TỰ CÂN ĐỐI, không gán là số nguồn.
- Nguồn cơ chế và số: https://github.com/wiisaymem/pham-nhan-tu-tien/blob/main/index.html ; blob 51be0d31e24b9bfaab611003fd0869a46dc4d146. Đọc dt.ks, xu/ku/Mu/vu, Ot và wrapper boss A1, loot yu/Tu/eh. Chỉ tham khảo CODE/CƠ CHẾ/SỐ; không trích sprite, palette, sheet hay PNG từ repo ngoài. Tất cả hình v21 đã có trong Tiên Kiếm. Không PNG mới.
- Không sửa save thật, Firebase console/rules, game/, lacgioi2d.io.vn, tienkiem.web.app, thanh toán; không tạo nick QA, không đăng nhập game. Harness dùng tiền/save/DOM/storage trong RAM và cloud giả, không phải trận live.

### Cổng và giao dịch — theo tên, không đoán rank
- REALMS có 10 realm: Nguyên Anh là index4, Kim Đan3. REALM_REQ.ks = REALMS.findIndex theo tên Nguyên Anh, fail-fast nếu không thấy. Nguồn yêu cầu Thiên phẩm (đỏ). RCN của Tiên Kiếm: rank4 VÀNG/Địa phẩm, rank5 ĐỎ/Thiên phẩm. Theo chỉ thị ưu tiên bảng nguồn khi khác, CẢ pháp khí và pháp y phải ĐỎ rank5 trở lên, không viết nhầm đỏ r4. GATE.ks lấy RCN.indexOf('đỏ'), kiểm kết quả5.
- Phí cơ bản 2.500.000 LT; không nhân VIP như HTĐ/Cốc. cost() vẫn cộng đồ cần mua, đan/phù thiếu, bảo hiểm/chúc phúc đã chọn; feeK multiplayer vốn có giữ nguyên. Không gọi mọi hóa đơn là chỉ2,5M. 900s theo dt.ks executable đã đọc (changelog nguồn có lịch sử thay thời gian, không lấy changelog thay cấu hình).
- Mở rộng đúng nhánh preflight v18/v19 sang ks: gate/tiền trước genMap, spawn hữu hạn và audit hình học thành công mới thu tiền/tiêu đồ/tăng raids/persist. Lỗi gen/nullspawn không mất gì, không auto-retry. V20 wrapper cuối vẫn khôi phục trận đang còn trước kiểm tiền, không gọi gen/trừ phí. Không thêm lưu RAM trận xuống cloud; iOS giết tiến trình vẫn không hứa giữ nguyên trận đã mất RAM.

### Ba tầng, Trấn ma phù và địa hình — cơ chế nguồn, hình học TỰ CÂN ĐỐI
- Grid60×60 dùng T engine, chân y40..58, lưng20..39, đỉnh1..19 (row20/40 là tường); 2 Trấn Ma quan row40 và20, mỗi cửa hai ô (29,row),(30,row), tile5 đóng/tile0 mở, tâm x30T/y(row+0,5)T. Mỗi cửa tiêu đúng2 Trấn ma phù khi ở trong110px. Nguồn thật có HAI quan giữa BA tầng, không phải ba cửa. Phù là đồ nhiệm vụ có sẵn tmphu, giá0 LT; không thêm item mới. Phát5lá chân +5lá lưng ở5container đầu mỗi tầng, không có mật thất khóa. Đỉnh không cần thêm phù để đi tầng khác.
- TỰ CÂN ĐỐI hình học: nhánh gen riêng ks; tường biên kín, lối dọc x28..31 và ngang mod20=9..11; mỗi tầng tối đa18lần thử đảo đá2×2 (x3..55,y3..16 trong tầng). Không đặt đá x25..34, ymod20=7..13, trong6T quanh spawn hoặc5T quanh boss; không có nhà kín/secret/ao bẫy khóa đường. Điều này khác nhà ngẫu nhiên nguồn để tránh mất phù/kẹt đường trên mobile. Không gọi fixMap mở cửa5 hay coi cửa đóng là đi được.
- Spawn cố định chân núi (7,5T;54,5T), cả helper multiplayer cũng về chân núi; không còn sinh ngẫu nhiên ba tầng bỏ qua quan. Boss chân (46,5T;50,5T), lưng(46,5T;30,5T), đỉnh(30,5T;9,5T). Tự chọn để tuyến leo núi rõ ràng và không bị ép đánh ngay khi vào.
- Chọn ô: trong x2..57, y(tầng×20+2)..(tầng×20+18), kiểm hitsWall bán kính27, tránh spawn6T/boss4T, giãn1,8T; pure2,5T/cult2,2T. Thiếu chỗ ném lỗi trước thu phí, không bỏ bớt quái âm thầm. Mỗi tầng audit mọi enemy/container/pure với tileReach(...,false); audit chân tới spawn. Mở lần lượt quan mới nối các thành phần. Không thay tileReach của core.
- TỰ CÂN ĐỐI: 12container/tầng luân phiên crate/cabinet/vault/safe, mỗi hộp3ô (đỉnh4ô); 1rương boss/tầng. Không nhiệm vụ con tin/side mission ngẫu nhiên trong ks; genMissions các khu khác giữ nguyên. Không tác động đường cứu con tin v20.

### Quái — toàn bộ số tuyệt đối bảng này là TỰ CÂN ĐỐI
Nguồn sinh scav/guard/slime/tiger/snake ngẫu nhiên theo vùng: vùng gần spawn ít hơn, trung tâm3+extraGuards và1guard ngoài; các vùng xa1..2+extraScav, slime0..2 hoặc1..2, thú xác suất. Gen cuối thêm1guard lưng+2guard đỉnh. N2 nguồn (HP/dmg/tốc gốc): scav60/12/120; guard125/18/135; slime34/8/92; tiger190/24/168; snake230/17/82. Ot nhân hpMul và wrapper cuối nhân thêm HP1,2/dmg1,15 cho nonboss noncult; KHÔNG nhận bảng v21 dưới đây là copy chỉ số nguyên xi nguồn. Chuyển vai sang đá/ma nội bộ, chủ động tăng số lượng theo phản hồi.

| Loài v21 / khung đã có | HP | dmg cấu hình | tốc px/s | reach px | wind s | cd s | số chân/lưng/đỉnh |
|---|---:|---:|---:|---:|---:|---:|---|
| Thạch Ma / Dung Nham Cự Nhân, htdNewMob dungthach |480|24|88|60|0,65|1,45|20/22/20|
| Ma Binh / Huyết Vụ Ma hvm (HQ wraith nội bộ)|380|26|104|54|0,55|1,2|10/12/14|
| Thạch Quỷ Tinh Anh / cùng khung Dung Nham|680|32|82|66|0,7|1,5|0/4/8|
| Ma Tướng / cùng khung Huyết Vụ Ma|760|34|108|60|0,6|1,25|0/0/4|

- Tổng30/38/46=114quái; thêm2tu sĩ+1boss mỗi tầng →33/41/49=123địch đầu trận. 10seed mẫu v20 trong harness: HTĐ45–51quái thường (52–58địch tổng), Cốc23–33quái thường (28–38tổng). Ks114quái thường tức khoảng2,24–2,53lần HTĐ và3,45–4,96lần Cốc trong mẫu, không đổi bốn khu cũ. Cùng diện tích engine nhưng cửa chia tầng nên ngay chân núi đã dày, không dồn toàn bộ lên đỉnh.
- Mục tiêu HP: người chơi Nguyên Anh mẫu không bonus173/173/158/148HP. Quái380..760HP thay vì chỉ tăng skin; AP0, armor/wk/bagk null, sight440, không nhặt gear giả từ xác. Core MOB_SCALE0,8 giữ nguyên: radius nguyên khung20 nên va chạm16px; lunge core guard360/snake300 giữ. dmg trong bảng là e.dmg; đánh thường nhân M.dmgMul1,5 →36/39/48/51raw trước phòng thủ/thời tiết/hiệu ứng. Không nhân BAL.ks cũ lần hai.
- Boss gọi Ma ảnh dùng khung hvm:320HP,26dmg,104speed, các reach/wind/cd như Ma Binh; state combat/seen, chỉ cùng tầng và reachXY qua cửa đang mở, bán kính gọi130 hoặc150 (wave220), tối đa6Ma ảnh sống. Tối đa80thử điểm gọi, cách địch sống ít nhất1T, hitsWall22; có thể ít hơn nếu không đủ ô, không spawn xuyên cửa. Cap6/tăngHP320 là TỰ CÂN ĐỐI cho đông nhưng tránh runaway mobile.
- Tu sĩ6người dùng4lớp HÌNH GỐC: chân Hàn Mặc/hanlap + Lôi Chấn/loivan, lưng Tô Uyển/uyen + Diệp Hồng/hoadiep, đỉnh lặp Hàn Mặc + Lôi Chấn. HP420/420/390/370; dmg28, AP100, armor a5, botWk theo core realm (không ép toàn bộ weapon skin đỏ), bagk null. speed cơ sở100,8×CHARS.spd =100,8/100,8/106,848/118,944px/s theo quy ước HTĐ, KHÔNG150×1,12 nguồn. Các wind/cd/skill lớp do mkEnemy/botTick hiện có giữ, HP/dmg/AP tuyệt đối ghi đè để không chồng hpMul. Sáu tu sĩ không phải điều kiện mở cổng về. Không sửa CHARS/outfit/aura/HTD_AVATARS hay sáu hình HTĐ.

### Boss — khung Tiên Kiếm sẵn có, không art ngoài
| Tầng / boss / khung | HP nguồn gen | HP v21 | AP v21 | dmg v21 | tốc v21 |
|---|---:|---:|---:|---:|---:|
| Chân / Thạch Quỷ Trấn Quan / boss2|2750|3600|180|38|112|
| Lưng / Huyết Ma Tướng / boss3|3650|4600|200|44|120|
| Đỉnh / Ma Tổ phân thân / boss3|4850|6200|240|50|128|
- Nguồn dmg36/41/48,speed126/126/132. Bảng v21 TỰ CÂN ĐỐI: HP/AP đều cao hơn Cổ Ma Cốc3000/150, tốc hơi giảm để đọc đòn giữa đám đông. Radius24, reach80,sight540, cd0,9/wind0,65 (core melee/lunge300), armor/wk/bagk null, AP bar dùng apMax riêng để không kéo dài quá khung. Đánh thường raw57/66/75 trước giáp, không mượn thanh pháp khí ngoài để nhân thêm EW.
- Không mang nguyên toàn bộ AI/đòn bảy chiêu game nguồn vào engine khác. Giữ nền báo chiêu/collision/hurtP/i-frame/chống hất của engine; chọn2chiêu nội bộ rõ ràng cho mỗi boss chặn đường và các kỹ năng đặc trưng nguồn. Mọi số sửa cho hợp engine đều ghi dưới; đây là adaptation có chủ ý, không tuyên bố AI1/1.
- Chân: Chấn Sơn Ma Ấn, range<190, cast0,75s, vùng160px,32×TB=62,4raw, cd7s / dưới50%5s. Ma Tướng Xung Kích range170..420, báo dải0,8s, lao0,45s tốc560, chỉ trúng1lần34×TB=66,3raw, cd9/6s. TỰ CÂN ĐỐI từ core shock/charge; tăng wind để né được trên390px.
- Lưng: Huyết Ảnh Vũ range<580, cast0,75s rồi3vùng / dưới50%5vùng, mỗi vùng warn1,1s/r66, raw28×TB=54,6; cd7/5s. Vùng đầu khóa chỗ đang đứng, các vùng sau cách60..180px góc ngẫu nhiên, y×0,7. Xung Kích như trên. Có thể nhiều vùng chạm cùng tick nhưng hurtP/i-frame chuẩn chặn chồng HP tức thì.
- Ma Tổ: Ma Diễm Hoàn range<560, TỰ CÂN ĐỐI thêm cast0,9s thay bắn tức thì,11/16đạn theo pha, tốc330/life1,5, dmg lưu22×TB/PVP×BOTM=42,9 (TB1,95,PVP=BOTM=0,6). Cd6/4,5s. Dưới50%: Ma Khí Bộc Phát4vùng warn1,1/r66, cd7s (Pháp Tướng6s), damage28×TB thay12×TB nguồn để đúng tier cao, +28ma khí khi trúng. Triệu Ma Ảnh mỗi15s:1/2con, cap6 chung. Dưới25% hiện Pháp Tướng một lần, speed×1,12 và gọi3Ma ảnh (source cơ chế), không thêm bản boss thứ hai.
- Cả3boss có Ma Ảnh Tiễn theo wrapper nguồn: range140..560,3/5đạn, spread0,13rad,tốc430/life1,5,17×TB/PVP×BOTM=33,15dmg lưu; cd10/8s. TỰ CÂN ĐỐI thêm wind0,65s và vẽ dải cảnh báo420×48px, khóa góc vào vị trí hiện tại lúc bắt đầu, không đón đầu; không auto sửa aim trong lúc chờ.
- Ma Ảnh Thuấn: ở xa>230px liên tục5s / pha2 3,5s, range<900, cd18/14s sau khởi đầu4s; báo đích0,9/0,7s, kiểm ô hợp lệ/cùng tầng/reachXY trước chuyển, sau chuyển wind0,55 và cdT>=0,3. 6ứng viên hướng theo chuyển động hiện tại của P (offset/r:0/70,±0,6/80,±1,2/90,3,14/80; y×0,8). Không teleport xuyên Trấn Ma quan. Giữ cơ chế nguồn, không punish lúc uống đan.
- Ma khí hộ thể:7hit trong2,5s → shield5%maxHP trong2s, cooldown20s, có bộ đếm riêng từngboss. Chỉ ks21Boss; shield hấp thụ theo core hurtE trước AP. Timer giảm trong boss tick. Nguồn số này giữ, không đụng boss khu cũ.
- Subboss<50% gọi2Ma ảnh một lần. Pha chính đổi ở50%; Ma Tổ Pháp Tướng25%. Khi chết mở rương riêng; hạ Ma Tổ không tự thắng nếu còn subboss. Chỉ khi đủ3boss chết mới sinh đúng1truyền tống đỉnh tại altar.y+170,r72, không đòi tu sĩ; phải tương tác/thoát theo core mới nhận đồ, hết900s/chết vẫn mất theo luật cũ.

### Ma khí, Thanh tâm trận và phong ấn
- Giữ source: chân−3%/s, lưng+0,9,đỉnh+1,8; bpMk (Xá Lợi phù) giảm nửa tốc tích dương. >=60% mấtHP trực tiếp (1+(mk−60)/40×7)/s, tối đa8HP/s; không phải damage AP/dash. Thanh tâm trận ellipse khoảng cách hypot(dx,dy×1,3)<70 giải12%/s. TỰ CÂN ĐỐI thêm1trận ở chân ngoài4trận nguồn ởlưng/đỉnh để dễ học cơ chế; tổng5, không hồiHP miễn phí.
- Nứt ở180/360/540s, mỗi lần+12ma khí và nếu ởlưng/đỉnh gọi2/3/4con trongcap6. Vỡ ở630s (không dùng600s biến thể tuyết cũ): Ma Tổ còn sống dmg×1,25 làm tròn (50→63),speed×1,15 (128→147,2); ma khí dương×2, chânchỉ−1/s. Có thể chồng Pháp Tướngspeed×1,12. Không hồiHPboss. Không thêm snow particles từ ksScreen cũ; giữ vignette ma khí cache theo kích cỡ và nền/địa hình THEME.ks sẵn có.

### Loot — ánh xạ giữ trọng số, không món hiếm rơi chắc
- KS21_CONFIG drop1,6/redMul0,6/boost1,25; HP/eDmg1 tránh chồng BAL cũ. ks21Loot dùng source ksLoot với LB1,5, KX=true trong try/finally; restore M/LB/KS_G/KS_R. Mọi loot ks (kể cả xác quái) đi qua nhánh này; không ảnh hưởng loot khu khác. balRaidLoot bỏ riêng ks để không cộng extra0,8 cũ ngoài bảng.
- Tầng chân dr1,6,mul1; lưng dr1,4,mul1,1; đỉnh dr2,2,mul1,3. Như nguồn tiercao quý hơn, tự chọn chân/slot lượng mới. Boss chân/lưng4ô với dr1,4/mul1,1, bossđỉnh6ô dr2,2/mul1,3. Rương thường12/tầng×3/3/4ô=120ô tổng; boss14ô +1prize MaTổ +0..2ôthưởng ngẫu nhiên. Không bảo đảm lợi nhuận/đồ mang về vì còn giáp định/túi/thoát trận.
- IDs có sẵn không đổi giá: tmphu Trấn ma phù0LT mission; kshn Côn Khư hàn ngọc780.000,r4; mkth Ma khí tinh thạch820.000,r4; tmquan Trấn Ma quan ấn4.800.000,r5; mtgiap Ma Tổ cổ giáp5.200.000,r5; mtha Ma Tổ huyết ấn34.000.000,r6.
- 4món source chưa có được ánh xạ TỰ CHỌN sang item có sẵn, KHÔNG thêm icon/art: bptl Băng Phách tuyết liên→zhi Thiên niên linh chi650.000,r4; tmdk Trấn Ma đoạn kiếm→seal Ngọc tỷ cổ800.000,r4; pmxu Phục Ma kim cương xử→lotus Huyết liên3.000.000,r5; cuxl Cửu U tỏa hồn liên→hetu Hà đồ lạc thư3.900.000,r5. Chọn theo phẩm/giá/chủ đề linhthảo,ấn,ma-phật; không giả vờ tênitemnguồn đã được thêm. Giữ vị trí/trọng số riêng, kể cả duplicate lotus/hetu hoặc zhi/seal khi đã có trong pool chung, không dedupe làm đổi xác suất.
- Prize nguồn giữ các nhánh4%mtha,8%uniformSHINY,55%uniform(KS_R4món+REDS10),33%uniform(KS_G4món+GOLDS7). Ngoài prize có1nhánh THƯỞNG THÊM30%uniform[chaos,pangu,jdie,mtha,mtha], tức khi đã vào nhánh30% thì mtha40%, mỗi món kia20%. Thêm nhánh50%uniform[tmquan,mtgiap,lotus,hetu] như nguồn. Do còn prize/base loot, KHÔNG gọi tổng xác suất có bất kỳ Hỗn Độn trong rương là đúng30%;30% là riêng nhánh bổ sung, có thể trắng nhánh này.
- Hỗn Độn Châu20M/Bàn Cổ phủ24M/Tạo hoá ngọc điệp28M là item cũ. Xác suất hiếm thường core DROP.chaos0,0005/red0,01/gold0,05/gem0,004 nhân mul×dr×balLuck (pettoad×1,1 chochaos/đỏ). Phần thường lọc r<4, trọng số w×(1+1,5r). Ví dụ guard: arm8,med2/arm2=20,med3/arm3=6,6,med20,radio45,card60,hdd55,laptop33. med/med2 và arm/arm2 chuyển thành med3 Cửu chuyển hoàn hồn đan và arm3 Huyền thiên chân phù, không đổi các khu khác.

### Harness trước commit — kết quả và giới hạn
- 22script inline parse Acorn8.14/ecmaVersion2022. Toàn editor copy ngược bằng UI chọn/copy, so normalized CRLF/LF bằng nguồn đã test và parse lại22script TRƯỚC commit. Saucommit đọc blob Git Data API, normalized khớp và parse22lần nữa. Không REST POST. Commit game f1659033a748cac468f1e6e4441eeb346957126e; blob f962fba928501f9331b4988edc3f5bfc7a04c573,2.352.205byte, SHA256 7759ff02b39516053d0c5f3ca35f7181b1074adc671421ce132e7f54b77ee4f3. Editor LF có2.350.866byte; GitHub giữ CRLF nên bytecount khác nhưng text không lệch; live phải so với BLOB đã commit, không với LF editor.
- 30seed ks (1..30):0lỗi,123địch=33/41/49, đúngmỗi loài/số lượng ở bảng,3boss đúngHP/AP,5phù chân+5phù lưng. hitsWall mọi địch0; closed tileReachfalse không tới ôcửa haytầng trên;1phùkhôngmở/khôngtiêu;2phùmởquan1tiêu2, lênlưngkhônglọtđỉnh;quan2tiêu2,mọi enemy/container/pure reachable. Audit hình học thật trướcphí, không stub để coi cửa5 làđiđược.
- Hồi quy tram/dam/ma/coc:10seed/khu (1..10),40/40 snapshot spawn/grid/floor/enemies (loài,tên,lớp,HP,dmg,tốc,gear,skin)/containerloot/exits/traps/boss bằng v20. Harness chạy declarations/game thật trong iframe; cloud/auth/storage giả. Dùng stable insertion sort CHỈ TRONG HARNESS ở cả trước/sau vì comparator random không nhất quán của core gây nhịp gọi RNG khác khi JIT; KHÔNG đổi Array.sort game triển khai. HXA/terrain/loot của game vẫn thực, không nhận đây là mọi seed hay toàn bộ gameplayend-to-end.
- 8fixture cổng:realm3,weaponvàng,armorvàng,tiền2.499.999đều chặn gen0/persist0/khôngđổiJSONmoney/gear/raids. gen ném lỗi/nullspawn:gen1,persist0,khôngmấtgì. Thành công10M→7,5M,gen1/persist1/raids1,gear10→9mỗi món,G.t900,P.hphanlap173. Active reentry với tiền0 vẫn khôi phụcHUD,genDelta0,persistDelta0,raids1; không thu thêm. Không thêm retry ở hbGo/deploy.
- Boss fixture thật: pulsebáo0,75 khônghittức thì/rồi62,4raw;rain3vùngwarn1,1/gọi54,6raw mỗi vùng;chargewind0,8/hit66,3raw;ringbáo0,9 chưađạn→11,pha2→16/dmg42,9;phase2zones4;maincall1Maảnh320HP;subhalfcall2;PhápTướngcall3/speed143,36;arrow3/5wind0,65/góckhóa;blink0,9chưadịchrồiđúngtầng/wind0,55;7hitshield5% (6200→310, còn309sauhitthứ7)/2s/cd20rồihết. hurtP được spy ở fixturedamage, KHÔNG gọi nhiều vùngchồng là đã mấtHPnhiềulần vì corei-framevẫn có trong game.
- Loot10.000phân vị mỗi nhánh (không phải10.000trận):prize400mtha/800SHINY/5500đỏ/3300vàng,0sai pool;bonus30%đúng3000 (600chaos/600pangu/600jdie/1200mtha);bonus50%đúng5000 (1250mỗi4ID). Mười điểm giữa trọng số guard trả đúngitem sauupgrade; med/phù loại thấp chuyển đúngloại3. Không gọi đó làđảm bảo rơi mỗi lượt.
- Ma khífixture:chân50→47/1s;lưng+9/10s;đỉnh+18/10s;pure80→68/1s;100mk spyHP8/s;bpMkđỉnh+9/10s;3mốcwaveđủ3;630rage50→63dmg,128→147,2speed,HPkhônghồi. Boss0/1/2cổngkhóa,3bosschếtmới1cổng,khôngđòitu sĩ.
- Mạng/v20:ks/HTĐ/Cốc mỗi map3600frame trong60s lúc paused + update(60)/mpTick(60), ksTick(60) trực tiếp cho ks:JSON digest G/P/enemies/traps/KSD/CC giữ nguyên. Resume dùng đúng body nkNetResume với sendSave giả, frameđầu300→300,0166667/t600→599,9833333;state raid,faultfalse,moneyDelta0/genDelta0,khôngnhảy60s. HP1e8 là fixture, không dự báo cân bằng. Authprefix và toàn tail V20 raid recovery không đổi; session/localguard/networkpause/raidFault/khôi phụcnútvào giữ.
- UI fixture390×844: load12pack nội bộ, cô lập auth/cloud/save; vàoKS và40update(.025) thành công123địch;20draw với6tu sĩ bốn lớp gốc, tiếp3boss/telegraph không JSthrow/v20Fault, document scrollWidth390=viewport390. HTD sheet nội bộ load thành công khi fixture thêm crossOrigin để giải taint CDN; game thật cùngorigin không sửaloader. Không ảnh/art ngoài. Đây là DOM/layout/draw fixture Chromium, KHÔNG thửSafari/iPhone thật, chưa hứaFPS/cảm giác cân bằng/khả năng iOS giữRAM.

### Triển khai và chủ thử iPhone
- Game commit ở trên. PATCHES/rootcommit, Pagesbuild và livebyteverify chỉ báo sau khi quan sát; không ghi trước kết quả. Root index.html chỉ đổi một href động phủ lac-gioi-2d-client/?v=20→?v=21; form/login/ghi nhớ giữ nguyên. Không thay domain/registry/assetpack.
- Thứ tự chủ thử: (1)mởtrangchủ/standalone xácnhậnnútv21vàghinhớnhưcũ; (2)cổngNguyênAnh và CẢhaiđồđỏr5+,xemhóađơnphí+extras; (3)chỉvàomộtlầnđốichiếusốdư,điđánhđámđá/ma ởchânkiểmđộdày/độtrâu,khôngcầnfullclear; (4)gom2trong5phùchân,mởquan1,rồigom2trong5phùlưng,mởquan2,thửThanhTâm; (5)névùng/tia/thuấn/triệuảnh,boss50%vàMaTổ25%,hạđủ3mới cổngđỉnhmở; (6)thoátmangđồ,xemprize khôngbảođảm; (7)trậncònRAM thửmấtmạng/quaylại/bấmvào khôngthuphílại,ghiFPSđámđông/xoaymáy/đưanền. Mỗi lần VÀO THẬT tốn2.500.000LT cơ bản +extras; không bấm lặp nếu cólỗi. iOSgiết tiếntrình không đồngnghĩa đãlưu nguyêntrận. Không giao chủ làm lại kiểm số hay trả phí để thayharness.


## PHỤ LỤC v22 — 10/12/2026 rạng sáng: nhận diện realm toàn game, chat trang bị/emoji, giới hạn và lọc từ

### Nền, phạm vi và quy trình
- Git Data API trees/main?recursive=1 → blobs base64, HEAD nền 10bcdf245c62829ba0903cf86b7acbb6bcd2aaf4; game nền blob f962fba928501f9331b4988edc3f5bfc7a04c573. Đọc quy ước v16–v21, sửa qua pencil editor GitHub, commit trực tiếp main; không REST POST. Refetch cây trước từng commit; copy lại toàn editor, so LF/CRLF và parse mọi inline script trước commit.
- Game v22 commit 2a5f865ab68bab84e01a2827860b9689da243afb, blob 5a3cde0666bbaeb08f59942e7e96011cda5b0f5e, 2.367.087 byte; 22 inline script parse đạt ở bản vá, editor copy và blob đọc lại. Game blob khớp editor khi chuẩn hoá CRLF/LF. Live byte verify phải so với BLOB, không với LF editor; kết quả Pages và hash hai file kế tiếp ghi trong báo cáo nghiệm thu sau khi quan sát.
- Không đăng nhập game, không nick QA, không gửi chat/ghi Firestore thật. Không console/rules Firebase; không sửa save thật, thanh toán, game/, lacgioi2d.io.vn hay tienkiem.web.app. Auth-prefix trước engine và toàn V20 raid-recovery tail giữ nguyên từng ký tự (chuẩn newline cho tail). Các thân sinh map/gate/phí/Trấn ma phù không thay.

### Nhận diện và đường render đã rà
- CHAT22/IDENTITY22 trong js/game.js: dạng mới **Trúc Cơ wiisaymem «Trúc Cơ Chân Nhân»**. Badge cảnh giới đứng trước tên; cả badge và nick dùng đúng .rlc2; title dùng .q4 theo độ hiếm. Ví dụ một người realm Trúc Cơ vẫn tên .rlc2 dù đang đeo «Luyện Khí Tu Sĩ» .q3. Không suy màu nick từ title. Không dùng title thì chỉ cảnh giới + nick.
- Cảnh giới xác thực kiểu số nguyên 0..9 và lấy tên từ REALMS; không ép missing thành Phàm Nhân. Tin cũ có realm vẫn giữ title suy theo realm như renderer cũ vì không biết đã đeo gì lúc gửi; tin cũ thiếu realm bỏ badge, nick neutral .rlc0, không crash. V22 title:null là chủ động không dùng, tuyệt đối không tự thêm title realm.
- Các đường: cwMsg (kênh thế giới), cwStrip (dòng chat mới trên hub), cwTick (toast chat), renderChat (#chatOv legacy) dùng cùng nhận diện. Nhóm tin chỉ gộp khi realm/title cũng giống nhau.
- renderHub/#hbNick dùng realm; badge #hbRlHead đã ở trước và title #hbTitle riêng bên dưới giữ nguyên vị trí/art sẵn có. hsHead hồ sơ thêm realm trước nick, title riêng giữ. renderAccount tách màu nick và title; renderSupport/#supId chỉ màu realm, giữ dòng ID hỗ trợ ngắn để sao chép chẩn đoán không đổi nội dung.
- Thiên Bảng xhBoard: cả podium và danh sách Firestore bxh; renderBoard bảng players cũ; renderApBoard bảng giám bảo và offBoard hàng của mình/fallback xhBoard. Dữ liệu thiếu realm: neutral, không đoán theo điểm/hạng/title. NPC mô phỏng không phải nick người chơi nên giữ màu trung tính. **bxh hiện chỉ có name/realm/score/t, không có equipped title**: không sửa schema/rules; title người khác không bịa ra. Hàng của mình dùng titleObj địa phương; người khác chỉ realm + tên khi không có title. Podium cho wrap, không ép một dòng.
- Đầu nhân vật: drawPlayer thêm nick .rlc và title rarity, giữ badge realm riêng; remote renderer lấy s2.rl, title s2.tt sẵn có. Do mobile chật, dùng ba hàng nhỏ thay vì chuỗi dài: title, realm, nick, với chiều rộng tên tối đa150 và title170 logical px. Canvas lấy màu/gradient từ computed CSS .rlc*/.q*, cache lại, không tự đặt palette khác. Remote title lạ không tìm được rarity dùng neutral, không đoán vàng; realm thiếu neutral/bỏ badge. Không sửa payload hiện diện hay bxh.
- Sở giao dịch: tên chủ lệnh của mình dùng realm/title địa phương; lệnh người khác không lưu realm thì neutral, không sửa schema cho/logic giao dịch. Tên lớp nhân vật, NPC, quái, item và tên tài khoản đăng nhập không bị nhận nhầm là nick để recolor hàng loạt.

### Composer, trang bị và tương thích
- Khảo sát thấy UI chat tĩnh v21 disabled cả 💎 và mic; bên dưới còn các hàm picker/ghi âm API cũ nhưng không nối vào Firestore hiện tại. Theo chỉ thị cuối: **bỏ mic**, gỡ getUserMedia/MediaRecorder/cwRec*/cwPlay và các listener giữ/kéo mic. Không còn tham chiếu gọi luồng đó. Tin loai am cũ hiển thị “[Tin thoại cũ không còn được hỗ trợ]”, không phát âm thanh, không crash.
- Composer mobile thứ tự: **😊 | ô nhập | 💎 | Gửi**, chỉ 2 nút chức năng. Font input16px tránh Safari tự zoom, nút tối thiểu44px cao. Emoji36 mục, grid7 cột, panel cuộn; chèn ở selection/caret, gửi như Unicode thường, tối đa200 ký tự; không phá Enter/IME.
- 💎 mở danh sách trang bị đã có/đang dùng (pháp khí, pháp y, túi trữ vật), không gồm vật liệu/đan dược. Chọn rồi “Chèn vào tin”; bấm Gửi riêng. Mỗi tin một món để payload/UI gọn. Link là token 【Tên món +n】 có icon engine, .q theo phẩm cấp; chỉ đúng token gắn snapshot mới thành nút, không biến chuỗi do người khác tự gõ thành dữ liệu đáng tin.
- Chọn **snapshot lúc chèn**, không chỉ ID: chủ có thể đổi/bán/tôi luyện món sau đó. Snapshot có k/type/n/r/ref/v/desc/source/dur/gems và stats whitelist số hữu hạn (dmg,cd,swing,range,knock,leech,stun,slow,ap,block,regen,slots). Chỉ nhận ID gear tồn tại; strings escape, không lưu HTML hay callback. Popup dùng lại prepPopMask/prepPopup/prepPopupBody + prepItemStatList engine, bỏ nút trang bị/mua; ghi rõ chỉ số GỐC, chưa cộng công pháp/ngọc/buff, nhưng có ref/dur/gem tại thời điểm chèn. Không lấy save hiện tại để đổi món đã khoe.
- Payload mới: {name, realm:realmLv(), title:titleObj()?.id||null, text, t:serverTimestamp(), chatVersion:22, equipment:snapshot|null}. Giữ name/realm/text/t cũ, bổ sung trường; text vẫn đọc được độc lập. Subscriber truyền title/version/equipment tới renderer; old tab v21 đọc text token như chữ, không có popup snapshot cho tới khi tải v22. Không đổi bxh doc. Client vẫn có kiểm auth owner/session có sẵn trước khi cài CHAT.send. Rules server không nằm trong client nên KHÔNG nhận đã đọc/kiểm chứng rules từ code; payload theo brief rules chat create chỉ cần auth!=null, cần chủ gửi thật để xác nhận online, không sửa rules để thử.

### Giới hạn ngày và bộ lọc
- Bộ đếm localStorage **nkChatDaily22:<owner scope>**, không ghi save/cloud. Ngày Intl Asia/Ho_Chi_Minh; sang0h Việt Nam tự reset30tin/3khoe. Chỉ tăng sau write callback thành công; lỗi mạng/nhạy cảm không tốn lượt. Không hiện số còn lại; vượt30 khi gửi, hoặc mở/gửi khoe lần4 thì toast. Đây là client-side: sửa/xóa localStorage, client cũ/tự viết hoặc nhiều thiết bị có thể lách; không phải chống gian lận server, không đổi rules. Nếu trình duyệt không lưu được localStorage có toast, không hứa bảo toàn quota khi đó.
- Danh sách dễ chỉnh: **const CW22_BLOCKED** trong block CHAT22, cùng cw22Normalize/CW22_TERMS/cw22Bad/cw22Allowed. Gồm tục tĩu/xúc phạm VN phổ biến và viết tắt. NFC/giữ dấu để không chặn nhầm “các/lớn/đủ”; lowercase, thay leet0/1/3/4/5/7 cơ bản, nối dấu . _ * - giữa chữ ASCII, so token/cụm từ. Chặn toàn tin trước write (cả tin trang bị/emoji), giữ nội dung cho sửa; không gửi bản che chữ. Các ví dụ v.l/l0n/d.m được chặn. Có thể false-positive với từ không dấu đồng hình, chưa hiểu ngữ cảnh; chưa bao phủ mọi Unicode đồng hình/tách khoảng trắng/vượt lọc tinh vi. Danh sách là quyết định moderation client tự chọn, chủ có thể thêm/bớt ở hằng số.

### Harness cuối — không dữ liệu/nick thật
- **39/39** kiểm tra: payload realm/title/null; tin cũ thiếu realm; realm1 và2 có class và computed color khác; title q4 không đổi theo nick; badge trước tên; không title; inventory r4 blood/r5 phx; chèn link hai phẩm; popup đúng snapshot dù đổi ref sau chèn; emoji ở giữa AB|CD thành AB😀CD;36 emoji; không mic; fallback tin thoại;3khoe thành công/lần4chặn;30tin/lần31chặn; reset ngày và0h Việt Nam; chặn địt mẹ/v.l/l0n/d.m/súc vật; câu sạch “các món đồ lớn đủ dùng” qua; gửi thường clear input; write lỗi giữ text; board realm+neutral; account/profile/hub/legacy-chat/canvas/market identity.
- **50/50** snapshot JSON bằng nhau: tram/dam/ma/coc/ks ×seed1..10; spawn/grid/floor/enemies/toàn thông số/containerloot/exits/traps/SECRET/KSD/CC; circular reference ghi marker. Seeded RNG và stable insertion sort CHỈ trong harness ở cả trước/sau; khởi tạo cùng save và reset HQZ cùng thứ tự ban đầu vì hqGen sort mutate nó qua các lượt. Không “sửa” engine sort/HQZ để làm test xanh. Không nhận kết quả này là mọi seed hoặc chơi E2E.
- Runtime engine thật trong iframe, auth/cloud và storage giả, fetch cấm, timer/RAF dừng; thay đọc pixel sprite thành buffer trắng và export sprite thành ảnh trắng CHỈ fixture, không sửa bản triển khai. Lỗi runtime fixture0. Layout fixture390×844: innerWidth390, scrollWidth390, không phần tử fixture tràn ngang. Chưa phải Safari/iPhone thực; screenshot fixture bị công cụ masking từ chối nên không nhận đã nghiệm thu hình ảnh trên máy thật.
- Bản cuối copy ngược toàn editor khớp LF và parse22script TRƯỚC commit game; auth-prefix và V20-tail không đổi. Root index bước tiếp chỉ đổi1href Vào Game ?v=21→?v=22, không đổi form/login/ghi nhớ. Phụ lục này nối sau lịch sử, không thay phụ lục cũ.

### Chủ nghiệm thu iPhone Safari/Thêm vào Màn hình Chính
- Mở lại từ trang chủ v22; kiểm badge+n​​ick theo realm, đổi title/Không dùng title mà màu nick không đổi; Thiên Bảng/hồ sơ/đầu nhân vật không tràn.
- Gửi thật trên nick chủ: text, emoji giữa câu, đồ vàng và đỏ, popup ở thiết bị/tab nhận, đổi đồ sau gửi vẫn đúng snapshot. Kiểm cả tab chat cũ: chỉ thấy token chữ, cần reload v22 để bấm popup.
- Kiểm quá3khoe/quá30tin, toast không lộ sẵn bộ đếm; câu nhạy cảm không được ghi. Kiểm kết nối lại/lỗi mạng giữ bản nháp và không tính lượt. Luồng ghi thật/rules server, bàn phím/caret/viewport khi bàn phím mở, màu/độ mượt máy thật là phần chưa kiểm online theo yêu cầu không đăng nhập.


## PHỤ LỤC v23 — 10/12/2026 · VÁ NÓNG CHAT (ưu tiên khẩn theo chủ game)

### Phạm vi, chẩn đoán và giới hạn bằng chứng
- Nền HEAD 114d986e65194005e2207e1856ffa440f6d5cbe7; game v22 blob 5a3cde0666bbaeb08f59942e7e96011cda5b0f5e. Đọc tree main → blob base64 qua Git Data API, sửa bằng nút bút chì, commit trực tiếp main; không REST POST. Đây CHỈ là vá nóng chat, KHÔNG chứa bản trang bị/đăng nhập/vòng quay đang chuẩn bị cho v24.
- Chủ báo iPhone: bấm Gửi giữ nguyên chữ, không toast, thoát vào lại không thấy tin. Không đăng nhập nick thật để tái hiện; không khẳng định một gốc rễ duy nhất. Code v22 có nhánh !CHAT.connected chỉ cwHead rồi return (không toast), phụ thuộc trạng thái listener đọc trước cả write. Đây là đường im lặng có thật. Nếu khởi tạo phần đồng bộ ném lỗi thì catch ngoài cũng im lặng và CHAT.send chưa được gắn.
- Đối chiếu blob v21 f962fba928501f9331b4988edc3f5bfc7a04c573: payload cũ đúng 4 trường name/realm/text/t; v22 thêm title/chatVersion/equipment. Không đọc/đổi Firestore rules, không kết luận rules thực sự đã từ chối. Bản vá dùng lại 4 trường cũ; realm là số an toàn, t vẫn serverTimestamp của SDK. Title và snapshot gói thành tuple JSON ngắn + UTF-8/base64 trong marker TK23 ở cuối text; reader giải marker trước khi engine cắt text hiển thị 200 ký tự. Tin cũ không marker và tin v22 có fields riêng vẫn đọc được. Marker là dữ liệu hiển thị, KHÔNG xác thực cấp bậc người gửi.
- Hạn chế công khai: nội dung wire có metadata dài hơn 200 ký tự (fixture 193–502 ký tự). Không thấy rules nên không cam kết qua một giới hạn độ dài chưa biết; nếu server từ chối, thông báo hiện nguyên mã/message để chẩn đoán tiếp. Không retry ghi mù, không gửi chat thật trong task.

### Đường gửi và thông báo
- Bọc toàn bộ handler (DOM/input, kiểm sẵn sàng, snapshot/payload/filter, await write và render) bằng try/catch/finally; click Gửi được chặn tại capture và gọi một handler. Không tham chiếu microphone. CHAT.send được gắn ngay sau xác minh user/owner hợp lệ, không chờ thiết lập hết các hook save/rank. Mỗi send vẫn kiểm auth hiện tại + online; không bỏ xác thực.
- Không dùng CHAT.connected (trạng thái đọc) làm điều kiện chặn write. Bộ gửi chưa khởi tạo/offline đều có thông báo, không return im lặng. Lỗi khởi tạo chat/đồng bộ ngoài cùng cũng hiện rõ. Không đổi cách đăng nhập/ghi nhớ, không sửa rules/console/thanh toán/save/game/ hay domain khác.
- Trạng thái Đang gửi hiện ngay; sau 8 giây chưa xác nhận thì báo đang chờ, không tự gửi lại. Một promise đang chờ giữ khoá để chống double-click, không phải quota hoặc giới hạn gửi mới. finally mở lại nút khi promise kết thúc; chỉ xoá đúng nháp đã gửi sau write resolve. Write reject giữ nguyên nháp, hiện mã Firestore/message. Nếu write đã resolve nhưng render lỗi thì ghi rõ “Tin đã ghi; lỗi hiển thị”, không giả vờ gửi thất bại.
- Theo CHỈ THỊ MỚI: bỏ hoàn toàn giới hạn 30 tin/ngày, 3 lần khoe/ngày, key/bộ đếm/reset ngày/toast quota. Không thay bằng giới hạn khác; đường gửi mới không có throttle 4 giây. Dữ liệu localStorage quota cũ không đọc/ghi nữa, không cần xoá save.
- Giữ CW22_BLOCKED làm danh sách gốc; so token/cụm NFC, không bỏ dấu tiếng Việt, không substring. Các token không dấu dễ trùng từ lành (lon/cac/dit/deo/buoi/dm/cc/vl) không còn dùng làm bằng chứng chặn đơn lẻ; từ tục có dấu/viết tắt rõ vẫn chặn, kể cả chèn dấu chấm giữa chữ. Đây là chủ động ưu tiên không chặn nhầm câu thường, không hứa bắt được mọi cách lách lọc.

### Khoe mọi vật phẩm và popup
- Picker không còn lọc riêng trang bị hoặc cắt 30 món: gồm đồ đang dùng có sở hữu, gear trong kho, đan phù, stash/nguyên liệu/nhiệm vụ/hộp và bảo vật chưa giám định; khi có trận còn RAM còn đọc túi loot. Mỗi tin một snapshot, không giới hạn số lần khoe/ngày. Không tiêu/bán/giám định vật phẩm khi khoe.
- Whitelist mở rộng type w/a/b/i/p, count và chỉ số đan phù amt/t/bonus; chỉ ID có thật trong catalog được nhận. Snapshot giữ tên, phẩm, giá, công dụng/lore, số lượng, gear stats/ref/dur/gem tại thời điểm chèn, không HTML/callback. Popup vật phẩm không giả có chỉ số trang bị.
- Tên link có span q{rank}, không chỉ icon có màu; hỗ trợ phẩm vàng/đỏ/hỗn độn. Nhận diện realm/title và 36 emoji v22 giữ.
- Sửa lỗi popup có thật: prepPopMask nằm bên trong prepPremium bị ẩn khi xem worldchat; đưa mask nổi ra body khi mở snapshot, tái dùng CSS popup/chức năng đóng, không phụ thuộc pane Chuẩn bị đang mở.

### Harness trước commit (không mạng/dữ liệu thật)
- 22/22 inline script parse bằng Function; copy ngược toàn editor bằng Ctrl+A/C, so LF/CRLF khớp và parse lại trước commit. Game commit 5fedcc23c35894e6421242b2eefc20d965980aba; blob e0ffb6b739e703f0a62e95b81939040bc6b45d3f, 2.376.644 byte, đọc lại khớp normalized editor.
- 50/50 JSON snapshot bằng nhau: tram/dam/ma/coc/ks × seed 1–10, bao gồm spawn/grid/floor/enemies/container loot/exits/traps/SECRET/KSD/CC. Seed LCG + stable insertion sort và reset HQZ chỉ fixture, không sửa sort engine.
- Engine trong iframe, auth/cloud/storage/writer giả, fetch/WebSocket bị chặn, timers/RAF dừng; đọc pixel được thay buffer trắng và canvas export ảnh trắng CHỈ fixture. Fixture dùng script text/plain rồi eval đúng một lần để tránh double listener, không mang shim vào bản deploy.
- Click Gửi thật trong DOM với CHAT.connected=false vẫn gọi writer giả đúng một lần; 4 keys name/realm/text/t; success xoá nháp/mở nút. Reject permission-denied hiện cả code và message, giữ nháp, sending=0/nút mở lại. Sender=null và realm/title/equipment null không gây exception im lặng. Không có write Firestore thật.
- Câu thường “Các đạo hữu lớn rồi, đủ đồ chưa”, câu không dấu, “đeo đồ lớn”, “đĩa nhạc” không bị chặn; từ tục rõ và cách chèn dấu chấm bị chặn. Fixture 50 tin thường + 10 khoe liên tiếp đều qua writer giả, không quota.
- Picker fixture 47 món/4 nhóm w/a/p/i: không snapshot lỗi. Gear a8, bảo vật jdie và đan med roundtrip marker giữ nguyên snapshot/text Unicode; popup có đúng tên/công dụng/chỉ số. Wire chỉ 4 keys. Khoe/nhận diện/emoji cũ không thay schema server.
- Layout CHROMIUM fixture 390×844: scrollWidth390, popup x0..390/y257..844, parent body, có kích thước thật thay vì bị ẩn. Không tuyên bố đã thử Safari/iPhone hay FPS thật.
- Root chỉ bump href Vào Game v22→v23. Hash PATCHES/root và kết quả Pages/live từng byte ghi trong báo cáo nghiệm thu sau khi quan sát, không ghi trước.

### Chủ thử iPhone sau khi Pages lên
- Mở từ trang chủ / Thêm vào Màn hình Chính, gửi câu thường và emoji; thử một vật phẩm vừa loot/nguyên liệu/đan, kiểm màu tên và popup. Nếu còn lỗi, chép đúng dòng trạng thái gồm code/message; không cần tạo nick QA. Không có hạn mức tin/khoe hằng ngày nữa.
- Phần trang bị, vòng quay PHÁP BẢO RIÊNG, thành tựu, shop tối đa vàng và bảng xương sống/đột phá thiết kế được tách sang v24 theo chỉ thị; vòng ngoại trang không đổi ở v23.


## PHỤ LỤC v24 — VÁ NÓNG khoe bảo vật trên iPhone (10/12/2026)

Bản này CHỈ sửa flow khoe đồ; phần trang bị/tiến trình, vòng quay Pháp Bảo và đăng nhập đang chuẩn bị được chuyển sang v25, chưa có trong v24.

### Lỗi xác định và tái hiện
- Ảnh iPhone thật: túi có đủ loại, chọn món có viền nhưng không thấy nút chèn. Code v23 có nút, không phải thiếu renderer.
- \#cwPk trong pane worldchat thiếu class cw-pk. CSS flex/max-height không áp dụng, lưới đẩy footer xuống ngoài viewport. Fixture túi đầy 120 mục: nút y=2844.78..2884.78, overflow visible.
- Viền hồng tím dày là .cw-pki.on (chọn) dùng cùng màu hiếm; không phải chỉ màu phẩm chất.

### Vá nóng
- Thêm class đúng; picker chuyển thành dialog độc lập dưới body, flex chiều cao theo visualViewport (kể cả bàn phím), lưới cuộn riêng, footer không co.
- Chọn có viền TRẮNG và dấu ✓, aria-pressed, dòng tên đã chọn. Nút Chèn vào tin luôn ở footer, disabled khi chưa chọn. Có Đóng và Hủy / Quay lại.
- Chèn quay về composer, giữ lời nháp, snapshot/màu tên không đổi. Thêm thanh đính kèm và Bỏ món: chỉ bỏ token/snapshot, không xoá lời nháp. Sau gửi cập nhật thanh đính kèm.
- Không thay transport: vẫn name/realm/text/t; marker TK23 và whitelist snapshot giữ nguyên; không thêm giới hạn ngày, không đổi lọc từ/emoji/realm/danh hiệu.
- Không đổi save, auth, Firestore/rules, thanh toán, các map/gate/quái/loot hay ngoại trang.

### Harness và giới hạn
- Cú pháp 22/22 inline scripts trước commit; copy ngược editor khớp toàn bộ sau chuẩn hóa CRLF.
- Tái hiện lỗi v23 như trên; sửa thử: 120 mục vẫn thấy footer y773..817 trong khung cao844; mô phỏng bàn phím còn476px: footer y409..453, grid cuộn riêng, không tràn ngang.
- Chọn → nút enabled, aria-pressed=true; chèn giữ lời nháp; Bỏ món giữ lời; chọn rồi Hủy đóng picker, không chèn. Có preview tên đúng phẩm chất.
- Writer giả lập chỉ nhận4 trường; tiếng Việt thường/không dấu không bị chặn nhầm, từ tục rõ bị chặn;36 emoji giữ nguyên.
- Không đăng nhập thật, không tạo QA, không gửi Firestore/chat thật. Fixture cô lập network, tắt animation/timer, canvas pixel giả; không phải chứng nhận Safari/iPhone thật hoặc hiệu năng. Gửi tin thường v23 vẫn chờ chủ game xác nhận thiết bị thật.
- Kiểm tiếp trên nguồn hotfix cuối: 50/50 snapshot (5 khu × seed1–10) giống v22; metadata encode/decode roundtrip đúng cả text và snapshot,4 trường wire; link phẩm chất đúng.
- Khung chính xác390×844: nút y777..821, scrollWidth390. Writer giả: read-connected=false vẫn gửi1lần, xoá nháp, mở khóa; permission-denied giữ nháp, mở khóa, hiện lỗi. Không phải write thật.


## PHỤ LỤC v24.1 — VÁ NÓNG: permission-denied chat khi khoe đồ (10/12/2026)

### Bằng chứng máy thật và giới hạn kết luận
Chủ game xác nhận các tin thường Hello/Haizz… vừa gửi THÀNH CÔNG ởv24; lỗi chat gốc không còn im lặng. Ảnh kế tiếp permission-denied chỉ xảy ra khi gửi kèm Hồng Mông Bảo Khố, nháp/chip giữ nguyên. Đường gửi đã tới Firestore và bị từ chối; không còn coi exception trước write là chẩn đoán chính của nhánh này.

Đối chiếu code: cùng collection chat, chat.doc() tạo autoID mới cho mỗi lần gửi, row.set(payload) KHÔNG merge; không dùng ID cố định/update. Cùng object cuối chỉ name/realm/text/t; t là serverTimestamp SDK. Marker là nội dung STRING trong text, không thêm field thứ5. Khác đáng kể: khoe đồ v23/v24 gửi toàn mô tả/stats/name/source trong base64, dài hơn nhiều so với tin thường.

KHÔNG có file rules trong cây repo, PATCHES chỉ có mô tả create auth!=null, không có nguyên văn bản đã publish. Không mở Console/không sửa rules. Vì vậy độ dài là SUY LUẬN có cơ sở từ khác biệt payload, chưa khẳng định biết điều kiện server cụ thể. Không dựng rules giả rồi gọi là rules thật. Nếu bản ngắn vẫn permission-denied thì phải lấy nguyên văn rules đã lưu/được chủ cung cấp để đối chiếu, không tự nới rules.

### Sửa chỉ phía client
- Snapshot tĩnh bất biến nằm trong literal CW26_BANK ở client,197entry native +7entry trang bị đã commit trước lúc có báo lỗi. Tin khoe chỉ mang chỉ mục +title +delta (tôi luyện/độ bền/ngọc/số lượng/field khác), không gửi cả mô tả dài.
- Token TK26 encode/decode trả đúng snapshot lúc chèn; dictionary là APPEND-ONLY: cấm sửa/xóa/đổi thứ tự entry cũ. Khi đổi base item ởbản sau phải thêm entry mới, index map lấy entry mới nhất, còn tin cũ vẫn trỏ entry cũ. Không đọc catalog mới rồi giả đó là snapshot cũ. Không thêm field save hay dữ liệu Firestore.
- Người đọc mới vẫn giải TK23 cũ và tin không marker. Clientv24 cũ chưa biết TK26 cần tải lại bản mới; root bumpv24.1 để bustcache.
- Khung gửi khoe bảo thủ <=200BYTE UTF8 cả lời nhắn+marker (không giả đây là giới hạn rules đã đọc). Lời nhắn quá dài báo rõ và giữ nháp/vật phẩm để rút ngắn; KHÔNG cắt âm thầm. Không thêm quota/ngày hay throttle. Tin thường đi nguyên đường cũ, không sửa payload/method/auth.
- Hồng Mông Bảo Khố +“kh” còn72byte trong fixture.197entry cơ bản roundtrip đúng, tối đa73byte; toàn204entry có7món mới tối đa77byte. Món+10,2ngọc,35độbền,sốlượng999 còn134byte và roundtrip đúng mọi field.

### Harness
-204/204 snapshot bank encode/decode bằng nhau; giữ text và đúng4khóa wire; tin thường Hello không title/equipment vẫn text Hello.
-50/50 snapshot5khu×seed1–10 khớpv22.22/22inline script parse trước commit và copy ngược editor khớp toànfile sau chuẩn hóa newline.
-Method/ID/payload chung được đối chiếu từ code; autoID SDK, không giả đã kiểm collision thực tế. Contract fixture chỉ kiểm4field/type/khung200byte, KHÔNG được gọi là rules đã publish. Không write/chat/đăng nhập thật.
-Flow chọn/chèn/Bỏmón/emoji/filter/footer390px giữ hotfixv24. Phần trang bị đã commit35037b91da02ede977cf85cfd4a255ab7f157de3 ngay trước báo lỗi được giữ lại để không rollback save; v25 sẽ hoàn tất tài liệu/entry sau hotfix, không tự đổi balance trong vá nóng này.


## PHỤ LỤC v25 — Trang bị / Vạn Bảo Luân / Đạo tâm / xương sống tiến trình (10/12/2026)

**Phân bố tạm chờ đợt rà tổng.** Chủ game duyệt nguyên tắc xương sống; KHÔNG coi các con số tự cân ở đây là đã được duyệt riêng. Bản đồ mới chỉ reserve slot. Đột phá gắn vùng bên dưới **chỉ là thiết kế, chờ bước sau triển khai**. Không sửa cơ chế đột phá, balance quái, gate 5 khu cũ.

V23 và hotfix v24 đã deploy riêng để sửa chat/khoe đồ trước. Vì lỗi iPhone phát sinh cần vá gấp, khối đồ dự kiến v24 được chuyển số sang v25. V25 giữ nguyên toàn bộ mã hotfix chat v23/v24; không đăng nhập thật, không gửi tin/Firestore thật.

### A. Nguồn và quy ước
- Nền native: game v24 blob 84dc2c4258ff1da165d3ec0e51df9237546a7c7f. 75 bản ghi w/a/b trước khi thêm (gồm legacy); dòng 9 món ×4 nhân vật và11 pháp y đang thấy đều giữ nguyên tên/stats/icon/rank.
- Nguồn được phép: wiisaymem/pham-nhan-tu-tien/index.html blob51be0d31e24b9bfaab611003fd0869a46dc4d146. Chỉ copy7 món trang bị còn thiếu, nguyên tên, base stats, tier, canvas icon/sprite trang bị. Không lấy quái/hiệu ứng/asset khác. Passive nguồn viết adapter vào engine nội bộ, không copy engine nguồn.
- Rank4 Địa phẩm/vàng;5 Thiên phẩm/đỏ;6 Hỗn Độn phẩm/lấp lánh;7 Hồng Mông phẩm/lấp lánh;8 Thái Sơ phẩm/lấp lánh. Thái Hư Tiên Y làr6, Tinh Hà Kiếmr7, Thái Sơ Thiên Quang Kiếm/Tháp làr8. “Cầu vồng” là cách gọi hiệu ứng: engine đã lấp lánh từr6; không tạo tier giả trùngr6. Trong quayr7/r8 thấp hơn hẳnr6.
- Chỉ số bảng là BASE cố định của item; bonus cảnh giới/kỹ năng/tôi luyện/khảm vẫn do engine hiện có, không tự nhân chỉ số theo cảnh giới.
- kshn/mkth r4, tmquan/mtgiap r5, mtha r6 (34tr): là ITEMS/bảo vật, KHÔNG phải WEAPONS/ARMORS; giữ nguyên ID, giá trị, loot cũ. Pháp y đỏ native a8/a9/td_clgiap đã có nhưng thiếu đường nhận chắc trước gate; không giả mtgiap là áo đeo.

### B. Đối chiếu đầy đủ20 entry vàng→đỏ→hỗn độn của nguồn
Không đè entry engine đã có, kể cả nguồn có passive khác: đặc biệt phx/thien legacy giữ hút máu/làm chậm native thay vì thay bằng passive nguồn. Native active line vẫn là nền. Giá, công thức và save legacy không bị đổi.

| Nguồn / tên | Rank nguồn | Chỉ số nguồn | ID game / tên / rank | Icon và quyết định |
|---|---|---|---|---|
| blood · Huyết Ảnh kiếm | r4 | {"dmg":29,"cd":0.34,"swing":0.16,"range":68,"arc":2,"knock":180,"leech":0.15} | blood · Huyết Ảnh kiếm / r4 | Giữ icon/stats native; không chép đè. Nhánh legacy WRET; loot cũ quy đổi sang dòng nhân vật cùng rank. |
| frost · Hàn Băng kiếm | r4 | {"dmg":28,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":170,"slow":2} | frost · Hàn Băng kiếm / r4 | Giữ icon/stats native; không chép đè. Nhánh legacy WRET; loot cũ quy đổi sang dòng nhân vật cùng rank. |
| shock · Lôi Minh kiếm | r4 | {"dmg":30,"cd":0.38,"swing":0.18,"range":68,"arc":2.1,"knock":200,"stun":0.7} | shock · Lôi Minh kiếm / r4 | Giữ icon/stats native; không chép đè. Nhánh legacy WRET; loot cũ quy đổi sang dòng nhân vật cùng rank. |
| phx · Phượng Hoàng Thiên kiếm | r5 | {"dmg":38,"cd":0.32,"swing":0.15,"range":74,"arc":2.2,"knock":230} | phx · Phượng Hoàng Thiên kiếm / r5 | Giữ icon/stats native; không chép đè. Nhánh legacy WRET; loot cũ quy đổi sang dòng nhân vật cùng rank. |
| thien · Thái Ất Trảm Tiên kiếm | r5 | {"dmg":42,"cd":0.33,"swing":0.15,"range":78,"arc":2.2,"knock":220} | thien · Thái Ất Trảm Tiên kiếm / r5 | Giữ icon/stats native; không chép đè. Nhánh legacy WRET; loot cũ quy đổi sang dòng nhân vật cùng rank. |
| rs1 · Thiên Lôi Phá Trận thương | r5 | {"dmg":40,"cd":0.36,"swing":0.16,"range":94,"arc":1.5,"knock":250} | s25_rs1 · Thiên Lôi Phá Trận thương / r5 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| rs2 · Huyết Long Tuyệt Mệnh thương | r5 | {"dmg":44,"cd":0.38,"swing":0.17,"range":98,"arc":1.45,"knock":280} | s25_rs2 · Huyết Long Tuyệt Mệnh thương / r5 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| hdk · Hỗn Độn Phá Thiên thương | r6 | {"dmg":52,"cd":0.36,"swing":0.16,"range":104,"arc":1.45,"knock":320} | s25_hdk · Hỗn Độn Phá Thiên thương / r6 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| hds · Hỗn Độn Khai Thiên kiếm | r6 | {"dmg":50,"cd":0.3,"swing":0.14,"range":88,"arc":2.3,"knock":280} | s25_hds · Hỗn Độn Khai Thiên kiếm / r6 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| a5 · Lôi phù pháp y | r4 | {"ap":150,"block":0.7} | a5 · Lôi phù pháp y / r4 | Giữ icon/stats native; không chép đè.  |
| a6 · Huyền Vũ giáp | r4 | {"ap":180,"block":0.65} | a6 · Huyền Vũ giáp / r4 | Giữ icon/stats native; không chép đè.  |
| a7 · Thanh Liên bào | r4 | {"ap":120,"block":0.7,"regen":1.5} | a7 · Thanh Liên bào / r4 | Giữ icon/stats native; không chép đè.  |
| a8 · Long Lân Thiên giáp | r5 | {"ap":250,"block":0.75,"regen":2} | a8 · Long Lân Thiên giáp / r5 | Giữ icon/stats native; không chép đè.  |
| a9 · Cửu Long Huyền Thiên giáp | r5 | {"ap":320,"block":0.72,"regen":1} | a9 · Cửu Long Huyền Thiên giáp / r5 | Giữ icon/stats native; không chép đè.  |
| hdg · Hỗn Độn Bất Diệt giáp | r6 | {"ap":420,"block":0.8,"regen":3} | s25_hdg · Hỗn Độn Bất Diệt giáp / r6 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| hdg2 · Hỗn Độn Vô Thường giáp | r6 | {"ap":400,"block":0.82,"regen":2} | s25_hdg2 · Hỗn Độn Vô Thường giáp / r6 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |
| ring · Tu Di giới | r4 | {"slots":20} | ring · Tu Di giới / r4 | Giữ icon/stats native; không chép đè.  |
| tech · Càn khôn đại | r4 | {"slots":16} | tech · Càn khôn đại / r4 | Giữ icon/stats native; không chép đè.  |
| cosmos · Hỗn Nguyên Càn Khôn đại | r5 | {"slots":26} | cosmos · Hỗn Nguyên Càn Khôn đại / r5 | Giữ icon/stats native; không chép đè.  |
| hdt · Hỗn Độn Vô Cực đại | r6 | {"slots":32} | s25_hdt · Hỗn Độn Vô Cực đại / r6 | Copy nguyên icon + sprite trang bị nguồn; thêm thiếu |

### C. Toàn bộ danh mục native trước bổ sung
w=pháp khí,a=pháp y,b=túi. Icon: qua icKey(id)/renderer hoặc ICONS fallback nội bộ, không thay asset. WRET là nhánh vũ khí cũ đã được engine thay bằng4 dòng nhân vật; vẫn ghi đủ để không bỏ dữ liệu. Không dùng tên màu suy ra rank. Dòng hiện hànhr0–8 của cả4 nhân vật giữ đủ trong bảng.

| Slot / ID | Tên | Rank/tier | Icon | Toàn bộ tham số số học chiến đấu | Mô tả native |
|---|---|---|---|---|---|
| w / club | Mộc kiếm | 0 · Phàm | icKey(club) / engine nội bộ, giữ nguyên | {"dmg":18,"cd":0.42,"swing":0.2,"range":58,"arc":1.9,"knock":170} | 18 sát thương · vung nhanh · đánh bật nhẹ |
| w / sword | Thanh Phong kiếm | 2 · Bảo | icKey(sword) / engine nội bộ, giữ nguyên | {"dmg":27,"cd":0.36,"swing":0.17,"range":68,"arc":2,"knock":190} | 27 sát thương · tầm xa hơn · vung rất nhanh |
| w / hammer | Phá Sơn chuỳ | 3 · Huyền | icKey(hammer) / engine nội bộ, giữ nguyên | {"dmg":54,"cd":0.85,"swing":0.32,"range":72,"arc":2.5,"knock":380} | 54 sát thương · chậm · hất văng, ngắt chiêu hộ pháp |
| w / blood | Huyết Ảnh kiếm | 4 · Địa/vàng | icKey(blood) / engine nội bộ, giữ nguyên | {"dmg":29,"cd":0.34,"swing":0.16,"range":68,"arc":2,"knock":180,"leech":0.15} | 29 sát thương · hút 15% sát thương gây ra thành khí huyết |
| w / frost | Hàn Băng kiếm | 4 · Địa/vàng | icKey(frost) / engine nội bộ, giữ nguyên | {"dmg":28,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":170,"slow":2} | 28 sát thương · đóng băng làm địch chậm một nửa trong 2 giây |
| w / shock | Lôi Minh kiếm | 4 · Địa/vàng | icKey(shock) / engine nội bộ, giữ nguyên | {"dmg":30,"cd":0.38,"swing":0.18,"range":68,"arc":2.1,"knock":200,"stun":0.7} | 30 sát thương · lôi điện làm địch tê liệt 0,7 giây |
| w / phx | Phượng Hoàng Thiên kiếm | 5 · Thiên/đỏ | icKey(phx) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.32,"swing":0.15,"range":74,"arc":2.2,"knock":230,"leech":0.12,"stun":0.5} | 38 sát thương · vung rất nhanh · hút 12% thành khí huyết · thiên hoả làm địch tê liệt 0,5 giây |
| w / thien | Thái Ất Trảm Tiên kiếm | 5 · Thiên/đỏ | icKey(thien) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.33,"swing":0.15,"range":78,"arc":2.2,"knock":220,"leech":0.08,"slow":1.5} | 42 sát thương · tầm xa nhất · hút 8% thành khí huyết · kiếm ý làm địch chậm một nửa 1,5 giây |
| w / kt_tienloi | Cửu Thiên Tử Lôi Kiếm | 6 · Hỗn Độn/lấp lánh | icKey(kt_tienloi) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.35,"swing":0.16,"range":76,"arc":2.15,"knock":205,"stun":0.55,"tdLightning":0.17,"tdShock":14,"critBonus":0.02} | 42 sát thương · tê liệt 0,55s · 17% gọi lôi lan (14 sát thương, hồi 1,2s) · +2% chí mạng |
| w / kt_cuuhan | Cửu U Hàn Phách Kiếm | 6 · Hỗn Độn/lấp lánh | icKey(kt_cuuhan) / engine nội bộ, giữ nguyên | {"dmg":40,"cd":0.36,"swing":0.17,"range":78,"arc":2.2,"knock":180,"slow":1.8,"tdIce":4,"critBonus":0.03} | 40 sát thương · làm chậm 1,8s · mỗi 4 đòn tích Hàn Ấn có 60% khống chế (boss chỉ bị chậm) · +3% chí mạng |
| w / kt_nhathac | Nhật Hắc Thiên Kiếm | 7 · Hồng Mông/lấp lánh | icKey(kt_nhathac) / engine nội bộ, giữ nguyên | {"dmg":47,"cd":0.41,"swing":0.19,"range":80,"arc":2.25,"knock":235,"leech":0.1,"tdPierceDmg":20,"critBonus":0.04} | 47 sát thương · hút máu 10% · kiếm khí xuyên tối đa 2 địch (20 sát thương, hồi 1,5s) · +4% chí mạng |
| w / kt_thanhloi | Thanh Lôi Kiếm | 4 · Địa/vàng | icKey(kt_thanhloi) / engine nội bộ, giữ nguyên | {"dmg":34,"cd":0.33,"swing":0.15,"range":71,"arc":2.05,"knock":180,"stun":0.3,"tdLightning":0.1,"tdShock":8} | 34 sát thương · đánh nhanh · tê liệt 0,3s · 10% lôi lan (8 sát thương) |
| w / kt_thiennhat | Thiên Nhật Kiếm | 5 · Thiên/đỏ | icKey(kt_thiennhat) / engine nội bộ, giữ nguyên | {"dmg":41,"cd":0.34,"swing":0.16,"range":77,"arc":2.15,"knock":205,"stun":0.25,"critBonus":0.06,"critMult":1.75} | 41 sát thương · +6% chí mạng · chí mạng ×1,75 · nhật quang tê liệt 0,25s |
| w / kt_thaihubich | Thái Hư Bích Lôi Kiếm | 6 · Hỗn Độn/lấp lánh | icKey(kt_thaihubich) / engine nội bộ, giữ nguyên | {"dmg":44,"cd":0.37,"swing":0.17,"range":80,"arc":2.2,"knock":210,"stun":0.45,"tdLightning":0.2,"tdShock":17,"tdPierceDmg":16} | 44 sát thương · tê liệt 0,45s · 20% lôi lan (17 sát thương) · kiếm khí xuyên 16 sát thương |
| w / kt_thanhthien | Thánh Thiên Kiếm | 7 · Hồng Mông/lấp lánh | icKey(kt_thanhthien) / engine nội bộ, giữ nguyên | {"dmg":49,"cd":0.4,"swing":0.18,"range":83,"arc":2.3,"knock":230,"leech":0.12,"slow":0.8,"critBonus":0.04,"critMult":1.7} | 49 sát thương · hút máu 12% · làm chậm 0,8s · +4% chí mạng · chí mạng ×1,7 |
| w / kt_tinhhac | Tinh Hắc Kiếm | 5 · Thiên/đỏ | icKey(kt_tinhhac) / engine nội bộ, giữ nguyên | {"dmg":39,"cd":0.34,"swing":0.16,"range":75,"arc":2.1,"knock":190,"leech":0.08,"critBonus":0.08,"critMult":1.7} | 39 sát thương · hút máu 8% · +8% chí mạng · chí mạng ×1,7 |
| w / kt_tuloi | Tử Lôi Kiếm | 5 · Thiên/đỏ | icKey(kt_tuloi) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.34,"swing":0.16,"range":76,"arc":2.15,"knock":195,"stun":0.4,"tdLightning":0.13,"tdShock":11} | 38 sát thương · tê liệt 0,4s · 13% lôi lan (11 sát thương, hồi 1,2s) |
| w / td_cuxiao | Cửu Tiêu Lôi Kiếm | 5 · Thiên/đỏ | icKey(td_cuxiao) / engine nội bộ, giữ nguyên | {"dmg":35,"cd":0.36,"swing":0.17,"range":73,"arc":2.1,"knock":185,"tdLightning":0.23,"tdShock":12} | 35 sát thương · 23% tạo điện lan 12 sát thương vào tối đa 2 mục tiêu lân cận (hồi 1,2s). |
| w / td_hanphach | Hàn Phách Tiên Kiếm | 6 · Hỗn Độn/lấp lánh | icKey(td_hanphach) / engine nội bộ, giữ nguyên | {"dmg":41,"cd":0.39,"swing":0.17,"range":76,"arc":2.2,"knock":190,"tdIce":3} | 41 sát thương · 3 Băng Ấn có cơ hội đóng băng thường 1 giây, Boss chỉ làm chậm 0,4 giây. |
| w / td_hmdao | Hồng Mông Đạo Kiếm | 7 · Hồng Mông/lấp lánh | icKey(td_hmdao) / engine nội bộ, giữ nguyên | {"dmg":45,"cd":0.39,"swing":0.18,"range":82,"arc":2.2,"knock":210,"tdPierce":1} | 45 sát thương · kiếm khí Hồng Mông xuyên tối đa 2 kẻ địch đứng cùng hướng (hồi 1,5s). |
| w / hlw0 | Thiết Kiếm | 0 · Phàm | icKey(hlw0) / engine nội bộ, giữ nguyên | {"dmg":18,"cd":0.42,"swing":0.17,"range":60,"arc":2.1,"knock":190} | 18 sát thương · sắt rèn, chuôi gỗ quấn vải |
| w / hlw1 | Thanh Mộc Kiếm | 1 · Linh | icKey(hlw1) / engine nội bộ, giữ nguyên | {"dmg":22,"cd":0.4,"swing":0.17,"range":64,"arc":2.1,"knock":190} | 22 sát thương · lưỡi lá ngọc, dây leo quấn thân |
| w / hlw2 | Lam Ngọc Kiếm | 2 · Bảo | icKey(hlw2) / engine nội bộ, giữ nguyên | {"dmg":27,"cd":0.36,"swing":0.17,"range":68,"arc":2.1,"knock":190} | 27 sát thương · thép lam, rãnh ngọc phát sáng |
| w / hlw3 | Tử Vân Kiếm | 3 · Huyền | icKey(hlw3) / engine nội bộ, giữ nguyên | {"dmg":30,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":190} | 30 sát thương · lưỡi lượn sóng, mây tím bao quanh |
| w / hlw4 | Kim Long Trọng Kiếm | 4 · Địa/vàng | icKey(hlw4) / engine nội bộ, giữ nguyên | {"dmg":34,"cd":0.38,"swing":0.17,"range":72,"arc":2.1,"knock":190} | 34 sát thương · đầu rồng ở hộ thủ, phù văn vàng |
| w / hlw5 | Xích Phượng Kiếm | 5 · Thiên/đỏ | icKey(hlw5) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.33,"swing":0.17,"range":74,"arc":2.1,"knock":190} | 38 sát thương · cánh phượng, lưỡi lửa cháy |
| w / hlw6 | Âm Dương Kiếm | 6 · Hỗn Độn/lấp lánh | icKey(hlw6) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.35,"swing":0.17,"range":76,"arc":2.1,"knock":190} | 42 sát thương · hai nửa âm dương, khí xoáy đen trắng |
| w / hlw7 | Tinh Hà Kiếm | 7 · Hồng Mông/lấp lánh | icKey(hlw7) / engine nội bộ, giữ nguyên | {"dmg":45,"cd":0.37,"swing":0.17,"range":80,"arc":2.1,"knock":190} | 45 sát thương · lưỡi trong suốt chứa cả dải ngân hà |
| w / hlw8 | Thái Sơ Thiên Quang Kiếm | 8 · Thái Sơ/lấp lánh | icKey(hlw8) / engine nội bộ, giữ nguyên | {"dmg":50,"cd":0.36,"swing":0.17,"range":84,"arc":2.1,"knock":190} | 50 sát thương · lưỡi ánh sáng, cánh thiên quang, vòng hào quang |
| w / lvw0 | Lôi Mộc chuỳ | 0 · Phàm | icKey(lvw0) / engine nội bộ, giữ nguyên | {"dmg":18,"cd":0.42,"swing":0.17,"range":60,"arc":2.1,"knock":210} | 18 sát thương · gỗ lôi kích, đai sắt thô |
| w / lvw1 | Thanh Lôi chuỳ | 1 · Linh | icKey(lvw1) / engine nội bộ, giữ nguyên | {"dmg":22,"cd":0.4,"swing":0.17,"range":64,"arc":2.1,"knock":210} | 22 sát thương · trống ngọc lục, sét xanh |
| w / lvw2 | Bôn Lôi chuỳ | 2 · Bảo | icKey(lvw2) / engine nội bộ, giữ nguyên | {"dmg":27,"cd":0.36,"swing":0.17,"range":68,"arc":2.1,"knock":210} | 27 sát thương · trống lam, sấm chạy quanh vành |
| w / lvw3 | Tử Điện chuỳ | 3 · Huyền | icKey(lvw3) / engine nội bộ, giữ nguyên | {"dmg":30,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":210} | 30 sát thương · trống tím, đai vàng, điện tím |
| w / lvw4 | Ngũ Lôi chuỳ | 4 · Địa/vàng | icKey(lvw4) / engine nội bộ, giữ nguyên | {"dmg":34,"cd":0.38,"swing":0.17,"range":72,"arc":2.1,"knock":210} | 34 sát thương · năm đạo lôi phù khắc quanh trống |
| w / lvw5 | Thiên Cương Lôi chuỳ | 5 · Thiên/đỏ | icKey(lvw5) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.33,"swing":0.17,"range":74,"arc":2.1,"knock":210} | 38 sát thương · trống đỏ thiên cương, sét đỏ |
| w / lvw6 | Cửu Tiêu Lôi Đình chuỳ | 6 · Hỗn Độn/lấp lánh | icKey(lvw6) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.35,"swing":0.17,"range":76,"arc":2.1,"knock":210} | 42 sát thương · sấm chín tầng trời, vành bạc |
| w / lvw7 | Hỗn Nguyên Lôi Tổ chuỳ | 7 · Hồng Mông/lấp lánh | icKey(lvw7) / engine nội bộ, giữ nguyên | {"dmg":45,"cd":0.37,"swing":0.17,"range":80,"arc":2.1,"knock":210} | 45 sát thương · lôi tổ hỗn nguyên, đai vàng |
| w / lvw8 | Thái Sơ Lôi Kiếp chuỳ | 8 · Thái Sơ/lấp lánh | icKey(lvw8) / engine nội bộ, giữ nguyên | {"dmg":50,"cd":0.36,"swing":0.17,"range":84,"arc":2.1,"knock":210} | 50 sát thương · trống thiên kiếp, quầng sét vàng |
| w / uyw0 | Trúc Đào Phiến | 0 · Phàm | icKey(uyw0) / engine nội bộ, giữ nguyên | {"dmg":18,"cd":0.42,"swing":0.17,"range":60,"arc":2.1,"knock":170} | 18 sát thương · quạt giấy hồng phấn, nan ngọc bích |
| w / uyw1 | Thanh Đào Phiến | 1 · Linh | icKey(uyw1) / engine nội bộ, giữ nguyên | {"dmg":22,"cd":0.4,"swing":0.17,"range":64,"arc":2.1,"knock":170} | 22 sát thương · lụa bạc hà, cành đào non |
| w / uyw2 | Lam Vân Phiến | 2 · Bảo | icKey(uyw2) / engine nội bộ, giữ nguyên | {"dmg":27,"cd":0.36,"swing":0.17,"range":68,"arc":2.1,"knock":170} | 27 sát thương · lụa trời, nan bạch ngọc, ngọc lam |
| w / uyw3 | Tử Yên Phiến | 3 · Huyền | icKey(uyw3) / engine nội bộ, giữ nguyên | {"dmg":30,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":170} | 30 sát thương · lụa tím khói, nan sơn mài, viền vàng |
| w / uyw4 | Kim Hoa Phiến | 4 · Địa/vàng | icKey(uyw4) / engine nội bộ, giữ nguyên | {"dmg":34,"cd":0.38,"swing":0.17,"range":72,"arc":2.1,"knock":170} | 34 sát thương · lụa kim hoa, nan son đỏ |
| w / uyw5 | Xích Hà Phiến | 5 · Thiên/đỏ | icKey(uyw5) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.33,"swing":0.17,"range":74,"arc":2.1,"knock":170} | 38 sát thương · lụa ráng đỏ, nan vàng ròng |
| w / uyw6 | Mặc Đào Phiến | 6 · Hỗn Độn/lấp lánh | icKey(uyw6) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.35,"swing":0.17,"range":76,"arc":2.1,"knock":170} | 42 sát thương · lụa mực, đào hồng phát quang |
| w / uyw7 | Tinh Đào Phiến | 7 · Hồng Mông/lấp lánh | icKey(uyw7) / engine nội bộ, giữ nguyên | {"dmg":45,"cd":0.37,"swing":0.17,"range":80,"arc":2.1,"knock":170} | 45 sát thương · lụa trời sao, nan bạc |
| w / uyw8 | Thái Sơ Đào Hoa Phiến | 8 · Thái Sơ/lấp lánh | icKey(uyw8) / engine nội bộ, giữ nguyên | {"dmg":50,"cd":0.36,"swing":0.17,"range":84,"arc":2.1,"knock":170} | 50 sát thương · lụa thái sơ, đào hoa vạn kiếp |
| w / hdw0 | Trúc Mộc Điệp Trâm | 0 · Phàm | icKey(hdw0) / engine nội bộ, giữ nguyên | {"dmg":18,"cd":0.42,"swing":0.17,"range":60,"arc":2.1,"knock":170} | 18 sát thương · trâm gỗ trúc, bướm lửa cam |
| w / hdw1 | Thanh Huỳnh Điệp Trâm | 1 · Linh | icKey(hdw1) / engine nội bộ, giữ nguyên | {"dmg":22,"cd":0.4,"swing":0.17,"range":64,"arc":2.1,"knock":170} | 22 sát thương · bướm ngọc lục, chuỗi ngọc bích |
| w / hdw2 | Lam Diễm Điệp Trâm | 2 · Bảo | icKey(hdw2) / engine nội bộ, giữ nguyên | {"dmg":27,"cd":0.36,"swing":0.17,"range":68,"arc":2.1,"knock":170} | 27 sát thương · bướm lửa lam, thân bạc |
| w / hdw3 | Tử Điệp Trâm | 3 · Huyền | icKey(hdw3) / engine nội bộ, giữ nguyên | {"dmg":30,"cd":0.36,"swing":0.17,"range":70,"arc":2.1,"knock":170} | 30 sát thương · bướm tím, thân vàng, ngọc tím |
| w / hdw4 | Kim Điệp Trâm | 4 · Địa/vàng | icKey(hdw4) / engine nội bộ, giữ nguyên | {"dmg":34,"cd":0.38,"swing":0.17,"range":72,"arc":2.1,"knock":170} | 34 sát thương · bướm hồng hoả, thân sơn son, bướm bay quanh |
| w / hdw5 | Xích Viêm Điệp Trâm | 5 · Thiên/đỏ | icKey(hdw5) / engine nội bộ, giữ nguyên | {"dmg":38,"cd":0.33,"swing":0.17,"range":74,"arc":2.1,"knock":170} | 38 sát thương · bướm lửa vàng đỏ, ngọc huyết |
| w / hdw6 | U Minh Điệp Trâm | 6 · Hỗn Độn/lấp lánh | icKey(hdw6) / engine nội bộ, giữ nguyên | {"dmg":42,"cd":0.35,"swing":0.17,"range":76,"arc":2.1,"knock":170} | 42 sát thương · bướm u minh tím hồng, thân bạc |
| w / hdw7 | Tinh Hà Điệp Trâm | 7 · Hồng Mông/lấp lánh | icKey(hdw7) / engine nội bộ, giữ nguyên | {"dmg":45,"cd":0.37,"swing":0.17,"range":80,"arc":2.1,"knock":170} | 45 sát thương · bướm lửa trên nền tinh hà |
| w / hdw8 | Thái Sơ Hỏa Điệp Trâm | 8 · Thái Sơ/lấp lánh | icKey(hdw8) / engine nội bộ, giữ nguyên | {"dmg":50,"cd":0.36,"swing":0.17,"range":84,"arc":2.1,"knock":170} | 50 sát thương · bướm lửa thái sơ vàng trắng, bầy bướm lửa |
| w / tay | Tay không | 0 · Phàm | icKey(tay) / engine nội bộ, giữ nguyên | {"dmg":12,"cd":0.45,"swing":0.17,"range":56,"arc":2.1,"knock":140} | Chưa có pháp khí |
| a / none | Áo vải | 0 · Phàm | icKey(none) / engine nội bộ, giữ nguyên | {"ap":0,"block":0} | Không có hộ thể |
| a / a2 | Linh bào | 1 · Linh | icKey(a2) / engine nội bộ, giữ nguyên | {"ap":50,"block":0.6} | 50 hộ thể · chặn 60% sát thương |
| a / a4 | Huyền giáp bào | 3 · Huyền | icKey(a4) / engine nội bộ, giữ nguyên | {"ap":110,"block":0.6} | 110 hộ thể · chặn 60% sát thương |
| a / a6 | Huyền Vũ giáp | 4 · Địa/vàng | icKey(a6) / engine nội bộ, giữ nguyên | {"ap":180,"block":0.65} | 180 hộ thể · chặn 65% sát thương |
| a / a7 | Thanh Liên bào | 4 · Địa/vàng | icKey(a7) / engine nội bộ, giữ nguyên | {"ap":120,"block":0.7,"regen":1.5} | 120 hộ thể · chặn 70% · hồi 1,5 khí huyết mỗi giây |
| a / a5 | Lôi phù pháp y | 4 · Địa/vàng | icKey(a5) / engine nội bộ, giữ nguyên | {"ap":150,"block":0.7} | 150 hộ thể · chặn 70% sát thương |
| a / a8 | Long Lân Thiên giáp | 5 · Thiên/đỏ | icKey(a8) / engine nội bộ, giữ nguyên | {"ap":250,"block":0.75,"regen":2} | 250 hộ thể · chặn 75% sát thương · hồi 2 khí huyết mỗi giây |
| a / a9 | Cửu Long Huyền Thiên giáp | 5 · Thiên/đỏ | icKey(a9) / engine nội bộ, giữ nguyên | {"ap":320,"block":0.72,"regen":1} | 320 hộ thể · chặn 72% sát thương · hồi 1 khí huyết mỗi giây |
| a / td_clgiap | Cửu Long Thần Giáp | 5 · Thiên/đỏ | icKey(td_clgiap) / engine nội bộ, giữ nguyên | {"ap":270,"block":0.72,"regen":1,"tdShield":80} | 270 hộ thể · khi máu dưới 30% tạo 80 lá chắn trong 5 giây, hồi 35 giây. |
| a / td_thaihu | Thái Hư Tiên Y | 6 · Hỗn Độn/lấp lánh | icKey(td_thaihu) / engine nội bộ, giữ nguyên | {"ap":300,"block":0.74,"regen":2,"tdDodge":0.12} | 300 hộ thể · 12% giảm thêm 30% sát thương nhận vào. |
| a / td_tsthap | Thái Sơ Trấn Thiên Tháp | 8 · Thái Sơ/lấp lánh | icKey(td_tsthap) / engine nội bộ, giữ nguyên | {"ap":360,"block":0.75,"regen":1,"tdBarrier":120} | 360 hộ thể · kết giới 120 điểm khi máu dưới 35%; tối đa 2 lần/trận, hồi 50 giây. |
| b / small | Túi vải | 0 · Phàm | icKey(small) / engine nội bộ, giữ nguyên | {"slots":6} | 6 ô |
| b / big | Túi trữ vật | 2 · Bảo | icKey(big) / engine nội bộ, giữ nguyên | {"slots":12} | 12 ô |
| b / mid | Huyền văn nang | 3 · Huyền | icKey(mid) / engine nội bộ, giữ nguyên | {"slots":14} | 14 ô |
| b / ring | Tu Di giới | 4 · Địa/vàng | icKey(ring) / engine nội bộ, giữ nguyên | {"slots":20} | 20 ô |
| b / tech | Càn khôn đại | 4 · Địa/vàng | icKey(tech) / engine nội bộ, giữ nguyên | {"slots":16} | 16 ô |
| b / cosmos | Hỗn Nguyên Càn Khôn đại | 5 · Thiên/đỏ | icKey(cosmos) / engine nội bộ, giữ nguyên | {"slots":26} | 26 ô |
| b / td_tiengioi | Càn Khôn Tiên Giới | 6 · Hỗn Độn/lấp lánh | icKey(td_tiengioi) / engine nội bộ, giữ nguyên | {"slots":29} | 29 ô chứa, thay túi trữ vật thường. |

### D. Nguồn nhận trước/sau cổng
Các roll mới thực hiện KHI boss chết, không gọi lúc genMap; thêm item vào xác boss, phải nhặt và thoát để đem về, không tự vào kho khi còn raid. Loot cũ/rương boss vẫn giữ nguyên. Mỗi roll nhóm chia đều, hai roll đỏ/chaos độc lập nên có thể cùng trúng.

| Nguồn mới | Đỏr5 | Hỗn Độnr6 | Ghi chú |
|---|---:|---:|---|
| Huyền Âm lão tổ / HTĐ |2%|0|Trước ks; mỗi món đỏ trong6 món =0,333333%|
| Huyết Viêm Cổ Ma / Cốc |3%|0|Trước ks; mỗi món đỏ=0,5%|
| Thạch Quỷ Trấn Quan / ks chân |12%|0,5%|mỗi đỏ2%, mỗi chaos0,1%|
| Huyết Ma Tướng / ks lưng |12%|0,5%|như chân|
| Ma Tổ phân thân / ks đỉnh |12%|2%|mỗi đỏ2%, mỗi chaos0,4%|

Nhóm đỏ: hlw5 (loot wConv đổi sang dòng nhân vật đang chơi), s25_rs1, s25_rs2, a8, a9, td_clgiap. Hai thương mới dùng được cho4 nhân vật, không bị WRET quy đổi. Nhóm chaos: s25_hdk,s25_hds,s25_hdg,s25_hdg2,s25_hdt. Native chaos/r7/r8 vẫn có luyện khí/nguồn cũ và thêm vào pool wheel toàn danh mục; không xoá loot legacy. Côn Khư rương Ma Tổ vốn có nhánh hỗn độn; KHÔNG cộng tỷ lệ mới rồi gọi đó là tổng mọi nguồn (nhiều nhánh độc lập).

### E. Đăng nhập liên tiếp — đường bảo đảm
- Chỉ thêm save.login25={last,streak,best,claimed}; save cũ thiếu trường được khởi tạo, không đổi field cũ. Ngày lịch Asia/Ho_Chi_Minh; mỗi ngày tính một lần khi vào hub/hiện thành tựu online. Cùng ngày không cộng; cách1ngày cộng; bỏ ngày về1; thời gian lùi không cộng. Đồng hồ client, không phải chống gian lận server.
- best là chuỗi tốt nhất để giữ quyền nhận mốc đã đạt nhưng chưa bấm; không phải cộng dồn các ngày rời rạc. claimed mỗi mốc một lần, không reset khi đứt chuỗi.
- Ngày7: dòng pháp khí native r5 phù hợp nhân vật đang chọn (hlw5/lvw5/uyw5/hdw5). Ngày14: Long Lân Thiên giáp a8 r5. Ngày21: Cửu Long Huyền Thiên giáp a9 r5 (lựa chọn nâng cấp, không ép gate).
- Đủ14 ngày liên tiếp chắc có cặp đỏ; vẫn phải đạt Nguyên Anh và đủ2,5tr LT để vào ks. Không yêu cầu đánh boss may rủi hay chi LT quay. Quà vào kho ngay khi Nhận. Nếu mất đồ sau đó, các nguồn boss/quay vẫn còn; không nhân bản lại quà đã nhận.
- UI trong Thành tựu: tiến độ từng mốc, nút Nhận/Đã nhận/Chưa đạt44px, bố cục wrap390px. Không tạo thành tựu khác ngoài3mốc này.

### F. Vòng quay PHÁP BẢO RIÊNG — Vạn Bảo Luân
- Hai lựa chọn tại màn vòng quay: Ngũ Sắc Thiên Y / Pháp Bảo. Ngũ Sắc giữ nguyên WSEG, giá3tr/30tr, ngoại trang/pity/giải cũ. Không đưa trang bị vào WSEG.
- Wheel mới3tr LT/1lượt,30tr/10lượt: cùng nhịp chi phí đã quen, không phải thanh toán tiền thật. Không pity chung, không hứa bảo đảm đỏ. Roll/prize tạo đủ trước khi trừ LT để không mất phí vì thiếu pool. Đồ trùng cộng số lượng, không tự bán. Rút pháp khí hợp nhân vật đang chọn.
- Lý do tỷ lệ: đa số LT/đan/vàng duy trì nhịp quay, đỏ1% là hiếm; chaos0,1% thấp hơn10lần; Hồng Mông0,001% thấp hơnchaos100lần; Thái Sơ0,0001% thấp hơnr7mười lần. Không dùng cực hiếm làm điều kiện bắt buộc để đi tiếp. Mặt luân minh hoạ, xác suất theo bảng, không theo diện tích trang trí. Tất cả **tạm chờ đợt rà tổng**.

| Giải | Trọng số /1.000.000 | Xác suất |
|---|---:|---:|
|500.000 LT|350000|35%|
|1.000.000 LT|300000|30%|
|med3 ×3|38989|3,8989%|
|Trang bịr4|300000|30%|
|Trang bịr5|10000|1%|
|Trang bịr6|1000|0,1%|
|Trang bịr7|10|0,001%|
|Trang bịr8|1|0,0001%|

Pool động theo toàn danh mục active native +7món mới, đúngrank, vũ khí hợp nhân vật; các item cùng nhóm chia đều. Ví dụ Lăng Phong: r4=6món, r5=7,r6=8,r7=1,r8=2. r6 gồm Âm Dương Kiếm,2món vũ khí nguồn,Thái Hư Tiên Y,2giáp nguồn,Càn Khôn Tiên Giới,túi nguồn. Các nhân vật khác thay bằng dòng tương ứng.

### G. Cửa hàng và gate — không tự đổi5khu
- Catalog shop pháp khí/pháp y/ngọc cùng Hàng hôm nay đều chỉ <=r4 (fixture20 pháp khí,5 pháp y,4ngọc). Giá0/craft không tự thành nguồn mua đỏ. Trang bị mới craft=true/price0, chỉ nhận qua thưởng/loot.
- Nạp hiện bán vật liệu/bảo hộ/vé/LT/đan, KHÔNG có món trang bị đỏ/hỗn độn trực tiếp. Không đụng thanh toán/nạp; vật liệu đột phá có rank hiếm không được giả là trang bị. Ngoại trang là mỹ phẩm, giữ riêng theo chỉ thị giữ Ngũ Sắc. Ràng buộc “shop tối đa vàng” ở đây áp dụng TRANG BỊ/pháp bảo đeo, không xóa các hệ vật liệu đột phá hay mỹ phẩm cũ ngoài phạm vi.
- Gate runtime (đã tính override cuối file): Thất Tinh realm0,maxr3; Huyết Ảnh realm1,không min/max gear; HTĐ realm3,minr3; Cốc realm3,minr4; ks realm4,minr5 ở CẢ vũ khí và áo. Phí0/0,4tr/1tr/1,5tr/2,5tr. Thất Tinh capLuyện Khí, Huyết Ảnh capTrúc Cơ theo code; không nới cap.
- So với nguồn/đề xuất không có lý do đủ mạnh để đổi gate cũ. Lỗi vòng kín r5 trướcks được sửa bằng boss HTĐ/Cốc +đăng nhập; không hạ gate để né lỗi.

### H. XƯƠNG SỐNG gốc — nguyên tắc chủ game duyệt, số tạm
Cột dự kiến KHÔNG phải gate đang chạy. Các tầng hiện có là khu vực trong cùng bản đồ, không thêm cổng mới. Các khu dự kiến chưa có nội dung, chưa bán vé/chưa mở UI entry.

| Cảnh giới/giai đoạn | Khu/tầng | Điều kiện vào | Nhận ở giai đoạn | Cần cho mắt xích kế / đường kín |
|---|---|---|---|---|
|Phàm Nhân|Thất Tinh / dược viên–thần y cốc|0LT; gear<=r3|r0–3, linh thảo/đan Luyện Khí|Luyện Khí mở Huyết Ảnh không đòi tier cao; vàng mua shop sau khi đủ LT|
|Luyện Khí|Thất Tinh và Huyết Ảnh ngoài|Thất Tinh cap1; Huyết Ảnh0,4tr,realm1|r2–4; vật liệu Trúc Cơ lấy trước khi vượt cap Thất Tinh|Không đòi đỏ; dự trữ Thất Tinh Lộ/Giao Vương Nang trước đột phá|
|Trúc Cơ|Huyết Ảnh9vùng/dị tượng|0,4tr; cap2; gearkhôngmin|r3/4, vật liệu Kim Đan|Kim Đan+vũ khí/áor3 vào HTĐ; vàng từshop/loot đủ vào Cốc|
|Kim Đan|HTĐ Liệt Hoả/Huyền Băng; Cốc ngoại/nội|HTĐ1tr+r3;Cốc1,5tr+r4|vàng, đỏ hiếm2/3%;login7/14 chắc cặpđỏ|Nguyên Anh+cả2slotr5+2,5tr vào ks; không buộc quay|
|Nguyên Anh|ks chân/lưng/đỉnh|2,5tr+cặpđỏ;3boss|đỏ tốt hơn;chaos0,5/0,5/2%;rươngcũ|Hóa Thần dự kiếnHư KhôngT1 chỉ cầnr5,chaoskhuyến nghị; không buộc rollchaos|
|Hóa Thần|Hư Không Tiết ĐiểmT1 DỰ KIẾN|~4tr+cặpr5,chaoskhuyến nghị|r6; dự kiếnmảnh bảo đảm chọn1slotr6/10boss|TrướcT2 cho đủ2slotr6 qua20boss, không khóa bởi RNG|
|Luyện Hư|Hư Không Tiết ĐiểmT2 DỰ KIẾN|8tr+cặpr6|r6 ổn định,r7hiếm;vật liệuHợp Thể|Thiên UyênT1 yêu cầur6 thôi;không ép r7 cực hiếm|
|Hợp Thể|Thiên Uyên Biên ThànhT1 DỰ KIẾN|12tr+cặpr6|r7;dự kiếnmảnh chọnslotr7/25boss|50boss bảo đảm cặpr7 trướcT2|
|Độ Kiếp|Thiên Uyên Biên ThànhT2 DỰ KIẾN|18tr+cặpr7|r7,r8cực hiếm;vật liệuThiên Tiên|Vạn Mộc chỉ cầur7;không ép r8cực hiếm|
|Thiên Tiên|Vạn Mộc Linh LâmT1/T2 DỰ KIẾN|25tr+cặpr7;r8khuyến nghị|endgame r8;dự kiếnmảnhchọnslotr8/50boss|Không có cảnh giới thứ11 trong task;không dựng content|

Các pity/mảnh ở3khu dự kiến CHỈ là thiết kế cho khi dựng khu; KHÔNG thêm item/biến/cơ chế pity vào game ởv25. Quay được tiercao sớm là giải may mắn, không cần để vượt gate đang có. Nếu sau này đổi gate, phải giữ đường nhận đủ tier ở bướcN trước bướcN+1.

### I. Chuỗi đột phá — THIẾT KẾ, chờ bước sau triển khai
Giữ nguyên code đột phá hiện hành trong lần này. Bảng lấy LT/p/công thức runtime làm mốc đối chiếu; phân vùng/chứng vật/Đạo quả bên dưới là dự kiến bước sau, chưa thu/tiêu thêm gì từ save.
- Dự kiến chứng vật đã nhận diện tiêu1món khi đột phá, không dùng trang bị đang mặc. Chỉ1vàng giai đoạn sớm; đỏ từsauKim Đan. Phó bản giai đoạnN phải có nguồn bảo vật loạiđó, không chỉ có áo/vũ khí.
- Dự kiến Đạo quả tiêu1 ởcácđột phá từTrúc Cơ→Kim Đan; phó bản cùng giai đoạn có nhiệm vụ lặp bảo đảm1quả/5boss. Không phụ thuộc nhậnquả sau thành công mới cónguyênliệu trước thành công. Đây là thiết kế mới, KHÔNG thay DAOQUA buff hiện tại ởv25.
- Dự kiến nguồn theo công thức sẵn có, đổi vùng chứ không tự tạo tên nguyên liệu rồi coi đã triển khai. Nếu tên mô tả kế hoạch khác tên engine, ID/cột công thức là chuẩn.

| Đột phá | LT/p đối chiếu hiện hành | Công thức theoID hiện hành | Chứng vật/Đạo quả DỰ KIẾN | Vùng nguồn DỰ KIẾN | Nhịp LT và thời gian |
|---|---|---|---|---|---|
| Phàm Nhân → Luyện Khí | 3,000,000 LT; p hiện hành 85% | Luyện Khí linh dược (tcthao) ×2 → Luyện Khí đan | 0 món; Đạo quả 0 | Thất Tinh Môn: dược viên; vật liệu dự trữ từ boss và ban đêm | mô hình 0.262 tr/phút; LT kỳ vọng ~14 phút, chưa tính chờ nguyên liệu |
| Luyện Khí → Trúc Cơ | 6,000,000 LT; p hiện hành 70% | Thất Tinh Lộ (tt_lo) ×3; Giao Vương Độc Nang (gv_nang) ×2 → Trúc Cơ quả | vàng đã nhận diện ×1; Đạo quả 0 | Thất Tinh Môn khi còn Luyện Khí; dự trữ trước khi vượt cap | mô hình 0.342 tr/phút; LT kỳ vọng ~26 phút, chưa tính chờ nguyên liệu |
| Trúc Cơ → Kim Đan | 12,000,000 LT; p hiện hành 55.00000000000001% | Huyết Linh Chi (hlchi) ×3; Huyết Liễu Tâm (hl_tam) ×1; Âm Hồn Tinh Phách (ah_phach) ×1 → Kim Đan linh dịch | vàng đã nhận diện ×1; Đạo quả 1 | Huyết Ảnh Cấm Địa: boss và dị tượng | mô hình 0.342 tr/phút; LT kỳ vọng ~64 phút, chưa tính chờ nguyên liệu |
| Kim Đan → Nguyên Anh | 25,000,000 LT; p hiện hành 40% | Huyết Nguyệt Hoa (hn_hoa) ×3; Linh Bảo Tàn Phiến (lb_phien) ×3 → Nguyên Anh đan | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Huyền Thiên Điện / Lạc Ma Cốc: boss và dị tượng giai đoạn Kim Đan | mô hình 0.853 tr/phút; LT kỳ vọng ~74 phút, chưa tính chờ nguyên liệu |
| Nguyên Anh → Hóa Thần | 45,000,000 LT; p hiện hành 34% | Huyết Trì Tinh Tuỷ (ht_tuy) ×3; Hư Không Thạch (hk_thach) ×2 → Hóa Thần huyền đan | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Côn Khư Sơn: chân / lưng / đỉnh | mô hình 0.415 tr/phút; LT kỳ vọng ~319 phút, chưa tính chờ nguyên liệu |
| Hóa Thần → Luyện Hư | 70,000,000 LT; p hiện hành 28.000000000000004% | Linh Mạch Tinh (lm_tinh) ×5; Huyết Vũ Kết Tinh (hv_tinh) ×4 → Luyện Hư linh châu | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Hư Không Tiết Điểm T1 (dự kiến) | mô hình 0.8 tr/phút; LT kỳ vọng ~313 phút, chưa tính chờ nguyên liệu |
| Luyện Hư → Hợp Thể | 100,000,000 LT; p hiện hành 22% | Thụ Yêu Căn (ty_can) ×5; Đạo Vận Kết Tinh (dv_tinh) ×3 → Hợp Thể đạo thai | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Hư Không Tiết Điểm T2 (dự kiến) | mô hình 1.2 tr/phút; LT kỳ vọng ~379 phút, chưa tính chờ nguyên liệu |
| Hợp Thể → Độ Kiếp | 140,000,000 LT; p hiện hành 17% | Đan Lô Hoả Tinh (dl_tinh) ×3; Lôi Kích Mộc (lk_moc) ×2; Cửu U Hồn Sa (cu_sa) ×2 → Độ Kiếp lôi châu | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Thiên Uyên Biên Thành T1 (dự kiến) | mô hình 1.8 tr/phút; LT kỳ vọng ~458 phút, chưa tính chờ nguyên liệu |
| Độ Kiếp → Thiên Tiên | 200,000,000 LT; p hiện hành 12% | Thiên Môn Toái Ngọc (tm_ngoc) ×4; Tiên Hạc Linh Vũ (tv_vu) ×3 → Thiên Tiên ấn | đỏ đã nhận diện ×1 (bảo vật, không tiêu trang bị đang dùng); Đạo quả 1 | Thiên Uyên Biên Thành T2 (dự kiến) | mô hình 2.6 tr/phút; LT kỳ vọng ~642 phút, chưa tính chờ nguyên liệu |

**Chỗ đứt hiện hành cần bước kế tiếp sửa:** công thứcTrúc Cơ dùng vật liệuThất Tinh trong khi bản đồ capLuyện Khí: phải farm trước khi lênTrúc Cơ; không thể quay lại ởrealm cao. Nhiều nguyên liệu cao đang mô tả nguồn dị tượngHuyết Ảnh, nhưng capHuyết Ảnh=Trúc Cơ; không được coi tiến trình cao đã kín ởruntime. Thiết kế gắn vùng mới chuyển các nguyên liệu cao vềHTĐ/Cốc/ks và3slotdựkiến như bảng. V25 KHÔNG tự nới cap/đổiđộtphá; đây là gapđãchỉra chờbướcsau, không giấu đi.

### J. HP/dmg/mật độ và căn cứ farm
Snapshot engine seed1; realm0/1/3/3/4 theo giai đoạn. Dmg là thuộc tính rawenemy, chưa nhâncácmultiplier/giảmtrừ/đònđặcbiệt. Boss/biến thể có thể đổi theo seed; đây KHÔNG phải mọi seed đều có cùngboss. Mật độ là số đối tượng sinh ban đầu trong toànmap, không phải sốđịch đang kíchhoạt/màn hình.

| Khu | Realmfixture | Sốđịch;HP;dmgraw | Tổnggiá danhnghĩa món trongcontainer sinhsẵn |
|---|---|---|---|
| Thất Tinh Môn | Phàm Nhân | quái: 26; HP 32–416; dmg 9–29<br>tu sĩ: 2; HP 73–149; dmg 13–18<br>boss: 1; HP 1200–1200; dmg 26–26 | 17,477,500 LT / 115 món sinh sẵn |
| Huyết Ảnh Cấm Địa | Luyện Khí | quái: 27; HP 124–395; dmg 17–24<br>tu sĩ: 4; HP 143–179; dmg 19–19<br>boss: 1; HP 1560–1560; dmg 26–26 | 30,030,000 LT / 147 món sinh sẵn |
| Huyền Thiên Điện | Kim Đan | quái: 53; HP 46–311; dmg 8–24<br>tu sĩ: 6; HP 305–513; dmg 29–29<br>boss: 1; HP 2300–2300; dmg 34–34 | 30,322,500 LT / 192 món sinh sẵn |
| Lạc Ma Cốc | Kim Đan | quái: 30; HP 180–340; dmg 16–22<br>boss: 1; HP 3000–3000; dmg 30–30<br>tu sĩ: 4; HP 230–280; dmg 22–22 | 95,340,000 LT / 195 món sinh sẵn |
| Côn Khư Sơn | Nguyên Anh | boss: 3; HP 3600–6200; dmg 38–50<br>tu sĩ: 6; HP 370–420; dmg 28–28<br>quái: 114; HP 380–760; dmg 24–34 | 58,187,500 LT / 147 món sinh sẵn |

Mô hình THAM KHẢO, không phải farm người thật: giả sử lấy ra20% tổnggiá danhnghĩa, thànhcông75%, trừphívào, thời gian10/12/15/15/15phút. Thu ròngkỳvọng/trận≈2,62/4,10/3,55/12,80/6,23tr tương ứng0,262/0,342/0,237/0,853/0,415tr/phút. Không cộng lootbossmới, không lấy hếtmap vượtgiớihạntúi, chưa trừđan/sửachữa/giámđịnh; khônghứathu nhập thật. Bảngđộtphá chọn Cốc choKim Đan→Nguyên Anh, HuyếtẢnh choTrúc Cơ→Kim Đan. Thời gianLT kỳ vọng=LT/(rate×p), chỉphầnLT, chưa phải tổngthờigian xongnguyênliệu.

**Dấu hiệu cần rà tổng:** Cốc seed1giádanhnghĩa95,34tr cao hơnks58,1875tr dù gate thấp hơn; HTĐ tốcđộmôhình thấp hơnHuyếtẢnh vì phí/15phút. Không vội đổireward/quái để “làmđẹp bảng”. Nhịpfarmthực tếiPhone chưađo; cầntelemetrytựnguyện/phiêntestchủgame ởbướcsau. 3khu chưa dựng chỉ dự kiếnLT/phút0,8/1,2/1,8/2,6 theo cácgiaiđoạnsau;HP/dmg/mậtđộCHƯATHIẾTKẾ, khôngbịa làstatsđangchạy.


### K. Harness v25
- Cú pháp:22/22 script inline. Snapshot JSON:50/50, seed1–10 ×5khu giống v22 (grid, floor, enemy, container/loot, exit, trap, SECRET, KSD, CC). Cùng save và HQZ ban đầu. Lần thử bị lệch riêng Huyết Ảnh do fixture HQZ đã mutate khi đo thống kê; đã khôi phục cùng điều kiện và chạy lại đủ50, không đổi production để né test.
- Nguồn:7/7 entry match toàn bộ field literal; icon/sprite trang bị copy đúng biểu thức nguồn. Native75 entry không ghi đè.
- Boss200.000 roll/nhánh: HTĐ4039đỏ; Cốc6030đỏ; ks sub23898đỏ/989chaos; ks đỉnh23923đỏ/3933chaos. Hook tdBossDrop thật với RNG0,01 ra đỏ ởHTĐ/Cốc/ks, chaos chỉ đỉnh (2% so với0,5%). Không gộp loot legacy thành tỷ lệ mới.
- Wheel1.000.000 roll theo8 nhóm:350596 /299052 /38972 /300304 /10038 /1026 /12 /0. Không quan sát Thái Sơ trong mẫu không có nghĩa giải bị loại: test biên0,9999999 chọn đúng r8 và grant đúng. Tổng trọng số1.000.000;8 biên chọn đúng8giải. Trừ phí/hoànLT/cộng đồ đúng. WSEG/pity ngoại trang không sửa. Vé trang bị đỏ/hỗn độn hiếm cũ vẫn dùng pool catalog động nên có thể ra7 món bổ sung; không tạo vé tuần đỏ mới.
- Save cũ thiếu login25 chạy normalize không lỗi; chuỗi1/7/14/21 đúng; cùng ngày không cộng; bỏ ngày reset1; nhận7/14/21 đúng; nhận lặp bị chặn. Quà ngày7 theo dòng nhân vật, ngày14 đủ áođỏ.
- Đeo/đổi4cặp rs1+a8,rs2+a9,hdk+hdg,hds+hdg2 không bị quy đổi; gateks đạt; snapshotr5/r6 encode/decode đúng; popup độc lập giữ hotfixv24.
- Combat fixture: hdk100damage bổ sung40 xuyên500AP/500khiên; rs2 đánh địch30/100HP cho140%; hdg sống qua đòn chết, hồi35%HP, full420AP, inv2,5s, flag một lần. Các passive khác có adapter theo nguồn; không coi đây là test mọi hoạt ảnh trên iPhone.
- Bổ sung guard handler mua chính và danh mục túi: từ chối rank>4 cả khi UI tương lai đưa nhầm món lên shop; giữ nguyên mua vàng trở xuống.
- UI390px không tràn ngang;3nút nhận mốc; click tabPhápBảo/quay giả trừ3tr và trả giải; CSS chốt nút quay/tab/claim tối thiểu44px. Chat giữ36emoji/filter/4field/marker/footer v24. Không có fixture giới hạn ngày vì chủ game đã gỡ.
- Fixture cô lập network, cloud writer giả, tắtRAF/timer và canvas pixel giả. Không QA/login/chat/Firestore thật; không chứng nhậnFPS, Safari iOS hoặc rules máy chủ. Các kiểm sau deploy phải đối chiếu lại nguồn live.

### L. Checklist iPhone của chủ game
1. Gửi tin thường; nếu lỗi đọc nguyên code/message hiển thị. Task chưa xác nhận write thật trên iPhone.
2. Túi đầy: chọn dấu✓, nút Chèn luôn thấy kể cả khi bàn phím mở; Bỏ món giữ nháp; gửi rồi mở popup.
3. Farm boss HTĐ/Cốc:2/3% là hiếm, vài trận không rơi không chứng minh lỗi; phải nhặt và thoát.
4. Theo dõi mốc ngày HCM, nhận7/14 đủ cặp đỏ; thử gateks với NguyênAnh và2,5trLT.
5. Kiểm tabPhápBảo riêng, giá/giải NgũSắc không đổi; khoe đồđỏ/hỗnđộn và đọc chỉ số popup.

V25 giữ nguyên hotfix v24.1/TK26 và204 entry từ điển snapshot bất biến. Tin thường đã được chủ game xác nhận gửi thật ởv24; khoe đồ đã thu gọn, vẫn chờ xác nhận máy thật, không tự coi permission-denied đã hết.3slot phó bản mới chỉ ở bảng, không triển khai nội dung.


---

## PHỤ LỤC v26 — HƯ KHÔNG TIẾT ĐIỂM (10/12/2026)

### 1. Phạm vi và nguyên tắc tiến trình
- Dựng bí cảnh thứ tư, một tầng 60×60, theo chỉ thị chủ game: không dựng T2 Luyện Hư. Thiên Uyên Biên Thành và Vạn Mộc Linh Lâm chỉ giữ slot DỰ KIẾN. Không thêm cảnh giới/thang trang bị, không đổi cơ chế đột phá, không đổi balance năm bản đồ cũ.
- Nguyên tắc chuẩn từ v26: mỗi phó bản N phải cung cấp (a) nguyên liệu cho bước đột phá kế tiếp, (b) trang bị đủ cổng phó bản N+1. Phân biệt công thức runtime với thiết kế chứng vật nhận diện/Đạo quả ở v25: phần thiết kế đó chưa được triển khai, v26 không tự thu thêm chứng vật hay Đạo quả.
- Mọi con số tự chọn dưới đây là **phân bố tạm chờ đợt rà tổng**; không cam kết tốc độ farm người thật hoặc tự sửa nguồn cũ để làm đẹp bảng.
- Không đụng Firestore/rules/Console, thanh toán, thư mục game/, domain khác, auth/remember trang chủ, wheel/Ngũ Sắc Thiên Y, thành tựu 7/14/21, shop trần r4, logic chat v25. Save chỉ thêm hk26={bosses,claimed}, thiếu trường tự hiểu 0.

### 2. Nguồn đối chiếu nguyên văn và chuyển thể
Nguồn: https://github.com/wiisaymem/pham-nhan-tu-tien/blob/cdc3f0ec55a50ad26f4d7c11ac4f3afbd58a55b5/index.html (Git blob dữ liệu: 51be0d31e24b9bfaab611003fd0869a46dc4d146) ; object dt.hk và Au/Qc/Ou/Iu/ju/Bu cùng xử lý generic boss6. Lấy Git tree/blob base64; không lấy sprite/ảnh/hiệu ứng từ repo nguồn.

Nguyên văn dt.hk.desc:
> Nút không gian nơi Nhân Giới chạm vào thượng giới, bị vây giữa hư không vô tận. Phong bạo không gian quét qua theo từng đợt: đứng ngoài Định Không Trụ sẽ bị xé thân. Khe nứt không gian đóng mở thất thường, bước vào là bị cuốn sang nơi khác. Hư không thú thoắt ẩn thoắt hiện, lách ra sau lưng con mồi. Hư Không Thú Vương canh giữ tiết điểm giữa bản đồ, ba hộ vệ canh ba góc: phải hạ cả 4 boss thì truyền tống mới mở. Cần Hoá Thần, pháp khí và pháp y Thiên phẩm (đỏ) trở lên. 15 phút.

| Chi tiết nguồn | v26 chuyển thể |
|---|---|
| dt.hk: fee=4000000,time=900,boost=1.3,dmgMul=1.55,bots=6 | Giữ các mốc này. REALMS Hóa Thần thực tế index5, kiểm tra cả pháp khí/pháp y r5+, không chỉ một ô. Không giảm phí HK bằng VIP; đan/bảo hộ/phúc lành chọn thêm tính riêng theo engine. |
| Một mặt bằng, Thú Vương giữa và ba hộ vệ ba góc | Một tầng 60×60; bốn boss đúng tên; hạ cả bốn mới mở duy nhất đàn truyền tống. Không đưa T2 trong bảng v25 thành nội dung. |
| Hư Không Thú Vương; Hư Ảnh Ma Quân; Tinh Hà Cự Thú; Liệt Không Yêu Hoàng | Giữ nguyên tên và vai trò. Không thêm Trấn Ma quan/elite vì nguồn HK không có. |
| Hư không thú xuất hiện sau lưng, nguồn còn có quái thường/6 tu sĩ | 8 thú,56 hộ vệ thường,6 tu sĩ nội bộ,4 boss =74 địch ban đầu; tu sĩ dùng tên/lớp engine có sẵn, không giả là NPC mới từ nguồn. |
| Iu: t/z/b/s | Hư Không Trảm / Không Gian Phong Toả / Thuấn Không / Triệu Hư Thú. Thú Vương tzb; Ma Quân tb; Cự Thú zs; Yêu Hoàng tz. Boss đổi nhịp dưới50%HP. |
| Generic boss6: Hư Không Chấn Thiên, Hư Ảnh Xung Kích | Chuyển thành hai chiêu riêng Thú Vương, có báo trước, không chạy chồng bộ chiêu generic cũ. |
| Au:7 Định Không Trụ,7 khe nứt | Giữ số lượng. Trụ cố định để bảo đảm chạy kịp; khe ngẫu nhiên seed, tránh điểm vào và vị trí đặc biệt. Đường trống, không nhà/đá chặn; không thêm secret gate. |
| Ou: bão đầu75s,báo7s,bão9s,nhịp95s; sau675s nhịp55s; mất8/12HP mỗi giây | Giữ các mốc, khoảng nghỉ tính từ hết đợt để không dồn bão khi frame chậm. Trụ bán kính ellipse90 (trục y chia1.3), Bách Pháp Ma Khải giảm nửa như nguồn. Bão dừng cùng pause/mất mạng. |
| Mô tả dt nói bị cuốn nơi khác, nhưng code Ou giết tức thì khi vào tâm khe24px, trừ lúc dash | Ghi rõ khác nguồn: chọn chuyển vị không gian, KHÔNG chết tức thì trên điện thoại. Báo2s, mở7–13s, đóng3–7s; hút trong120px, tối đa150px/s; chạm tâm chuyển về trụ, mất8%HP tối đa nhưng không xuống dưới1, hồi3s, dash tránh. Đây là tự cân, không tuyên bố code nguồn vốn an toàn. |
| ju: đủ4 boss mới thoát, rương Thú Vương | Rương chỉ mở sau Thú Vương chết; đồ chỉ thành tài sản khi nhặt rồi thoát đàn đủ thời gian5s. Hết giờ/chết không cộng tiến độ, không tự phát quà ngoài túi. |
| Nguồn có hư không thạch/tinh thần sa/hạch/liệt phiến/chi tâm | Thêm5 bảo vật ITEMS, không phải trang bị: hkthach r4 900000; tinhsa r4 860000; hkthd r5 5600000; kgla r5 5400000; tdtam r6 40000000. Giữ tên/giá/rank nguồn. hkthach khác hk_thach nguyên liệu đột phá10tr; không nhập nhằng hai ID. |
| Nguồn có cơ duyên/đồ hiếm, bảng v25 dự kiến chọn r6 mỗi10boss | Thực thi cơ duyên chọn pháp khí/pháp y r6 mỗi10 boss đã THOÁT thành công; dùng gear native, không tạo tầng đồ mới. |

Sprite chỉ nội bộ: guard/tiger/boss3/boss2/boss5 (fallback sẵn có), theme ma nội bộ đổi nền tím; hiệu ứng vòng/cảnh báo vẽ canvas. Icon năm bảo vật alias kshn/mkth/tmquan/lkchau/mtha nội bộ, không sao chép hình nguồn.

### 3. Cổng, bố trí, quái và số tự cân
- Hóa Thần5+, pháp khí r5+, pháp y r5+,4.000.000LT;900giây. Validate trước sinh và trừ phí; map lỗi/điểm vào không hợp lệ không mất phí. Vào lại trận còn trong RAM dùng wrapper v20, không sinh/trừ lần hai dù tiền đã0. Không hứa resume sau iOS giết hẳn tiến trình: v20 chỉ giữ trận khi RAM còn; save người chơi vẫn theo hệ cũ.
- Tile48; vào (7.5,52.5); boss giữa(30.5,28.5), ba góc(9.5,10.5),(49.5,10.5),(49.5,49.5). Đàn dưới node170px sau4boss. Kiểm reachability trước thu phí.
- 7 trụ tại tâm tile (18.5,8.5),(40.5,8.5),(8.5,30.5),(22.5,40.5),(49.5,30.5),(16.5,53.5),(45.5,53.5). Bố trí tự chọn vì thử sinh ngẫu nhiên có seed cần12.8s, vượt7s báo bão; bản cuối xa trụ nhất927px ~4.9s tại190px/s. Không có vật cản kín gây kẹt lối.
- Hộ vệ56×620HP,30dmg,96speed; thú8×850HP,36dmg,128speed. Sáu tu sĩ520HP,150AP,32dmg; dùng lớp/gear AI engine. So ks123địch, HK74địch: giảm mật độ để chừa thời gian bốn boss và né bão, không copy hpMul1.6 nguồn nhân lần nữa.

| Boss | HP / AP / dmg cơ sở / speed | Chiêu và lý do |
|---|---|---|
| Hư Không Thú Vương |8000 /280 /56 /128| tzb, Chấn Thiên, Xung Kích; mốc cao hơn ks Ma Tổ phân thân6200HP/240AP/**50dmg**, KHÔNG phải240dmg. HP+29%,AP+16.7%,dmg+12%. |
| Hư Ảnh Ma Quân |5400 /240 /46 /126| tb, nhanh/gây áp sát; ít HP hơn vua để đủ thời gian. |
| Tinh Hà Cự Thú |5200 /220 /45 /108| zs, vùng khoá + triệu thú; chậm bù quái phụ. |
| Liệt Không Yêu Hoàng |5700 /250 /48 /118| tz, đạn/vùng ép góc. |

Các HP/AP/dmg/mật độ/vị trí trên tự cân cho giai đoạn Hóa Thần, không phải số gốc nguồn; **phân bố tạm chờ đợt rà tổng**. Nguồn vua3900HP/34dmg, hộ vệ2900/2800/3100HP và35/33/36dmg không bê nguyên vào tiến trình mới.
- Tất cả boss melee reach80,wind0.75s,cd2.1s; dmgMul1.55: vua86.8dmg raw trước giáp so ks75; hộ vệ46.5,thú55.8. Đòn thường vẫn engine.
- Trảm báo0.75s,10/14 đạn theo phase,speed340,life1.5; công thức21×TB×PVP×BOTM=40.95 raw ở fixture. Hồi6.5/5s.
- Phong Toả báo thi triển0.75s rồi3/4vùng,r64,báo1.1s,14×TB=27.3raw; hồi8/6s.
- Thuấn Không báo0.8/0.6s,điểm quanh người90×72,nghỉ chém0.55s sau chuyển,hồi12/9s. Không nhảy vào tường.
- Triệu thú mỗi22s,phase vua có một đợt; cap4thú triệu,420HP/28dmg; không phát thêm gear boss. Cap tự chọn tránh quá tải mobile.
- Chấn Thiên báo0.75s,đánh gần155px,32×TB=62.4raw,hồi9/7s. Xung Kích khoá hướng0.8s,440px/s trong0.35s,34×TB=66.3raw,mỗi lao một hit,hồi10/8s. Các cảnh báo thêm là tự cân cho điều khiển cảm ứng.

### 4. Logic loot — phân biệt trang bị, bảo vật, vật liệu
Mọi tỷ lệ tự cân mới là **phân bố tạm chờ đợt rà tổng**. Các nhánh nói độc lập có thể cùng trúng; tỷ lệ một slot không phải tỷ lệ cả rương. Chưa nhặt/thoát thì chưa nhận.

**Rơi thêm từ từng boss (ngoài loot xác cơ bản5–6slot):**
- Mỗi boss16% một trang bị đỏ r5, pool GEAR25_RED: hlw5,s25_rs1,s25_rs2,a8,a9,td_clgiap; wConv chuyển dòng vũ khí theo lớp như engine.
- Vua8%, mỗi hộ vệ3% một trang bị hỗn độn r6, pool GEAR25_CHAOS: s25_hdk,s25_hds,s25_hdg,s25_hdg2,s25_hdt. Đây là TRANG BỊ, không nhầm chi tâm r6 bảo vật.
- Mỗi boss độc lập15% lm_tinh và15% hv_tinh (hai roll riêng).
- Mỗi hộ vệ thêm50% một hkthd/kgla chia đều theo nguồn; vua không có nhánh phụ này.
- Toàn bộ4boss: xác suất có ít nhất1 trang bị đỏ =1−0.84^4=50.212864%; có ít nhất1 trang bị r6=1−0.92×0.97^3=16.034084%. Không phải bảo đảm đủ cả vũ khí/áo.

**36 rương/tủ/két thường,4slot mỗi cái**: hk26Loot với q=1.2×1.7×balLuck. Không pet/luck thêm thì mỗi slot: bảo vật r6 0.102%, bảo vật đỏ1.224%, vàng10.2%,ngọc0.816%; còn lại bảng thường r<4, trọng số tier như engine. Pool r6=SHINY+tdtam; đỏ=REDS+hkthd/kgla; vàng=GOLDS+hkthach/tinhsa. Pet toad nhân1.1 riêng nhánh r6/đỏ; ngọc giữ nhánh cuối; không sửa bảng loot toàn cục. Đan/hộ giáp thấp tự nâng med3/arm3 theo giai đoạn. Mỗi container thêm roll độc lập3% đỏ (nửa cặpHK,nửaREDS),10% vàng (60%cặpHK,40%GOLDS).
- Loot xác dùng q=2×1.7×balLuck: cơ bản mỗi slot r6 0.17%,đỏ2.04%,vàng17%,ngọc1.36% ở baseline. Các tỷ lệ này là BẢO VẬT; trang bị boss16/8/3% nằm nhánh riêng bên trên.

**Rương phong ấn Thú Vương**:6slot thường + một prize + một bảo vật đỏHK chắc chắn + **1 lm_tinh +1 hv_tinh chắc chắn**; thêm độc lập25% một món chaos/pangu/jdie và35%tdtam theo nguồn. Prize gốc Bu:5%tdtam,8%SHINY,53%nhóm đỏ,34%nhóm vàng; khi đưa vào rương vua, prize chọn tdtam được đổi thành đỏHK đúng source executable, để nhánh35%chi tâm không bị mô tả sai thành40%. Slot cơ bản vẫn có thể trúng chi tâm:35% chỉ là NHÁNH RIÊNG, không phải tổng xác suất cả rương có chi tâm. Các món chaos/pangu/jdie là bảo vật, không tính vào8%gear r6.

**Cơ duyên bảo đảm**: chỉ boss trong lượt thoát thành công mới cộng. Mỗi10boss chọn một lần: pháp khí r6 dòng nhân vật hoặc Thái Hư Tiên Y td_thaihu r6. Sau3lượt đủ12boss có lượt chọn đầu;5lượt=20boss đủ chọn hai ô. Không tiêu LT, không RNG, không tạo vật phẩm mảnh giả; claimed ngăn nhận lặp. UI44px, wrap390px.

**Nguyên liệu đột phá và chuỗi kín:**
1. Farm4boss, mở rương, NHẶT lm_tinh/hv_tinh, đủ chỗ túi; giữ lại không bán.
2. Thoát đàn thành công mới giữ đồ/cộng cơ duyên. Rương1+boss4×15% => kỳ vọng1.6 mỗi loại/lượt đầy đủ. Tối đa5lượt thành công và thu đủ rương có5LM+5HV, đủ công thức5LM+4HV cho MỘT lần chế **Luyện Hư linh châu (htchau)**. Không phải Hóa Thần châu; ID htchau dễ gây nhầm tên.
3. Engine REALMS[6]: Luyện Hư,70trLT,htchau,p0.28. Không sửa công thức/mini-game/xác suất/LT; đủ nguyên liệu một lần không bảo đảm đột phá thành công. Chứng vật nhận diện/Đạo quả mới ở bảng v25 vẫn CHỈ thiết kế.
4. Cùng5lượt đã có20boss thoát => chọn đủ pháp khí/pháp y r6 cho **điều kiện GEAR** Thiên UyênT1 dự kiến. Chưa có content/cổng Thiên Uyên; còn phải đạt Hợp Thể index7 và12tr theo kế hoạch. Hóa→Luyện đã có nguồn đúng vùng; Luyện→Hợp Thể cần vật liệu/phân vùng sau, không tuyên bố toàn bộ tiến trình tương lai đã chạy kín.

### 5. Bảng xương sống cập nhật (thay trạng thái thiết kế, không ghi đè phụ lục v25)
| Cảnh giới | Khu / trạng thái v26 | Cổng | Cung cho bước sau |
|---|---|---|---|
|Phàm Nhân0|Thất Tinh,giữ nguyên|0LT,gear≤r3|linh thảo/đan Luyện Khí|
|Luyện Khí1|Thất Tinh/Huyết Ảnh,giữ nguyên|capThấtTinh1;HuyếtẢnh0.4tr|vật liệuTrúcCơ phải dự trữ trước cap|
|Trúc Cơ2|HuyếtẢnh,giữ nguyên|0.4tr,cap2|KimĐan;đồr3/vàng tới HTĐ/Cốc|
|Kim Đan3|HTĐ/Cốc,giữ nguyên|1tr+r3 /1.5tr+r4|đỏ2%/3%boss,login7/14 bổ sung|
|Nguyên Anh4|ks,giữ nguyên|2.5tr+cặpr5|đỏ12%/boss;gear6 0.5/0.5/2%;không đổi|
|Hóa Thần5|**Hư Không MỘT TẦNG ĐÃ DỰNG**|4tr+cặpr5,900s|gear6 8%vua/3%hộvệ,cơduyên10boss/slot;LM/HV choLuyệnHư|
|Luyện Hư6|Hư KhôngT2 **DỰ KIẾN,KHÔNG TRIỂN KHAI**|slot8tr+cặpr6,không mở cổng|slotr6/r7hiếm,vật liệuHợpThể còn chờphân vùng|
|Hợp Thể7|Thiên UyênT1 **DỰ KIẾN**|12tr+cặpr6|slotr7/chọn1slot25boss,không content|
|Độ Kiếp8|Thiên UyênT2 **DỰ KIẾN**|18tr+cặpr7|slotr7/r8hiếm,vật liệuThiênTiên,không content|
|Thiên Tiên9|Vạn MộcT1/T2 **DỰ KIẾN**|25tr+cặpr7,r8khuyếnnghị|slotendgame/chọnr8mỗi50boss,không content|

### 6. KIỂM TRA HỢP LÝ
**6.1 Chuỗi khép kín — ĐẠT cho phần v26, CÒN GAP lịch sử/tương lai được nêu rõ**
- Cổng HK đòi cặpđỏ có đường trước: ks12%/boss,HTĐ2%,Cốc3%; thành tựu7ngày pháp khí đỏ/14ngày áo đỏ,craftáo đỏ; vòngquay1%đỏ/0.1%gear6 chỉ nguồn phụ, không bắt buộc. Không khóa cổng bằng jackpot r6.
- Hóa→Luyện: nguồnLM/HV vùng phù hợp đã bổ sung HK, bảo đảm một bộ5/4 sau≤5lượt THÀNH CÔNG có nhặt/giữ. Đồr6 đủ cổng tương lai có chọn haiô sau20boss; không nhầm r6bảo vật với r6gear.
- T2 không dựng theo chỉ thị; Luyện→HợpThể chưa phân vùng thực tế, vì vậy chỉ khép kín nguyên liệu bướcHóa→Luyện và điều kiệnGEAR ThiênUyên, không nói đã mở đượcThiênUyên hiện nay.

**6.2 Cân bằng, thời lượng — ĐẠT trong mô hình có điều kiện; chờ test iPhone thực**
- Đo actual engine đòn thường60s,4nhânvật,r5/r6,realm5,khôngQ/R,khôngpet/extra,dummyguardAP0,bấtđộng,seed26026; P bất tử chỉ để đoDPS, không dùng kết quả đó khẳng định sinh tồn. DPS r5/r6: HànLập92.67/99.07;LôiVân103.57/109.54;Uyển175.03/185.35;HọaĐiệp120.85/130.46.
- Lấy yếu nhất r5=92.67,60%thời gian đánh (40%né/chạy): tổngboss24300HP+990AP+12hộvệ/4thú10840HP =36130 /55.602 ≈650s. Cộng75sdi chuyển,45snhặt,40svòngtrụ ≈810/900s,đệm90s. r6yếunhất99.07 cho≈768s. Đây là một lộ trình, KHÔNG quét sạch64quái,không bảo đảm người chơi kỹ năng thấp; nhặt20%giátrị là giả định kinh tế riêng.
- Vòng4boss~7334px,đườngthẳng~39s tại190px/s;75sđã chừa vòngné. R5a8 cònAP250,block75%×hệsốtier0.85=63.75%: hitvua86.8 còn~31.465HP khi cònhộthể;hếtAP chịuđầy,máu185 không thể đứngăn3hit. Cần né telegraph/đan, không thiết kế vôđịch.
- Trụ cố định xa nhất927px/190≈4.9s<7s cảnhbáo. Đã loại bảnngẫu nhiên cóđường12.8s. Bão8/12HPs vẫn nguyhiểm nếu bỏtrụ; pause không làm bão chạybù hàngloạt.

**6.3 Loot/economy — ĐẠT theo mô hình, phân bố tạm chờ đợt rà tổng**
- Gear6 HK≥1/4boss16.03%,ks≈2.98%/3boss;đỏHK50.21%vsks31.85%. HK nguồnchaostốthơn,highergate/fee/bốnđịchmạnh;ksvẫnnguồnđỏvàđườngtrướccổng,không bịxoá/nerf.
- Tổnggiádanhnghĩa container seed1–10 TRỪLM/HV: trungbình75.7125tr,min39.04tr,max120.8tr;158–162slot gồmquàphụ. Môphỏng100000xác mỗi4boss, giáloot xác không tínhLM/HV:5.63349635+6.77806305+6.76404635+6.7607653=25.93637105tr. Tổngmốc101.64887105tr, không có nghĩa nhặt được hết hay LT tự tăng.
- Cùng cáchmôhìnhv25:giữ/bán20%giátrị,thànhcông75%,phí4tr,trận15phút => (101.64887105×0.2×0.75−4)/15≈0.7498trLT/phút;13.5phút≈0.8331tr/phút, sátmốcHóaThần0.8tr/phútđãduyệt. Recipegiữkhôngbán,tỷlệrollcơduyênkhôngtínhLT. Chưa trừđan/sửa/giámđịnh/phụphí,không bảođảm mứcnhặt20%mọilượt. So mốcksv25~0.415tr/phút chỉthamkhảo vìbảngcũkhôngcộnglootbossmới.
- LT70tr/p28%tươngứngkhoảng333phútLT-only ở0.75tr/phút hoặc300phút ở0.833tr;v25dựkiến313. Không phải tổngthờigiangồmchờđồ/mini-game/thấtbại.
- 36rương×4slot thayvì mậtđộđịchks123 giúpfarm/chọnđồ trong900s; sốrương/slot/bossbonuslàtựcânchovùngcao, không sửa5khu.

**6.4 Rà nhanh vùng cũ — LIỆT KÊ, KHÔNG SỬA v26**
| Bước / nguồn runtime đã đối chiếu | Kết luận / đề xuất rà tổng |
|---|---|
|Phàm→Luyện:thảoThấtTinh|Cóvùngphùhợp;giữnguyên.|
|Luyện→Trúc:tt_lo3 banđêmThấtTinh28%quái,gv_nang2bossĐộcGiao1–2|Cónguồntrướccap;phảidựtrữtrướckhilênTrúc. Khôngthểquaylạirealm2.|
|Trúc→Kim:hlchi3,hl_tam1MẫuThụ,ah_phach1 từ5hồntinhdịtượng|HuyếtẢnhcap2phùhợp;giữnguyên.|
|Kim→Nguyên:hn_hoa3 từHuyếtNguyệt30%,lb_phien3LinhBảoHộPháp1–2|NguồnHuyếtẢnhcap2khôngkhớprealm3;HTĐ/Cốcchưacóphânphốimớiđảmnhận. CHƯAĐẠT,đềxuấtchuyển/đặtnguồnHTĐ/Cốcđợtràtổng.|
|Nguyên→Hóa:ht_tuy3HuyếtTrì1–2,hk_thach2giámđịnhđỏ+thật30%|Giámđịnhcóđường;HuyếtTrìởvùngcap2lệchgiaiđoạn,kschưathựcphânphốimaterialtheobảng. CHƯAĐẠT,đềxuấtkscunght_tuy.|
|Hóa→Luyện:lm_tinh5LinhĐiềnhằngngày,hv_tinh4HuyếtVũ30%|LMngoàiphóbản,hvởcap2lệch. v26ĐÃBỔSUNGnguồnHKcảhai;khôngxoánguồncũ.|
|Luyện→Hợp:ty_can5HuyếtLiễuThụYêuelite60%/thủlĩnh2,dv_tinh3mini-game75%/92%|Tyởvùngthấp,ĐạoVậnngoàiphóbản;CHƯAĐẠTphânvùng. T2dựkiếnkhôngdựng;đềxuấtlượtsauquyếtđịnhvùng.|
|Hợp→Độ:dl_tinh3luyệnđanCực,lk_moc2MẫuThụrealm≥7,cu_sa2ÂmHồnrealm≥7|Haiđiềukiệnrealmcaobịcapvùngthấpchặn;CHƯAĐẠT. SlotThiênUyênT1tươnglai,khôngsửacap.|
|Độ→Thiên:tm_ngoc4MẫuThụ/LinhBảorealm≥8,tv_vu3mini-game≥90%realm≥8|NgọcbịcapHuyếtẢnhchặn,LinhVũngoàiphóbản;CHƯAĐẠT. SlotThiênUyênT2/VạnMộccầnràsau.|

HuyếtTếĐàn có nguồn nguyênliệu côngthức kế nhưng capHuyếtẢnh=TrúcCơ: không dùng nó để kết luận các realm cao đã kín. Các gaplịchsửkhôngtựývábalancev26,đúngphạmvi; vìvậy không tuyênbố toàngameđãđạtnguyêntắcv26.

### 7. Harness và giới hạn xác minh
1. Snapshot50/50:seed1–10×ThấtTinh,HuyếtẢnh,HTĐ,Cốc,ks JSONgrid/floor/enemy/container/loot/exit/trap/SECRET/KSD/CC/G_BOSS giốngv25. Fixture cùngsave/HQZbanđầu,sortổnđịnhchoriêngcomparatorrandom. HK10/10seed sinh lặp ổn định gồmHKD,trụ/khe/boss,cùng74địch/37container,reachabilityđạt. KhôngđổiPRNGproduction.
2. Chat:209/209snapshot(204cũ+5bảovật)TK26encode/decode;204cũgiốngv25,TK23cũđọclạiđúng,36emoji,lọctừCW22_BLOCKEDrõ/néodấuchặnvàcụmtừlànhchoqua. WriterGIẢ60tin(50thường+10khoe),khôngdailycap;payloadname/realm/t/text,permission-deniedgiữnháp/nhảsending. KHÔNG gửiFirestore/chatthật.
3. Gatefixture:realm4,thiếuphápkhír5,thiếuphápy r5,tiền3999999đềuchặn,phí0/persist0. Đủ5/6/9vàođúng;20tr→16tr,900s,persist1. ResumeGgiữcùngtrận,tiền0khôngtrừlần2. Lỗisinhmapkhôngtrừphí. KhôngtạoQAaccount.
4. Loot100000rollMỖIboss:Vuađỏ16102/chaos8168/LM15096/HV15077;MaQuân15893/3046/15020/15076;CựThú15951/2977/15236/15169;YêuHoàng15991/2964/15040/15182. Nhánh50%đỏphụhộvệ50081/50156/49930. Nhánhking100000:chaos25041,tdtam35059;containerbonus100000:đỏ2996/vàng9909;prize100000:tdtam5037/SHINY7934/đỏ53095/vàng33934. Sai sốphùhợplấymẫu,khôngsửaxácsuấtđểkhớpsố. Thêm100000lootxácmỗibosschomôhìnhgiá.
5. Boss/cơchế:Trảm10/14đạn,cảnhbáođúng;PhongToả3vùng/1.1s;blinkchỉsau0.8s,wind0.55;triệuthú;ChấnThiên62.4,XungKích66.3raw. Bão7s báo,trụ0mấtmáu,ngoài8/12HPs;rift8%HP/cd3;thúblinkwind0.45. Pause3600updategiữG/P/HKD/enemy/container/trapnguyên. Hạbossmởđàn0/0/0/1;gọiwinngoàiđànchặn;đứngđàn5snhậnLM/HVvà4progress;chết0progress.20bosschọnđủw/a,khôngnhậnlần3.
6. Mobilefixture390×844và390×476(giảlậpviewportkhicóbànphím,KHÔNGphảiiOSkeyboardthật):khôngtrànngang(scrollWidth390),cổng/HUD/popuptrongkhung;popupchi tâm390×398.75ởviewport476. Touchmodecủaengine,loot46×46,bag46,attack88,dash58. RiêngHKbỏscale60%nútTìmđểđạt46px;khôngđổiHUDkhu cũ. Fixtureảnhgiảdùngchosnapshotkhôngđánhgiáchấtlượngsprite;fixtureảnhnative40update/draw+20drawởviewportnhỏkhônglỗi,khôngđăngnhập/kếtnốicloud. Chụpảnhbrowserbịbộmaskriêngtưtừchối,nênkhônggiảlànhìnảnhSafari.
7. Cúpháp22/22scriptinlinegamevà2/2rootbằngnew Functiontrướcmỗicommit;đọclạitoàneditorquaUIcopykhớpnộidung(normalizeCRLFcủaGitHub),khôngRESTPOST.
8. BootPages/byteverificationđượcbáocáoriêngsaudeploy;phụlụcnàykhôngtuyênbốkếtquảPageschưaxảyra. TrìnhduyệtfixturekhôngthayđượctestSafari/iPhone,standaloneOSkillhayphiênđăngnhậpthậtdobriefforbid.

### 8. Quy trình và checklist chủ game
Chỉcommitbảnhoànchỉnhsauhồiquy;thứtựgame→phụlụcnày→hrefrootv26. Mỗilầnrefetchtree main/kiểmtracúpháp;khôngWIP,khôngPOSTGitDataAPI. RootdiffchỉhrefVàoGame,auth/remembergiữnguyên. Đối chiếuPagesvớiblobcommittừngbytevàlinkv26báocáoriêng.
TestiPhone:reloadtrangchủ→VàoGamev26→kiểmcổngHóaThần/cặpđỏ/4tr→farmquái→nébão/trụ/khe→đủ4boss→nhặtLM/HV/rương→thoátđàn→xemtiếnđộ/cơduyên→khoebảovậtmới. Thửẩn/hiệnappkhiRAMcònkhôngmấtphílần2;OSgiếthẳnappvẫngiớihạnresumecũ,khônghứukhôiphụctrận.


## Phụ lục v27 — Thiên Uyên Biên Thành (10/12/2026)

### Phạm vi và quyết định đã duyệt
Game commit: 1f6e5ae1c9a01e05c0b6f766479674412783a838. Một tầng Thiên Uyên, trạm Luyện Hư (REALMS[6]); không dựng Vạn Mộc. Hư Không chỉ một tầng Hoá Thần, không dựng T2 Luyện Hư. Quy hoạch v25 hai tầng Thiên Uyên realm 7/8 được thay bằng một tầng realm 6 theo quyết định mới; không đổi sáu khu cũ. Mọi số tự cân dưới đây là **phân bố tạm chờ đợt rà tổng**.

### Đối chiếu nguồn → game
Nguồn đọc trực tiếp blob 51be0d31e24b9bfaab611003fd0869a46dc4d146 của wiisaymem/pham-nhan-tu-tien/index.html: object **dt.tu**, không phải dt.ty; phần mở rộng _zu0=zu. Nguồn https://github.com/wiisaymem/pham-nhan-tu-tien/blob/main/index.html .
- Nguồn một khu, 900 giây, ba boss Dị Tộc Thống Lĩnh / Dị Tộc Huyết Vệ / Dị Tộc Đại Tế Ti; diệt đủ ba mở cổng. Game giữ tên, một tầng 60×60, ba boss và cổng sau ba boss; phải đứng tại đàn thoát đủ thời gian mới nhận đồ.
- Nguồn boss dùng boss2/boss3/boss1, 7200 HP, 46 dmg, tốc độ 138. Game dùng sprite engine nội bộ tương ứng, không lấy ảnh hay sprite nguồn. Tự cân mỗi boss 9000 HP / 300 AP / 60 dmg / tốc độ128, wind .75, cd2.1, reach80, sight560; hệ số dmg khu1.65, đòn thường thô99. Cao hơn Hư Không 8000/280/56 và Ma Tổ6200/240/50. Ba boss tổng27000HP+900AP, không phải một boss9000 cho cả lượt.
- Nguồn dịch chuyển khi mục tiêu xa230 trong5s (cuồng nộ3.5s), báo .9/.7s, cd18/14s, giới hạn900. Game giữ cơ chế và số này bằng blink/FX sẵn có.
- Nguồn Dị Tộc Tiễn3/5 viên, tốc430, spread.13, cd10/8. Game giữ số viên/tốc/cd, thêm báo hướng .8s để né trên điện thoại; sát thương cơ sở24 thay17 nguồn, nhân hệ số hiện hành. Báo đòn dùng lớp hiệu ứng boss có sẵn.
- Nguồn lá chắn khi nhận7hit/2.5s, 5%HP,2s,cd20: giữ; ở HP9000 là450 khiên. Hộ Pháp hỗ trợ bán kính460,8s,dmg×1.3,tốc×1.2,cd×.8,cd10; Dược Sư chữa mục tiêu dưới70%, hồi25%HP,cd8: giữ cơ chế. Ba nhóm Tiên phong/Hộ Pháp/Dược Sư dùng hệ cult/native có sẵn.
- Nguồn phí5tr, hpMul1.6/dmgMul1.55/boost1.35,bots9,lgw1 và điều kiện thế giới/phi thăng không sao chép nguyên xi: đổi sang cổng tiến trình native đã duyệt dưới đây, chơi raid hiện hữu, không bắt phòng nhiều người, không thêm Firestore. Không nhập catalog bảo vật nguồn mới.
- Tự cân 60 lính thường780HP/36dmg;12 tinh anh1100HP/42dmg;9 quân cult720HP/180AP/36dmg;3boss =84 địch. Tinh anh là bố trí v27, không gán tên nguồn không có.36 hòm thường×5 ô và3 hòm boss×(6 ô thường+3 vật liệu bảo đảm)=207 ô. Thành trung tâm dùng nền/tường/đường native; bốn cổng thành thông, không dùng asset ngoài.

### Cổng và bảng xương sống cập nhật
| Khu | Cảnh giới/điều kiện | Phí và thời lượng | Đầu ra tiến trình |
|---|---|---|---|
| Thất Tinh Môn, Huyết Ảnh Cấm Địa, HTĐ, Lạc Ma Cốc, Côn Khư Sơn | Giữ nguyên bảng v25 và code trước v27 | Không đổi | Không đổi |
| Hư Không Tiết Điểm | Hoá Thần, một tầng thực tế v26; không có T2 Luyện Hư | 4tr,900s; giữ nguyên | r6 cũ và cơ duyên10boss giữ nguyên |
| Thiên Uyên Biên Thành — THỰC TẾ v27 | Luyện Hư index6 trở lên, **cả pháp khí và pháp y r6 trở lên** | **8tr LT**,900s,1 tầng60×60; không giảm phí cổng này theo VIP | r6 tốt hơn Hư Không, r7 và nguyên liệu đến Thiên Tiên |
| Vạn Mộc Linh Lâm — DỰ KIẾN | Thiên Tiên index9, cả hai ô r7 trở lên | Slot25tr; chưa có nội dung/cổng chơi thực tế | Giữ reserve v25, không dựng trong v27 |
Cổng chỉ thu phí sau khi sinh map hợp lệ. Resume cùng lượt không thu lại. Phí phụ tuỳ chọn/vật tư hiện có không được gộp giả thành phí8tr. BLESS_MUL.tu16 là tự cân, không đổi bonus khu khác.

### Nguyên tắc ăn khớp chuẩn tiếp — loot + đột phá + cổng kế
Không sửa LT, vật phẩm yêu cầu, tỉ lệ hay mini-game đột phá. Code REALMS xác nhận:
- Luyện Hư→Hợp Thể: **dtthai**, ty_can×5 + dv_tinh×3;100tr LT;22%.
- Hợp Thể→Độ Kiếp: **dkchau**, dl_tinh×3 + lk_moc×2 + cu_sa×2;140tr;17%.
- Độ Kiếp→Thiên Tiên: **ptan**, tm_ngoc×4 + tv_vu×3;200tr;12%.
Không nhầm dkchau thành công thức bước Luyện Hư→Hợp Thể; không dùng con số90tr ghi nhầm ở tài liệu cũ thay100tr hiện hành.
Nguồn nguyên liệu cũ giữ nguyên. Do phân bố trước đó không tạo tuyến Luyện Hư khép kín tới cổng dự kiến, Thiên Uyên bổ sung trọn bảy vật liệu trên; không tái cân khu cũ. Các gap bước thấp trong v26 vẫn chờ rà tổng, không tuyên bố đã sửa toàn game.

**Mỗi xác boss, cả ba boss dùng cùng bảng độc lập:**
- ty_can chắc chắn1; thêm1 với40%.
- dv_tinh30%, dl_tinh20%, lk_moc20%, cu_sa20%, tm_ngoc15%, tv_vu12%; mỗi nhánh độc lập, mỗi lần trúng thêm1.
- Trang bị độc lập: r5=25%,r6=24%,r7=2%; có thể cùng trúng, không phải tổng51% loại trừ nhau. Pool native đúng nhân vật; không thêm tier.
**Hòm riêng bảo đảm:** boss1 ty_can2+dv_tinh1;boss2 dl_tinh1+lk_moc1+cu_sa1;boss3 tm_ngoc2+tv_vu1. Ngoài ra mỗi hòm có6 ô bảng thường. Muốn nhận phải nhặt và thoát thành công; chết/hết giờ không trả đồ.
Ba lượt đủ ba boss và nhặt toàn bộ bảo đảm cho ít nhất ty15,dv3,dl3,lk3,cu3,tm6,tv3: đủ vật liệu **một lần thử từng bước** đến Thiên Tiên, không phải chắc chắn đột phá thành công. Thất bại cần farm lại; vẫn phải đủ LT. Cần chừa túi: bảo đảm12 ô vật liệu mỗi lượt, không tự gửi vào kho nếu không nhặt; túi lớn12ô/vòng20ô native còn nguyên. Có thể ưu tiên vật liệu và bỏ đồ thấp.

**Bảng thường mỗi ô:** q=m×balLuck(); p=1.1 khi pet cóc native đang hoạt động, còn lại1. Các ngưỡng tích luỹ r6 .004qp; r5 đến .064qp; r4 đến .244q. Bởi vậy xác suất r6=.004qp, r5=.060qp, r4=.244q−.064qp, phần còn lại TABLES thấp hơn4; thuốc đổi cấp theo pattern engine. Khi balLuck=1,không pet: ô thường m1 r6 .4%/r5 6%/r4 18%; hòm m1.2: .48%/7.2%/21.6%; ô xác boss m2: .8%/12%/36%. Xác boss có5 hoặc6 ô thường native ngoài các nhánh đặc biệt. Bonus may mắn/pet chỉ tác động bảng thường, không đổi24%/2% đặc biệt.
Một lượt ba boss có xác suất ít nhất một r6 đặc biệt **56.1024%**, so với mốc Hư Không khoảng16%/4boss; r7 đặc biệt ít nhất một **5.8808%**. Không tính ô bảng thường vào các xác suất này.

**Cơ duyên chính thức tại Sự kiện:**
- Hư Không một mục riêng, giữ10boss hạ+thoát/1lượt r6, bộ save.hk26 không đổi.
- Thiên Uyên mục riêng, save.tu27 tương thích ngược; mỗi **25 boss hạ và thoát thành công** tích1lượt chọn pháp khí HOẶC pháp y r7 đúng nhân vật. Hai bộ đếm độc lập.25 là tự cân theo mốc dự kiến v25 và tier cao hơn mốc10 của Hư Không; phân bố tạm chờ đợt rà tổng.50boss bảo đảm chọn đủ hai ô:17 lượt đủ3boss=51boss, không cần dựa may mắn rơi2%. Đếm chỉ lúc thoát, không đếm kill rồi chết.
- Sửa cosmetic Hư Không: nhãn Sự kiện không đè dòng đếm;0lượt nút thật sự disabled/aria-disabled và mờ, có dòng trạng thái; có lượt mới sáng. Không đổi logic v26. Hai mục dùng nguyên evc/ev-hd/ttl/note/whBtns/sbtn/pri, màu/font/nút/popup tím native. CSS chỉ scoped bố cục một cột, nhãn static, wrap và nút cao44px. Không đưa cơ duyên ra màn khác.

**Ngoại lệ catalog cần thiết:** kiểm kê không có pháp y r7 để kín cổng Vạn Mộc. Chỉ thêm ARMORS.tu27_hmy “Thiên Uyên Hồng Mông pháp y”,r7,AP340,block.75,regen2,giá shop0,craft:true,tu27Only:true; kế thừa td_thaihu và né12% giảm thêm30%, dùng icon native. GEARVAL60tr. Đây là món tự thiết kế v27, không bịa là đồ nguyên văn nguồn; mọi giá trị là phân bố tạm chờ đợt rà tổng. Thấp hơn đích r8 và nối r6→r7; không thêm tầng hiếm. Pool vòng quay loại tu27Only nên nguyên pool v26; shop tối đa r4, không bán món mới. Native75+7món nguồn+5bảo vật Hư Không không bị sửa thông số. Chat chỉ nối snapshot catalog mới cuối ngân hàng, không đổi chỉ số món cũ/TK26/TK23.

### Kiểm tra hợp lý
- Chuỗi khép kín: farm Thiên Uyên → vật liệu ba bước + LT riêng → Thiên Tiên, đồng thời r6 cải thiện và r7pair từ50boss → đủ slot dự kiến Vạn Mộc. Vạn Mộc vẫn chưa mở; không hứa hiện có nút vào khu chưa xây.
- 900s: đo fixture60s đòn thường realm6/r6, không Q/R/pet: Hàn101.47,Lôi113.47,Uyển203.23,Họa133.45 dmg/s. Chỉ số là đánh mục tiêu đứng yên, nhân vật bất tử **chỉ trong phép đo**, không phải thắng tự động hay số đo iPhone. Với ba boss27900HP+AP, còn lá chắn/heal/buff và đường đi, cần tập trung boss/nhặt chọn lọc; không thiết kế clear toàn84địch trong900s.900s là ngân sách chiến thuật tạm, cần chủ game test sinh tồn thật.
- Kinh tế: phí8tr tương đương9.6–10.7phút ở mốc Hư Không .75–.83tr/phút. Mô hình10seed hòm cho trung bình123.92825tr giá trị danh nghĩa; mô phỏng100000 mẫu nhánh xác boss **dùng6ô (cận trên của5–6ô thực tế)** cho15.0664252tr/boss; tổng169.1275256tr. Giả định chỉ hiện thực80% giá trị,75%lượt thành công, trừ8tr thì khoảng1.16–1.29tr/phút ở15–13.5phút/lượt. Đây là mô hình cận trên, không phải thu nhập bảo đảm hay log thật; chưa trừ thuốc/sửa/giám bảo, chưa tính giá bán vật liệu hay quà chọn r7. Tất cả phân bố tạm chờ đợt rà tổng.

### Harness trước commit, không đăng nhập thật
Fixture cô lập trong iframe không mạng/CSP connect-none, RAM save, không Firebase; production không thay auth. PRNG seed1–10; comparator Math.random trong sort được chuẩn hoá ở fixture cho cả bản cũ/mới (không đổi production). Pixel-read bị công cụ riêng tư chặn nên fixture dùng canvas trắng; không tuyên bố đã test mỹ thuật sprite/FPS/Safari thật.
1. Snapshot đầy đủ sáu khu cũ×10seed: **60/60 JSON y hệt trước/sau**; reset đầy đủ trạng thái giữa seed. Thiên Uyên1–10 lặp hai lần ổn định,84địch/39hòm mỗi seed; kiểm boss3,kills0,cổng đóng ban đầu. Hash seed1–10:3107158b,a6dce9b8,be1b455f,10f963a1,43abc07b,4ab774e4,b0776764,eb1a6597,9c1398b5,d3165013.
2. Chat mock: gửi thường,khoe đồ,TK26,TK23,emoji,lọc CW22_BLOCKED,101khoe liên tiếp không giới hạn ngày; không gửi tin thật. Món pháp y mới encode70byte và decode đúng. Bốn nhân vật có pool vòng quay/công thức/cảnh giới/mốc đăng nhập nguyên v26.
3. Cổng: realm5,thiếu từng ô r6,7,999,999LT đều không thu phí/không sinh raid;realm6/7/9 hợp lệ thu8tr;resume cùng G không thu lại. Cố tình lỗi genMap không thu phí/không ghi save.
4.100000roll **mỗi boss**: r5=25023/24754/25062;r6=24267/24438/23833;r7=1995/1947/2001. ty tổng140033/140174/139866 gồm100000bảo đảm mỗi boss;dv29907/30051/30036;dl20018/20132/20167;lk19996/19862/19877;cu19832/20202/19970;tm15030/15042/15068;tv11930/12098/12062. Khớp dao động thống kê thiết kế, không ép số ngẫu nhiên bằng đúng kỳ vọng.
5.100000roll mỗi nhánh bảng thường m1/m1.2/m2: r4=17754/21782/35952;r5=5892/7293/12002;r6=408/458/829.16fixture ngưỡng, không item undefined. Khiên450,heal300→480,buff/hết buff,3/5tiễn/báo.8s/blink,ba boss→một đàn,đường đến đàn,không trả loot khi ngoài đàn/kill rồi thua,drop idempotent đều qua. Win thật qua tiến trình đàn trả đồ/count; chọn r7 hai ô cho4nhân vật,không cho claim lần3,không chạm HK.
6. Layout DOM touch390×844 và390×476 mô phỏng bàn phím: scrollWidth390,không tràn ngang;hai thẻ cơ duyên343px,nút150.5×44,nhãn không giao nhau,0lượt disabled opacity.45,có lượt bật. Cổng/HUD/đàn/nút nhặt46px/popup trong viewport;popup ở476px cao404.594 vừa màn. Hai lần công cụ ảnh bị chặn credential-masking dù retry, nên đây là kiểm hình học DOM và draw runtime blank-assets, **không phải ảnh chụp Safari thật**.40frame update/draw và30frame đàn không lỗi.
7.22script inline game đều new Function thành công trước commit; buffer editor đầy đủ được đọc lại qua copy event CodeMirror và đối chiếu. GitHub giữ CRLF như bản gốc: blob game13914f212ef5772c0b0febb4647ab9c59aa70bce,2,499,555byte,SHA256 6fbd9ff35f0864a7faad2e06303a8004c6d22499b40825c85e091fdde55f840a. So với buffer LF chỉ khác xuống dòng, nội dung test y hệt.
8. Live Pages ?v=27 đã HTTP200 và cùng byte count/SHA256 với blob trên;12/12 pack0..11 HTTP200. Guard thiếu phiên chặn boot ready đúng như v26; không đăng nhập thật. Trang chủ chỉ chuyển URL Vào Game26→27 trong commit riêng sau phụ lục này; kết quả commit cuối/live được ghi ở báo cáo bàn giao, không giả tạo hash chưa phát sinh.

### Chủ game test iPhone
Mở từ trang chủ v27 rồi thử standalone;realm6+hai ôr6/phí8tr;vào lại sau iOS tắt ngầm không trừ lần2;né blink/tiễn,khiên,hồi máu;hạ đủ3boss và thoát đàn mới nhận đồ/count;thử chết/hết giờ;Sự kiện hai mục riêng/0lượt mờ/có lượt chọn;popup khi bàn phím mở;chat thường+khoe cũ/emoji. Lưu ý fixture không thay thế test cảm giác chiến đấu, hiệu ứng native và khôi phục tiến trình thực trên iOS.


### Bổ sung v27 chốt tối 10/12 — chỉ thị mới sau bản Thiên Uyên đầu

Phần này nối thêm, không sửa/xoá phụ lục trước. Thay thế riêng các kết luận “không đổi Cốc” và số hồi quy sáu khu của thời điểm trước bằng phạm vi **năm khu nguyên trạng + Cốc chỉnh có chủ đích** dưới đây. Game cuối: **83b953928bfdb24dfae474e61d97c23b9a19c984**, blob f2be0f0d693b379d0cd9c235151a779db736fff3,2.502.219byte,SHA256 970a742e84f6112a5ed956881903aa004dd1392b716e7a853439570774ec9726. Game commit đầu1f6e5ae và phụ lục đầu0ac16af là các mốc trước chỉ thị bổ sung, không phải hash bản game cuối.

#### Chuyên mục chẩn đoán Cốc — không phải lỗi spawn
Code ccGen tạo Huyết Viêm Cổ Ma ngay lúc genMap, trước đồng hồ chạy: **t=0, x1440,y1460**, tức(30T,30T+20),T48. Boss có mặt nhưng sealed=true; nằm trong nội cốc ô20..39 bị Huyết Chú Môn ngăn. Không phải đợi phút10, không đòi hạ quái/elite/tu sĩ để boss sinh. Cổng vào Cốc vẫn Kim Đan index3+,hai ôr4+,1,5tr.
- Nhặt3haicot trong Túi nhiệm vụ → tới cửa môn bấm Mở/nhặt để tiêu3 và mở hai tile5→0.
- Đi bốn trận nhãn (22.5T,22.5T),(37.5T,22.5T),(22.5T,37.5T),(37.5T,37.5T); đứng cách<52px đủ3,2s mỗi nhãn. Sau nhãn4, callback700ms gọi ccAwaken, sealed=false, boss đánh/nhận sát thương. Không có hạn realm phụ, không cần kill.
- Trước giải ấn, đòn đánh hiện Phong ấn, boss không giao chiến/hồi đầy. Đi ngoài cốc cả900s không khiến boss tự thức tỉnh. Mốc600s chỉ sinh truyền tống nội cốc và sương co, không phải mốc spawn boss;3tu sĩ là điều kiện cửa thoát ngoài, không phải điều kiện boss.
- Fixture code thật seed1–10 v26: boss có từ0s tại1440,1460 ở cả10seed. Chạy update(1)×900 với HP bất tử chỉ ở fixture: cả10 kết thúc time900/t0, boss vẫn có mặt/sealed nếu không làm nhãn; truyền tống inner=true. Fixture riêng2bones bị chặn,3bones mở,4nhãn×32tick.1s+700ms giải ấn cả10seed.13,5s là tổng thời gian đứng nhãn+callback, **không gồm chạy đường**.
- Không mâu thuẫn snapshot60/60 lúc trước: snapshot chụp boss tồn tại với cờ sealed, không khẳng định người chơi đã mở môn/phá nhãn. Chưa có bằng chứng bug spawn nên không có “fix spawn” giả. Phản ánh đồ ít **có thể** do chưa gặp/hạ boss nên chưa lấy xác và bảo rương phong ấn; không có log tài khoản để kết luận chắc đó là nguyên nhân ca iPhone cụ thể.

#### Chỉnh Cốc theo yêu cầu anh chủ 10/12 — làm cả A và B
Anh chủ chấp nhận tổng cao hơn Thất Tinh Môn, chốt **Cả 2** sau lần hỏi A/B. Không áp dụng kết quả A-only trung gian. Mọi số cân mới là **phân bố tạm chờ đợt rà tổng**.
- Đối chiếu đúng startRaid/cảnh giới, seed1–10: TSM tổng42/39/38/34/36/36/37/36/42/36 (quái thường39/36/35/31/33/33/34/33/39/33),Cốc cũ42/47/45/42/43/43/43/44/39/42. Vì Cốc vốn không ít tổng hơn TSM, A dồn tuyến và B tăng số là hai thay đổi độc lập, không bịa rằng phải tăng mới bằng TSM.
- **A:** chuyển8quái thường hiện có về sáu điểm hài cốt và đường tới môn; không nhân HP/dmg. Vị trí cách mục tiêu1,5–5T, xa spawn>=6T/đàn>=3T, không trong nội cốc, reachable,clearAround, cách nhau và quái khác>=1,2T. Không đủ vị trí thì ném lỗi trước thu phí.
- **B:** thêm đúng6quái thường native:hhq/hdx/hvm/hac/hlty/hhq, cũng ở tuyến trên. Dùng nguyên COC19_MOBS: HP180/240/200/260/340/180,dmg16/18/17/20/22/16; AP0. Dùng RNG cục bộ khi tạo sáu con rồi trả RNG chính để không vô tình đổi số ambient spawn. Cốc cuối tổng **48/53/51/48/49/49/49/50/45/48**, đúng cũ+6 từng seed.14vị trí gồm8cũ+6mới,không đè spawn/boss/nhãn.
- Hài cốt:6đống giữ nguyên,100% cóhaicot như cũ; **số lượng1→2/đống**, tổng bảo đảm6→12. Hai đống đủ4,tiêu3 mở môn còn1. Rơi thêm haicot khi hạ quái thường (không boss/cult):**0→25%** mỗi con, một món nhiệm vụ0LT; không thay đồ thường. Không thể tăng100% xác suất đống thêm nữa nên tăng số lượng và thêm nguồn mới, ghi đúng bản chất. Lộ đồ không phải điều kiện giải ấn: vẫn3mảnh bảo đảm ở3đống đầu,không đổi.
- Loot chung tăng **10% tương đối**, không phải+10điểm phần trăm, chỉ nhánh roll Cốc. Khi balLuck1/không pet:
| Nguồn mỗi ô | r6 cũ→mới | r5 cũ→mới | r4 cũ→mới | ngọc cũ→mới |
|---|---|---|---|---|
| Quái thường/tu sĩ hoặc nguồn ngoài m1 |.08%→.088%|.88%→.968%|8%→8.8%|.64%→.704%|
| Ô xác boss m2 |.16%→.176%|1.76%→1.936%|16%→17.6%|1.28%→1.408%|
| Rương nội dùng ccLoot m1.25 |.14375%→.158125%|1.7825%→1.96075%|14.375%→15.8125%|1.15%→1.265%|
Nguồn khác giữ mul cũ rồi×1.1; drop hiệu dụng1.6→1.76 ngoài,2.3→2.53 ở ccLoot,redMul.55/.62 và LB1.2/1.7 giữ nguyên. Ô thấp r<4 vẫn theo TABLES/trọng số. Số món mỗi xác giữ core: boss5–6,tu sĩ3–4,beast2–3,scav1–2; không tạo “elite loot” riêng vì Cốc không có registryelite độc lập. Các quân lớn Hắc Cương/Hoàng Linh vẫn theo loại native của chúng. Trang bị đang cầm và nhánh chìa22% ở guard/cult giữ nguyên.
- Bảo rương boss **không nhân bảng prize**: ccFill5–6ô phần lớn thấp với drop/redMul1e-9 giữ nguyên, cộng1prize:6%đặc biệt (mahach3%/hvan3%),14%SHINY,40%REDS_C,40%GOLDS+NEW_G. Pool và tier không đổi. Trước hạ boss rương vẫn sealed. TD_DROP_MAP và nhánh thêm bảo hạp/nguồn đồ cũ giữ nguyên:bossChest20% vật phẩmTD,16%thượng cổ hạp,cơ hội.08%Hồng Mông hạp native tier2; không bán r5/r6 ở shop.
- Giữ boss3000HP/150AP/30dmg, phí1,5tr,900s,tầng60×60,cơ chế môn/nhãn/đàn thoát,4tu sĩ và toàn bộ HP/dmg/speed quái cũ. Kinh tế Cốc tăng nhẹ từ nhánh roll; **tổng kinh tế còn tăng do+6địch**, không giả định tổngthu nhập chỉ+10%. Thêm Cốc vào danh sách chờ rà tổng kinh tế, không lấy cảm giác “ngon hơn” làm số LT/phút đã đo.

#### Hồi quy bổ sung cuối
- Năm khu TSM/Huyết Ảnh/HTĐ/Côn Khư/Hư Không,seed1–10: **50/50 toàn chuỗi JSON y hệt v26**, không chỉ so hash. Thiên Uyên10seed vẫn đúng10hash nêu trên,84địch/39hòm.
- Cốc10seed: đúng8dời+6mới,6đống×2,3000/150/30 và1,5tr/900s nguyên trạng. Sáu con mới cả60vị trí không kẹt/không đè boss/nhãn. Lặp seed ổn định.
- Fixture lấy haicot bằng **takeItem thật**:hai đống→4;ccOpenGate tiêu3còn1; BFS đường đi thật trên grid môn đóng/mở,4nhãn đủtick vàcallback700ms;bossawake vàhurtE nhận sát thương ở10/10seed. Đường kiểm89–157tile; quy đổi tốc190px/s+2,2s tìm hòm+12,8snhãn+.7 cho38,18–55,36s trước giao chiến/né/sương. Đây là **ngân sách đường đi tối thiểu**, không phải auto-play sống sót55s; HP bất tử fixture chỉ để kiểm cấu trúc, không đảm bảo mọi người chơi gom đủ khi đứng yên/chết/bỏ qua nhiệm vụ. Có nhiều dư địa trong900s, vẫn giữ thử sinh tồn iPhone trong checklist.
- Rơi haicot2000kill thật trong fixture:485lần=24,25%, phù hợp25%. Mỗi đống takeItem cộng2 vào quest,không chiếm giả túi đồ bán.
-100000roll mỗi nhánh mới:r4/r5/r6/ngọc quái thường=8875/973/77/722;xác boss17877/1934/174/1405;rương nội15730/2019/130/1344. Prize100000=5936sp/13951s/40204r/39909g,giữ6/14/40/40;không diễn giải mẫu bằng đúng xác suất tuyệt đối.
- Chat chạy lại105ghi mock,101khoe liên tiếp,TK26/TK23/emoji/lọc từ đều đạt; không gửi thật. Công thức đột phá và catalogpool vòng quay không đổi.

#### UI cơ duyên chốt cuối — chỉ ở Sự kiện
Gỡ hẳn block renderer tạo #hk26Progress ở hub, không chỉ CSSẩn. Không auto-popup/overlay cơ duyên trên màn chính. Nhận quà Hư Không chỉ refresh Sự kiện,không dựng lại bảng ở hub. Hai bộ đếm/tỉ lệ/mốc10 và25 nguyên như trên.
Mỗi mục có sprite mới riêng tự vẽ32×32pixel,hiển thị64×64: Hư Không hình khe tinh thể,Thiên Uyên thành ấn; canvas procedural nội bộ,không tải asset ngoài. Màu lấy CSS q6/q7 native (#ff5a5a/#d47ddc sau resolve),không thêm palette/font/popup mới. Thẻ/nút dùng evc/ev-hd/ttl/note/whBtns/sbtn/pri sẵn có. Bảng chọn nằm trực tiếp trong mỗi thẻ Sự kiện,không overlay con.
Fixture390×844 và390×476: showHub→hub sạch/lobby đóng→hubGo(event)→hai thẻ343px,hai sprite64px,nút0lượt thật sựdisabled opacity.45→có lượt bật→claim hai loại vẫn ở Sự kiện;không nhảy hub. scrollWidth390,không đè nhãn,hai bộ đếm độc lập. Hai lỗi cosmetic v26 đều sửa; không phải đổi cơ duyên10boss của Hư Không.

#### Cập nhật kiểm kinh tế Thiên Uyên
Tính lại100000mẫu xác boss dùng đúng random5–6ô (thay cận trên6ô của đoạn trước):trung bình14.52759195tr/boss,tổng danh nghĩa167.51102585tr/lượt gồm hòm. Cùng giả định80%hiện thực/75%thắng/trừ8tr và13,5–15phút cho **1,14–1,27tr/phút**. Vẫn là mô hình,không thu nhập live; chưa trừ thuốc/sửa/giám bảo,không tính bán nguyên liệu/quà chọn. Phân bố tạm chờ đợt rà tổng. Tuyến khép kín nguyên liệu ba bước vàr7pair không thay đổi.

Bản cuối đã parse22script inline trước commit;buffer CodeMirror đọc ngược khớp SHA256LF72b126bc6aa5ee9bc63fdeb39ab7a9bb4b9afcbb299b58b85d7a77cb0c703999;blobCRLF saucommit khớp từng ký tự bản tested. Re-fetch main trướccommit. Trang chủ chưa đổi ở thời điểm ghi phần này;verifyPages cuối và commitroot được báo sau khi thật sự quan sát, không ghi hash tương lai. Không đăng nhập game/nickQA/chatthật/Firestore/Console. Chỉ ba đường dẫn game/PATCHES/root thay đổi trong toàn đợt; thêmcommit game+phụ lục là do chỉ thị mới của chủ sau mốc đầu,không commitWIP.


### Đính chính vị trí cơ duyên v27 theo chỉ thị 10/12 lúc 18:23 — BẢN CHỐT MỚI NHẤT

**Thay thế các câu trước về “cơ duyên chỉ ở bên trong trang Sự kiện”.** Chủ game yêu cầu đưa ra menu chính của đảo **Sự kiện**, cùng cấp với **Nhiệm vụ / Sự kiện / Tiên Ngọc**; mỗi bí cảnh một ô riêng. Đây là thay đổi vị trí mới, không thay logic đã nghiệm thu.
- Hai mục chính: **Cơ duyên Hư Không** và **Cơ duyên Thiên Uyên**, sprite procedural riêng và dòng **N lượt chọn** nhìn ngay trong menu. Thêm vào SB_G nhóm sk hiện hữu, dùng sbp-i/sbp-h, badge native; menu sảnh cũ cũng có hai hb-tile tương ứng.
- **Bỏ hai thẻ khỏi nội dung trang Sự kiện** (#evBox). Bấm mục cơ duyên nào mới mở đúng một bảng chọn của mục đó bằng openPage/pane và nút quay lại native; không tự mở khi vào hub, không bảng/overlay cơ duyên đè sẵn màn chính. Menu chính cũng chỉ mở sau thao tác người chơi như menu sảnh vốn có.
- Giữ sprite nội bộ mới vẽ (khe tinh thể/thành ấn),32px gốc,menu theo52px native,bảng chọn64px; không asset ngoài. Màu resolve từ CSS native; ở menu nền riêng Hư Không dùng màu chữ native khi gradient q6 không áp được,không để sprite vô hình.
- Số boss/lượt,bộ save.hk26/save.tu27,r6/r7 và tỉ lệ không đổi.0lượt vẫn disabled thật+opacity.45+dòng trạng thái. Có lượt mới bật. Sau chọn thưởng refresh bảng đang mở vàbadge,không nhảy trangSựkiện/hub vàkhông bật overlay mới. Hai lỗi cosmetic v26 vẫn được xử lý.

**Harness flow mới 390×844 và390×476:**hub ban đầu không auto mở sbPan;chủ động bấm đảoSựkiện→hai ô cạnh ba mục cũ→bấm từng ô mở đúng trangtiêuđề/tên,bảngđơn→claim/khóa đúng trạng thái. Menu mỗi ô rộng159,8px ở844 và152,75px ở476;right<=359,5/344,95,bottom<=623,11/448,98,nằm trongviewport. Bảng chọn rộng358px,right374;scrollWidth390;không đè nhãn. Nativeanimation được bỏ qua thời gian chờ chỉ trongfixture (gọi callback),không sửaanimationproduction. TrangSựkiện kiểmkhông còn hai thẻ;nhậnquàHK/TU thànhcông,trừriêngtừnglượt,0lượtkhóa lại. Snapshot5khu còn lại lại **50/50 JSON y hệt v26**. Cốc A+B và toàn bộ thông sốThiênUyên không sửa ởcommitUI này.

**Game cuối thay thế hash83b9539:** commit **e80fa4248ad01a90e06b941e81f37435a9b9e887**,blob **ac78acb4c553666f905d478ef927bda3dd18a819**,**2.504.776byte**,SHA256 **cf9d59ba5d0016480cd429c6cb2c6cb03bcbf4253e91fb9ad30344f652039618**.22script parse trướccommit;readbackblob khớp nguyên bản test;bufferLF SHA25693fcc5c3c542da1b60ddf969069a161dcdb6e0b12d11ba34282addff8eb8035d. Re-fetchmain trướccommit,webeditor bútchì,khôngREST POST.

Mốc triển khai cần ghi đúng: chỉ thị vị trí mới tới **sau** khi commitroot **a40383d2d803d52442116d7314d4a7469999bda8** đã đổi26→27. Đã báo rõ mốc này,không giả định root còn26;không sửa auth/remember vàkhông đảo root qua lại. CommitUI bổ sung theo chỉ thị mới;rootv27 giữ nguyên. PATCHES committrướcđínhchính làc8287f3;mọi nội dung lịch sử vẫn giữ nguyên,đínhchính này chỉ nối cuối. KiểmPages cuối vàpack/từngbyte được quan sát lại trong báo cáo bàn giao saucommitphụlụcnày. Giới hạn không đăng nhập/khôngready vàchưa testSafari/iOSthật vẫn giữ;ảnhfixture bị chặncredential-masking dùfreshview+retry nên không nhận là nghiệmthuảnh/FPS. Tất cả số cân mới ởcácmụcThiênUyên/Cốc vẫn là **phân bố tạm chờ đợt rà tổng**.


## PHỤ LỤC v28 — Vạn Mộc Linh Lâm · tối 10/12/2026

### 1. Hoàn thành và phạm vi
Game commit **a54f4a1a5619bba4d8b87c83771f4fa742a6ae28**, blob **cce21d0df29272267ee090abbc04fd1848ae5a03**, 2519556 byte, SHA256 **50aa0b0685e7ee7dbf68e1c9017c202ce20734b7ea9ac9ca696fabc2959cb5a6**. Thêm khu cuối, một tầng60×60,900s; không dựng tầng/cảnh giới/tier giả. REALM_MAX=9, REALMS[9].n='Thiên Tiên', không có bước đột phá sau đó: KHÔNG thêm nguyên liệu đột phá kế. Mọi số tự chọn dưới đây là **phân bố tạm chờ đợt rà tổng**.
Không đổi nội dung/balance bảy khu v27 (Cốc giữ A+B, Thiên Uyên giữ bản chốt menu); không sửa Firestore/rules/Console,thanh toán,game/,domainkhác,auth/remember,chat,hai vòngquay,thành tựu hay trần shopr4. Save chỉ thêm mm28={bosses,claimed},thiếu hiểu0,độc lập hk26/tu27. Không đăng nhập game/tạoQA/gửichat hay ghiFirestore thật.

### 2. Nguồn nguyên văn → chuyển thể
Nguồn https://github.com/wiisaymem/pham-nhan-tu-tien/blob/main/index.html ; Git blob **51be0d31e24b9bfaab611003fd0869a46dc4d146**; đúng object **dt.mm**, registry **xi.mm**, các hàm **zu/Xu/Fu/Uu/i1/Qu/Yu/Ju** và bossTick generic. Lấy trees/main?recursive=1 rồi git/blobs base64. Chỉ dùng dữ liệu/cơ chế, KHÔNG lấy hình/sprite/palette/hiệu ứng từ repo nguồn.
| Nguồn | v28 |
|---|---|
|dt.mm: Vạn Mộc Linh Lâm,fee55e5,time900,boost1.35,hpMul1.6,dmgMul1.55,bots6,dev1,lgw1|Giữ tên,900s,boost1.35,6cult. Cổng native9/cặp7/16tr;hpMul=eDmg1 tránh nhânchồng,dmgMul1.75;khôngdev/khôngép phòngchung. Không thêm cloud/server/PvP mới.|
|Một map,Thụ Hoàng Ngàn Năm,sprboss1,4400HP/40dmg/130speed,giữ3tâm|Một tầng60×60,boss đúng tên;boss1 NỘI BỘ.15000HP/400AP/72dmg/120speed,reach84,sight560,wind.8,cd2.1. HP+66.7%,AP+33.3%,dmg+20% so mỗi bossTU9000/300/60;raw thường126 so99. Tổng chỉ1boss theo nguồn,không giả thành3boss.|
|zu:6spring r72,10vine r66;Xu:ellipse dy×1.25,hồi8HP/s,slowT≥.25,hút5HP/s|Giữ số lượng/bán kính/tốcđộ;vòng sáng/tối và nhãn nativecanvas. HútHP trực tiếp,có thể chết,không AP/dashmiễn. Pause/mấtmạng/tdPause/fault/over khôngtick.|
|Fu:3mmtam HOẶC bossdead mở truyền tống;Uu đàn dưới boss170px|Giữ hai đường.12tâm ở12hòm thường đầu;bosschest3tâm. Đàn tại boss.y+170,không tự nhậnloot khi giết. Dù mở bằngtâm vẫn phải đứngđàn đủ exNeed theoengine. Bỏboss thì cơduyên0,không giả cộng1.|
|xi.mm:vnlm980000r4,thtam6200000r5,tmlc46000000r6,mmtam0missionr4|Thêm đúng4ID/tên/giá/rank,không phải gear;icon alias nội bộ zhi/hl_tam/mtha/tmphu,fallbackmtha. Chat APPEND4snapshot sau210cũ,không đổi indexcũ.|
|zu:bosschest5–6ô+3tâm+thtam,20%tmlc;hòm4%đỏ(50%thtam/50%REDS),12%vàng(60%vnlm/40%GOLDS)|Giữ hai bonus thường và20%châu;chest6ô,cộng3tâm+1thtam+med3+arm3. Thêm thuốc/phù cuối game theo pattern,không giả nguồn có côngthức độtphá mới.|
|Nguồn quái phổ thông,6tu sĩ;không registry elite riêng mm|Không bịa elite nguồn.78'Linh Mộc Thụ Yêu'HP950/dmg42/speed90 và12'Linh Mộc Mãng Xà'1300/48/110 là tên/bố trí TỰ CHỌN,dùng qtMake hlty/hdx nội bộ.6cult920HP/220AP/42dmg,speed100.8×CHARS.spd,names/classesKS21 gốc,khôngskinmới.97địch>84TU.|

**Hình học tự cân:** điểm vào(7.5,52.5)T,boss(30.5,25.5)T,T48;6spring cốđịnh(10.5,10.5),(30.5,8.5),(49.5,10.5),(10.5,32.5),(49.5,32.5),(30.5,49.5)T;10vine seeded,tránhspawn5T.72câygrid3/native TH.tram;đường ngang/dọcmod20=9..11;khôngnhà/mậtthất/cửa phụ ép quaylại.42hòm thường×6ô+1hòmboss×6ô,nhiều hơn36×5+3×6củaTU. Tránh vật cản/vị tríđặcbiệt,giãn2T;audit tileReach(false) mọiđịch/hòm/vòng/đàn TRƯỚC phí. Không dùng G/P chưa khởi tạo khi genMap.

**Bốn chiêu boss nguồn chuyển thể** (chỉ ThụHoàng,không chạy chồng bossTickgeneric):
- Boss1 labels nguồn Độc Chưởng Chấn Địa / Thi Độc Xung Kích giữ nguyên,dù tên mang sắc độc. Chưởng range<180,báo.9s,vùng160,42×TB=81.9raw,cd7/5s. Lao range170..440,khóagóc.9s,tốc520×.45s,mỗiđợt1hit44×TB=85.8raw,cd10/7s.
- Tier2 generic nguồn còn Huyền Âm Châm / Âm Hồn Vũ: giữ tên,10/14đạn,tốc360/life1.4,22×TB/PVP×BOTM=42.9dmg lưu,cd7.5/5s;5/7vùngr60,cảnhbáo1.1+i×.12s,saucast.9s,24×TB=46.8raw,cd10/7s. Hạ xuống50%HP đổi pha;không tự nhân tốc/melee lần nữa.
- Telegraphcast/rain/charge vàspriteboss1 dùng renderer nội bộ. Các wind/damage/range/CD/phase thay cho hợpđiệnthoại là tự cân;không nói số nguồn y hệt. Nguồn không cơduyên30boss:đây là chuyển thể theo chuẩn v27.

### 3. Cổng và bảng xương sống thực tế
| Giai đoạn | Khu/cổng | Đầu ra |
|---|---|---|
|Phàm0/Luyện1/Trúc2|ThấtTinh/HuyếtẢnh giữnguyên v27,cap1/2|Các gap lịch sử v26 vẫn chờràtổng|
|Kim3|HTĐr3/1tr;Cốcr4/1.5tr,giữv27 A+B|Đỏ2/3%boss,login7/14|
|Nguyên4|ks,cặp5/2.5tr,giữnguyên|r5/r6nguồncũ|
|Hóa5|HK1tầng,cặp5/4tr,giữnguyên|r6vàLM/HV choLuyện;10boss/chọn6|
|Luyện6/Hợp7/Độ8|TU1tầng,min6/cặp6/8tr,giữnguyên|Đủ7vậtliệu ba bước tớiThiênTiên;r7 2%/boss;25boss/chọn7|
|ThiênTiên9 — THỰC TẾ v28|**Vạn Mộc,min9,cả pháp khí và pháp y r7+,16trLT,900s,1tầng60×60**|Nguồn gearr7CHÍNH;không cảnhgiới/thangđồ mới;không nguyênliệu bước10;không r8|
Không cần r8 để vào.16tr chọn thay25tr:chuỗi4→8→16tr tănggấpđôi;theomốcTU1.14–1.27tr/phút,16tr≈12.6–14.0phútfarm,25tr≈19.7–21.9phút,quá mộtlượt15phút. Không giảm phíVIP riêngmm;extras/vậttư/bảohiểm/cầuphúc cost() có chọn vẫn tínhriêng. BLESS_MUL.mm24 là tự cân. Map lỗi/nullspawn khôngthu;resume cùng G dùtiền0 không sinh/thu lần2. iOSgiếthẳnRAM vẫnkhônghứa phục dựng trận.

### 4. LOGIC RƠI ĐỒ — chuỗi khu cuối, không r8
Tất cả tỷ lệ mới: **phân bố tạm chờ đợt rà tổng**. Chưa nhặt/thoát chưa thành tài sản;đồbảovật có thể vào kho CHƯAGIÁMĐỊNH theoengine,thuốc/phù vào pouch,safe theoengine;không tự đổi thành LT.
1. Trước cổng:TUcungnguyênliệu→ThiênTiên;50bossTUhạ+thoát chọn đủ cặp7(17lượtđủ3boss),cộngLT riêng. Không đổiTU đểép quay.
2. VàoVạnMộc:16tr+cặp7+ThiênTiên. Gom3tâm có thể rời khi chưa giếtboss,nhưngkhông có bosscredit. Muốn farmr7/phầnnhiệmchọn thì hạThụHoàng.
3. XácThụHoàng có5–6ôthường core,mul2;THÊM chắc1thtam+1med3+1arm3,hairoll ĐỘCLẬP:35%gear6,12%gear7. Pool tu27Pool đúngrank,phápkhí hợpnhânvật;gear7 gồm hlw7/lvw7/uyw7/hdw7 vàtu27_hmy tùyloạipool. Không thêm móngear,giữstats/GEARVAL nguồnengine. 12%/mộtboss soTU2%/boss;toànlượt12%>TU5.8808%/3boss. Không gộp gearr6với bảo vật tmlcr6.
4. HòmThụHoàng sealed tới khi chết:6ôthườngm1.2+3tâm+thtam+med3+arm3;độc lập20%tmlc.42hòmthường×6ô m1.2,12hòmđầuthêm1tâm;bonus4%/12%nhưnguồn. Nguyênliệu độtphá kế KHÔNG có vìrealmcuối.
5. Bảngthường: q=m×balLuck,p=1.1khicócđanghoạtđộng,khôngthì1;ngưỡngtíchlũy .008qp/.108qp/.358q. Baselinekhôngpet/luck,m1: bảo vật6=.8%,5=10%,4=25%;m1.2:.96/12/30%;m2:1.6/20/50%. Pool6=SHINY+tmlc,5=REDS+thtam,4=GOLDS+vnlm;nhánhlow TABLES<4,trọngsốengine,cấpmed/armthấp→med3/arm3. Luck/pet chỉ bảngthường,khôngđổi12/35/20%độc lập;khônggọi xácsuấtmộtô làcảrương.
6. Đứngđàn đủthờigian exNeed native rồi thoát thànhcông mới giữloot và cộngbossmm28 mộtlần. Chết/hếtgiờ/rútlui0credit. Mỗi**30boss**đãthoát chọn1phápkhíHOẶCphápy7 miễnphí tại**MENU CHÍNH CơduyênVạnMộc**,không r8.30>25TU,phầnthưởngkhu cuối;12%drop giúp nguồnchínhtốthơn dùlượtchọnbảohiểmthưa hơn.60bosschọnđủhaio,khôngnhậnlặplượt. Khôngkhuyếnkhích coi30boss là bắtbuộc nhậnr7 vì đã có12%drop.
7. R8TháiSơ vẫn độc quyềnVạnBảoLuân0.0001%,khôngđổiWSEG/PB25pool,khôngthêmr8ởmap/claim/shop. Chưa đềnghịđườngr8mới.

### 5. Hợp lý thời lượng và kinh tế
Mộtboss15000HP+400AP,soTU3boss27900HP+AP;97địchkhôngphảimụctiêufullclear900s. Với DPS thấp nhất đoTUv27=101.47,giảđịnh60%uptime,boss≈253s;chọnđánh12thụyêu+2mãng=14000HP thêm≈230s,di chuyển/nhặt/cơchế150s,tổng≈633s<900. Đây là môhìnhthô dùngmốcTU,không phải DPS realm9 đãđo hay bảođảm sống;khôngtính Q/R đểlàmđẹp,sinh tồncầnné/thuốc/giáp,sốđịchgặp khôngbảođảm.
Môhình loot fixture seed1–10:giádanhnghĩa43hòm TB291441500LT,min191282500,max381350000.100000xácnhánhđặcbiệt TB21418700;5.5ôthường×1560172.8=8580950.4;TỔNG321441150.4LT danhnghĩa. Giảđịnh**chỉhiệnthực20%giátrị,75%lượtthànhcông**,trừ16tr:2.1477tr/phút ở15phút,2.3864trở13.5phút. Chưatrừthuốc/sửa/giámđịnh/phụphí,chưatínhquàchọnr7,khônghứanhặtđượchếthòmhoặcđủ20%vớimọitúi. Gear cógiáđịnhdanhkhôngđồngnghĩamỗiđồbánđúnggiáđó.
**Đínhchính môhình đểràtổng,KHÔNGsửaTU:**v27ghi'80%hiệnthực'nhưng167.51102585tr,75%,phí8tr chỉra1.14–1.27tr/phút nếu dùng**20%**,không80%. V28ghi đủcôngthức20%×75%đểkhôngnhânnhầm. GiữnguyênmốcTUchủcungcấpvàbalance. GapKim→Nguyên/Nguyên→Hóa,capdựtrữThấtTinh,kínvậtliệu giaiđoạnthấp/Cốckinh tế vẫnchờràtổng theoannex26–27,khôngtuyênbốđãsửatoàngame.

### 6. Harness trước commit và giới hạn
- Bảncuốicó22inline script newFunctionđạt;editor đọcngược bằngcopyeventkhớpLF,toàn22scriptparseLẠI TRƯỚCcommit. LF SHA256071ede459193aa0d8a275eaef618354ff19765bd647b75109f82d6cc74e17725. BlobGitHubchỉchuẩnhóaxuốngdòngCRLF,LFkhớpbảntest. Refetchmaintrướccommit,webpencil,khôngRESTPOST,khôngWIP.
- **70/70 JSON y hệt**:7khu×seed1–10,v27gốcsofinal28;grid/floor/spawn/enemyđủstats/loot/cont/exits/traps/SECRET/KSD/CC/HKD/TUD/boss/trees/houses/windows/PN. Cốđịnhsave/HQZvàPRNG,cùngstableinsertion sortCHỈfixture,khôngđổiArray.sortproduction. VạnMộc10/10seedlặpổnđịnh97địch/43hòm/72cây/6spring/10vine,auditreachableđạt.
- Gatefixture:realm8,thiếutừngô7,15999999LTđềuchặn,persist0/savekhôngđổi.Đủ16tr→0/900s;100tr→84tr,persist1. GenMapnémloitrướcthukhôngđổisave;resumeGtiền0sameraid,phí/raids/persistdelta0. Khôngthêmretry.
-100000mẫuMỖInhánh:bossgear6=35073,gear7=12043,r8=0,thtam100000. Chesttmlc19859,thtam100000. Bonus thườngthtam1962,vnlm7111(cònREDS/GOLDSđúngnhóm). Bảngthườngm1 r4/r5/r6=24988/9968/811;m1.2=30132/12008/992;m2=50109/19958/1546.0IDlỗi/undefined/r8. Khôngép RNGkhớpkỳvọngtuyệtđối.
- Bossfixture:.9scảnhbáo0hit→chưởng81.9raw;lao.9scảnhbáo,đợt1hit85.8;châm10/14,mưa5/7. Spring100→108HP/1s,vine108→103HP+slow.25.3600update+tickpaused giữdigestG/P/MMD/enemynguyên.60update/drawblankassetkhôngthrow/fault.
- Killthật hurtE→sealedfalse,1xác/1đàn/1creditpending;dropidempotent. Gọiwinngoàiđànkhôngover/khôngcredit;đủđànwin1credit,mónthtamnhặtthậtvàsafetheoenginevàokhochưagiámđịnhsave.unap.thtam=1;winlặpcreditvẫn1. Killrồithua0credit. TakeItemthật3tâm→đànmởkhônggiếtboss,win0credit.60bossclaimw/a=true/true,lần3false,4nhânvậtđúngdòng,khôngđộnghk/tu.
- Chat:210snapshotcũprefixbấtbiến,214/214TK26roundtrip;TK23cũđọclạiđúng. WriterGIẢgửithườngvàkhoer7/tmlc,4keysname/realm/text/t;TK26gear62byte,tmlc69byte. Emoji36giữnguyên,câulànhqua,từtụcrõchặn;permissiondeniedgiữnháp/mởsending. Khôngchat/Firestorethật.
- Menu3mụcchỉmởkhibấm,hubbanđầukhôngsbPan,khôngoverlaytựbật.390×844menu3cơduyênnằmtrong6ômụcSựkiện,right≤359.5,bottom≤623.11.390×476right≤344.96,bottom≤402.4sauanimation;CSSscopedcy28-threegiảmcỡtrongviewportthấp,khôngthaybalance. BảngVạnMộcrộng358,x16..374,y84..388.02ở476;nhãnkếtthúc190.8trướctên198.8,khôngđè;0lượtdisabled/opacity.45,cólượtbật,cácbộđếmđộclập. scrollWidth390cảhai. TouchHUD476:nútTìm46×46,Đánh88×88,Túi46×46trongkhung. CổngmmhiệnThiênTiên/cặpr7/16tr;đànđượcdrawtrongfixture.
- FixtureiframeCSPconnect-none,storageRAM,auth/cloudbỏCHỈfixture,RAF/timertắt;pixelread/exportảnhtrắngtheogiớihạnmaskcôngcụ. Bùnodeadmin/logincấutrúcplaceholderẨNchỉfixturevìbrowserlượcchúng,khôngvàotàikhoản. Khôngtuyênbốnghiệmthumỹthuậtnative/FPS/SafariiOSthật/bànphímthật. Hai lô kiểm gộp từngquá20sgiới hạn và bịreloadđãchạylạitừngmapnhỏđủ70/70,bảnkhôngcommitWIP.

### 7. Triển khai và checklist iPhone
Thứtựgame→phụlụcnày→rootCHỈhrefv27→v28. Mỗicommitrefetchtree,kiểmcúpháptấtcảscriptinline;khôngRESTPOST. HashPATCHES/root,PagesHTTP200,12packvàđốichiếutừngbytevớiblobcommitsẽbáoriêngSAUkhiquan sát,khôngghitrướckếtquả.
ChủthửiPhone:trangchủVàoGamev28/ghinhớnhưcũ;ThiênTiên/cặp7/hóađơn16tr+extras;vàomộtlần;vòngspring/vinevà4telegraph;gom3tâmhoặcboss→nhặtđồ→đứngđàn;menuchính3cơduyên/0lượtmờ/đếmriêng/khoeđồmới;xoaymáy/bànphímmở/standaloneẩnnền,mấtmạngkhiRAMcònkhôngthuphílại. OSgiếthẳnRAMkhôngphảilưunguyêntrận. Testcảmgiác/FPS/Safari làgiớihạnthiếtbị,chủkhôngcầnlạiharnesssố.


## PHỤ LỤC v29 — Loot lấy cảnh giới làm xương · 11/12/2026

### Phạm vi và cách đọc
Chỉ sửa client chính và nguồn rơi trên sáu phó bản tự làm. Hai map gốc Thất Tinh Môn / Huyết Ảnh Cấm Địa không sửa. Không đổi công thức, LT, base, mini-game, cổng, phí vào, combat, shop max r4, backend/rules, thanh toán, dữ liệu lưu hay bảo vệ HTTPS/hostname/session. Không đăng nhập game, không tạo QA và không phát request Firestore.
Đây là **thiết kế xác suất v29 đã rà tĩnh và kiểm thử hàm cô lập**, không phải số đo farm iPhone. Các tỷ lệ dưới là mỗi lần nguồn được tạo, không phải tỷ lệ nhặt thành công/thoát. Trang bị thật mang tiền tố g:; bảo vật đỏ ITEMS.r=5 KHÔNG tự biến thành trang bị và không mở cổng Côn Khư.

### 1. Bản đồ cảnh giới — công thức, phí, base GIỮ NGUYÊN
Giá LT đang có hiệu lực lấy BAL.realmLt, không dùng LT lịch sử trong literal REALMS. Tên dùng REALMS[index].n.

| Từ → đích | Vật phẩm tiêu | Công thức nguyên liệu | LT / base |
|---|---|---|---|
| 0 Phàm Nhân → 1 Luyện Khí | tcdan, Luyện Khí đan | tcthao ×2 | 3.000.000 / 85% |
| 1 Luyện Khí → 2 Trúc Cơ | ndqua, Trúc Cơ quả | tt_lo ×3 + gv_nang ×2 | 6.000.000 / 70% |
| 2 Trúc Cơ → 3 Kim Đan | abld, Kim Đan linh dịch | hlchi ×3 + hl_tam ×1 + ah_phach ×1 | 12.000.000 / 55% |
| 3 Kim Đan → 4 Nguyên Anh | htdan, Nguyên Anh đan | hn_hoa ×3 + lb_phien ×3 | 25.000.000 / 40% |
| 4 Nguyên Anh → 5 Hóa Thần | lhdan, Hóa Thần huyền đan | ht_tuy ×3 + hk_thach ×2 | 45.000.000 / 34% |
| 5 Hóa Thần → 6 Luyện Hư | htchau, Luyện Hư linh châu | lm_tinh ×5 + hv_tinh ×4 | 70.000.000 / 28% |
| 6 Luyện Hư → 7 Hợp Thể | dtthai, Hợp Thể đạo thai | ty_can ×5 + dv_tinh ×3 | 100.000.000 / 22% |
| 7 Hợp Thể → 8 Độ Kiếp | dkchau, Độ Kiếp lôi châu | dl_tinh ×3 + lk_moc ×2 + cu_sa ×2 | 140.000.000 / 17% |
| 8 Độ Kiếp → 9 Thiên Tiên | ptan, Thiên Tiên ấn | tm_ngoc ×4 + tv_vu ×3 | 200.000.000 / 12% |
| 9 Thiên Tiên | Không còn bước tiếp | Không thêm vật phẩm/cảnh giới giả | Không có |

Đây là base trước hỗ trợ; không sửa tdChance, đạo quả, giám định, trợ lực và mini-game. Không đổi phần chi phí/tiêu bảo vật phụ đã có trong engine.

### 2. Đối chiếu nguồn TRƯỚC — nguyên liệu từng bước
- tcthao: dược viên Thất Tinh Môn, pnHarvest(garden) cho 1 cây; recipe thực là 2 cây, mô tả cũ có chỗ ghi 3 không phải công thức đang chạy.
- tt_lo: Thất Tinh Môn, quái không boss/không cult ban đêm 28% thêm 1. gv_nang: boss qt=docgiao + qtBoss cho 1, 35% thành 2. Thất Tinh Môn là nguồn chủ đích; Cốc v19 dùng lại docgiao nên ăn nhầm nhánh này.
- hlchi: cây Huyết Linh Chi ở Huyết Ảnh. hl_tam: Huyết Liễu Mẫu Thụ cho 1, 30% thành 2. ah_phach: dị tượng Âm Hồn gom đủ 5 hồn tinh cho 1.
- hn_hoa: hạ quái không boss/không cult khi dtCur('nguyet'), 30% thêm 1; lb_phien: e.lbBoss cho 1, 40% thành 2. Hai nguồn là dị tượng cũ, không có nguồn boss HTĐ/Cốc trực tiếp ổn định cho công thức này.
- ht_tuy: kết thúc dị tượng Huyết Trì còn sống cho 1, 35% thành 2. hk_thach: giám định đồ thật r5+ có 30% mỗi món, là cơ duyên ngoài phó bản. Côn Khư cũ không có nguồn recipe chuyên biệt.
- lm_tinh: thu hoạch Linh Điền/động phủ cho 1–3 theo tổng cấp; Hư Không mỗi boss cũ 15% thêm 1, rương vua có 1. hv_tinh: Huyết Vũ, quái 30%; Hư Không mỗi boss 15%, rương vua 1.
- ty_can: Hoàng Linh Thụ Yêu leader cho 2, elite 60% thêm 1. dv_tinh: mini-game đạo vận >=75% cho 1, >=92% cho 2. Thiên Uyên cũ mọi boss cho ty_can cố định và các roll TU27_MATS: ty .4, dv .3, dl/lk/cu .2 mỗi loại, tm .15, tv .12; ba rương boss lần lượt [ty,ty,dv], [dl,lk,cu], [tm,tm,tv] — đủ ba bước nhưng trộn tầng ngay khi còn Luyện Hư.
- dl_tinh: luyện đan thành Cực phẩm cho 1. lk_moc: boss Huyết Liễu khi realm>=7. cu_sa: Âm Hồn khi realm>=7. tm_ngoc: Huyết Liễu realm>=8 cho 1 (40% thành 2), Linh Bảo boss realm>=8 có 45% thêm 1. tv_vu: đạo vận >=90% khi realm>=8, 1 hoặc 2 khi >=97%.
- Huyết tế đàn Huyết Ảnh gọi hmMat(2), chọn đều nguyên liệu recipe cảnh giới kế tiếp; cây hlchi (pnHarvest kind tc) có 40% gọi hmMat(1). Đây là nguồn tổng quát có chủ đích trên MAP GỐC, giữ nguyên. Khi đang Luyện Khí có thể ra tt_lo hoặc gv_nang; đây cũng là nguồn độc nang ngoài boss. Khi Trúc Cơ, có thể ra hlchi/hl_tam/ah_phach.
- Vạn Bảo Luân WSEG: ngoại trang, LT và vé; nhánh Pháp Bảo PB25: LT, thuốc, trang bị r4–8, không có các nguyên liệu recipe trên. Không lấy vòng quay làm nguồn bắt buộc cho đột phá. Shop trang bị tối đa r4 giữ nguyên; không thêm nguyên liệu recipe vào shop. Các gói cấp vật tư/nạp và công cụ quản trị không phải nguồn rơi PvE, không thay đổi/thử giao dịch.

### 3. Phân phó bản đúng tầng — TRƯỚC → SAU
| PB / cổng cảnh giới / trang bị | Nguồn recipe sau v29 |
|---|---|
| Thất Tinh Môn: 0–1, tối đa r3 | Giữ nguyên tcthao cho 0→1; tt_lo/gv_nang cho 1→2. Chỉ đọc. |
| Huyết Ảnh: 1–2, tối đa r3 | Giữ nguyên hlchi/hl_tam/ah_phach cho 2→3; tế đàn phụ trợ theo realm. Chỉ đọc. |
| HTĐ: 3+, r3+ | 0 nguồn boss recipe riêng → boss 1 lb_phien, 35% thêm 1. Hòm và quái có hn_hoa/lb_phien. |
| Cốc: 3+, r4+ | gv_nang 1–2 → hn_hoa 1, 35% thêm 1. Hòm và quái có hn_hoa/lb_phien. |
| Côn Khư: 4+, r5+ cả hai món | 0 nguồn riêng → boss chân/đỉnh 1 ht_tuy, boss lưng 1 hk_thach; mỗi boss 35% thêm 1 cùng loại. Hòm/quái chia đều hai loại. |
| Hư Không: 5+, r5+ | Mỗi boss lm/hv 15%/15% → 35%/35% độc lập. Giữ 1lm+1hv rương vua, thêm nhánh hòm/quái. Trang bị r6 dùng vào Thiên Uyên. |
| Thiên Uyên: 6+, r6+ | Trộn cả 7 vật liệu bất kể realm → lọc theo realm: 6=[ty,dv], 7=[dl,lk,cu], >=8=[tm,tv]. Mỗi boss bảo đảm pool[0] +35% mỗi loại trong pool. Mỗi rương boss 3 nguyên liệu, xoay theo chỉ số boss, chỉ lấy đúng pool. Hòm/quái có nhánh riêng cùng pool. Trang bị r7 cho cổng Vạn Mộc. |
| Vạn Mộc: 9, r7+ cả hai món | Không có đột phá sau Thiên Tiên, không phát recipe thấp giả. Giữ mmtam/vnlm/thtam/tmlc và chuỗi nhiệm vụ, thêm trang bị r5/r6/r7 theo bảng. |

“Hòm” áp dụng đúng các type crate/cabinet/vault/safe/chest/bosschest/cache/secret tạo lúc genMap; không áp dụng bones, herb, tcnode, icenode, xác quái hay phát sinh sự kiện sau đó. Mỗi hòm HTĐ/Cốc/KS/HK/TU có 6% THÊM 1 nguyên liệu chọn đều trong pool (riêng rương boss TU giữ 3 ô recipe, không cộng thêm 6%). Quái không boss và không cult có 1,5% thêm 1 cùng pool. Các xác boss dùng nhánh boss, không cộng nhánh quái. MM không có pool recipe.
Trong sáu map tự làm, btmKill không chạy nhánh vật liệu cũ theo hình quái/dị tượng; btmDrop chỉ nhận vật liệu trong pool map, tránh Huyết Nguyệt/Huyết Trì phát nhầm tầng. Nguồn ngoài phó bản (giám định, đan, đạo vận, động phủ) vẫn là phụ trợ như cũ; không đổi công thức mini-game. Hai map gốc gọi lại nguyên hàm cũ.

### 4. Boss Cốc và toàn bộ nguồn độc nang
“ttt” = **Thất Tinh Môn**, boss **Vạn Độc Giao Vương**. Tên đúng là **Giao Vương Độc Nang** (gv_nang), không có item tên “Độc Nan”. Là nguyên liệu giai đoạn Luyện Khí, dùng 2 nang +3 Thất Tinh Lộ để luyện Trúc Cơ quả.
Nguồn rơi trước v29: (1) boss Giao Vương ở Thất Tinh Môn, 1 hoặc 2 (35%); (2) Huyết Viêm Cổ Ma tại Cốc do cùng qt=docgiao, cùng lượng; (3) Huyết tế đàn Huyết Ảnh hmMat(2) khi người chơi Luyện Khí, mỗi ô 50% chọn nang; (4) thu cây Huyết Linh Chi ở Huyết Ảnh, 40% gọi hmMat(1) khi Luyện Khí, nên xác suất nang hiệu dụng 20%. Không thấy ID gv_nang trong bảng hòm tĩnh, WSEG/PB25 hay shop. Các hàm cấp vật tư tổng quát lấy recipe không phải “rơi”.
Sau v29 chỉ BỎ nguồn (2). Các nguồn (1)/(3)/(4) giữ nguyên. Cốc thay bằng **Huyết Nguyệt Hoa ×1 chắc chắn, 35% thêm ×1**; EV 1,35 Hoa/boss. Không phát trọn đan: cần ghép với Tàn Phiến (hòm/quái cùng map hoặc boss HTĐ), vẫn tôn trọng công thức 3+3 và phí/base. Boss HTĐ thiên về Tàn Phiến, boss Cốc thiên về Nguyệt Hoa, tránh hai boss chung một drop đặc trưng.
Màu Cốc: bộ sprite/16 frame/kích thước/shape/AI như cũ, tạo canvas cache đổi tông từ xanh độc–tím sang **đỏ huyết trầm/đỏ ma**, filter grayscale+sepia+saturate8+hue310+brightness.85; hạt/mảng sáng #ff405a, tối #a01034, kỹ năng #e52d50/#ffd2cd. Không đổi palette QT.docgiao hay QCF.docgiao chung, nên Giao Vương map gốc không đổi màu.

### 5. TRANG BỊ thật — tỷ lệ TRƯỚC → SAU
Tỷ lệ mỗi HÒM/XÁC, KHÔNG phải mỗi ô roll bảo vật. Mỗi rank là phép thử độc lập, có thể cùng r5+r6/r7. Các nhánh mới không nhân luck/pet, không nhân số ô xác; roll bảo vật cũ vẫn giữ luck/pet và +10% tương đối ở Cốc. Pool mới chỉ pháp khí/pháp y cùng rank, loại túi để phần thưởng dùng được cho cổng; wConv giữ dòng nhân vật. Không thay cửa hàng, không phát thẳng vào save.

| PB | Hòm thường r5 | Hòm boss r5 | Xác boss r5 | Quái thường r5 thêm |
|---|---|---|---|---|
| HTĐ | 0 → 2% | 0 → 12% | 2% → 20% | 0 → 0,3% |
| Cốc | 0 → 2,5% | 0 → 15% | 3% → 25% | 0 → 0,4% |
| KS | 0 → 3% | 0 → 20% | 12% → 25% mỗi boss | 0 → 0,5% |
| HK | 0 → 3,5% | 0 → 20% | 16% → 20% | 0 → 0,6% |
| TU | 0 → 4% | 0 → 22% | 25% → 28% | 0 → 0,7% |
| MM | 0 → 4,5% | 0 → 25% | 0 → 0 (giữ ưu tiên r6–7) | 0 → 0,8% |

| PB / nguồn | r6 trước → sau | r7 trước → sau |
|---|---|---|
| KS xác boss | boss phụ .5%, chính2% → giữ nguyên (pool GEAR25_CHAOS cũ) | 0 →0 |
| HK hòm thường / hòm boss | 0→1% / 0→15% | 0→0 |
| HK xác phụ / vua | 3%→5% / 8%→10% | 0→0 |
| TU hòm thường / boss | 0→1,5% / 0→18% | 0→0,15% / 0→3% |
| TU xác mỗi boss | 24%→28% | 2%→3% |
| MM hòm thường / boss | 0→2% / 0→22% | 0→0,3% / 0→6% |
| MM xác boss | 35%→40% | 12%→15% |
Các ô không nêu ở HTĐ/Cốc/KS giữ 0 nhánh mới. Thưởng chọn r6 Hư Không / r7 TU và MM, số boss tích lũy, mốc 10/25/30, điều kiện thoát giữ nguyên. Hòm Thiên Đạo lồng trong đồ và tỷ lệ mở nhóm 0/4/5/6/7/8 không sửa; KHÔNG đánh đồng tỷ lệ nhóm bảo vật với trang bị thật.

**Nguồn quái/tu sĩ có sẵn phải tính riêng:**
- HTĐ: tu sĩ nguồn tier2 có 6% phx (trừ vai tank) +4% a8 độc lập; vai tank không có phx. Sau cộng 0,3% nhánh mới, xác suất có ít nhất một r5 là 10,03072% với vai không tank, 4,288% với tank; trước 9,76% /4%. Không cộng nhầm vào quái thường không vũ khí. Các tu sĩ được map khác dùng botWk phụ thuộc realm.
- Cốc: bốn tu sĩ v19 cầm r4, không r5 sẵn; sau thêm0,4%. Không đổi vũ khí đang đánh/AI.
- KS: tại cảnh giới cửa vào Nguyên Anh index4, botWk ra r4/r5/r6 mỗi1/3. V29 giữ r5 1/3, BỎ món r6 native đã tạo trong xác tu sĩ (không sửa vũ khí combat); sau độc lập +0,5% cho tổng r5 33,6667%. Boss vẫn có nhánh r6 .5%/2% riêng như trên.
- HK: tại index5, botWk ra r5/r6/r7 mỗi1/3. Giữ r5 vàr6, bỏ r7 native; tổng r5 sau 33,7333% với +0,6%. Khi người chơi tăng realm, phân bố botWk gốc đổi; không được dùng 1/3 cho mọi realm.
- TU: tại index6, native r6/r7/r8 mỗi1/3. Giữ r6; chỉ giữ 6% số món r7 đã roll (hiệu dụng2%/tu sĩ ở index6), bỏ r8. Sau thêm0,7%r5; các nhánh hòm/xác boss cấp r7 theo bảng. Ở index7, r7 native cũng1/3 nên hiệu dụng2%; index8+ native r8 bị bỏ, r7 qua hòm/boss/cơ duyên.
- MM index9: botWk bị cap8 nên native cầm r8 rồi chết rơi r8 100% ở sáu tu sĩ — trái mô tả v28 “không r8”. V29 bỏ món r8 ở danh sách xác, KHÔNG sửa vũ khí combat. Mới thêm0,8%r5; r6/r7 chính ở hòm/boss/cơ duyên. Không khẳng định bản v28 thật sự không r8 chỉ vì phụ lục cũ ghi vậy.
Những giới hạn native chỉ nằm trên danh sách đồ rơi của tu sĩ sáu map tự làm; không xóa vật phẩm đã sở hữu, không sửa save, không thay map gốc. Không tự “hạ cấp” r8 thành một r7 bảo đảm gây tràn đồ.

**Vì sao các con số này:** HTĐ/Cốc cần giải nghẽn cặp r5 trước KS, nên thêm nhánh2–2,5% mỗi hòm thay vì nhân tỷ lệ bảo vật .88%; xác boss20–25% chứ không bảo đảm. Với20hòm+bảo rương+1boss, chưa tính tu sĩ/quái, cơ hội >=1r5 xấp xỉ53,0% HTĐ và61,6% Cốc/lượt; hai lượt tương ứng77,9%/85,3% (độc lập, nhặt/thoát đầy đủ). Không hứa đúng món/cặp sau hai lượt. KS tăng nhẹ hơn vì đã có3boss và nguồn native r5; HK/TU tăng r6; TU r7 vẫn hiếm, MM mới thiên r6–7. Mỗi quái chỉ0,3–0,8% thêm r5, tránh lượng đông biến thành bảo đảm.

### 6. Hai map gốc — CHỈ ĐỌC
| Map | Hòm thường / boss (trang bị r5 trực tiếp) | Quái/boss | Recipe / quyết định |
|---|---|---|---|
| Thất Tinh Môn | Không có nhánh g:r5 trực tiếp trong lootFor/chestLoot | Boss cầm hammer/r4 armor, tu sĩ botWk ở tram r0–2, không nhánh r5 v29 | tcthao, đêm tt_lo, Giao Vương gv_nang; giữ nguyên |
| Huyết Ảnh | Không có nhánh g:r5 trực tiếp trong lootFor; bảo vật r5 không là trang bị | Cửa index1–2; botWk ra tối đa r4, boss cầm shock/a5(r4); giữ nguyên | hlchi/hl_tam/ah_phach + hmMat tùy realm; giữ nguyên |
Hộp thưởng lồng/giám định/cơ duyên ngoài map là đường khác, không gán xác suất trực tiếp vào hòm vật lý. Huyết Ảnh drop/luck còn scale theo cảnh giới; không dùng một tỷ lệ bảo vật cố định để tuyên bố toàn bộ r5 của mọi nguồn.

### 7. Kinh tế — cập nhật trạng thái “phân bố tạm”
Giữ loot nền, giá bán, phí vào, cổng, số ô, phí giám định và mọi mini-game. Cốc vẫn +10% tương đối từv27; ô xác boss hệ số2 giữ nguyên, không nhân thêm hai lần tỷ lệ g:. Không bán r5/r6 ở shop. V29 thêm nguồn recipe để farm thật trong cùng giai đoạn, tránh bắt chờ thời tiết/hoạt động ngoài; vật liệu nên giữ luyện đan, không giả định bán chúng thành thu nhập chắc chắn.
Mốc mô hình PATCHES cũ để so: TTM .262tr/phút, HuyếtẢnh .342; HTĐ .237, Cốc .853, KS .415 (snapshotv25, chưa có đủ boss/địch v27); HK .7498–.8331; TU1.14–1.27; MM2.1477–2.3864. Đây không phải telemetry. TU công thức đúng dùng20%hiện thực ×75%thắng, không80%.
Mặt bằng giá danh nghĩa pool pháp khí/pháp y của Hàn Lập lấy CW26_BANK: r5 TB8,1667tr (6món), r6 TB27tr (6món), r7 TB43tr (hlw7+tu27_hmy). Khác nhân vật có pool khác, giá định danh không đảm bảo giá bán. Với **một đơn vị so chuẩn =10hòm thường+1hòm boss+10quái thường+1xác boss**, chỉ r5 thêm so với nhánh trực tiếp cũ tạo EV: HTĐ .53món=4,3283tr, Cốc .66=5,39tr, KS .68=5,5533tr, HK .65=5,3083tr, TU .72=5,88tr, MM .78=6,37tr. Áp dụng20%×75%/15phút chỉ tương đương +.0433/.0539/.0555/.0531/.0588/.0637trLT/phút cho đơn vị so chuẩn, **không phải dự báo tổng lượt có đúng số nguồn này**. Chưa tính r6/r7, recipe, đồ bị lọc hoặc vật tư; không cộng các delta này máy móc vào snapshot cũ để giả tổng mới đã đo.
Trần r6/r7 tăng vừa phải như bảng, đồng thời bịt native r6 tạiKS/r7 tạiHK/r8 tạiTU-MM; loot tự bán thực tế không nhất thiết tăng cùng mọi nhánh. Lý do quan trọng để không “nhân gấp10 mọi tỷ lệ”. Nguyên liệu boss Cốc EV giá danh nghĩa 2,7tr độc nang →6,75tr Nguyệt Hoa (+4,05tr), nhưng là vật tư giữ luyện htdan chứ không cộng như tiền thu về.
**Trạng thái mới:** phân bố v29 đã rà nguồn, công thức/tier và xác suất bằng hàm; các mốc LT/phút cũ là đường cơ sở lịch sử, KHÔNG tái xác nhận thành thu nhập v29. Đo LT/phút ròng và nhịp sống sót Safari/iPhone vẫn cần playtest chủ game; chưa có telemetry tự nguyện. Không khẳng định đã rà tổng kinh tế bằng một mô phỏng ít nguồn.

### 8. CHỜ ANH DUYỆT / giới hạn nghiệm thu
1. Không tìm thấy thiếu nguồn ba bước thấp trên hai map gốc: đủ cây/đêm/boss/dị tượng. Nhưng mô tả cũ có chỗ nói3cây trong khi recipe2; không sửa mô tả map gốc ởv29 theo lệnh bất động.
2. Huyết Ảnh vẫn có nguồn hmMat tổng quát và phụ trợ ngoài phó bản vẫn còn. Nếu muốn CẤM hoàn toàn farm vật liệu cao ở map thấp, phải duyệt sửa map gốc/nguồn phụ trợ; v29 chỉ bảo đảm mỗi bước có đường farm cùng tầng và lọc sáu map tự làm.
3. Không tạo phó bản mới cho Hợp Thể/Độ Kiếp: dùng Thiên Uyên theo pool realm, giữ cổng6+ như giao nhiệm vụ. Muốn mỗi cảnh giới một map/cổng độc lập cần duyệt riêng.
4. Chưa thay cơ chế giám định/bảo vật dùng đột phá, chưa sửa shop/vòng quay/gói nạp, chưa phát hay xóa vật phẩm của người chơi. Không thử thanh toán.
5. Chưa test đăng nhập thật, trận co-op thật, Safari/iOS FPS hay màu trên màn iPhone. Test hàm cô lập và parse không phải kiểm định chạy toàn bộ game trên máy chủ thật.

### 9. Kiểm chứng trước triển khai
Đọc3blob qua Git Data tree/blob API từmain b1f36132a4e0d32b99708e7a12f999d0122ac08a; blobgame cce21d0df29272267ee090abbc04fd1848ae5a03, PATCHES833006e8b6f095601c7557d89f8ca6f05a8d8d54, root45595c7c7ef4aa05ced2de0a806ceb95511ff203. SHA trong bàn giao ban đầu là commit từng file, không nhầm với blob.
Parse22inline scripts bằng Acorn8.14.1 không thực thi game. Fixture hàm chỉ dùng dữ liệu giả trong tabGitHub, không load game/session/save/Firestore:44kiểm pool/delegate,10000kill bossCốc không gv_nang,300000roll trang bị boss HTĐ/Cốc/KS khớp20/25/25% trong sai số. Kiểm native r6KS/r7HK/r8TU-MM bị loại đúng, không sửa combat. Re-fetchmain trước mỗi lần commit, không upload WIP. Root chỉ đổi đích location.href từ?v=28 sang?v=29. Kiểm cuối blob/live từngbyte và SHA được báo trong bàn giao sau deploy (không ghi trước kết quả chưa quan sát).

### Mốc commit game đã đọc lại
Game commit f62ee54b59f8c57957846b4023206df775098172, blob c2fa857b4c198f3f2be89160353a4f8e04bb8981, 2.526.241 byte. GitHub lưu toàn bộ 1.831 xuống dòng theo CRLF; bỏ CR thì khớp chính xác buffer đã kiểm thử (2.524.410 byte LF). Đọc lại blob và parse/compile đủ22script thành công. Chưa dùng kết quả này thay cho xác minh live; kiểm byte live thực hiện sau đủ3file.


## V30 - Art quai cho sau pho ban - 2026-12-11

Pham vi: chi thay nguon ve quai; giu nguyen bao ve hostname, phien dang nhap, Firestore sessions, save online, cong thuc dot pha, le phi, base ti le, shop, mini-game va loot v29. Khong lay game offline trong zip. Hai map That Tinh Mon va Huyet Anh Cam Dia khong doi. Tu si nguoi giu art cu.

Nguon art: handoff/tien_kiem_lac_gioi.zip, file quai_vat_pho_ban.html. Tich hop rieng hai IIFE COC_HQ va THIEN_KS_HQ, doi ten export thanh NK30_COC va NK30_TK de cach ly. Bake 24 khung moi che do idle/walk/attack, canvas 96 x 96; cache mot lan theo loai quai, hang doi tung loai, fallback art cu khi chua san sang. Khong ve lai hinh nang moi frame. Toc do 8 fps, boss 7 fps, lat ngang va tint trung don giu trong engine. Khong cat sheet.

PNG nguyen trong handoff/bai-nop/: ma_fire-v30.png, ma_ice-v30.png, ma_guard-v30.png, ma_wisp-v30.png, ma_twin-v30.png, ma_boss-v30.png. Moi file 2304 x 288, 24 cot x 3 hang, o 96. Da doi chieu tung byte voi PNG xuat goc; link game dung query pixels=original-v30 de tranh ban cache 2048 cu.

Phan bo de de go/doi tung slot:
- Huyen Thien Dien: htd_banghoho -> ma_guard (Am Binh, HP 150 / sat thuong 15); htd_dungthach -> ma_ice (Ho Phap Thach Tuong, 260/22); boss -> ma_boss (Huyen Am lao to, 2300/34, giu 4 chieu).
- Hu Khong Tiet Diem: Thu Vuong -> ma_boss; Hu Anh Ma Quan -> ma_guard; Tinh Ha Cu Thu -> ma_ice; Liet Khong Yeu Hoang -> ma_fire; hu khong thu hkv -> ma_twin; ho ve -> ma_guard; quai trieu hoi -> ma_wisp.
- Lac Ma Coc (canvas): hhq -> coc_corpse; hdx -> coc_leech; hvm -> coc_rift; hac -> coc_guard; hlty -> coc_skull; boss -> coc_boss.
- Con Khu Son (canvas): stone -> ks_sentinel; shade -> phantom; elite -> ks_yeti; general -> wolf; boss tang 2 -> boss_ice; boss tang 1 va 0 -> boss_sword.
- Thien Uyen Bien Thanh (dung lai nhom Coc, canvas): ho ve -> coc_guard; tinh anh tiger -> coc_leech; boss tuIndex 0/1/2 -> coc_boss/coc_guard/coc_skull.
- Van Moc Linh Lam (nhom Thanh Van, canvas): Thu Yeu -> thien_tree; Mang Xa -> thien_snake; Thu Hoang -> thien_boss.

Moi chi so khac giu v29; day la gan hinh vao slot co san, khong doi ten/chi so/AI theo ten mau nguon. Khong tao them loai quai, khong thay cau truc map. Chua dung cac mau du hoac hai mau bo sung HTD ma_scorpion/ma_crow; chua bo sung bo 14 con 128 x 128 theo spec cu. Human/cult art giu nguyen.

Kiem tra truoc luu: 34 khoi script qua Acorn; doi chieu toan bo noi dung editor. Bo phan ngoai block art V30 va mot dieu kien render khop nguyen van v29. Trang chu doi link v=29 sang v=30; trang xem thu khong sua them theo lenh moi nhat.


## V31 - Ngoai trang bon nhan vat - 2026-12-11

Nguon: nhat-kiem-nop/ngoai_trang_module_pack.zip, commit edb0ab5, ngay 2026-12-11. Zip 10160 byte: HUONG_DAN_TICH_HOP.md 4655 byte; js/ngoai-trang-langphong.js 24644 byte; js/outfits-data.js 2704 byte. Da doc toan bo ba file, tu compile hai JS, khong phat hien Firebase/auth/session/save/localStorage/mat khau/thanh toan hay gui du lieu ra ngoai. Canvas save/restore chi la trang thai ve. Khong sua repo nhan bai.

Gan theo guide: chep nguyen module vao lac-gioi-2d-client/js/ngoai-trang-langphong.js; script src truoc </body>. Luu ban du lieu goc tai lac-gioi-2d-client/js/outfits-data.js de doi chieu, KHONG chay file nay nhu mot script gan lai const. Noi dung bang OUTFITS duoc thay truc tiep trong js/game.js nhung san o lac-gioi-2d-client/index.html. Expose window.__TT_PACK={TT_SK,TTI,ttImg} ngay sau ttImg trong block js/hanlap.js.

Phan tu noi them theo yeu cau chu game: ntChar31/ntView31 cho chon rieng 4 nhan vat trong Tu; ntEquip31 ghi bo mac rieng, hanlap giu save.outfit cu, ba nhan vat con lai dung save.outfitWear[ch]. Quyen so huu van la save.outfits, mua/mac/go van qua handler cu va persist() cu. Khong tao localStorage hay cloud writer moi. normalizeSave khong loai truong nay; toan bo save van duoc serialise boi luong cu theo tai khoan.

Bang ve: ntAvatar31 -> ntBody cho hanlap; ba nhan vat khac -> ntFx31(back -> renderer cu -> front). Gan trong renderNT, csHero (Chon phai/chan dung), drawHub va local player battle. Trong tran hanlap van dung hlDrawPlayer/ntBody; loivan/uyen/hoadiep duoc boc SKINFX.back/front quanh drawPlayer cu. Khong thay renderer NPC, AI hay map. Palette ao moi chi danh cho Lang Phong theo goi goc; ba nhan vat con lai giu hinh than nhan vat va deo FX cua bo dang mac theo guide. Mau ao khong duoc tu ve che them cho ba nhan vat nay.

Hieu nang: giu cache anh nhuom TTI cua module (tao mot lan); Tu cap nhat toi da khoang 24 khung/giay va bo qua canvas ngoai khung nhin. Cac hieu ung ve dung vong lap gioi han cua module. Chua do FPS tren iPhone that.

### OUTFITS cu -> moi
Gia theo LT trong game. Dau '-' la chua co trong v30. Khong bo bo cu nao.

| ID | Ten | Pham cu -> moi | Gia cu -> moi |
| --- | --- | --- | --- |
| mecngoc | Mac Ngoc An Si | r4 -> r4 | 4000000 -> 4000000 |
| tukim | Tu Kim Dao Bao | r5 -> r5 | 6000000 -> 6000000 |
| bachy | Bach Y Kiem Tien | r5 -> r5 | 8000000 -> 8000000 |
| hoalien | Hoa Lien Tan Nhan | r6 -> r5 | 10000000 -> 10000000 |
| huyety | Huyet Y Ma Ton | r6 -> r5 | 12000000 -> 12000000 |
| thanhvan | Thanh Van Dao Bao | - -> r4 | - -> 4500000 |
| uminh | U Minh Anh Vuong Bao | - -> r4 | - -> 5500000 |
| bangtam | Bang Tam Han Bao | - -> r5 | - -> 7000000 |
| thanhlong | Thanh Long Chien Bao | - -> r5 | - -> 8500000 |
| tuloi | Tu Loi Thien Ton Bao | - -> r5 | - -> 13000000 |
| tinhhai | Tinh Hai Luan Hoi Bao | - -> r5 | - -> 15000000 |
| phuonghoang | Loi Don Han Lap Y | - -> r6 | goi ghi 18000000, KHONG ap dung mua |
| daibang | Kim Si Dai Bang Bao | - -> r6 | goi ghi 20000000, KHONG ap dung mua |
| hondon | Hon Don Chi Ton Bao | - -> r6 | goi ghi 22000000, KHONG ap dung mua |

Theo xac nhan moi nhat, ca ba bo r6 VAN HIEN trong Tu va co preview FX cho bon nhan vat, nhung CHUA MO. Khong mua, khong quay, khong su kien; curOutfit va equip handler deu chan r6 ke ca du lieu cu/nhap san co flag. Renderer da san sang de xem truoc, khong mo quyen mac r6 o dot nay.

### Van Bao Luan PB25
Giu phi 3000000 LT/luot, 30000000 LT/10 luot, kiem tra online/phien/raid/busy cu, pool trang bi va cac giai cu. Them 6 bo moi r4/r5. Tong trong so van 1000000. Chi giam trong so giai 500000 LT tu 350000 xuong 341500 de danh 8500 cho ngoai trang; cac trong so giai cu khac giu nguyen. Ti le moi:

| Giai | Ti le moi |
| --- | ---: |
| 500000 LT | 34.15% |
| 1000000 LT | 30% |
| Dai Hoi Xuan dan x3 | 3.8989% |
| Trang bi vang r4 | 30% |
| Trang bi do r5 | 1% |
| Trang bi Hon Don r6 (KHONG phai ngoai trang) | 0.1% |
| Trang bi Hong Mong r7 | 0.001% |
| Trang bi Thai So r8 | 0.0001% |
| Thanh Van Dao Bao r4 | 0.3% |
| U Minh Anh Vuong Bao r4 | 0.3% |
| Bang Tam Han Bao r5 | 0.0625% |
| Thanh Long Chien Bao r5 | 0.0625% |
| Tu Loi Thien Ton Bao r5 | 0.0625% |
| Tinh Hai Luan Hoi Bao r5 | 0.0625% |
| TONG | 100% |

Trung bo moi: ntSt()[id]=true, mo so huu trong Tu de mac ngay cho nhan vat da chon; khong tu doi bo dang mac. Trung bo da co: r4 doi 400000 LT, r5 doi 800000 LT. Xu ly tung giai theo thu tu nen lap trong cung lan quay 10 cung doi trung dung. Ket qua hien ten bo va so LT doi trung. Khong them ngoai trang r6 vao PB25.

Vong Ngu Sac Thien Y WSEG cu giu du 10 o va trong so: Huyet Y 1; 1 trieu LT 18; ve x1 12; Hoa Lien 1; 2.5 trieu LT 10; Bach Y 1.6; ve x2 5; Tu Kim 1.6; 5 trieu LT 6; Mac Ngoc 2.5. Giu bao hiem 30 va hoan trung 30% gia cu. Can gioi han catalog/count/pity cua WSEG theo chinh 5 ID WSEG, khong doc ca OUTFITS mo rong, tranh index -1 va tranh vo tinh mo duong nhan r6. Khong thay he thong quay khac.

Kiem truoc luu: 22 khoi script inline (35 the script tong cong: 22 inline +13 src) compile thanh cong; module goc compile thanh cong; 20 block inline khac va 12 script src cu khop nguyen van v30, chi thay block hanlap/game theo pham vi tren va them script src. Harness tach rieng khoi ngoai trang/rulet da kiem mac/go va thu tu back/body/front cho ca4, moi bien PB25, tong1000000, khong r6 outfit, quay10 lan trung Thanh Van/Bang Tam (1 mo +9 doi trung). Khong chay hay bo qua guard dang nhap trong harness.

Khong sua lop bao ve, auth, sessions, ham persist/cloudSave/nkWriteLocal, dot pha, le phi, base ti le, shop khac, mini-game, loot, hai map goc That Tinh Mon va Huyet Anh Cam Dia; ngoai le la OUTFITS va luong quay/mac da duoc yeu cau. Trang chu chi doi ?v=30 thanh ?v=31. Ket qua doi chieu byte main/live va commit thuc te duoc bao sau deploy, khong ghi truoc ket qua chua quan sat. Chua choi thu that tren iPhone, chua ket luan ve do dep hay FPS thiet bi.

Da doc lai commit game b83c53436cc57e95d6f410571a3bd9976d252eef va raw main kem cache-busting: 2598366 byte, khop tung byte voi blob dinh sua. SHA-256 28db207e8126f0ef907d0a9eb932dc7f45012e9f5277c8c6c7b7b42feb10d873. Ban raw main khong query co luc con cache v30; da doi chieu lai raw truc tiep co query. Live can kiem sau khi cap nhat root v31.


## V32 - Live Thien Bang va quyen mac ngoai trang da so huu - 2026-12-11

Pham vi theo xac nhan moi nhat: BXH chi co MOT truong ten la name. Khong them displayName hay mot truong "ten hien tai" thu hai.

### Nguyen nhan va dong bo BXH
Trong IIFE Firebase cu cua lac-gioi-2d-client/index.html, name lay tu localStorage nkSession (ten dang nhap). pushScore cu bo qua khi score <= saved, va transaction bo qua khi prior >= score. Vi vay doi save.nick khong doi ten tren BXH, ke ca luu lai neu diem khong tang.

V32 sua ngay luong pushScore hien co, van collection bxh va document uid cu. rankMeta lay name = cleanName(save.nick || name) || name; ch tu sel.ch; outfit tu curOutfit(sel.ch); realm tu realm(). Ban ghi co name, ch, outfit, realm, score, t; giu cac truong cu neu co. Chi MOT name duoc luu/hien thi. ch chi nhan hanlap/loivan/uyen/hoadiep; outfit la ID hop le hoac null. Khong doi khoa document, collection hay rules.

Khi dang nhap, persist, doi ten, mac/go ngoai trang, len canh gioi va doi phai, metadata duoc so voi cache. Hai nut chuyen phai o hub truoc day chua persist nay goi persist cu. Metadata khac duoc dong bo ke ca diem khong tang; thay doi metadata bo qua throttle diem 30 giay. Transaction doc ban ghi hien co, so sanh tung metadata va diem; chi tx.set khi thuc su khac. Diem ghi la Math.max(prior, score), khong ha diem cao nhat. Cache chi cap nhat sau transaction thanh cong. Neu metadata doi trong luc ghi, xep mot lan dong bo tiep. Khong co cong cu ghi Firestore truc tiep.

### Listener va UI
Tai IIFE Firebase, ngay sau const ref=board.doc(user.uid): rankVisible/rankWatch quan ly onSnapshot orderBy score desc limit100 cu. Chi nghe khi #apBoard dang mo va document khong hidden. MutationObserver chi theo doi hidden; dong bang, chuyen nen va pagehide deu go listener va mini observer. Mo lai thi nghe lai. Khong co phan trang hien huu; giu thu tu/limit diem cu. Final IDENTITY22 xhBoard dung ch/outfit cua tung dong thay vi canvas hanlap co dinh. Ten van doc row.name -> nick -> nk22Identity. Bang cu thieu metadata dung hanlap khong outfit.

Trang chu index.html van dung collection bxh, orderBy score desc limit123 va truong name cu. Them mini ben ten, nghe khi khu vuc Thien Bang trong viewport va tab foreground; go khi ra ngoai viewport/nen/pagehide. Khong thay doi cong thuc diem hay cac bang khac.

### Mini va hieu nang
Trong game: NK32_MINIS/nk32MiniImage cache canvas still 96x112 theo ch:outfit, goi ntAvatar31 o pose idle co dinh. Khong gan data-hero nen khong bi drawHeroPortraits ve moi frame. IntersectionObserver chi ve canvas trong khung nhin, dung lai anh cache cho cac dong trung cap; dong bang/nen go observer va timer. Hien 36x42 o dong va 64x74 o podium.

Trang chu dung lai nguyen ham ve cong khai HLART, SKINFX, uyBody/hdiBody va ntAvatar31 toi thieu tu game, khong nap engine/auth/save. nk32LoadFrames chi doc pack11/pack5 cu va chin nguon sprite can thiet, giai ma bang thuat toan dang dung o nkPreviews, cat DUY NHAT khung idle dau tien; ImageBitmap dong ngay sau crop. Module ngoai trang cu tao palette tren khung 232x232 nho nay, khong nhan ban ca sheet cho thumbnail. Cache canvas theo cap ch/outfit, IO viewport, khong RAF tung dong; hien 34x40. Khong co writer save hay chat trong module mini trang chu. Ten file moi khong phat sinh; code them khong co ky tu CJK/Cyrillic.

### Ngoai trang r6
curOutfit khong con loai r6 neu da co flag so huu. Tu ngoai trang chi hien CHUA MO cho r6 chua so huu; handler MAC kiem catalog va quyen so huu thay vi chan tat ca r6. Buy guard r6, pool quay/su kien va gia/nguon nhan giu nguyen, khong them cach nhan r6. Bo chua so huu van khoa.

Theo yeu cau chu game, nick wiisaymem duoc cap 14 ID: mecngoc, thanhvan, uminh, tukim, bangtam, bachy, thanhlong, hoalien, huyety, tuloi, tinhhai, phuonghoang, daibang, hondon. Thao tac trong game live v31 qua debug interface san co: ntSt()[id]=true, persist(), nkSyncSave() cu; khong dung Console, rules hay writer Firestore tu tool. So sanh truoc/sau lenh cap: tien, ngoc, canh gioi, stash, gear va bo dang mac khong doi. Server-read saves cua dung user source:server cho fromCache=false, du14 flag=true, serialized payload cloud khop payload game. Timestamp server 2026-12-11T07:26:41.330Z (14:26:41 GMT+7). Sau do dang xuat bang nut trang chu, status Da dang xuat va nkSession rong. Mot nick mot phien: iPhone co the can dang nhap lai.

### Kiem chung va gioi han
- Compile22 inline script game va2 inline script root; root renderer tach rieng compile thanh cong.
- Mock co lap10 kiem dong bo: login/rename/ch/outfit/realm/unequip khong can tang diem; giu diem cao nhat; khong ghi khi khong doi; fallback ten/metadata; bo qua diem khong hop le.
- Mock7 kiem lifecycle listener: dong khong nghe, mo mot listener, khong lap, snapshot cu fallback, dong go, nen go, foreground/pagehide cleanup. Khong gui Firestore hay chat that trong mock.
- Mock64 kiem so huu/mac cho14 bo tren4 phai va r6 locked/unlocked UI.
- Iframe co lap art-only, khong auth/Firestore: du8 cached mini (4 phai x default/Hon Don), errors rong, legacy fallback hanlap. Screenshot trong browser co che mask canvas sau khi nhap thong tin rieng, nen KHONG tu nhan da nghiem thu bang mat tren iPhone. Preview ngoai browser khong nap network vi co che bao ve private URL; khong publish trang test.
- Listener that chi kiem code/cau truc theo yeu cau; chua test live dong bo metadata moi tren nhieu tai khoan, chua ket luan rules chap nhan cac truong moi tren production. Khong doi rules de vuot loi. Chua choi thu iPhone/Safari, do FPS hay xac minh dang nhap lau dai.

Khong sua bao ve/guard, dang nhap, sessions, luong save online, cong thuc dot pha, le phi, base ti le, shop, mini-game, loot, hai map goc That Tinh Mon va Huyet Anh Cam Dia; ngoai le chi quyen MAC bo da so huu va metadata/UI BXH theo yeu cau. Khong commit nhat-kiem-nop. Root vao game doi ?v=31 -> ?v=32.

Game commit a8d2e234cf66aa8b74d47933f106e5b3a06d6789; da doc immutable raw va doi chieu tung byte voi blob dinh sua: 2602055 byte CRLF; SHA-256 207cf66de26fa4cb0630e6f87a6872a52ae252886f96e560e9a6956ffa1148f3. Root commit e103cbc15eace29f58e3dfb5bc9cbb45ad00d3b4, 50609 byte LF, khop tung byte. Main/live duoc doi chieu trong bao cao sau khi deploy, khong ghi truoc ket qua chua quan sat.


## V33 - Nhan vat Thien Bang dung duong Sanh, FX bake dong - 2026-12-11

Phan nay thay the quyet dinh mini tinh cua V32 theo phan hoi iPhone va yeu cau moi nhat: mini phai lon hon, mac dung ngoai trang va hieu ung phai chay. Khong cap lai14 bo, khong dang nhap hay thay doi save trong dot V33.

### Nguyen nhan va cach sua
V32 co CSS .xh-av canvas width/height60px important va border-radius50%, ghi de kich thuoc mong muon va cat canh. Them nua, ttBody co fallback sang sheet goc khi sheet ngoai trang chua ready; cache mot lan co the giu anh fallback khong ao. V33 override ro circle CSS, khong cat tron, va nk33OutfitReady doi dung ID sheet + SKINFX patch san sang truoc khi bake; khong cache fallback goc cho mot outfit.

Tach nk33HubActor tu duong body/outfit drawHub. drawHub va BXH cung goi ham nay: hanlap/loivan dung transform .7 va ntBody/ntAvatar31, uyen/hoadiep dung huong right nhu Sanh. Callback vu khi/trong va LVFX rieng cua Sanh giu nguyen. Bang ve du than + ao + SKINFX back/front (canh, set, lap lanh, vong chan) o do phan giai cao roi moi thu xuong. Khong sua chon phai, trang bi hay save de ve nguoi khac.

Canvas list128x104 CSS, podium112x91 CSS; buffer256x208. Theo he toa do renderer, than nhan vat list khoang64-66px va podium khoang56-58px; phan con lai danh cho canh/FX. Bo cuc ten/canh gioi/diem cho xuong dong doc duoc tren390px. Root trang chu cung dung ham shared voi cac sprite idle goc da crop, metadata va thu tu BXH khong doi.

### FX dong va ngan lag
nk33RankFrame bake8 khung FX moi cap phai:outfit, body dung idle frame0, phase FX .55 + frame/12 de khong chup tai moc0 co the khong thay set. nk33RankPlayer chay cac khung da bake o12fps, khong goi lai renderer/tao FX o moi frame hien thi. Moi RAF chi bake toi da mot khung de trai chi phi mo bang; sau khi du8 khung chi drawImage cache. Khong outfit chi1 khung, khong lap animation; ban ghi cu khong metadata van hanlap khong outfit.

IntersectionObserver quan ly cac dong dang thay, co kiem rect/hidden va generation/seen de khong tai them dong da roi viewport trong luc await. Dong ngoai viewport khong ve. Dong bang, tab hidden, pagehide: dung observer va cancel RAF. Mo lai dung cache. Animation chi tac dong canvas; ten, diem, sap hang van DOM/text va listener cu.

Cache LRU muc tieu8 cap; cap dang thay duoc pin, cap khong thay bi loai truoc.8 cap co outfit x8 khung x256x208 RGBA tuong duong khoang13MiB buffer anh, chua tinh art goc; man lon co the pin nhieu hon8 cap dang thay. Khong tao timer/loop nen sau khi dong. Root v33 doi href ?v=32 sang ?v=33 va dung cung controller/duong ve, giu load art rieng khong engine/auth/save.

### Kiem chung
- Compile22 script inline game,2 script root truoc luu.
-451 assertion mock renderer:4 phai x14 outfit x8 phase, ID/phase/kich thuoc, cho sheet/FX ready, default fallback.
-7 assertion mock animation: du8 khung, loop chi blit khong ve lai FX, roi viewport dung, tab nen dung, dong dung, khong outfit khong lap, cache static ve ngay khi mo lai trong cua so throttle83ms. Da kiem lai controller sau khi them generation/seen.
-Fixture iframe art-only khong auth/save/Firestore/chat:8 cap4 phai x default/Hon Don; frames [1,8,1,8,1,8,1,8]; SKINFX.back32 lan va front32 lan, errors rong. Khong dung ket qua mock thay cho do FPS that.
-Chua do FPS/bo nho that tren iPhone cu, chua nghiem thu truc tiep bang mat tren iPhone, chua test lai metadata production nhieu tai khoan hay dang nhap lau dai. Dot nay khong dong vao writer metadata/rules de vuot gioi han kiem thu.

Giu nguyen BXH live/name duy nhat/ch/outfit/realm sync va listener V32,14 outfits da cap, guard/dang nhap/sessions/save online, dot pha/le phi/base ti le/shop/mini-game/loot va2 map goc. Khong Firebase Console/rules, khong ghi Firestore truc tiep tu cong cu, khong commit nhat-kiem-nop. Code them khong co ky tu CJK/Cyrillic; khong tao ten file moi.

Game commit 4c42eabf53a3b1f376218148c9715aa441484945,2605158 byte CRLF, SHA-256 dd0889815ec59ba735e397f62b4948a5b71b67e32bbad82134da2656075639d3. Root commit 14383c73698f7b3073207c5bad2964ed4e66a09b,54687 byte LF. Ca hai immutable blob da khop tung byte voi ban dinh sua. Main va live v33 duoc doi chieu trong bao cao sau deploy.


## V34 - BXH metadata, rules allowlist, cache va Safari zoom - 2026-12-11

### Chan doan co bang chung
- Server doc cong khai bang SDK: name van la ten dang nhap, score 20836, realm 3, t 2026-12-11T06:23:10.453Z; ch/outfit chua co. Khong suy ra UID tu email: Firebase Auth UID la opaque.
- Chan doan co dang nhap theo quyen chu game: 15:33:46-15:33:51 GMT+7, game thu transaction set BXH voi name "Lệ Phi Vũ", ch loivan, outfit phuonghoang, realm 3, score 21123 va serverTimestamp. Hai lan deu permission-denied: "Missing or insufficient permissions." Khong co rule-match excerpt trong loi. Ban ghi server khong doi; diem tang hop le cung bi rollback trong transaction chung. Khong tao diem de test, khong ket luan moi lan ghi tu V32 deu fail.
- URL ?v=33 khi chan doan da phuc vu blob V34 dau tien (SHA-256 32042a4aed1b493cf811883ace5172fe3cb74a13e80e141989ba6f9447cfed76), dung chung transaction voi V33; query khong phai bang chung version thuc.
- V33 da co init, persist, visibilitychange foreground va interval 30 giay; session phuc hoi cung di qua init. Khong quy ket sai la hoan toan thieu trigger. Writer cu nam cuoi khoi init chat/save nen loi khoi do co the ngan khoi tao rank.
- Repo khong co firestore.rules/backend; sau khi chu game uy quyen Console, doc duoc rules that. Nguyen nhan xac dinh: validRank chi chap nhan keys ['name','realm','score','t']; ch/outfit vi pham hasOnly. Name khong bi khoa rieng, score bang nhau van duoc phep boi >=.

### Code dong bo va an toan ghi
- Tach rank writer thanh async IIFE rieng truoc khoi chat/cloud-save, khong phu thuoc chat khoi tao thanh cong. Kiem tra auth/owner/playSid/kick/deletion nhu cu.
- Boot sau tai save/xac thuc, foreground visibilitychange, pageshow (BFCache) va online goi nkSyncRank(true) de doc lai. Khong them trigger khi mo Bang. Persist va interval 30 giay giu nguyen.
- Tach transaction diem va metadata: diem chi update score/t tren ban ghi co san, giu max/nondecrease; metadata doc roi diff name/ch/outfit/realm va chi update cac truong khac+t. Loi moi nhanh bat rieng, khong rollback nhanh con lai. Tao ban ghi moi bang shape co ban truoc.
- Name duy nhat lay save.nick; ch/outfit lay nhan vat dang chon va curOutfit(ch), realm lay realmLv(). Khong ghi neu du lieu khong khac. Co cooldown 30 giay cho lan thu metadata giong nhau bi loi, tranh spam; trang thai chan doan nkRankSyncState tach score/metadata.
- Giu rankDone de luong xoa tai khoan doi ghi dang chay. Khong doi cong thuc/diem/sap xep/collection/listener va v33 mini (128x104, 8 khung FX, 12fps, viewport/LRU).

### Rules BXH da duyet va Publish
- Nguon: Firebase Console > nhat-kiem-dc819 > Firestore (default) > Rules.
- Sau the duyet Boba, Publish mot lan luc 15:50 GMT+7. Doc lai published rules khop ban duyet; thay khoi BXH moi bang khoi cu cho ket qua khop tung ky tu rules goc. Moi dong ngoai match /bxh/{uid}, gom global validRank, chat, saves, sessions va default deny, giu nguyen.
- Chi them ham validRank34 cuc bo trong match BXH: van yeu cau name/realm/score/t, cho phep them ch/outfit tuy chon. ch chi hanlap/loivan/uyen/hoadiep; outfit null hoac 14 ID hop le hien co. Giu owner-only create/update, public read va dieu kien score >= score cu. Khong doi quyen doc/xoa, khong mo quyen ghi nguoi khac.
- Khong co cach luu ch/outfit bang code khi allowlist cu con hieu luc. Khong doi auth/indexes/cau hinh Firebase khac. Tat ca ghi du lieu test qua ham game, khong ghi Firestore truc tiep tu tool.

### Verify live sau Publish
- 2026-12-11T08:54:32.929Z: doc BXH server fromCache=false, name "Lệ Phi Vũ", ch hoadiep, outfit daibang, realm 3, score 21329; t 2026-12-11T08:53:45.770Z. Ca score va metadata deu synced, khong loi.
- Chu game da doi nhan vat/outfit so voi lan chan doan: save.ch hoadiep, outfitWear.hoadiep daibang, outfitWear.loivan phuonghoang; Sanh hien Hoa Diep. BXH phai theo gia tri hien tai nay, khong tu doi lai loivan/phuonghoang.
- Goi nkNetResume (goi persist san co) va nkSyncSave; doc saves server fromCache=false, payload khop toan bo local, timestamp tang den 2026-12-11T08:54:25.665Z. SHA-256 local/remote cung 678a2c298e61f5e83e1f67932c911b733d8d51758913f74e110d9654f841d5c3. Da dang xuat ngay sau verify; 14 outfits van con, khong cap lai.

### Nhan build va cache
- DOM nho v34 o goc duoi phai game va trang chu, pointer-events:none.
- version.txt chua "34" va LF (3 byte). Boot fetch cache:no-store; chi khi so server lon hon so nhung moi location.replace URL voi ?v=so-moi. SessionStorage danh dau target de khong lap reload cung version. Loi mang, noi dung sai, bang/nho hon thi khong lam gi.
- Moi lan deploy tu nay phai tang version nhung trong game/trang chu, href va version.txt cung so. Client truoc V34 khong co checker, can mo link V34 ro rang mot lan; khong hua tu cuu ban standalone cu chua tung tai code moi.

### Chan zoom Safari
- Viewport them minimum-scale=1, maximum-scale=1, user-scalable=no, giu width/initial-scale/viewport-fit.
- Gesturestart/change/end passive:false, capture:true, chi preventDefault khi cancelable. CSS touch-action:manipulation cho body/button/role button/canvas; cac rule cu specificity cao hon canvas#game va .act van none, .screen/panel van pan-y. Khong chan touchmove/pointerdown, khong them touch-action:none toan trang. Trang chu/dang nhap goc khong doi scroll.
- Fixture rieng man 390px: 3 gesture bi chan, touchmove/pointerdown khong bi chan; computed body manipulation, game/act none, screen pan-y; list cuon duoc, khong page error. Chua test gesture/joystick da cham tren Safari iPhone that.

### Kiem thu va blob
- 6 mock tach ghi qua: boot session cu + metadata cu; foreground; doc lai khong khac thi zero write; thieu truong; metadata denied van ghi diem; diem denied van cap metadata; cooldown khong spam duoc kiem tra trong cung bo test. Khong gui Firestore/chat that trong mock.
- 5 mock version qua: so lon redirect mot lan, bang/nho/noi dung sai/mat mang khong redirect. Moi script inline duoc kiem cu phap truoc luu.
- Game commit bff70d2b0092354d7d9c0f464eb2ac0bb4bd6ab4: 2609055 byte CRLF; SHA-256 708699e8801f126f9f70185a339149c80bf7924031b71f9c77df5a9049181f90. Immutable blob khop tung byte ban dinh sua.
- Root commit df42b6d0873c10dba3d7c08adcc28e5b617e727d: 55875 byte LF, href V34. version.txt commit 2cc35dfe0e5f8d23dac2f6f31f02e4d184d2f9e7. Main va live bon file duoc doi chieu o bao cao cuoi.
- Chua do FPS/bo nho iPhone, chua choi tran that hay kiem tra dang nhap dai han. Khong sua repo nhat-kiem-nop hay co che game khac.


## V35 - Thien Bang row layout (2026-12-11)

- Keep rank at the left and the existing 128x104 drawHub mini beside the identity.
- Align name and full realm on the top row using a shared 78px realm column. Names wrap rather than truncate; points stay on the final line below the identity.
- Apply the same layout to the public home rank list. Name 12px, realm 11px, points 11px. Reclaim game list inner margins at narrow widths.
- Preserve rank data, ordering, score computation, live listeners, metadata sync, mini rendering, 8-frame 12fps FX, viewport gating and LRU cache. Preserve all V34 protection, save, session, cache-bust and gesture behavior.
- Bump embedded version and root launch link to 35; version.txt is 35 plus LF. Future deploys must update version.txt together with the embedded version.
- Isolated 390px fixtures checked: no horizontal overflow, aligned single-line full realms, wrapping names, points below, all minis 128x104. Inline script syntax checked. No game login, Firebase Console access, rules or game data changes for V35. Actual iPhone visual/FPS/touch testing not performed.
- Game commit: 538775db7928188d34968c2db1d540e1a48fedb2. Game bytes: 2610087. SHA-256: ed5f68cae8bf80182ae6096c42fb8c46352300fd384b47de205f7889f389a13c.


## V36 - Three-tier Thien Bang rows (2026-12-11)

- Stack each row identity as: character name, full realm pill badge, then smaller points below. Keep badge left edges aligned across all rows.
- Preserve rank position and the 128x104 mini beside the identity. Keep full realm names and let long player names wrap without truncation. Use a subtle translucent badge background while retaining existing realm colors.
- Apply the same three-tier layout to the public home rank list. Only scoped CSS and version numbers change; no data, score, ordering, metadata, realtime listener or mini rendering logic changes. V34/V35 protections, sessions, cloud saves, maps, gameplay, 8-frame 12fps FX, viewport gating, LRU cache and zoom protection remain unchanged.
- Embedded version and root launch link are 36. version.txt is 36 plus LF; update this file with every future deploy.
- Isolated 390px fixtures: no horizontal overflow, name then full badge then points, badge column aligned, mini 128x104, game row about 144px and home row 125px. Inline script syntax checked. No game login, Firebase Console access, rules change or game data write in V36. Actual iPhone visual, FPS and touch testing not performed.
- Game commit: 5b980ffe02f352d00e6ebe70701f7d953dce4823. Game bytes: 2610112. SHA-256: a3a9351b8fdf2d59134fc9bed6c1b33963469435cbd961faf3eb51878af368be.


## V37 - Compact rank rows and equipped titles (2026-12-11)

- Final row layout: bold white name plus full realm in a fixed right column; equipped title on the next line when present; smaller points last. Keep rank at the left and the existing 128x104 mini. No stretched text or blank title row.
- Title audit: the existing system stores the equipped ID in save.title. titleObj().t resolves its name. titleList() includes realm titles (such as Kim Dan Dao Nhan and Nguyen Anh Lao To), achievement titles, seasonal Giam Bao titles, Ngu Kiem Tieu Dao and the existing VIP title wrapper. openTitles changes save.title and calls persist; persist already invokes nkSyncRank. No new title/equip system was created.
- nk37TitleText limits the display payload to 40 characters. rankMeta adds dh from nk37EquippedTitle/titleObj().t. The existing separate metadata transaction reads and compares before writing; existing boot, restored session, foreground, login and persist hooks remain unchanged. Removing a title syncs an empty dh. Old rows without dh omit the second line. The existing realtime row mapping reads dh, and rank rendering escapes it; the home rank list uses textContent.
- Approved Firestore Rules change published at 17:13 GMT+7, with fresh active readback matching. Only validRank34 inside match /bxh/{uid} changed: hasOnly now includes optional dh, plus (!('dh' in d) || (d.dh is string && d.dh.size() <= 40)). Owner-only writes, nondecreasing score and every other rules line are unchanged. No direct Firestore data writes or game login were performed.
- Isolated 390px measurements: V36 game realm-to-points gap 47.28-64.67px, home gap 44.28px. V37 head-to-title and title-to-points gaps are 3px; without a title head-to-points is 3px. Sample game rows shrink from 144.39px to 117px; home rows from 125px to 117px. All minis stay 128x104; realm columns align; long names/titles wrap without horizontal overflow.
- Mock tests using the actual extracted writer and a stub database: old missing dh is added, unchanged values cause no repeat writes, changing/removing a title updates dh, and metadata permission-denied is caught while separate score writes still succeed. No real Firestore or chat requests in the mock. Inline script syntax checked.
- Preserve score/rank/order, realtime listener behavior, drawHub, 8-frame 12fps FX, viewport gating, LRU, protections, sessions, online saves, maps, formulas, loot, shop and V34 zoom/cache behavior. Actual iPhone visuals/FPS and authenticated cloud dh sync were not tested.
- Embedded version/root link are 37; version.txt is 37 plus LF and must advance with every deployment.
- Game commit: 8db6065e128d5d127eb5ec6c9b28382c44e1b42d. Bytes: 2610891. SHA-256: 932c908a9268768c7f14f0cbe1079a0f85f1cbb77cb612cc1af5cab4569feec2.


## V38 - Visible raid entry feedback and preparation backgrounds (2026-12-11)

### Raid entry feedback
- Move the existing toast host outside the hidden HUD, retain the in-raid queue, and mirror lobby feedback in warn, hbWarn and prepFeedback. Fixed positioning, live status and pointer-events:none keep feedback visible without intercepting taps.
- gateErr now aggregates the existing gateOk/gateWhy checks for BOTH weapon and armor. Messages identify the slot, current RANKS name and numeric rank, and required minimum/maximum name and rank. Existing GATE and REALM_REQ values are unchanged, including KS realm >= 4 and both slots >= 5. Preparation summary, lobby and hub share the same gate result.
- The async deploy handler catches map/audit exceptions from all buttons forwarding to it, displays visible feedback, and logs the full error/stack. Existing map generation and audit before spending are unchanged; no catch-side refund or database write was added.
- KS preparation exit description now says three floors and all three bosses, not the obsolete one boss plus three cultivators.

### Preparation scenery
- Lightweight static CSS radial/linear gradients change with the selected map: KS stone red, HTD gold, Coc purple, Hu Khong teal, Thien Uyen deep blue, Van Moc green, and distinct original-map tints. Opaque dark panels retain contrast. No new image, animation, canvas loop or touch-blocking layer.
- Preserve every pre-existing decorative glyph from v37 exactly, as clarified by the owner. New patch strings use Latin-script text; numerical gameplay data was not changed.

### Validation and boundaries
- All 24 inline script blocks compile before saving. Isolated mock uses the patched gateErr/gateWhy, toast, deploy handler and actual startRaid pre-generation/spending prefix; external services, rendering and persistence are stubbed. Ten assertions passed: weapon rank, armor rank, both ranks, lobby toast and warning, realm, money, map/audit throw with zero spending, successful map then exact fee, in-raid toast, other-map maximum-rank gate.
- A 390px static preparation mock confirms readable warning/button and tint switching; it is not a full game or physical iPhone play test. No game-owner account login, Firebase Console, rules, Firestore writes or real raid was used. Full gameplay, multiplayer and real-device regression remain untested.
- Game commit: 09d23b3ac62533ee222b045ae1f99b7ad80361e5. Bytes: 2612597. SHA-256: 5603243007b7f79129acad96e8e2fdb04cb39aad1463ead54e417ea3c1e734d1.


## V39 - 2026-12-11 - One dungeon per realm: source ladder

Scope: only material sources and specified ma entry/fee/r5 rolls; coc gains one guaranteed lb_phien; dam gains additive drops. Recipes, original decorative characters, access protection, sessions, online saves, v34/v37/v38 features, all other maps, shops and minigames remain unchanged.

### Changes
- ma / Huyen Thien Dien: effective REALM_REQ.ma 3 -> 2; both equipment slots still require rank >= 3. Fee 1,000,000 -> 600,000 LT in the original map entry and HTD_CONFIG. Existing tram fee is 0, dam fee is 400,000 LT, coc is 1,500,000 LT: retain the approved 600,000 LT.
- loot29Mats('ma'): hlchi, hl_tam, ah_phach instead of hn_hoa/lb_phien. Eligible chests: 6% one uniformly selected material (2% each). Ordinary non-cult mobs: 1.5% one material (0.5% each). Boss corpse: guaranteed hlchi and 35% one uniform extra material. Existing material filtering and event guards exclude the old ma pool.
- ma explicit r5 equipment: corpse 8%, boss chest 5%, eligible chest 1%, mob 0.15%. Existing non-tank cult weapon jackpot 6%, gearUp a8 jackpot 4%, and all r3/r4 paths are unchanged.
- coc boss: guaranteed hn_hoa AND lb_phien. Keep the existing 35% extra hn_hoa roll, rather than changing its probability or pool. No other coc gate, fee or equipment change.
- dam: call the original btmKill first. Add 15% tt_lo to ordinary non-boss/non-cult monsters. For qt=hlmt and qtBoss add one gv_nang plus 35% one extra. Preserve the original hl_tam guarantee/bonus and all harvest, event, hmMat and map mechanics.
- Update MAPINFO.ma tag, dynamic ma preparation details and BT_SRC descriptions. Root entry link uses ?v=39; game build label 39; lac-gioi-2d-client/version.txt is 39 plus LF.

### Isolated validation before saving
- All 24 inline script blocks parse successfully. External script tags have no inline source and were not modified.
- 30 deterministic loot assertions passed on extracted actual loot29Mats/loot29Chest/loot29Gear/btmKill/gear25Roll with isolated game state and RNG: all three material selections, threshold-below and threshold-equal cases, no old ma chest materials, guaranteed/bonus boss drops, all four ma r5 probabilities, coc guarantees and unchanged extra hoa, dam additive drops and retained hl_tam, ma-only abld supply and dam-only ndqua supply.
- 8 gate/fee assertions passed using extracted actual gate functions, cost/feeK, deploy handler and startRaid prefix with rendering/external/persistence stubs: realm 2 plus both r3 slots accepted, realm 1 rejected clearly, each inadequate equipment slot rejected clearly, blocked entry spends zero, 600,000 LT cost, insufficient money unchanged, successful mock subtracts exactly 600,000 LT.
- Four jackpot boundary assertions passed on the original gearUp function: 6% non-tank weapon and 4% a8 armor; gearUp is byte-identical. The source-level inverse-patch check reproduces the full original file. Unchanged source includes all r3/r4 rolls, other maps, recipes, legacy dam sources, login/session/save code and earlier features. The full original decorative-character sequence is preserved; no new CJK/Cyrillic text is added.
- Historical prior-version comments and plot dialogue are retained as history/story, not used as current entry or drop instructions. No real raid, game-owner sign-in, physical iPhone play, Firebase Console, rules change or Firestore write was performed. Statistical live drops, multiplayer and real-device gameplay remain untested.

Game intended UTF-8 bytes: 2613452. SHA-256: fa7fb50ae8a681cad9efeeda981eff43fb588c1886c56f7fc9be04506243c8db.

## V40 - Rank name and title colors (2026-12-11)

Scope: presentation only for the existing three-row Thien Bang layout. Ranking records, positions, score formulas, realm progression, dungeon gates/fees/loot, shop, mini-games and all v34-v39 gameplay and security logic are unchanged.

- Names retain nk22Identity and the existing rlc0-rlc9 realm classes, with font-weight 700. Removed the v37 forced-white color, text-fill and background overrides; no new realm palette. Solid realm colors and the existing clipped gradients remain intact.
- Title text remains the existing v37 plain-text field; no schema or write changes. nk40TitleHTML resolves REALMS.tt, ACH.t, the flying-sword title and STIER/SEASONS. Ordinary titles reuse their existing q/rlc classes. Canvas titles rl4-rl9 reuse DH[id].ink, the same ink used by dhDraw. Unknown title text stays white; absent title stays absent.
- All 31 ACH definitions, ten realm titles, the flying-sword title and three seasonal tiers have existing colors. No known title definition without a color was found. Unrecognized legacy/custom text is white by design.
- The visible build marker, root game entry link and client version.txt advance to 40.

Isolated tests before saving: all 24 inline script blocks parse successfully. Actual rank renderer and CSS tested with realm 0-9, colored realm/achievement/season titles, empty title, unknown title, missing legacy fields and long labels. Names use exact existing solid/gradient realm colors and weight 700; rl4-rl9 titles match DH ink; achievement/season colors match their existing classes; missing title row is absent; unknown title is white; legacy records do not throw. At 390px the mock has no horizontal overflow and retains the three-row list layout on the dark panel.

The original decorative-character sequence is unchanged. No new CJK or Cyrillic text is added. No game-account sign-in, Firebase Console access, rules change or Firestore write was performed. Physical iPhone rendering and real-account multiplayer remain untested.

Game intended UTF-8 bytes: 2614141. SHA-256: 883532a30ba2257d9ae856cea35fb783dd4573a62a53cb6b44aa9df43261f6b7.


## 2026-12-11 - V41 home version, entry target and rank colors

- Base main: 7d37dc6bc316b93241c725cc1cadb5ede3d7c64b. Game SHA-256: 883532a30ba2257d9ae856cea35fb783dd4573a62a53cb6b44aa9df43261f6b7; 2614141 bytes.
- Diagnosis: home current=37 was embedded; its V34 checker read lac-gioi-2d-client/version.txt, used no-store and one sessionStorage redirect per target. Updating the entry URL in V38-V40 did not update the label. Root version.txt was absent (HTTP 404); nested version.txt contained 40.
- Game V40 already used no-store and location.replace with ?v, not only reload. It discarded other query parameters and shared the nkVersionRedirect sessionStorage key with home; a stale response after that redirect could remain suppressed. Device cache contents were not observable.
- Session guard is unchanged: missing session/auth blocks the game. Home navigation uses ../ for onboarding without local save, cloud-save home sync, or the explicit logout/home button; these paths do not retain the game query. No claim of automatic guard redirect based only on the phone image.
- Home V41 fetches root version.txt with a timestamp and no-store; label and entry button href/onclick use the fetched number, fallback 41. BFCache restore checks again. No reload loop. Existing login gate and button layout remain.
- Home ranks reuse V40 nk40TitleHTML, nk37TitleText and the exact REALMS, ACH, DH, STIER, SEASONS and q CSS definitions. Names retain weight 700, use existing rlc colors and text-clipped gradients; unknown realms stay white. Missing/empty dh has no title row. Sprites, badges, ordering and scores are unchanged.
- Game V41 checks ../version.txt with timestamp and no-store. Build label comes from current=41. Different version replaces only URL parameter v, retaining other parameters and hash. Equal build does nothing. A URL already bearing the target version does not redirect again even if stale HTML is served; offline/invalid replies are silently ignored. No storage access in either new version block.
- Isolated mock results: PASS home remote 41 label+href; PASS offline fallback 41; PASS home cache bust; PASS game build 37 to 41 exactly once; PASS second open build 41 no redirect and correct label; PASS offline no redirect/no exception; PASS stale target URL and second stale open no loop; PASS root probe cache bust; PASS query+hash preservation; PASS realm 5/6/7/8/9 gradient names and DH title inks; PASS unknown realm white/missing title hidden; PASS empty title hidden; PASS achievement q4.
- All 27 inline executable script blocks compile without execution. Existing CJK character sequences are byte-preserved; no new CJK strings. No game login, save/Firestore writes, Firebase Console, rules, service worker, or changes to gameplay/security/session features.
- Remaining device verification: real iOS standalone cache behavior and authenticated gameplay require owner testing. Old cached home code cannot gain new logic until a fresh home document loads; open root index.html?v=41 once if needed. A future service worker can be considered separately, but is not installed here.


## 2026-12-11 - V42 safe preparation backgrounds

### Diagnosis and limits
- Base main 91400382b890350180554f43c1371374c6998e0d; game 2614157 bytes; SHA-256 852afa23c29844650680b83d362acb2370ac9e46c78418d6b9c56afdd106fb14. Re-fetched main immediately before constructing the edit; exact source matched.
- V38 renderPrepCompact assigns --v38-map on #prepPremium from sel.map: ks 123,43,44; ma 131,96,27; coc 85,43,120; hk 24,99,105; tu 29,61,124; mm 33,97,58; tram 75,78,99; dam 103,37,65. ma is Huyen Thien Dien. Unknown keys use 56,72,88. The CSS combines a tinted radial gradient with a dark linear gradient; the fallback is NOT solid black. ks is present and its prep selection uses the same key. No key mismatch was found.
- The V38 background uses standard rgba/radial/linear syntax, not oklch, @property or conic-gradient. Other old UI rules do use color-mix, but that is not the V38 backdrop declaration. A Safari incompatibility causing the reported whole black screen is not established.
- Competing prep CSS is verified: .prepHeroBar,.prepPanel,.prepSummaryPanel uses background:none!important. In an isolated actual-CSS mock this makes #cbStage computed background-image none even after an ordinary inline gradient, while the outer #prepPremium retains its tint. This is a concrete inner-background override, not proof that the entire physical iPhone screen was blank. The reported solid-black device state, installed version and cache contents remain unobserved; no definitive device root cause is claimed. All six maps share this layering risk.
- Before V38, inspected at 9175fb1fed49a193c946b408cec9953374fa9570: no per-map --v38-map. An isolated actual-CSS mock computes #lobby as rgb(11,13,15) with a very faint green radial glow (alpha .06); #prepPremium and #cbStage are transparent with no background image. It is a near-black generic prep backdrop, not a map-themed red scene. The UI controls should still exist; an entirely empty black screen is not established as the old design.

### Changes
- Only the V38 backdrop CSS, its assignment prefix in renderPrepCompact, and embedded current=41 to current=42 change in the game. Use explicit standard linear-gradient plus six-digit hex colors; no CSS variable or advanced color function is needed for these backgrounds.
- Apply the same opaque gradient directly to #prepPremium and #cbStage, with targeted background priority to survive the old important reset. First stop preserves the V38 tint: ks #7b2b2c (stone red), ma #83601b (gold), coc #552b78 (purple), hk #186369 (teal), tu #1d3d7c (blue), mm #21613a (green); tram #4b4e63 and dam #672541 retained. Fade at 155deg through #18212b at 55% to #0a1018.
- Unknown, empty and inherited-property keys use #384858 as the first stop. Base solid #18212b remains visible if a gradient declaration cannot be rendered. No fallback is solid black.
- No layout, gate warning, realm ladder, rank colors, login/HTTPS/hostname guard, sessions, online save, loot, fees, shops, minigames or breakthrough formulas changed. Root home index.html is untouched. Root version.txt becomes 42 plus LF; the existing home reader needs no edit.

### Isolated validation before saving
- PASS computed background-image on BOTH elements for ks, ma, coc, hk, tu, mm, tram, dam: exact expected RGB stops and linear gradient.
- PASS unknown, empty and toString keys: safe #384858 gradient on both elements.
- PASS simulation dropping stylesheet declarations containing color-mix, oklch, conic-gradient, radial-gradient or var(: all eleven cases still have the same explicit linear gradients. This is a dependency-removal mock, not a real Safari engine test.
- PASS all 24 inline executable script blocks compile without execution; external scripts are not inline blocks. Editor text copied back and compiled before save, zero syntax errors.
- PASS original decorative character sequence unchanged; only Latin-script patch strings added. Full branch game blob equals intended source byte for byte, including mixed line endings. Game: 2614460 bytes; SHA-256 ab5e743e52d67e4bb1ab61fd99c2a5b71c2c53f587f269db60ac5a632a8028c0.
- No game-account login, real save, Firebase Console, rules or Firestore write used. Full authenticated gameplay and physical iPhone standalone/cache behavior remain untested. Owner should check build 42, stone-red KS preparation fading into dark navy, then gold/purple/teal/blue/green on ma/coc/hk/tu/mm. Text, controls and gates should be unchanged.


## V43 - World chat message cards (2026-12-11)

- Render-only list layout: sender name and realm badge on the first row, equipped title on its own next row, then message content. No title means no empty title row.
- Every message has its own subtly bordered card, including consecutive messages from the same sender. Chosen spacing: 10px between cards, 10px card padding, 8px avatar gap, 10px corner radius.
- Names use existing rlc realm classes and weight 700; unknown realms use white. Chat title rows call the same nk40TitleHTML resolver used by Thien Bang (DH, ACH, STIER, SEASONS); no new title palette.
- Message body renderer, item-link token and icon markup, transport, Firestore, limits, composer, emoji, send/status text, LT avatar and existing navigation are unchanged. No authentication, session, save, gameplay or preparation-background changes.
- Isolated 390px mock: title with realm 4, no title, realms 0-9, unknown realm, item-only message, long text, consecutive same/different senders and own message. All 8 assertions passed across 17 messages: row order, absent title row, realm classes, unknown white, item link plus icon markup, independent cards, own-message card and no horizontal overflow. Mock icon painter/catalog were stubs, not a live sprite test.
- All 24 inline executable script blocks passed syntax parsing before saving. Existing decorative characters retained. GitHub web editor used; no REST writes.
- No game login, live chat message, direct Firestore write, Firebase Console access or real-save test. Real iPhone composer/keyboard and live item-popup behavior still require a viewing check; prefer existing messages without sending a new one.

## V44 - 2026-12-11 - Zalo, hub portrait and raid display name

- Final scope: presentation changes only. World chat, transport, Firestore rules, saves, sessions, gameplay and the root homepage are unchanged.
- Replaced game Zalo destinations: support group https://zalo.me/g/9gyqqtkkamocxgtrzcwj, top-right COM_ZALO https://zalo.me/g/bejyh8dscj5fl0wpdnxu, and NAP_ZALO contact https://zalo.me/0362004874 now all point to https://zalo.me/g/w17akir699v4cqa9pwdg. Existing buttons, icons and handlers retained; the recharge contact now opens the requested group too.
- Hub avatar: replaced the static profile image with a 96x96 canvas using csHero and curOutfit. Reused the raid HUD transform exactly: translate(48,104 for uyen/hoadiep or 126 otherwise), scale(1.75,1.75), translate(-48,-112). Existing body/sprite/outfit renderers remain unchanged. Visible hub refresh is throttled to 200 ms.
- Raid name previously used CHARS[P.ch].n, the character template name. Both main and raid now use nk44DisplayName from save.nick with the existing main-screen fallback. Raid name refreshes during hhUpd; ellipsis prevents a long name from overflowing. HP, armor and raid portrait logic retained.
- Isolated mock: four existing sprite types, each with base/huyety/bachy selection (12 configurations), all selected outfit IDs matched and canvases stayed square. Six actual packed sprite resources loaded. Rename updated both name labels; long-name ellipsis and 390px width check passed. The mock used only rendering modules and fake data, not the game boot/save/auth code. Sword rendering was omitted from this isolated harness; production csHero is unchanged. Pixel comparisons and a visual crop assertion were unavailable in this browser, so crop equivalence was checked from the exact HUD transform, not claimed as a pixel-perfect test.
- Zalo mock/static checks: three new destinations, original top-right SVG/button unchanged. All 24 nonempty inline script blocks parsed before saving; original decorative character sequence retained exactly. GitHub web editor and branch/PR workflow only, no REST writes.
- Build label and root version are 44. No game login, real chat message, direct Firestore write, rules edit or real-save test. Actual iPhone viewing check remains: hub outfit portrait, raid name, and the top-right Zalo group link; no chat send is needed.


## V45 - 2026-12-11

### Phạm vi và bố cục
Sửa portrait bằng luồng flex riêng cho hb-dock thay display:contents, bỏ sticky của CTA ở portrait. Header, ô đồ, thông tin, nút và cảnh báo có khoảng cách riêng; landscape giữ CSS cũ. Vệt trắng chưa xác định chắc nguồn; trứng tím nằm trong canvas hero nên chưa đổi.

### Nền tạm
- Huyền Thiên Điện: #83601b; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.
- Lạc Ma Cốc: #552b78; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.
- Côn Khư Sơn: #7b2b2c; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.
- Hư Không Tiết Điểm: #186369; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.
- Thiên Uyên Biên Thành: #1d3d7c; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.
- Vạn Mộc Linh Lâm: #21613a; gradient CSS 155deg qua #18212b đến #0a1018, giữ khung và không thêm ảnh.

### Máu / sát thương cơ bản trước và sau
Không tăng giáp, tốc độ, AI, sát thương hazard hoặc quái triệu hồi về sau. HP và sát thương làm tròn, áp đúng một lần khi tạo map; cập nhật tuBase cho buff cũ. HP tăng nhiều hơn damage để kéo dài giao tranh mà không tăng sốc sát thương.

#### Huyền Thiên Điện

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|Tà tu|81|99|12|13|
|Hộ pháp|169|206|18|19|
|Yêu linh|46|56|8|9|
|Hổ tinh|257|314|24|26|
|Mãng xà|311|379|17|18|
|Băng Hồ|150|183|15|16|
|Dung Nham Cự Nhân|260|317|22|24|
|Tu sĩ 100|321|392|29|31|
|Tu sĩ 90|289|353|29|31|
|Tu sĩ 160|513|626|29|31|
|Tu sĩ 95|305|372|29|31|
|Tu sĩ 105|337|411|29|31|
|Hàn Mặc đặc biệt|461|562|29|31|
|Boss|2300|2806|34|37|

#### Lạc Ma Cốc

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|hhq|180|225|16|18|
|hdx|240|300|18|20|
|hvm|200|250|17|19|
|hac|260|325|20|22|
|hlty|340|425|22|24|
|Tu sĩ 1/2|280|350|22|24|
|Tu sĩ 3|250|313|22|24|
|Tu sĩ 4|230|288|22|24|
|Boss|3000|3750|30|33|

#### Côn Khư Sơn

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|Chân stone|480|586|24|26|
|Chân shade|380|464|26|29|
|Chân Tu sĩ 1/2|420|512|28|31|
|Chân Boss chân|3600|4392|38|42|
|Lưng stone|480|614|24|27|
|Lưng shade|380|486|26|29|
|Lưng elite|680|870|32|36|
|Lưng Tu sĩ 3|390|499|28|31|
|Lưng Tu sĩ 4|370|474|28|31|
|Lưng Boss lưng|4600|5888|44|49|
|Đỉnh stone|480|643|24|27|
|Đỉnh shade|380|509|26|30|
|Đỉnh elite|680|911|32|36|
|Đỉnh general|760|1018|34|39|
|Đỉnh Tu sĩ 1/2|420|563|28|32|
|Đỉnh Boss đỉnh|6200|8308|50|57|

#### Hư Không Tiết Điểm

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|Hộ vệ|620|806|30|34|
|Thú|850|1105|36|41|
|Triệu hồi (không tăng)|420|420|28|28|
|Tu sĩ|520|676|32|36|
|Thú Vương|8000|10400|56|64|
|Ma Quân|5400|7020|46|52|
|Cự Thú|5200|6760|45|51|
|Yêu Hoàng|5700|7410|48|55|

#### Thiên Uyên Biên Thành

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|Hộ vệ|780|1030|36|42|
|Tinh anh|1100|1452|42|49|
|Tu sĩ|720|950|36|42|
|Boss x3|9000|11880|60|70|

#### Vạn Mộc Linh Lâm

|Loại|HP cũ|HP mới|Damage cũ|Damage mới|
|---|---:|---:|---:|---:|
|Thụ Yêu|950|1283|42|50|
|Mãng Xà|1300|1755|48|57|
|Tu sĩ|920|1242|42|50|
|Thụ Hoàng|15000|20250|72|85|

### Số lượng
|Map|Trước|Sau|Lý do|
|---|---|---|---|
|ma|Mục tiêu tổng 52|56|Thêm nhẹ mật độ, giữ tu sĩ/boss|
|coc|Sinh ngẫu nhiên hiện tại|Giữ nguyên|Không ép thêm spawn vào địa hình ngẫu nhiên|
|ks|Chân30, lưng38, đỉnh46|32,40,49|Tổng114 lên121, tăng theo tầng|
|hk|56 hộ vệ+8 thú|56+14|Tăng nhẹ nhóm phụ|
|tu|60 hộ vệ+12 tinh anh|60+18|Tăng nhẹ nhóm phụ|
|mm|78 cây+12 rắn|78+18|Tăng nhẹ nhóm phụ|
Boss/tu sĩ giữ số lượng cũ. ma là ngưỡng tối thiểu bổ sung, không cắt quái nếu lần sinh đã vượt ngưỡng.

### Trang bị thêm theo rank
Mỗi ô là phần trăm trước -> sau. Các roll rank độc lập; chọn đều vũ khí/giáp trong pool rank, không phải tỷ lệ từng món.
|Map|Rương thường|Rương boss|Quái thường r5|Xác boss thêm|
|---|---|---|---|---|
|ma|r5 1->1.5|r5 5->7|0.15->0.2|r5 8->10|
|coc|r5 2.5->3.5|r5 15->18|0.4->0.5|r5 25->30|
|ks|r5 3->4|r5 20->24|0.5->0.6|r5 25->30; r6 chính2/phụ0.5 giữ|
|hk|r5/r6 3.5/1->4/1.5|20/15->22/18|0.6->0.7|r5 20->22; r6 thường5->7, vua10->12|
|tu|r5/r6/r7 4/1.5/0.15->4.5/2/0.25|22/18/3->24/20/4.5|0.7->0.8|r5/r6 28/28->30/30; r7 3->4.5|
|mm|r5/r6/r7 4.5/2/0.3->5/2.5/0.4|25/22/6->27/24/7.5|0.8->0.9|r6 40->44; r7 15->18|
Các đường rơi trang bị gốc giữ nguyên: vũ khí đang mang 100% trừ club35%, giáp/túi 100% nếu có; vẫn qua cap rank cũ ma5,coc5,ks5,hk6,tu7,mm7 và lọc native r7 của tu giữ6%. Các jackpot/bảng roll khác không đổi. Bảng trên không cộng gộp thành tổng xác suất mọi đường rơi. Tăng nhẹ rơi để bù thời gian đánh và hỗ trợ cổng tiếp theo, không sửa cổng.

### Nguyên liệu đột phá
|Map|Pool giữ nguyên|Mỗi loại từ rương thường|Mỗi loại từ quái thường|Boss|
|---|---|---|---|---|
|ma|hlchi,hl_tam,ah_phach|2%->3%|0.5%->0.8%|hlchi chắc chắn + roll35%->45% chọn đều pool|
|coc|hn_hoa,lb_phien|3%->4.5%|0.75%->1.2%|mỗi loại1 chắc chắn; thêm hn_hoa35%->45%|
|ks|ht_tuy,hk_thach|3%->4.5%|0.75%->1.2%|mỗi boss1 vật liệu theo tầng + thêm cùng loại35%->45%|
|hk|lm_tinh,hv_tinh|3%->4.5%|0.75%->1.2%|mỗi loại độc lập35%->45%; rương vua chắc1 mỗi loại giữ|
|tu realm6|ty_can,dv_tinh|3%->4.5%|0.75%->1.2%|pool đầu chắc1; mỗi loại thêm35%->45%|
|tu realm7|dl_tinh,lk_moc,cu_sa|2%->3%|0.5%->0.8%|như trên|
|tu realm8+|tm_ngoc,tv_vu|3%->4.5%|0.75%->1.2%|như trên|
|mm|Không có pool đột phá tiếp|0->0|0->0|Giữ vật phẩm cuối game, không tạo recipe mới|
Roll vật liệu chung là một món chọn đều: rương6%->9%, quái thường không phải tu sĩ1.5%->2.4%. Rương boss tu vẫn có3 slot đúng pool theo giai đoạn. Không đổi BREAKTHROUGH, thang nguồn v39, realm gate, phí, loot map thấp, shop hoặc minigame. mm là map cuối nên không hứa nguyên liệu N+1 không tồn tại.

### Mock kỳ vọng mỗi 100 lượt hợp lệ
|Map|Vật liệu rương trước->sau|Vật liệu quái trước->sau|Trang bị rương theo rank trước->sau|
|---|---|---|---|
|ma|6->9; mỗi loại2->3|1.5->2.4; mỗi loại0.5->0.8|r5 1->1.5|
|coc|6->9; mỗi loại3->4.5|1.5->2.4; mỗi loại0.75->1.2|r5 2.5->3.5|
|ks|6->9; mỗi loại3->4.5|1.5->2.4; mỗi loại0.75->1.2|r5 3->4|
|hk|6->9; mỗi loại3->4.5|1.5->2.4; mỗi loại0.75->1.2|r5/r6 3.5/1->4/1.5|
|tu|6->9; chia theo2 hoặc3 loại|1.5->2.4; chia theo2 hoặc3 loại|r5/r6/r7 4/1.5/0.15->4.5/2/0.25|
|mm|0->0|0->0|r5/r6/r7 4.5/2/0.3->5/2.5/0.4|
Đây là kỳ vọng toán học, không đảm bảo mỗi100 lượt thực tế.

### Tên tông
Lăng Phong -> Lạc Vân Tông; Uyển -> Yểm Nguyệt Tông; Hỏa Điệp -> Âm La Tông; Lôi Vân Tử -> Hợp Hoan Tông. Đổi CHARS/ROSTER, lore, hướng dẫn và nhãn nguồn đồ tham chiếu mẫu. Giữ NPC Tô Uyển và save.nick.

### Khóa nạp
NK45_TOPUP_LOCKED=true chặn napZalo chung, nút cộng HUD, pack và mua gói tháng/quỹ. Các nút trả tiền hiện Tạm khóa; tab và shop đổi tiền game/reward giữ nguyên. Mở lại bằng flag=false rồi tải lại. Không xóa code/dữ liệu.

### Chat
nk45ChatIdentity tách hậu tố cuối dạng Name«Title», escape tên và dùng nk40TitleHTML cho màu danh hiệu. Không suffix thì không hàng trống; chuỗi lỗi hiển thị an toàn. Giữ preview, khung v43, wire name/realm/text/t, gửi/nhận và throttle. Không sửa tin cũ; renderer hiển thị lại suffix đã lưu. Không đọc kênh qua đăng nhập game hoặc gửi tin thật.

### Avatar tĩnh
Bỏ nk44PortraitTick và lời gọi từ drawHeroPortraits. Hub dùng thời gian0, cache nhân vật/ngoại trang/rank, redraw khi hiện panel hoặc trạng thái đổi; một lần refresh khi ảnh nguồn tải xong. Giữ crop96x96 và csHero. Không thay cơ chế áo, không filter; mục6 đã bỏ.

### Kiểm tra cách ly
24 script inline biên dịch thành công. CSS thật trong fixture390x844: header556-592, slots600-642, map654-698, nút708-756, cảnh báo766-802, không tràn ngang. Landscape844x390 giữ bố cục cũ. Sáu gradient đúng màu/khung. Scaling một lần, cập nhật tuBase;22 ca ngưỡng roll trang bị và các ngưỡng vật liệu qua kiểm. Roster4 tên mới; chat có/không suffix, lỗi và HTML được escape; khóa nạp0 redirect. Avatar cùng key không vẽ thêm, đổi char/outfit vẽ lại, time0. Chưa chơi thật trên iPhone, chưa đọc tin kênh live.
GitHub web editor chuẩn hóa CRLF thành LF; chuỗi ký tự trang trí gốc giữ nguyên. Không đăng nhập game, không gửi chat, không ghi Firestore/rules, không đụng root index.html.


## v46 - 2026-12-11 - Chat uses in-game display name

- Diagnosis: CHAT.send passed name from localStorage nkSession to cw22Transmit; this is the account login nickname, not save.nick.
- CHAT.send now calls nk46ChatName at send time. It uses nk44DisplayName (save.nick, same source as HUD) and appends the equipped title. Invalid non-string names fall back to Dao huu.
- No historical chat records are rewritten. Old messages retain old names. Verify using a NEW message after updating to v46.
- Existing v45 title renderer, v43 layout, metadata codec, four-field Firestore payload, throttle, session guards and online saves are unchanged. No Firebase Console or game login was used.
- Isolated mocks extracted actual functions: different account and in-game names; title present; no title; 160-character name; malformed name/title; v45 parsing and malformed suffix fallback. Writes used an in-memory callback only.
- All 24 inline scripts parsed before save. Root index.html is untouched. Build label and root version.txt are 46.


## v47 - 2026-12-11 - Scoped robe colors for all four characters

- Baseline: main v46, commit 868009e3c4602dde97b0b3009f3c70cea8d1277d; HTML SHA-256 e5f3d2d51624416845d182f32d44ec71608688ac0653cc80c9aa08c36dbe3302.
- Only the three-character HSL robe block from Ngoai trang.zip is added to js/ngoai-trang-langphong.js. Existing Lang Phong recoloring and SKINFX code before and after that block are retained.
- HTML exposes curOutfit, scopes explicit character/outfit rendering with try/finally, hooks loivan/uyen/hoadiep sheets and both cached/direct draw paths, and separates frame caches by outfit. Empty previews use the original outfit, not the local equipped outfit. Source-image identity owns recolor caches.
- Static hub portrait and raid HUD receive a coalesced source-ready signal for one repaint after late image loading. No new animation loop or HUD layout change. Unscoped NPC/monster rendering is not recolored.
- OUTFITS, WSEG, PB25, rates, pity, existing FX wrappers, run-sheet fallback, chat renderer, realm backgrounds, sessions, guards and online-save logic are unchanged. Existing decorative character sequences are preserved. Root index.html and receiving repository are untouched.
- Before saving: all 24 inline scripts and the module compiled. Exact candidate shader ran against decoded source PNG pixels for Thanh Van, Bang Tam and Dai Bang palettes. All three added characters changed robe pixels, with zero protected-upper-zone pixel differences and zero alpha differences across their full sheets. Lang Phong outputs match the previous module exactly.
- 26 isolated hook checks cover cached/direct draws, removal, original previews, no-scope NPCs, image identity, scope restoration after exceptions, per-character portrait routes with/without titles, and one coalesced hub/HUD readiness repaint.
- Limits: no authenticated gameplay, real chat, Firestore write or Firebase Console access; no physical iPhone performance test. Protected coordinate masks are pixel-checked, but full semantic segmentation of every accessory on every animation frame is not independently established.
- Integration guide steps for replacing OUTFITS, re-adding scripts/TT pack/FX wrappers and changing run fallback were deliberately skipped: already present or outside this color-only scope. Build label and root version.txt are 47.


## 11/12/2026 — Phụ lục v48: LINH THÚ mới, bảo tồn hệ cũ

### Nguồn và phạm vi
- Gói art: [02. Thú.zip](https://github.com/wiisaymem/nhat-kiem-nop/blob/7888b1f9c89fed1654e2d760cb16222ecceff38e/02.%20Thu%CC%81.zip), commit “Linh thú mới”, 11/12/2026 23:24 giờ Việt Nam. ZIP 525593 byte; ba tệp: HUONG_DAN_TICH_HOP.md (2347 byte), js/linh-thu-10-data.js (4736 byte), js/linh-thu-10.js (708526 byte).
- Nền v47: main d989735d26115b84b74ae6c49ce8a7989b6ccfb7; blob HTML ec5a6ccb0133534e02a173f9ca81d3e19ed6127b (2624935 byte). Chỉ tích hợp phần pet, nhãn build và mô tả menu pet.
- Giữ nguyên chat, Firestore rules, định nghĩa/nội dung riêng hai map Thất Tinh Môn và Huyết Ảnh, module ngoại trang và các tính năng v45–v47. Hook combat dùng luồng chung hiện có, không viết lại map hay chat.

### Trước / sau
|Hạng mục|v47|v48|
|---|---|---|
|Danh mục Linh thú|Kim Thiềm và nhóm linh noãn cũ|10 pet mới: 3 r4/Vàng, 4 r5/Đỏ, 3 r6/Hỗn Độn; giữ tên rank chung của game|
|Code và sở hữu cũ|PETS/NOAN, save.pets, save.petOn|Giữ code/registry/ownership; chỉ lọc UI, admin catalog, kho, preview và cổng spawn; petOn cũ không bị migration xóa|
|Nhận pet mới|—|Mở sẵn đủ 10 như syncPets của gói; không dựng gacha/tỉ lệ nhận vì gói không có bảng xác suất nhận|
|Mang theo / cho nghỉ|petClick + persist hiện có|Tái dùng đúng luồng đó, cùng schema pets/petOn; không tạo định dạng save mới|
|Hình ảnh|sprite/noãn cũ|Mini-atlas art, viền/hào quang, idle/walk/attack; một route vẽ cho mỗi vị trí|
|Combat|Hiệu ứng cũ|ATK và hỗ trợ theo bảng dưới; trạng thái phụ chỉ tồn tại trong raid, không ghi vào save|
|Version|HTML/root 47; client version.txt còn40|Cả HTML, root version.txt và client version.txt thành48|

### Tỉ lệ và thông số chuẩn từ gói
Nguồn chính: js/linh-thu-10-data.js, dòng3–12 (mỗi dòng một pet), và danh sách ở mục4 của HUONG_DAN_TICH_HOP.md. Khi mô tả data khác logic demo, ưu tiên số ghi rõ trong data.
|Dòng data / key|ATK áp dụng|SP Main áp dụng|
|---|---|---|
|3 / thu|Slow18%; đòn145% theo fallback module|May mắn6%|
|4 / banggiap|Slow25%; xác suất20% đóng băng1s; đòn90% theo module|Hộ thể5% mỗi5s|
|5 / hoalong|Thiêu đốt3s; tổng đòn145% theo module|Sát thương chủ nhân5%|
|6 / pcv|Thiêu đốt3s; choáng0.8s; tổng đòn90% theo module|Hồi máu5% mỗi6s|
|7 / banghoho|Đóng băng1.4s, slow30%; đòn90% theo module|Lướt xa7%|
|8 / plac|Đòn145%|Lướt8%, may mắn4%|
|9 / pkq|Choáng1.2s, slow25%; đòn90% theo module|Hộ thể8%|
|10 / ho|Tổng đòn175%, thiêu đốt4s|Sát thương9%, hồi máu4%|
|11 / pho|Đóng băng1.8s, slow35%, choáng1s theo module; đòn90% theo module|May mắn10%, hồi máu6%|
|12 / plong|Tổng đòn200%, choáng1.5s, thiêu đốt3s theo module|Sát thương10%, hộ thể8%, lướt10%|
- Giữ giá data: 3.2m/3.6m/4m/6.5m/7.5m/8.5m/9.5m/18m/20m/24m; không thu tiền mở khóa vì gói yêu cầu mở sẵn cả10.
- NK_PET_TICK trong js/linh-thu-10.js cung cấp fallback: 145% nếu atk chứa dmg, 90% trường hợp khác; tầm260, đòn cách2.6s, khởi động1s, tìm lại0.4s, animation0.55s; slow2.5s; chu kỳ SP5s và cap shield35% máu tối đa. Giữ các số này trừ nơi data chỉ định rõ khác (pcv6s, ho175%, plong200%, các duration/slow cụ thể).

### Thích nghi so với hướng dẫn art
1. Không dùng đoạn xóa PETS/LT_EL/save.pets hay reset petOn. Gộp data vào registry, lọc danh mục bằng nk48Pet; nk48Sync chỉ thêm khóa sở hữu10 pet mới. Refund fox/crane vốn có từ trước giữ nguyên. Quà Kim Thiềm lịch sử vẫn giữ ownership, nhưng không tự trang bị lại pet bị ẩn.
2. Nhúng data + phần renderer vào một script inline trước main để sẵn data ngay lần render đầu, phù hợp bundle hiện tại. Không thêm script/canvas hay wrapper vẽ chồng lặp; các route raid, thẻ, sân khấu và Động phủ đều return/else đúng một renderer.
3. Bỏ combat demo global/window.save/__LT_PACK không tồn tại; đặt adapter trong closure game. Dùng P.maxhp, WS().dmg, enemies, hurtE, persist thực tế. Damage cơ sở lấy cùng công thức đòn thường hiện có trước crit. Pet không crit; không áp lại buff DMG chủ nhân lên đòn pet lần thứ hai.
4. Buff DMG/luck/dash được đọc động theo P.pet, không nhân vĩnh viễn P.atk/crit/dashSpd. Luck đi vào luồng loot balLuck, không giả thành crit. Dash được tính lại ở mỗi lần lướt, không cộng dồn khi đổi pet.
5. Hồi máu theo % maxhp, clamp maxhp. Hộ thể theo % maxhp và cap35% của module; refresh shieldT5s để tương thích lá chắn có hạn trong game, không cắt lá chắn khác nếu nó đã cao hơn cap pet. pcv dùng đúng6s ở data thay vì5s demo.
6. Freeze dùng timer stun thực sự của game. Slow có timer/ratio riêng để giữ18/25/30/35%, không dùng slowT cũ vốn cố định50%. Không thay định nghĩa/AI riêng từng map.
7. Gói không định mức damage DOT bổ sung (demo chỉ gán trường burn không được game đọc). Theo quyền thích nghi của chủ game, đòn có burn gây đúng TỔNG damage của đòn trong duration3/4s, chia tick1s, thay vì vừa hit đủ% vừa tự cộng thêm một% DOT không có trong gói. Đòn không burn gây damage ngay. Những đòn burn chồng thời gian giữ budget riêng, không mất damage hoặc nhân đôi tổng; cùng đi qua hurtE để tuân thủ giáp/khiên/seal/death hiện có. UI nói rõ tổng damage theo thời gian.
8. Giữ gate cảnh giới Luyện Khí và hành vi mở trang pet có sẵn; không tạo menu/hiệu ứng ngoài yêu cầu. Cập nhật mô tả menu khỏi câu ấp linh noãn cũ.

### Kiểm thử trước merge
- Cả25 script inline biên dịch; renderer và data gốc cũng biên dịch độc lập.
- 61 assertion mock: đủ10 pet, tổng damage (kể cả DOT), đúng slow/freeze với RNG0.19, heal/shield hữu hạn, buff gỡ sạch không cộng dồn, sở hữu/tiền/petOn/trường khác của save cũ bảo toàn.
- Dùng petClick thật trong mock để mang theo/cho nghỉ cả10 pet: 20 lần persist, JSON roundtrip giữ ownership cũ và pets/petOn cùng schema.
- Atlas đã load; vẽ thử cả10 pet ở trạng thái attack đều trả true trên canvas riêng.
- Layout DOM pet tại390px:10 thẻ, scrollWidth390, không có overflow ở hero/grid/card/info. Không phải kiểm thử hiệu năng trên iPhone vật lý.
- Đảo toàn bộ patch neo trên main script khôi phục nguyên văn baseline; các script khác giữ nguyên trừ build label và script art mới. CRLF được giữ khi lưu GitHub. Sau commit đối chiếu lại raw blob; sau merge phải đối chiếu byte bản Pages với main.
- Không đăng nhập game, không ghi save người chơi thật, không thử chat hoặc sửa rules. Kiểm thử gameplay online/thiết bị thật vẫn cần chủ game xác nhận.

### Checklist iPhone
1. Mở lại game tới nhãn v48; tài khoản cũ vẫn đủ tiền/đồ/cảnh giới/ngoại trang, không mất pet ownership lịch sử.
2. Ở Luyện Khí trở lên mở Linh thú trong Động phủ/Sảnh: đúng10 pet mới, không có thẻ pet cũ;390px không tràn ngang, cuộn chọn đủ10.
3. Lần lượt Mang theo → vào bí cảnh, kiểm tra đi theo/idle/walk/attack; Cho nghỉ → vào lại không còn pet/buff. Đổi pet nhiều lần không cộng dồn.
4. Test plac145%, ho175% qua4s, plong200% qua3s; kiểm tra slow/freeze/stun và các buff đúng bảng, pcv hồi5% sau6s.
5. Thoát/mở lại hoặc chuyển thiết bị theo quy trình save cũ: pet mới đã chọn vẫn được giữ; không giảm tiền khi mở sẵn.
6. Hồi quy ngoại trang v45–47, hai map gốc và chat theo thao tác chơi bình thường; không yêu cầu thay rules. Báo lỗi kèm pet/map/ảnh/nhãn version.


---
## Phụ lục v49 — 12/12/2026: Ấp trứng, đổi điểm, 3 tab và thu nhỏ linh thú

### Phạm vi và căn cứ
- Tiếp nối v48 (PR #8, squash f1bb02dc6e3a2bd5ad86ffe21d66d3d88bcef6dd). Gói 02. Thú.zip không có tỉ lệ nhận/ấp: toàn bộ tỉ lệ ATK/SP của gói vẫn giữ nguyên. Các số kinh tế bên dưới là thiết kế mới được chủ game chốt trong hội thoại 12/12/2026, không giả nhận là số trong gói art.
- Chỉ thay HTML game, version.txt gốc + client, nối thêm phụ lục này. Không thay chat, Firestore rules, code riêng hai map Thất Tinh Môn/Huyết Ảnh hoặc module ngoại trang v45–47. Khối NK48_FX và các hàm combat v48 giữ nguyên byte.

### Ba tab / tỉ lệ công khai
1. Ấp trứng: trứng giữa màn (tái sử dụng art noan_kim), nút Ấp giữa bên dưới, CSS rung + sét rồi hiện thú, bảng tỉ lệ và túi 10 ô ở cuối. Trứng trùng thông báo chuyển điểm. Có hỗ trợ giảm chuyển động cho rung.
2. Linh thú: 10 thú art + 3 thú cũ được chủ game yêu cầu đưa lại: Hoả hồ, Tiên hạc, Kim Thiềm, bậc Thường xanh. Chưa có ghi Chưa có; đã có Xuất trận / Cho nghỉ bằng petOn/petClick. Các loại noãn cũ khác vẫn ẩn, code còn nguyên.
3. Cửa hàng: trứng 10.000.000 LT, túi tối đa10; thiếu LT hoặc đầy túi bị chặn. Hai phù tăng tỉ lệ giá50 Tiên Ngọc/món, dùng1 lần/1 trứng. Tiên Ngọc chưa triển khai nên nút mua khóa với nhãn Chờ hệ Tiên Ngọc, không lấy LT thay thế, không tự tạo ví Tiên Ngọc.

| Bậc | Số thú | Cơ bản/bậc | Mỗi thú cơ bản | Trùng nhận |
|---|---:|---:|---:|---:|
| Thường xanh |3|75%|25%|1 điểm|
| Vàng |3|23%|23/3% (7,6667% hiển thị)|3 điểm|
| Thiên phẩm/Đỏ |4|1,8%|0,45%|8 điểm|
| Hỗn Độn |3|0,2%|0,2/3% (0,0667% hiển thị)|20 điểm|

- Chia đều trong bậc, UI ghi rõ số làm tròn. Random thực bằng crypto.getRandomValues, không suy từ phần trăm đã làm tròn.
- Phù Thiên phẩm cộng5 ĐIỂM phần trăm vào Đỏ; phù Hỗn Độn cộng3 ĐIỂM phần trăm vào Hỗn Độn, trừ từ Thường. Chọn cả hai:67% /23% /6,8% /3,2%. Tối đa1 phù mỗi loại mỗi trứng, chỉ dùng khi thực có vật phẩm; lưu số lượng riêng sẵn để nối hệ Tiên Ngọc sau, không phát miễn phí.
- Đổi điểm:2 thú Vàng khác nhau và1 thú Đỏ ngẫu nhiên, ổn định theo ngày và đổi lúc00:00 giờ Việt Nam; giá30 điểm/Vàng và45 điểm/Đỏ. Đã có thì khóa đổi, không mất điểm. Không đổi sang Hỗn Độn.

### Thích nghi save và hệ cũ
- pets/petOn giữ đúng schema cũ; trạng thái mới chỉ bổ sung save.petEgg49 {eggs, points, goldCharm, chaosCharm, last}. Luồng persist/cloud JSON hiện có được dùng nguyên, không đụng rules hoặc dữ liệu tài khoản thật trong kiểm thử.
- nk48Sync không còn phát đủ10 cho save mới. Save đã có từ v48 giữ đủ sở hữu; không thu hồi hay tái phát bù. Không đặt lại tiền, petOn, thú lịch sử hoặc trường save không liên quan.
- Bỏ danh sách thanh lý PET_GONE cho fox/crane để cleanup cũ không xóa/hoàn tiền hai thú vừa đưa lại; giữ nguyên thân hàm làm đường quay lui. Khôi phục registry/UI/trang bị/spawn đúng3 thú cũ, giữ cơ chế cảnh báo của Hoả hồ, nhặt đồ của Tiên hạc, Kim Thiềm hiện có; không tự bịa % combat mới.
- Ấp trừ trứng/phù, trao sở hữu hoặc điểm và persist đồng bộ trước hoạt ảnh1giây. Busy lock chống bấm đôi. last lưu kết quả để không mất phần thưởng khi đóng/mở trong hoạt ảnh. Không tự xuất trận thú mới.
- Khung/chữ/icon dùng style game; phù dùng icon td_thienco có sẵn, không thêm asset icon. Card/hero xem bộ sưu tập giữ kích thước dễ nhìn; chỉ thú đi theo trong sảnh/bí cảnh được thu nhỏ.

### Tỉ lệ render / vị trí thực tế
- Tham chiếu player fallback48×60, PLAYER_SCALE0,82 =>39,36×49,2 world units. Giới hạn thân thú =1/3 hộp này:13,12×16,4, giữ tỉ lệ ảnh (không kéo méo thú ngang thành cao).
- World caller truyền sentinel0,3; KHÔNG hiểu đây là hệ số ảnh thực0,3. Atlas vẫn tính dw/dh nền với scale1,35 cũ rồi nhân size49=min(13,12/dw,16,4/dh) toàn context. Vòng chân/bóng/aura/mote cùng thu; shadowBlur cũng nhân size49 riêng vì blur canvas không theo CTM. UI preview không áp thu nhỏ thế giới.
- 1.080 lượt đo 10 thú ×idle/walk/attack ×hai hướng ×18 thời điểm: cạnh thân đo5,5593–13,3462 world units, luôn trong13,12×16,4; blur lớn nhất1,8097. Đây là hộp tham chiếu, không cam kết mọi tướng/sprite có phần nền trong suốt đều cùng kích thước nhìn thấy. Tướng HD thường khoảng40–51 world units.
- Theo sau bên trái: tx=P.x-38-P.dx*4, ty=P.y+12-P.dy*6; spawn(-38,+6). Sau nội suy chặn x<=P.x-34 để không cắt qua người khi quay gấp. Renderer neo đúng pet.x/pet.y; combat dùng cùng tọa độ, không lệch vị trí giả.
-3 thú cũ dùng hộp13,12×16,4 tương tự; giữ tỉ lệ sprite, không xóa cơ chế cũ.

### Trước / sau
| Mục | v48 | v49 |
|---|---|---|
| Menu |1 bộ sưu tập10 thú|3tab,13thú gồm3Thường xanh|
| Nhận thú |mở sẵn10|ấp trứng/save mới; giữ quyền sở hữu save cũ|
| Kinh tế |chưa có trứng/điểm|10triệu LT/trứng,10ô,đổi điểm/dailyshop|
| Trùng |không có ấp|+1/3/8/20điểm|
| Phù |chưa có|50Tiên Ngọc,khóa mua chờ hệ tiền tệ|
| Thân thú thế giới |atlas scale1,35, gần60px|fit13,12×16,4,cùng scaleFX|
| Theo sau |38/22, có thể cắt qua|flank38±4,clearance34|
| ATK/SP |bảng gói +thích nghi v48|nguyên byte,không cân bằng lại|

### Kiểm thử và giới hạn
-25 inline script biên dịch thành công.46 kiểm tra mock:cap10/trừ10triệu/thiếu tiền; trừ trứng/chống bấm đôi; sở hữu/trùng/điểm; JSON save roundtrip giữ trường khác; phù 1lần/tỉ lệ;8 mốc random; cửa hàng2Vàng+1Đỏ/ngàyVN/đổi30–45/chặnđãcó; cleanup không xóa/hoàn; save mới không tự unlock; equip/rest3cũ+1mới với8persist;8hướng clearance; combat v48 nguyên byte; đảo patch khôi phục v48 (chuẩn hóa newline khi GitHub editor lưu).
-1.080 lượt render thật atlas qua stub đo drawImage/transform, cả3mode/hai hướng. 390px:3tab clientWidth=scrollWidth=390, không phần tử tràn;13thẻ/10ô.
-GitHub editor chuẩn hóa newline phần chèn; blob được đọc lại để đối chiếu ứng viên. Không dùng screenshot canvas bị che sau đăng nhập làm chứng nhận từng pixel. Chưa test iPhone vật lý, gameplay online hay ghi save thật; không gửi chat thử.

### Checklist iPhone cho chủ game
1. Mở lại link live, thấy v49. Save cũ giữ tiền/ngoại trang/sở hữu; không bị thu hồi10thú v48. Tài khoản mới không tự có10thú.
2. Luyện Khí: mở Linh thú,3tab cùng style game;390px không tràn; đủ13thẻ và10ô trứng, thiếu thú ghi Chưa có.
3. Mua trứng:trừ đúng10triệu, tối đa10; thiếu tiền/đầy túi không trừ. Phù50Tiên Ngọc đang khóa đúng thông báo.
4. Ấp:rung,sét,kết quả; mỗi lần chỉ mất1trứng, bấm nhanh không mất2; đóng/mở vẫn giữ kết quả. Trùng nhận đúng1/3/8/20điểm, không tự đổi petOn.
5. Cửa hàng có2Vàngkhác+1Đỏ;giá30/45điểm;đãcó không đổi;trongngày khôngđổi hàng,kế ngàyVNđổi danh sách.
6. Xuất trận/Cho nghỉ rồi vào bí cảnh:thú nhỏ khoảng1/3hộpnhânvật, theo trái không đè người, idle/walk/attack/FX đồng bộ;đánh trúng đúng vị trí. Kiểm tra cả3thúcũ.
7. Thoát/mở lại hoặc chuyển thiết bị theo save cũ:trứng,điểm,thú đã có,petOn giữ. Đổi thú nhiều lần không cộng dồn buff. Test hồi quy v45–47/chat/hai map bằng chơi bình thường, không thay rules.


## Phụ lục v50 — Linh thú Thiên Bảng, Sảnh và kích thước phó bản (12/12/2026)

### Phạm vi và quyết định kỹ thuật
- Base v49: b2f2449411ab75161f1db013cfa0b188e390d80b. Nhánh boba/v50-pet-rank-lobby; phát hành qua PR/squash. Chỉ bốn file repo: HTML game, hai version.txt=50, phụ lục này. Lịch sử PATCHES phía trên giữ nguyên.
- Thiên Bảng: thêm canvas thú độc lập bên cạnh canvas nhân vật; giữ nguyên dữ liệu ch/outfit, nk33RankPlayer/nk33RankFrame và LRU nhân vật. Không nhân bản cache ngoại trang hay chặn hook nhuộm màu tương lai. Chỉ dùng petOn hợp lệ của chính bản ghi; thiếu dữ liệu không đoán thú, kể cả dòng bản thân.
- Theo chốt chủ game: thú Thiên Bảng là ảnh TĨNH, t=0 (frame idle đầu), không RAF/interval/timeout riêng. IntersectionObserver chỉ vẽ khi hiện; vẽ xong bỏ observe. Sự kiện atlas load thử lại canvas chưa sẵn sàng; đóng bảng disconnect observer.
- Overlay không đổi footprint mini: dòng 128×104 CSS px; bục 112×91. Canvas riêng 256×208, context scale3, neo (218/3,176/3), hộp thân tối đa19,68×24,6 CSS px. Không đổi chiều cao dòng117px hoặc chặn thao tác chạm.
- Sảnh: chỉ pets[petOn] thực sự sở hữu mới vẽ, idle theo vòng render sảnh đang có. Neo bên phải cx+34, chân fy+2. Giữ hộp13,12×16,4 world units (1/3 tham chiếu nhân vật39,36×49,2); khi có thú, scale cặp=min(HB.S,canvas.width/112) để không cắt hình ở canvas hẹp/cao. Không thú thì scale cũ nguyên trạng; không thêm lớp phủ nút/chat.
- Phó bản: chủ game chốt2/3 nhân vật, KHÔNG dùng đề xuất1/2 trước đó. Hộp thân26,24×32,8 world units =2×v49. Giữ aspect; sentinel0,6 chọn factor2 so với sentinel0,3/factor1. Atlas vẫn tính kích thước nền cũ rồi fit hộp, không phải kéo ảnh bằng0,6 trực tiếp. Aura/vòng/bóng/mote/context và shadowBlur cùng scale; ba thú cũ dùng factor2 tương ứng. UI xem thú vẫn lớn như v49.
- Follow trái: tx=P.x-48-P.dx*4; sau nội suy chặn x<=P.x-44; spawn(-48,+8). Giữ ty theo sau hiện có. Render và đòn thú tiếp tục dùng cùng pet.x/pet.y, không thêm tọa độ combat giả. Khối combat/tick/số liệu v48–49 giữ nguyên byte.

### Dữ liệu BXH và rules đã được duyệt
- Không thêm trường player save. Chỉ thêm trường tùy chọn bxh.petOn, string key thú đang sở hữu và xuất trận; nghỉ ghi chuỗi rỗng. Dữ liệu cũ thiếu trường vẫn hợp lệ, không vẽ thú.
- Ghi petOn bằng transaction riêng SAU đồng bộ score/name/outfit/dh; không tạo bản ghi BXH mới chỉ vì thú. Catch riêng và backoff30giây, lỗi không chặn các transaction cũ. Equip thay đổi khi đang bận được xếp đồng bộ lại.
- Rules Firebase nhat-kiem-dc819: chủ game duyệt diff chính xác qua thẻ trước Publish. Đã Publish thành công và đọc lại bản live khớp nguyên văn; KHÔNG ghi dữ liệu thử.
- Chỉ sửa validRank34 trong match bxh: hasOnly thêm 'petOn'; dòng dh bỏ dấu chấm phẩy cuối, nối điều kiện (!('petOn' in d) || (d.petOn is string && d.petOn.size() <= 24));. Giữ nguyên ch/outfit/dh, auth/score và mọi phần chat/saves/sessions. Đây là kiểm tra kiểu/độ dài, không phải chứng minh sở hữu phía server từ JSON save; client kiểm pets[petOn].
- Nguồn rules: https://console.firebase.google.com/u/1/project/nhat-kiem-dc819/firestore/databases/-default-/security/rules . Không chỉnh rules chat.

### Trước / sau
| Mục | v49 | v50 |
|---|---|---|
| Thiên Bảng | chỉ nhân vật mini | thêm thú petOn tĩnh khi có dữ liệu |
| Cache mini ngoại trang | LRU hiện có | nguyên byte, overlay thú riêng |
| Sảnh | đường thú trước chưa fit cặp rõ ràng | guard sở hữu + neo bên cạnh + fit112 |
| Phó bản |13,12×16,4 |26,24×32,8, gấp2 thân và FX |
| Follow trái tối thiểu |34 |44 world units |
| Save người chơi |pets/petOn |nguyên schema |
| Metadata BXH |ch/outfit/dh |thêm petOn tùy chọn, transaction riêng |
| Combat/ATK-SP, v45–47, chat, hai map gốc |đang chạy |không sửa khối chức năng |

### Kiểm thử và giới hạn
-25 inline script qua DOMParser biên dịch thành công ở ứng viên cuối. Blob HTML nhánh đọc lại khớp ứng viên sau chuẩn hóa CRLF; đảo toàn bộ24 patch khôi phục nguyên byte baseline v49, chứng minh phạm vi thay đổi hữu hạn. Không dùng regex đếm script nằm trong chuỗi HTML làm số script thực.
-8 kiểm tra helper tĩnh: vẽ một lần ở t=0; stop disconnect; chờ atlas; load retry; không RAF; không timer; sở hữu đúng; chặn chưa sở hữu. Mock writer5trường hợp: sở hữu ghi1lần; nghỉ ghi ''; chưa sở hữu không ghi key; thiếu dòng không tạo; permission-denied được catch/backoff.
- Các kiểm tra hình học/render trước đổi lịch tĩnh (giữ nguyên hình học sau đổi):2.160 lượt atlas10thú×3mode×2hướng×18thời điểm×2hộp; thân và blur đúng tỷ lệ2;8hướng clearance44;20trường hợp fit sảnh;17dòng BXH117px không đổi.29assertion mock trước đó kiểm tra oldHTML khi thiếu thú, overlay riêng, LRU/combat byte-identical và guard sảnh; writer nghỉ đã kiểm lại theo chuỗi rỗng.
- Fixture390px cuối: clientWidth=scrollWidth=390,15overlay thú, không phần tử tràn. Không thay CSS/kích thước dòng khi chuyển từ lịch animation thử nghiệm sang ảnh tĩnh cuối.
- Chưa test iPhone vật lý, gameplay online hoặc ghi save thật; không gửi chat thử. Canvas screenshot sau đăng nhập bị che nên không khẳng định kiểm tra từng pixel. Các mock không thay thế xác nhận hình ảnh/gameplay của chủ game.

### Checklist iPhone
1. Mở live và xác nhận v50; save cũ giữ tiền, thú, ngoại trang. Chat và hai map gốc hoạt động như trước.
2. Xuất trận một thú đã có: Sảnh hiện bên cạnh, idle nhẹ, không cắt hình/đè nút; cho nghỉ hoặc không sở hữu thì không hiện. Đổi thú kiểm tra lại.
3. Vào phó bản: thú lớn gấp2 bản v49 (hộp2/3 nhân vật), quay8hướng không cắt qua người; bóng/aura và đòn đánh đúng vị trí, không nhân đôi buff.
4. Thiên Bảng: dòng có dữ liệu petOn hiện đúng thú tĩnh bên nhân vật; dòng cũ thiếu dữ liệu không có thú giả. Cuộn lên/xuống, đóng/mở bảng không chớp/lặp hoạt ảnh thú, nhân vật và ngoại trang mini vẫn bình thường.
5. Sau đồng bộ và tải lại bảng, xuất trận/cho nghỉ phản ánh đúng; nếu metadata thú lỗi, điểm/tên/ngoại trang vẫn đồng bộ. Không dùng thao tác ghi thử rules lên tài khoản khác.
6. Màn390px: bục và dòng117px không tràn, chạm/mở bảng vẫn được, Sảnh không che khung chat. Kiểm tra lại3tab trứng/thú/cửa hàng v49 không đổi.


## v51 — HUD Sảnh chính, ẩn liên hệ và chuẩn hóa domain (2026-12-12)

- Base: main 5bb77dbee2a4e625ec1b751b65a3699bfe391c4b (v50). Branch: boba/v51-hud-hide-contact.
- Client: thêm HUD 5 ô theo thứ tự Đột phá / Ngoại trang / Linh thú / Nhiệm vụ / Luyện đan. Tái sử dụng class sbp-i (khung Hành trang) và asset hub_realm / ui_a8 / hub_pets / hub_quest / ui_ding; canvas 32px, chữ 10px để fit 390px. Không vẽ icon mới. data-go dùng handler hubGo cũ, không sửa module chức năng.
- Các mục menu cũ giữ nguyên code và ẩn bằng CSS nk51-lobby-hud. HUD là con #hub, ẩn khi hub hidden, mở menu đảo, chọn map/nhân vật; không hiện phó bản.
- Tự quyết định: dành riêng hàng HUD 78px cuối hub bằng flex, vùng hb-wrap cuộn độc lập phía trên; không đặt đè chat hay dock nhập bí cảnh. Giữ nguyên CSS/mã chat.
- Ẩn reversible #hbCom và link nhóm Zalo bằng CSS (giữ link/handler).
- File ngoài 4 file chuẩn: root index.html — thêm style nk51-hide-contact ẩn #t2/#p2 và link nhóm, giữ markup và handler; đổi footer © 2026 Nguyễn Hoài Huy thành © 2026 Team Tiên Giới. Client không có dòng bản quyền Nguyễn Hoài Huy tương ứng. Không sửa thông báo bản quyền nguồn/asset khác. Trang chủ hiện chỉ có tab Hướng dẫn/Liên hệ; không tạo hay xóa tab Sự kiện.
- Whitelist trong client, trước: `WLH.includes(h)||h==="wiisaymem.github.io"`; sau: `WLH.includes(h)||h==="wiisaymem.github.io"||h==="tienkiem.web.app"||h==="tienkiem.firebaseapp.com"`. Giữ nguyên toàn bộ domain/regex cũ và điều kiện HTTPS.
- Hai version.txt là 51 + LF; nhãn current client = 51.

### Kiểm chứng trước merge
- 25 script inline executable client biên dịch bằng new Function, không chạy game thật.
- Client blob nhánh 3c9c7bebbf570626abae584e09a01a83869e0fa3 bằng chính xác patch dự kiến. Đảo 4 phép thay trả nguyên byte UTF-8 v50 (CRLF giữ nguyên): SHA-256 v50 099043b7172f0cd75ba9d55a0bffa6ec57d4a00c3d90d5f21f1dda71c99e0e6f.
- SHA-256 client v51: 58249751df347e69cfcaf7f394538d81e9b3e4e01f4fda8cbca164768d2a02e2. Sau merge phải kiểm live khớp byte với blob này; dòng này không khẳng định đã deploy.
- Mock hubGo cũ: realm→realm, nt→nt, pets→shop/pets, daily→deploy/daily, lc→lc.
- Harness DOM/CSS tách toàn bộ script game và chặn network, viewport 390×844: 5 ô ~71.6px; hàng HUD y724..802; chat y802..844; vùng cuộn y0..724, nút nhập bí cảnh y606..654 với nội dung chuẩn bị/cảnh báo mô phỏng; scrollWidth=390. HUD hidden khi hub hidden; nút Zalo display none. Không dùng tài khoản thật, không ghi save/Firestore, không gửi chat. Đây là mock hình học, không thay thế kiểm Safari thật / luồng game có dữ liệu.
- Không đụng chat, Firestore rules, save schema, nhat-kiem-dc819, 2 map gốc, code ngoại trang v45–47, combat v48–49, linh thú v49–50.

### Checklist iPhone Safari sau phát hành
- Reload v51; đủ 5 ô một hàng, icon cũ, bấm mở đúng 5 chức năng (giữ khóa cảnh giới cũ).
- Cuộn dock/bảng chuẩn bị, nút bí cảnh và chat vẫn dùng được, không chồng HUD; thử xoay ngang/dọc, thanh địa chỉ và safe-area.
- Rời Sảnh vào phó bản: HUD biến mất; quay lại hiện đúng.
- Zalo và tab/phần Liên hệ biến mất; Hướng dẫn/các nội dung khác giữ nguyên; footer Team Tiên Giới.
- GitHub Pages chạy bản v51. Hai hostname Firebase được whitelist từ repo; không tự deploy Firebase trong thay đổi này, kiểm sau khi deploy đúng artifact v51.
- Trước squash merge phải có approval của chủ game. Sau merge kiểm Pages Actions success và live từng byte/SHA-256; không test tài khoản thật.


## v52 — Nhập art quái phó bản, viền runtime theo map (12/12/2026)

### Nguồn, ngoại lệ và phạm vi
- Base: 1a5b3ed62cfdb3b6c675c9de0140adb746f84049 (v51).
- Nguồn art: wiisaymem/nhat-kiem-nop tại 7f3d0770d0e6a38d925ac1d04cc2758f9f245025, file nguyên tên `03. Quái pb.zip`, 4.843.215 byte; SHA-256 `73e5bd83cba6ed917431ea442151b196968ecab05090bbae7d2027b810ec1382`.
- Đã giải nén/đọc đủ 5 file: HUONG_DAN_TICH_HOP.md, preview_6_phoban.html, assets/quai_6_phoban_atlas.png, js/quai-6-phoban-data.js, js/quai-6-phoban-renderer.js. Không copy nguyên gói hay renderer mẫu vào game.
- HD chỉ đích danh Thất Tinh Môn (tram) và Huyết Ảnh (dam): đây là ngoại lệ được yêu cầu cho phép thay art/viền hai map gốc, không sửa địa hình/map logic.
- Do tên/số loại không khớp v51, chủ game đã chọn A trong checkpoint: theo quy tắc hd chia vòng 3 mẫu ở 5 map trùng khóa tram/dam/ma/coc/ks, đổi tên hiển thị nhưng giữ type, QT key, HP, damage, AI, vị trí, số lượng, loot và vai trò hiện có. Không tự bịa quái hoặc vẽ art mới.
- Thanh Vân U Cốc/thien không tồn tại trong v51: không tạo map, không đổi tên map khác để ghép. hk/tu/mm không có art được hd chỉ định: giữ art v51, chỉ viền runtime.
- Chỉ thay client index.html, hai version.txt, nối PHỤ LỤC này vào cuối root PATCHES.md và thêm đúng một PNG. Không sửa client/PATCHES.md, chat, rules Firestore, save schema, nhat-kiem-dc819, ngoại trang v45–47, combat v48–49, linh thú/overlay v49–50 hay HUD v51.

### Bảng đối chiếu gói vs mã game hiện hành
Lưu ý: mô tả UI Côn Khư cũ nói Hàn Lang/Lam Diễm không phản ánh KS21 trong mã; đối chiếu bằng cấu hình spawn hiện hành.

| Map | Game v51 | Gói art | Cách xử lý |
|---|---|---|---|
| tram / Thất Tinh Môn | 6 loại QT: Thanh Trúc Linh Miêu, Độc Nhũ Yêu, Bích Lân Xà, Đan Hỏa Tước, Đồng Giác Lộc, Huyết Lang | Trúc Lâm Đào Yêu; Thất Tinh Cổ Mộc Nhân; Thần Y Độc Phong | Chia vòng 3 mẫu trên quái thường, giữ vai trò/chỉ số v51 |
| dam / Huyết Ảnh Cấm Địa | HQZ: Huyết Ảnh Chu, Huyết Huỳnh Quần, Huyết Đằng Xà, Huyết Vụ Ma; Huyết Liễu Thụ Yêu dùng tinh anh/hộ pháp | Huyết Ảnh Hắc Yêu; Huyết Nha Nham Lang; Huyết Đàm Độc Xà | Chia vòng 3 mẫu trên quái thường, giữ vai trò/chỉ số v51 |
| thien / Thanh Vân U Cốc | Không có MAPS.thien / Thanh Vân U Cốc trong v51 | Thanh Vân Sơn Tiêu; U Cốc Thạch Viên; Thanh Vân Phiến Linh | Giữ ngoài runtime, không tự ghép map |
| ma / Huyền Thiên Điện | 2 loại v30: Âm Binh / Hộ Pháp Thạch Tượng (banghoho / dungthach) | Liệt Hỏa Dung Thạch; Huyền Thiên Ma Tu; Huyền Âm Tâm Ma | Chia vòng 3 mẫu trên quái thường, giữ vai trò/chỉ số v51 |
| coc / Lạc Ma Cốc | 5 loại COC19: hhq, hdx, hvm, hac, hlty | Độc Sương Cổ Thi; Hư Không Độc Trùng; Huyết Chú Quỷ Linh | Chia vòng 3 mẫu trên quái thường, giữ vai trò/chỉ số v51 |
| ks / Côn Khư Sơn | KS21: Thạch Ma, Ma Binh; giữ riêng Thạch Quỷ Tinh Anh và Ma Tướng | Côn Khư Tuyết Yêu; Hàn Sơn Băng Hồ; Hàn Thiết Huyền Quy | Chia vòng 3 mẫu trên quái thường, giữ vai trò/chỉ số v51 |
| hk / Hư Không Tiết Điểm | Tiết điểm hộ vệ, Hư không thú (kể cả triệu hồi) | Không chỉ định | Chỉ đổi viền, không nhập quái |
| tu / Thiên Uyên Biên Thành | Dị tộc hộ vệ; giữ riêng Dị tộc tinh anh (tu27 + tiger, không có cờ elite) | Không chỉ định | Chỉ đổi viền, không nhập quái |
| mm / Vạn Mộc Linh Lâm | Linh Mộc Thụ Yêu, Linh Mộc Mãng Xà | Không chỉ định | Chỉ đổi viền, không nhập quái |

### Kiểm kê sheet / phương pháp đo
Atlas PNG nguyên gốc 1024×1300, 286 frame; không phải lưới ô cố định. Đọc PNG IHDR để đo ảnh, đọc rx/ry/w/h từ QUAI_6PB_FRAMES; kiểm từng rectangle không vượt ảnh. Không tự suy đoán chia hàng/cột. Dải dưới đây là min–max của W và H độc lập, không có nghĩa mọi tổ hợp đều tồn tại. Thứ tự số frame: idle/walk/atk/hurt/die. Runtime dùng metadata 15 quái / 238 frame trên 5 map; 3 quái thien chỉ còn pixel trong atlas dùng chung, không có entry runtime.

| Map | ID — tên theo hd | Dải W × H (px) | Frame | Trạng thái |
|---|---|---|---|---|
| tram | daoyeu — Trúc Lâm Đào Yêu | 21–51 × 4–44 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| tram | mocnhan — Thất Tinh Cổ Mộc Nhân | 51–71 × 27–73 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| tram | ongdoc — Thần Y Độc Phong | 35–46 × 28–50 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| dam | hacyeu — Huyết Ảnh Hắc Yêu | 55–78 × 38–75 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| dam | nhamlang — Huyết Nha Nham Lang | 45–72 × 26–48 | 2/4/4/2/3 | Kích hoạt theo lựa chọn A |
| dam | xa — Huyết Đàm Độc Xà | 42–71 × 13–58 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| thien | sontieu — Thanh Vân Sơn Tiêu | 29–48 × 27–46 | 2/4/4/2/4 | Không kích hoạt |
| thien | thachvien — U Cốc Thạch Viên | 55–70 × 35–76 | 2/4/4/2/4 | Không kích hoạt |
| thien | phien — Thanh Vân Phiến Linh | 52–67 × 22–71 | 2/4/4/2/4 | Không kích hoạt |
| ma | dungthach — Liệt Hỏa Dung Thạch | 58–76 × 31–77 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| ma | matu — Huyền Thiên Ma Tu | 32–71 × 23–68 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| ma | tamma — Huyền Âm Tâm Ma | 47–85 × 44–93 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| coc | thi — Độc Sương Cổ Thi | 36–72 × 28–68 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| coc | trung — Hư Không Độc Trùng | 57–88 × 40–77 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| coc | quy — Huyết Chú Quỷ Linh | 57–65 × 37–53 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| ks | tuyetyeu — Côn Khư Tuyết Yêu | 34–70 × 51–62 | 2/4/4/2/3 | Kích hoạt theo lựa chọn A |
| ks | tmho — Hàn Sơn Băng Hồ | 72–85 × 38–65 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |
| ks | tmquy — Hàn Thiết Huyền Quy | 71–83 × 50–71 | 2/4/4/2/4 | Kích hoạt theo lựa chọn A |

### Màu viền quái thường / quyết định trình duyệt
| Map | Màu hex | Nguồn / lựa chọn |
|---|---|---|
| tram / Thất Tinh Môn | #34d399 | Theo hd; runtime trên sprite mới |
| dam / Huyết Ảnh Cấm Địa | #fb7185 | Theo hd; runtime trên sprite mới |
| ma / Huyền Thiên Điện | #c084fc | Theo hd; runtime trên sprite mới |
| coc / Lạc Ma Cốc | #a855f7 | Theo hd; runtime trên sprite mới |
| ks / Côn Khư Sơn | #67e8f9 | Theo hd; runtime trên sprite mới |
| hk / Hư Không Tiết Điểm | #818cf8 | Tự chọn hợp tông nền; giữ sprite v51 |
| tu / Thiên Uyên Biên Thành | #fbbf24 | Tự chọn hợp tông nền; giữ sprite v51 |
| mm / Vạn Mộc Linh Lâm | #4ade80 | Tự chọn hợp tông nền; giữ sprite v51 |
- thien: hd đề xuất #38bdf8 nhưng không kích hoạt vì không có map tương ứng.
- Tinh anh giữ nhánh gốc (tím), boss giữ nhánh gốc (đỏ). Loại trừ boss, cult, elite, leader, ksSub, coc, qtBoss, lbBoss, divineSkin và cả KS21 elite/general và tu27+tiger (Dị tộc tinh anh) dù không có cờ elite. Không sơn đè các đối tượng này.
- Viền là mask silhouette canvas tạo LÚC CHẠY, cache theo image/crop/màu; vẽ lệch 1px bốn hướng rồi vẽ sprite gốc. Không shadowBlur, không filter blur, không radial-gradient/particle mới, không readback pixel. Không đốt viền vào PNG, không tạo art mới.
- Cache giới hạn 64 entry / 524.288 pixel (khoảng 2 MiB RGBA), kích thước mask tối đa 128px một chiều; reset khi đổi map/danh sách enemy. Hình gốc vẫn vẽ nếu atlas lỗi/chưa tải; tách flash trắng/đỏ runtime cho hit/telegraph. Scale ổn định theo max frame mỗi loại, cao/rộng tối đa khoảng 52 world px trước mobScale, theo hướng thu gọn của renderer hd.
- Hook tại drawEnemy; tạm bọc drawImage trong đúng lượt vẽ quái thường, luôn khôi phục bằng finally. hk/tu/mm dùng cùng hook với art cũ. Hiệu ứng combat và overlay thú ở ngoài phạm vi enemy không bị chỉnh; không sửa hàm/module của chúng.

### Asset mới (duy nhất)
| Đường dẫn | Byte | SHA-256 |
|---|---:|---|
| lac-gioi-2d-client/assets/quai_6_phoban_atlas.png | 2406376 | 5f9808e7b40baf4da814ff01c947d1a9e3c7869ce3cb860afdaad0e8e43574e9 |
PNG phải khớp nguyên byte từ zip, không resize/reencode. Không thêm 2 JS hoặc trang preview của gói; dữ liệu/renderer được tích hợp chọn lọc inline.

### Kiểm thử đã làm / giới hạn
- 25 script inline biên dịch được. Đảo đúng 4 thay đổi (build label 51→52; gate sprite; top label; module v52) khôi phục nguyên byte HTML base v51, kể cả CRLF. Branch raw đã đối chiếu exact với payload dự kiến.
- Mock sandbox 390px từ mã nhánh: kiểm hàm drawEnemy thật + module v52, 15 quái mới trên 5 map, toàn bộ 238 frame của 5 trạng thái; 12 trường hợp đặc biệt không đổi dữ liệu. 3 map thiếu art dùng mẫu xám thử màu, không giả nhận đã kiểm đầy đủ art thật của các map đó. Ảnh mock là kiểm render, không phải gameplay thật.
- Đo lại bằng hàm drawEnemy thật + module ở commit 6afb1be5a9517a8565d3f2d6de93e927241e4df0, 60 quái/120 frame idle đã warm, cùng art trước/sau hook (hk/tu/mm là stub legacy). Baseline là cùng hàm không bọc viền, không phải game v51 đầy đủ. Mỗi sprite thường: 4 silhouette + bản gốc.

| Map | Không viền (ms/frame) | Có viền (ms/frame) | Cache idle |
|---|---:|---:|---:|
| tram | 0.36 | 1.78 | 6 |
| dam | 0.33 | 1.65 | 6 |
| ma | 0.37 | 1.77 | 6 |
| coc | 0.35 | 1.64 | 6 |
| ks | 0.39 | 1.76 | 6 |
| hk | 0.18 | 0.87 | 1 |
| tu | 0.18 | 0.83 | 1 |
| mm | 0.19 | 1.11 | 1 |

- Đây là thời gian CPU gửi lệnh vẽ trong browser thử nghiệm, KHÔNG phải tổng khung hình game, GPU completion hay FPS Safari/iPhone/máy yếu. Không khẳng định không tụt FPS trên thiết bị thật.
- Stress 140 mask 300×300 với màu khác nhau: cache cuối 13 entry / 212.992 pixel, trong giới hạn 64 / 524.288. Đã kiểm fallback trước khi atlas tải và finally khôi phục drawImage sau lỗi render giả lập. HP/maxHP/dmg/speed không đổi.
- HTML nhánh 3.367.386 byte, SHA-256 f6cd8b10cd36929a1f39c5f8d1cce8f7f390cb5c74b5472e7baf88e446ba1b84; PNG khớp checksum gốc ở bảng asset; hai version.txt 3 byte 52+LF, SHA-256 6f3e559bbd93fa2f9b25cbd9b5f348a4b20c902d8e6498de5c28d73df8e2f571. Đây là checksum nhánh trước phát hành, chưa phải xác nhận live.
- Không đăng nhập game/tài khoản thật, không ghi save/localStorage/Firestore, không gửi chat. Mock chỉ fetch source/PNG công khai, không chạy bootstrap game.
- Hai version.txt chính xác 52 + LF; client build label 52. Root index/HUD v51 không sửa.

### Checklist iPhone Safari 390px / phát hành
- Sau duyệt: squash merge đúng PR, Pages build success, tải live cache-bust và so từng byte/SHA-256 của HTML, PNG, PATCHES và hai version.txt với merge commit; chưa coi phát hành xong trước các bước này.
- Kiểm 5 map: đủ 3 mẫu, đúng tên theo hd, không thay số lượng/vị trí/chỉ số/loot. tram/dam thay đổi là ngoại lệ hd nêu đích danh.
- Kiểm 8 map: viền đúng bảng; tinh anh tím và boss đỏ vẫn art/hiệu ứng cũ, gồm KS21 Thạch Quỷ Tinh Anh/Ma Tướng và Dị tộc tinh anh Thiên Uyên; tu sĩ không bị thay.
- Chạy/đứng/đánh/trúng đòn/chết, flash trắng/đỏ, facing trái/phải, tên và thanh HP không che sprite; mobScale vẫn áp dụng.
- Kiểm hit/swing/telegraph v48–49 và overlay linh thú v49–50; HUD 5 ô v51, safe-area, xoay máy không thay đổi. Không sửa chat hay save để kiểm.
- Thử máy yếu/phó bản đông quái, Low Graphics, đổi map và vào lại nhiều lượt; không tăng cache vô hạn, không giật đáng kể. Thien không xuất hiện thêm; hk/tu/mm giữ nguyên art.


## v53 — Icon Màn hình chính iPhone (12/12/2026)

### Phạm vi và nguồn ảnh
- Base v52: 8f6ae9c39e4952b8e1258c213eee5132f2be6429 (squash PR #12). Nhánh boba/v53-ios-home-icon.
- Dùng duy nhất ảnh chủ game duyệt; đã xem chữ TIÊN KIẾM (đúng dấu) và ONLINE. Chỉ resize toàn ảnh thành PNG 180×180 bằng Canvas drawImage, imageSmoothingQuality=high; không crop, vẽ lại, đổi màu, thêm chữ hay hiệu ứng. PNG RGB không alpha, giữ nguyên cả góc nền đen có sẵn trong ảnh.

### Thẻ icon cũ / mới và các quyết định
- Root index.html dòng 5: apple-touch-icon cũ href=assets/logo.png. Thay đúng một thẻ bằng <link rel="apple-touch-icon" sizes="180x180" href="assets/icon-tien-kiem-180.png">.
- lac-gioi-2d-client/index.html dòng 32: apple-touch-icon cũ là data:image/png;base64 nhúng. Thay đúng một thẻ bằng thẻ tương tự trên, trỏ asset trong thư mục client.
- Giữ nguyên favicon root assets/logo.png; favicon client PNG 64×64 nhúng; không có shortcut icon riêng trong hai HTML được kiểm.
- Client đã có manifest.webmanifest với icon-64.png và icon-180.png, tên Nhất Kiếm. Không sửa manifest, favicon hay tạo thêm 32/192/512: Apple touch icon được khai báo riêng, thay manifest sẽ mở rộng phạm vi ngoài icon iPhone yêu cầu.
- Sao chép cùng PNG sang assets/ root để trang chủ thêm vào Màn hình chính cũng có icon mới.
- Giữ nguyên mọi byte khác trong hai HTML, bao gồm script và hằng build label current=52 của client. Hai version.txt được đổi đúng 53+LF theo yêu cầu; không khẳng định HUD/build label trong game đã đổi sang 53.

### Asset mới
| Đường dẫn | Kích thước | Byte | SHA-256 |
|---|---|---:|---|
| assets/icon-tien-kiem-180.png | 180×180 PNG RGB, không alpha | 63522 | 102913e92c89b796df44a0c0ab5ec77b80ad43205999da25532c8a24685f4ee4 |
| lac-gioi-2d-client/assets/icon-tien-kiem-180.png | 180×180 PNG RGB, không alpha | 63522 | 102913e92c89b796df44a0c0ab5ec77b80ad43205999da25532c8a24685f4ee4 |

### Kiểm thử trước phát hành
- Raw nhánh/commit đã tải HTTP 200. Hai PNG bằng nhau từng byte; IHDR 180×180, color type 2 (RGB).
- Snapshot 83fbdefbfdb9b41952dca4fb0e6e7c0307a7714e: root 3 script inline và client 25 script inline đều biên dịch bằng Function, không thực thi bootstrap game. Mỗi HTML có đúng một thẻ apple-touch-icon mới, rel/sizes/href được parse đúng.
- Đảo thay thế đúng một thẻ trong từng HTML khôi phục nguyên byte base v52, kể cả CRLF client. Root base SHA-256 2d587342b36533173c5f06ab69853e9095b1812986c1fcd596d18561250fe702; client base SHA-256 f6cd8b10cd36929a1f39c5f8d1cce8f7f390cb5c74b5472e7baf88e446ba1b84.
- Root HTML mới: 64699 byte, SHA-256 8832ab036703d164eecf9f44b9831a6fd44ab8a985b0110e172615cab4d5b4a4. Client HTML mới: 3308649 byte, SHA-256 72288d8abe6ba34a488aa21a7eaa4a96e248d1e58957ba0b7c187975809f2615.
- Hai version.txt mới: mỗi file 3 byte, chính xác 53+LF, SHA-256 877a8799041017f1719854e4e295c6dca56cd1cf1b1914d1bfed9281f7fc2686.
- Phụ lục này chỉ nối cuối PATCHES.md; không sửa nội dung cũ. Tổng phạm vi 7 file: hai HTML, hai PNG, hai version.txt, PATCHES.md.
- Không đổi chat/rules/save, Firebase nhat-kiem-dc819, quái/viền v52, combat v48–49, linh thú v49–50, HUD v51 hoặc logic game. Không đăng nhập game thật, ghi save, gửi chat hay deploy Firebase.
- Các checksum trên là kiểm trước phát hành, KHÔNG phải chứng nhận live. Chưa kiểm thao tác Add to Home Screen trên iPhone thật.

### Phát hành và checklist iPhone
- Chờ THẺ APPROVAL trước squash merge; sau merge phải kiểm Pages build success và tải live HTTP 200 cache-bust, so từng byte/SHA-256 toàn bộ 7 file đã đổi với squash commit thực tế (không dùng checksum nhánh thay cho live).
- Trên iPhone: xóa icon cũ khỏi Màn hình chính vì iOS cache icon dai; mở đúng game bằng Safari; Chia sẻ → Thêm vào Màn hình chính; kiểm kiếm tre xanh, mây và chữ TIÊN KIẾM / ONLINE; mở từ icon và xác nhận vào đúng game. Trang chủ dùng icon tương tự nhưng vẫn mở trang chủ, không đổi đường dẫn hay hành vi.


## Phụ lục v54 — quái thường lớn hơn và phân bố rải rộng (2026-12-12)

### Phạm vi / quyết định đã được chủ game duyệt bổ sung
- Nền sau PR #13 (icon v53): main 783aeb45b3765051334ed39a5b9ab33e8804fdb8. Không sửa icon.
- Kiểm tra nguồn cho thấy cơ cấu ban đầu KHÔNG phải 6/2/1: tram 30, dam 40, ma 59, coc 42, ks 130, hk 80, tu 90, mm 103 tác thể trước nhiệm vụ. Đã dừng hỏi; chủ game chọn B: chuẩn hóa lần sinh ban đầu thành 6 thường / 2 tinh anh / 1 boss; giữ boss chính, bỏ boss phụ và tu sĩ, sửa tối thiểu cổng/nhiệm vụ tương ứng. Quái triệu hồi sau đó vẫn theo logic cũ nên tổng số trong trận có thể tăng.
- Các map không có sẵn hai tinh anh bản địa (ma/coc/hk/mm): chủ game đồng ý lấy hai quái có maxhp cao nhất, hòa thì dmg cao nhất, làm nhóm tinh anh bảo toàn; KHÔNG gắn type/flag mới hoặc tăng chỉ số/scale. Map tu được đồng ý ngoại lệ sáu lính cùng loại rải xa, không biến hổ tinh anh thành quái thường.

### Hai thay đổi chính và các lựa chọn triển khai
1. Chỉ sáu quái thường được đánh dấu trong WeakSet được đổi kích thước render. Tất cả nhóm thường tram/dam/ma/coc/ks/hk/tu/mm chọn cùng hệ số **1.10 lần chiều cao thân sprite nhân vật hiện tại**. Đo alpha >16 của hình thân qua chính drawChar, nhân PLAYER_SCALE=.82; cache chuẩn nhân vật một giây thời gian game. Chưa tải ảnh thì dùng chuẩn dự phòng 20*PX*.82. Không đo tên, vũ khí hay hào quang. Hàn Lập trong sandbox đầy đủ tài nguyên: 44.03–46.47 world px theo frame, đích 48.43–51.12. Đây không phải hệ số cố định so với kích thước cũ từng loài.
2. Scale PB52 dựa chiều cao opaque idle lớn nhất của mẫu; nhánh art NK30 dùng chiều cao opaque idle. Chỉ nhóm thường bỏ trần hiển thị 52 cũ để đạt chuẩn trên; tinh anh/boss vẫn biểu thức scale cũ. Các mẫu, tên, type/QT key, màu viền v52 và thuật toán silhouette 1px bốn hướng giữ nguyên. Cache mask vẫn 64 entry / 524288 pixel; metric chiều cao riêng là WeakMap lưu số, không tăng ngân sách mask.
3. Chọn sáu cá thể đang tồn tại theo vòng qua từng loại (ưu tiên giữ các mẫu v52 đã được chuẩn bị tên/art trước khi lọc). Giữ hai tinh anh bản địa đầu tiên khi có; nếu thiếu dùng quy tắc maxhp/dmg nêu trên. Giữ boss theo king / boss chính KS, MM / boss đầu tiên; tên lần lượt: Vạn Độc Giao Vương, Huyết Liễu Mẫu Thụ, Huyền Âm lão tổ, Huyết Viêm Cổ Ma, Ma Tổ phân thân, Hư Không Thú Vương, Dị Tộc Thống Lĩnh, Thụ Hoàng Ngàn Năm. Vị trí/chỉ số hai tinh anh và boss được giữ nguyên theo cùng lượt sinh map.
4. Chọn bố trí có anchor và tie-break seed cục bộ theo tên map, không reseed bộ sinh map/loot gốc. Anchor thường (đơn vị tile): (10,12),(30,12),(50,12),(50,46),(30,46),(10,46); KS: (12,50),(48,50),(12,30),(48,30),(12,10),(48,10), hai thường mỗi tầng. Vì bộ sinh hình học gốc vẫn ngẫu nhiên, tọa độ tuyệt đối có thể dịch khi vào lại nếu chướng ngại đổi; ưu tiên vùng tìm lại ổn định, không hứa cùng một tọa độ qua mọi lần vào.
5. Lọc điểm bằng tileReach (cho phép cửa có thể mở), hitsWall bán kính32; quái thường cách nhau ít nhất12 tile=576 world px, cách điểm xuất phát/cổng/teleport/cửa nhà/vùng cơ chế ít nhất4 tile=192, cách boss/tinh anh8 tile=384, cách rương1.5 tile=72. COC ở ngoại cốc, giữ riêng cơ chế mở nội cốc. Dự phòng cả vị trí teleport sẽ sinh sau khi hạ boss tại KS/HK/TU/COC. Không tìm được vị trí an toàn thì báo lỗi, không đặt chồng tường làm fallback. Duyệt tối đa720 hoán vị sáu cá thể để tối đa hóa khoảng cách các cá thể cùng loại; tu không có loại thường khác để trộn.
6. Lọc thêm rương khóa theo boss đã bỏ để không để rương không thể mở; không sửa hàm loot. Nhiệm vụ camp dùng hai quái thường có sẵn gần nhất thay vì sinh thêm quái, NPC con tin giữ nguyên và tránh thường trong4 tile bằng tái rải. Không sửa combat/AI; cờ camp vốn không được AI đọc.
7. Thay điều kiện đếm boss KS/HK/TU và câu hướng dẫn từ 3/4/3 xuống một boss chính. Sau khi bỏ tu sĩ, yêu cầu ba mạng của ma/coc đếm ba quái thay vì ba tu sĩ, sửa guard endRaid ma tương ứng. Vẫn giữ hai phù mỗi Trấn Ma quan KS, ba hài cốt COC và các cơ chế/nhiệm vụ khác.

### Kiểm thử và giới hạn
- Nguồn index cuối của nhánh tại fe15f96d70daf3c90a7ff428f09892332f237ec6: 3315251 byte, SHA-256 bb83bbffc98bca59f25deb7dfae54c798d822b486e9609fe2b5805bb5808fd36. Biên dịch bằng new Function toàn bộ **25 script inline** lấy bằng DOMParser: đạt.
- Đảo 18 phép thay thế trên chính raw index đã commit khôi phục nguyên chuỗi/CRLF và byte bản nền 3308649 byte; SHA-256 nền 72288d8abe6ba34a488aa21a7eaa4a96e248d1e58957ba0b7c187975809f2615. Không có rewrite toàn file sang LF; editor hiển thị LF nhưng raw GitHub vẫn CRLF.
- Audit cùng lượt genMap trước/sau, hai lần/map, rồi genMissions: tám map đều 6/2/1; mọi trường primitive của cá thể được giữ nguyên (trừ tọa độ/home/wander quái thường và metadata camp), grid không đổi, boss/tinh anh không đổi vị trí; không thường đè tường bán kính32. Khoảng cách thường nhỏ nhất đo được theo thứ tự tram/dam/ma/coc/ks/hk/tu/mm: 864 / 678.8 / 668.6 / 768 / 673.7 / 960 / 913.3 / 875.9 world px. Đây là lấy mẫu, không chứng minh mọi hình học ngẫu nhiên. Không dùng so sánh hai lần gen độc lập vì generator gốc có trạng thái mutable.
- Sandbox 390px, giả lập coarse pointer, art tải từ Pages công khai, localStorage chỉ trong bộ nhớ và chặn request ngoài GET asset công khai. Không đăng nhập game, không ghi save hoặc chat. Đã xem các map và các sprite đại diện, viền màu còn theo map; HUD/nút combat không sửa và cảnh kiểm tra không bị sprite che. Đây là Chromium sandbox, KHÔNG phải xác nhận Safari iPhone thật.
- Benchmark render sáu thường/frame, 3 lô x60 frame, luân phiên telegraph/hit và thời gian animation; cùng cá thể/tài nguyên, tắt riêng WeakSet scale để đo baseline scale cũ. Atlas sẵn sàng cả8 map. Số dưới là ms CPU trung bình/frame của drawEnemy sáu cá thể, KHÔNG phải toàn bộ game/frame hay đo AI/combat thực. Đã loại các lượt đo khi asset chưa tải. Không so trực tiếp với số v52 0.83–1.78ms khác harness/máy.

|Map|Baseline 3 lô (ms)|v54 3 lô (ms)|
|---|---|---|
|tram|.175 / .112 / .100|.122 / .105 / .098|
|dam|.140 / .083 / .095|.085 / .087 / .092|
|ma|.188 / .115 / .137|.133 / .132 / .127|
|coc|.142 / .088 / .108|.092 / .105 / .088|
|ks|.153 / .107 / .093|.102 / .088 / .620|
|hk|.277 / .222 / .217|.248 / .260 / .262|
|tu|.327 / .288 / .290|.267 / .265 / .277|
|mm|.257 / .277 / .243|.253 / .247 / .248|

- Có spike KS .620ms trong một lô; không diễn giải là cam kết FPS iPhone. Lượt stress mask riêng trước đó với walk/attack/hit ở bốn map v52 đầu đạt58 entry, cao nhất238506 pixel; lượt idle đủ8 map cao nhất38 entry /339432 pixel. Ngân sách cache gốc được giữ cứng; chưa phải phép đo mọi animation/mọi nhân vật.
- Giữ nguyên nhãn Game version current=52. Chỉ hai version.txt (root và client) chính xác 54 + LF. Chỉ sửa bốn file: client/index.html, hai version.txt và nối phụ lục PATCHES.md này. Không sửa chat, Firestore/rules/save, module combat/pet/HUD, nhat-kiem-dc819, art/tên/màu v52 hoặc icon v53. Không deploy Firebase.
- Chỉ được squash merge sau THẺ APPROVAL; sau đó cần kiểm Pages build success và đối chiếu byte/SHA-256 bốn file live với squash commit. Phụ lục này ghi kiểm tra trước merge, KHÔNG tự xác nhận live đã phát hành.

### Checklist iPhone sau phát hành
- Vào đủ tram/dam/ma/coc/ks/hk/tu/mm: thân sáu quái thường nhỉnh hơn nhân vật khoảng10%, viền không vỡ; pet/tinh anh/boss giữ kích thước cũ.
- Quái rải rộng, không cụm cùng loại (tu ngoại lệ sáu lính cùng loại nhưng xa nhau), không đứng đè cổng/NPC/điểm hồi sinh; tìm lại được vùng tương tự.
- Đánh từng quái xem có kéo cả cụm/giật lag, thử di chuyển quanh nhà và HUD/nút combat; đặc biệt KS đổi tầng, ma/coc đủ ba mạng mở đường, HK/TU/MM boss chính và cổng về.
- Kiểm icon iPhone v53 giữ nguyên; Firebase vẫn bản cũ chờ chủ game quyết.

### PHỤ LỤC 12/12/2026 — v55: HUD co giãn (ứng viên, CHƯA PHÁT HÀNH)

- Nhánh boba/v55-hud-layout, nền main e7252c3992da2b36285dc394c0b41e0827f7b502 đã xác minh ngay trước tạo nhánh. Chỉ sửa bốn file được phép: index client, hai version.txt (55 + LF), PATCHES.md gốc. Label Game version/current=52 không đổi.
- Chỉ thêm khối CSS nk55-hud-layout; không sửa bất kỳ script/handler chat, Firestore, cấu trúc save, combat, linh thú, quái v54, icon v53 hoặc màu viền v52. Không đăng nhập game thật, không gửi chat/ghi save/deploy Firebase.

#### Nguyên nhân và quyết định bố cục
- Quy tắc cũ nâng đáy hub bằng chiều cao chat, trong khi grid/min-height/padding còn dành chỗ dư; chat nằm dưới HUD. Bỏ phần nâng đáy và min-height dư; dành 46px cuối vùng cuộn cho dòng chat 42px; HUD 78px cộng safe-area đáy. Chat fixed nằm ngay trên HUD, bỏ padding safe-area lặp lại trong chat. Không đổi thứ tự/handler DOM.
- HUD giới hạn 640px, căn giữa ở màn rộng; vùng nội dung/chat giới hạn 1100px. Không phóng năm nút ra hết bề rộng PC. Giữ màu, icon và cơ chế ẩn sẵn có.
- Portrait: grid với hero min150px, khoảng hàng4px, dock margin4px 12px 0, padding-top8px/gap8px. Hero bám cuối vùng cảnh; khung canvas cao clamp(88px,100dvh - 560px - safe-bottom,180px), rộng bằng 1.5 lần chiều cao, không quá bề rộng sẵn có.
- Landscape: hai cột hero bên trái, guide/dock bên phải, header chung cao46px; rows 46px/1fr/auto, gap8px 16px, padding8px/safe-side tối thiểu16px/46px; cap --s=1px để tránh scale thô. Khung hero cao clamp(96px,100dvh - 250px,240px), aspect3/2. Loadout wrap, slot36px; map và Go chung hàng, cảnh báo hàng riêng; Go min44px. Reset inset cũ có specificity cao cho guide/cảnh báo để không nhảy ngược lên.
- Breakpoint thứ ba: portrait và max-height740px: gap dock4px, padding-top4px, gap CTA6px, prep min28px/font12px, slot36px, guide font11px/padding4px 8px, Go min44px/padding8px. Mục đích vừa màn thấp có safe-bottom34px, không thu nhỏ toàn bộ HUD.
- Canvas CSS object-fit:contain, giữ backing-size/draw scale đồng nhất trong hubFit; không sửa JS vẽ. drawScene tính đường đất theo hbHero.top + height*0.86, và đảo cảnh cũng đo canvas hero: thay bố cục sẽ kéo nền theo hình học mới, không đổi camera/combat. Đánh giá sprite thực vẫn còn chờ.
- Panel Kênh thế giới hiện qua openPage(worldchat), không phải overlay riêng; chỉ thêm margin-top:auto và animation dịch từ dưới lên24px trong .cw-p, tắt animation khi prefers-reduced-motion. Không đổi logic mở/gửi/nhận/kết cấu tin.
- Ngoại lệ màn khác: nk51Hud thuộc hub, có luật ẩn khi hub hidden, sb-fly, mapSel/chSel mở. CSS bố cục giới hạn #hub; riêng animation giới hạn lobby.v-worldchat. Chưa chạy hành trình map/phó bản thật; không khẳng định hồi quy gameplay đã đạt.

#### Bằng chứng và giới hạn kiểm thử Chromium
Fixture cô lập dùng HTML/CSS thật, body touch sbOn, nội dung giả gồm guide dài, cảnh báo dài, prep và4 slot; không chạy script game. Hình học đo tại sáu viewport:
| Viewport | HUD top..bottom | Chat top..bottom | Gap cảnh báo-chat | Canvas hero |
|---|---|---|---|---|
|390x844|766..844|724..766|8px|270x180|
|390x667|589..667|547..589|8px|160.5x107|
|844x390|312..390|270..312|4px|210x140|
|1366x768|690..768|648..690|4px|360x240|
|1440x900|822..900|780..822|4px|360x240|
|1920x1080|1002..1080|960..1002|4px|360x240|
- Cả sáu không overflow vùng wrap trong fixture; năm tâm nút menu hit-test không bị che. Click giả nhận đủ năm đích, KHÔNG phải xác minh handler game thật.
- Giả lập env safe-bottom34px: 390x844 HUD732..844/chat690..732, 390x667 HUD555..667/chat513..555, gap8px. Ngang844x390 thêm safe-side44px: HUD278..390/chat236..278, gap4px. Tất cả không overflow; năm tâm nút hit-test đạt. Đây là thay giá trị env trong CSS thử, không phải đo thiết bị iPhone.
- Hub hidden cho HUD/chat display:none. Chưa chạy động màn map/chọn map/chọn nhân vật/sb-fly. Chưa xác minh mọi độ phân giải/chuỗi nội dung khác; giữ vùng cuộn fallback cho trường hợp vượt chỗ.
- 25 script inline biên dịch new Function thành công, nội dung từng script nguyên byte so v54. SHA-256 index ứng viên: bc01313926902fb57e6a70279f424d2e217e8f7314aebb398fc9839ee03ba30f. Đảo khối CSS và bỏ hai dấu cách trước thẻ đóng html (artifact editor, không đổi script) trả chính xác byte nền, SHA-256 bb83bbffc98bca59f25deb7dfae54c798d822b486e9609fe2b5805bb5808fd36. CRLF của index được giữ.
- GIỚI HẠN CHẶN KẾT LUẬN ĐẠT: preview phone Chromium báo pointer:coarse=false; class touch chỉ là fixture. Không phải Safari iPhone. Không chạy renderer sprite/asset/font thật hoặc handler menu/chat thật; chưa xác minh nhân vật nhìn tự nhiên, toàn bộ nút phụ/scene không che nhau, panel chat mở thật hay hồi quy map/phó bản. Screenshot iframe hiện đen nên chỉ có số đo DOM, không coi là render visual đã đạt. Không được trình bày đây là phát hành hoặc đủ kiểm thử bắt buộc.

#### Trước và sau duyệt
- Cần hoàn tất phần coarse-pointer/visual/runtime còn thiếu trước khi đánh dấu sẵn sàng. PR ghi mọi giới hạn; không squash merge khi chưa có thẻ duyệt của chủ game.
- Sau merge mới kiểm Pages build success, so từng byte/SHA-256 bốn file live với squash commit. Chưa làm/chưa có squash commit ở thời điểm ghi phụ lục.
- Checklist iPhone dự kiến: mở Safari dọc và thu/mở thanh địa chỉ; HUD sát safe-area, chat trên HUD, cảnh báo cách4-8px; mở/đóng chat và bàn phím không gửi tin; thử5 nút; nhìn sprite không méo/che, chân khớp đường đất; xoay ngang hai chiều kiểm notch/home indicator; vào/ra map và phó bản đảm bảo HUD sảnh ẩn/hiện đúng; PC thử1366x768 và1920x1080, HUD không tràn rộng; kiểm hai version.txt=55 còn nhãn trong game v52. Chưa đánh dấu các mục này hoàn tất.
