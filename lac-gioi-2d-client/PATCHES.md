# Lạc Giới 2D — bản vá GitHub Pages

- Vị trí: `index.html:489`, script nội tuyến `js/tuong-thich.js`.
- Trước: yêu cầu HTTPS và `WLH.includes(h)` hoặc một trong các mẫu hostname có sẵn; nếu không khớp, gán `window.__WL = false`, dừng tải và thay trang bằng thông báo. Đây là kiểm tra cục bộ, không gọi máy chủ.
- Sau: thêm đúng một nhánh `h === "wiisaymem.github.io"` vào điều kiện hostname, vẫn yêu cầu HTTPS. Không đổi các hostname đã được chấp nhận hay hành vi trên domain gốc.
- Lý do: chạy bản client tại GitHub Pages của repo này. Không thay đổi website gốc.
- Commit mã: `e0cca57d762fb2b95967e16dbf5c034bfdf2d6e5`.
- GitHub Pages trả HTTP 404 cho `/api/bxh`; bản vá hostname không cung cấp backend bảng xếp hạng.
