# Portfolio UI redesign

Ngày kiểm tra: 13/12/2026. Giao diện React/Vite/TypeScript được thiết kế lại theo hướng Apple: system font, thứ bậc rõ, nền trung tính, điểm nhấn xanh, vật liệu trong mờ ở thanh điều hướng, phản hồi nhấn ngắn và hỗ trợ giảm chuyển động.

## Thay đổi chính

- Header gọn với trạng thái section đang xem, menu mobile và bộ chọn System/Light/Dark.
- Hero có thông điệp theo chủ đề khi hồ sơ còn trống; sơ đồ khái niệm được vẽ bằng CSS/SVG. Không thêm tên, học vấn, kinh nghiệm hoặc thành tích vào dữ liệu thật.
- LAN_Media có phần minh họa kiến trúc dựa trên nội dung đã có; mô tả, vai trò, đóng góp và điểm kỹ thuật vẫn giữ nguyên. Nội dung kỹ thuật nằm trong disclosure native, có thể mở bằng bàn phím.
- Các mục About, Skills, Research, Experience và Contact dùng chung hệ thống thiết kế và chỉ xuất hiện khi có nội dung đã công bố.
- Danh sách dự án tìm theo tên, mô tả hoặc công nghệ, rồi phân trang 6 mục. Nút Clear search đưa focus về ô tìm kiếm. Các tag vượt quá 6 mục có disclosure để xem đầy đủ.
- Ảnh lỗi có fallback; chuỗi dài được xuống dòng; ngày thiếu một đầu không tạo dấu phân cách thừa; số dùng `Intl.NumberFormat`.

## Chạy và kiểm tra

```bash
npm run dev -- --host 127.0.0.1 --port 5173
npm run typecheck
npm run validate:content
npm run test:content
npm run build
```

Dev có bộ chọn **Demo data / Worst case / Empty / One / 1,000 rows** ở cuối màn hình. URL ví dụ: `http://127.0.0.1:5173/?data=worst`. Thay đổi dữ liệu ở ranh giới `PortfolioContent`, qua cùng selectors và components như dữ liệu thật. Chế độ được giữ trong URL và hỗ trợ Back/Forward.

`App.tsx` chỉ import động module kiểm thử khi `import.meta.env.DEV`. Bản production loại bỏ cả fixtures, SVG kiểm thử và CSS của bộ chọn. Trong build đã kiểm tra, tìm `Worst case`, `stress-controls`, tên thử nghiệm và `__missing` trong `dist` không có kết quả.

Đã kiểm tra thêm preview production với `/?data=worst`: vẫn hiển thị đúng một dự án LAN_Media, không có tên thử nghiệm hoặc bộ điều khiển dev. Xem bản preview bằng `npm run preview -- --host 127.0.0.1 --port 4173`.

## Kiểm tra trên trình duyệt

Mở Vite như trên. Ở terminal khác, chạy Chromium/Chrome/Brave với một hồ sơ thử riêng; thay đường dẫn binary theo máy:

```bash
/opt/brave.com/brave/brave --headless --no-sandbox --disable-gpu --disable-dev-shm-usage --remote-debugging-port=9230 --user-data-dir=/tmp/portfolio-ui-browser about:blank
```

`--no-sandbox` dùng cho môi trường kiểm thử hiện tại; trên máy hỗ trợ Chromium sandbox, bỏ cờ này. Sau đó:

```bash
npm run test:ui
```

Không cần cài Playwright/Puppeteer. Script dùng Chrome DevTools Protocol qua WebSocket của Node (Node 22+). Có thể cấu hình `SITE_URL`, `BROWSER_DEBUG_URL`, `UI_ARTIFACT_DIR`. Mặc định ảnh chụp nằm trong `/tmp/portfolio-ui-check`, ngoài Git. Script sử dụng tab page đầu tiên của trình duyệt thử, vì vậy dùng hồ sơ riêng như lệnh trên.

Đã qua 43 xác nhận trong trình duyệt: các chiều rộng 320/375/768/1440/2560px, font 200% ở 320/1440px, màn hình ngang 812×375, ảnh lỗi, tag mở rộng, theme và lưu lựa chọn, RTL smoke check, Escape/focus/menu, disclosure bằng Space, skip link, reduced motion, Empty/One và tìm kiếm/phân trang 1.000 mục. Đây là kiểm tra trên Brave headless, chưa thay thế kiểm tra VoiceOver/NVDA hoặc thiết bị cảm ứng thật.

Các cặp màu semantic đã tính theo relative luminance: chữ chính/nền 13,93:1 (light), 15,60:1 (dark); chữ phụ/surface 6,46:1 và 8,70:1; metadata/surface-muted 4,53:1 và 5,79:1; chữ nút/nút chính 8,45:1 và 9,95:1. Không xem đây là chứng nhận toàn bộ WCAG.

## Lựa chọn thiết kế

Dùng các skill `apple-design`, `ui-ux-pro-max` và `break-ui`. Tra cứu design-system lần đầu trả về mẫu FAQ không phù hợp portfolio; truy vấn hẹp hơn trả về Brutalism. Không lưu các gợi ý đó làm chuẩn. Thiết kế thực tế dựa trên yêu cầu Apple của người dùng, hệ thống màu semantic light/dark và hướng dẫn React về semantic HTML; không thêm thư viện UI, font hoặc animation.

[Hướng dẫn chia 4 commit](COMMIT_GUIDE.md) · [Báo cáo stress test và giới hạn](STRESS_REPORT.md)
