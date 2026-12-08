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
