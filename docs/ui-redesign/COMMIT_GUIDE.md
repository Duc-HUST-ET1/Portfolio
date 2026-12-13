# Chia thay đổi thành 4 commit

Các lệnh dưới đây dành cho thay đổi của lần thiết kế lại này. Chưa tạo commit hoặc stage thay bạn. Chạy từ thư mục gốc repository. Khi bắt đầu công việc, working tree sạch.

Trước mỗi `git commit`, xem `git diff --cached --stat` và `git diff --cached` để kiểm tra nội dung sắp lưu. Nếu sau này có chỉnh sửa khác xen vào, dùng `git add -p <file>` để chỉ chọn hunk liên quan.

## 1. Nền tảng giao diện và theme

Token màu, typography, spacing, responsive layout, vật liệu, trạng thái tương tác và metadata. Bỏ stylesheet showcase khỏi entry để tránh ghi đè giao diện mới.

```bash
git add index.html src/main.tsx src/app/providers/ThemeProvider.tsx src/styles/tokens.css src/styles/theme.css src/styles/global.css src/styles/layout.css
git diff --cached --stat
npm run build
git commit -m "style(ui): establish Apple-inspired portfolio design system"
```

Đây là nền tảng cho commit tiếp theo; giao diện được hoàn thiện khi ghép cùng commit 2. Commit này không đổi nguồn dữ liệu.

## 2. Giao diện và trải nghiệm portfolio

Header, footer, hero, các section tùy chọn, icons và fallback ảnh; trình bày dự án với disclosure, tìm kiếm và phân trang. Cập nhật kiểm thử nội dung cho bố cục mới và số mục mỗi trang. `ContentImage` và `Icon` đi cùng các component đầu tiên sử dụng chúng.

```bash
git add src/components src/pages/HomePage.tsx scripts/content.test.mjs
git diff --cached --stat
npm run typecheck
npm run test:content
npm run validate:content
npm run build
git commit -m "feat(ui): rebuild portfolio sections and project experience"
```

`src/components` bao gồm `layout/navigation.ts`; không cần stage lại file này. Không stage `src/content`: nội dung công khai không bị thay đổi.

## 3. Công cụ stress test chỉ dành cho dev

Fixtures thực tế, bộ chọn giữ trạng thái bằng URL, App wiring và browser checks. `App.tsx`, module dev và CSS được lưu cùng nhau, tránh import thiếu module ở một commit trung gian. `package.json` chỉ thêm script, không thêm dependency nên không cần đổi lockfile.

```bash
git add src/app/App.tsx src/dev src/styles/stress.css scripts/ui-check.mjs package.json
git diff --cached --stat
npm run typecheck
npm run test:content
npm run build
```

Chạy Vite và trình duyệt debug theo [README](README.md), sau đó:

```bash
npm run test:ui
git commit -m "test(ui): add dev stress fixtures and browser checks"
```

Kiểm tra build không chứa bộ dữ liệu thử:

```bash
rg "Worst case|stress-controls|Wiśniewska|__missing" dist
```

Lệnh `rg` trả mã 1 khi không có kết quả; đây là kết quả mong đợi của bước này.

## 4. Tài liệu bàn giao

```bash
git add docs/ui-redesign
git diff --cached --stat
git commit -m "docs(ui): document redesign validation and commit workflow"
git status --short
git log -4 --oneline
```

Khi chỉ có các thay đổi của tác vụ này, `git status --short` cuối cùng sẽ trống. Không đưa `dist`, `node_modules` hoặc ảnh trong `/tmp` vào commit. Nếu muốn 3 commit, gộp nhóm tài liệu ở bước 4 vào commit stress test ở bước 3.
