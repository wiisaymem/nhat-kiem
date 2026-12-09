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
