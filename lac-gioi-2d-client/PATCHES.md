# Lạc Giới 2D — bản vá GitHub Pages

- Vị trí: `index.html:489`, script nội tuyến `js/tuong-thich.js`.
- Trước: yêu cầu HTTPS và `WLH.includes(h)` hoặc một trong các mẫu hostname có sẵn; nếu không khớp, gán `window.__WL = false`, dừng tải và thay trang bằng thông báo. Đây là kiểm tra cục bộ, không gọi máy chủ.
- Sau: thêm đúng một nhánh `h === "wiisaymem.github.io"` vào điều kiện hostname, vẫn yêu cầu HTTPS. Không đổi các hostname đã được chấp nhận hay hành vi trên domain gốc.
- Lý do: chạy bản client tại GitHub Pages của repo này. Không thay đổi website gốc.
- Commit mã: `e0cca57d762fb2b95967e16dbf5c034bfdf2d6e5`.
- GitHub Pages trả HTTP 404 cho `/api/bxh`; bản vá hostname không cung cấp backend bảng xếp hạng.

## 08/12/2026 — Nhất Kiếm

- Font: bỏ ba khai báo VT323; thay font giao diện và font canvas bằng Be Vietnam Pro Regular (giấy phép OFL kèm CSS). Vị trí theo bản trước vá: `index.html:45,569,838,847`. Giữ cấu trúc giao diện.
- Thương hiệu: Lạc Giới 2D/Lạc Giới → Nhất Kiếm trong tiêu đề, logo, mở đầu, trợ giúp và chuỗi UI. Vị trí trước vá: `21,103,110,206,402,405,489,581,584,588,744,746,791`. Giữ logic hostname, tên biến/hàm, đường dẫn tài nguyên hiện có và chuỗi lỗi kỹ thuật.
- Manifest: `/manifest.webmanifest` → `manifest.webmanifest` để tải đúng trong thư mục game; dùng hai PNG từ icon có sẵn.

## 08/12/2026 — Camera và nhãn trên đầu

- `index.html:567`, `resize()`: mặc định nhân `ZM` sau bước làm tròn ×0.80 (trước ×1.00), bao gồm điện thoại xoay ngang. Giữ nguyên chế độ `?zoom=` và `?zoomcu`. `DPR=d0*ZM`, `W=innerWidth/ZM`, `H=innerHeight/ZM`; nhập chuột vẫn chia tọa độ CSS cho cùng `ZM` (783).
- `index.html:785`: giới hạn vẽ cỏ và đạo cụ bám viewport của camera, không chia `W/H` thêm lần nữa. Không đổi va chạm, hitbox, tầm đánh hoặc hệ số bám camera.
- `index.html:570,785,864`: nhãn cảnh giới trên đầu thu về 75% kích thước vẽ; tên người chơi từ xa 12 → 11.25 px đơn vị canvas (kết hợp zoom ×0.80 cho 75% cỡ hiển thị cũ mặc định). Không đổi HUD hoặc tên quái.
- `index.html:783,785`: `MOB_SCALE` 1 → 0.80 cho quái thường, quanh chân. Bán kính `e.r` dùng chung hệ số cho tường/đẩy nhau/kiểm tra trúng đòn; boss, hộ pháp và phân thân boss giữ nguyên. Không đổi tầm vũ khí.
- `index.html:785`: minimap thêm chấm đỏ cam `#ff6748`, bán kính 1.8, lấy từ `enemies` còn sống, đã thấy, trong khung camera và có đường nhìn. Tọa độ `(e.x/T*2,e.y/T*2)` giống công thức chấm trắng của người chơi.
- `index.html:785`: ô charge 330×52 từ màu theo boss (fill .22/viền .70) sang đỏ đậm `rgba(180,20,35,.28)`/đỏ sáng `rgba(255,70,80,.90)`; quái thường đang windup có vùng hướng đỏ bán trong suốt theo góc ±1.05 rad và tầm kiểm tra đòn.
