# Portfolio DevOps

Repo có hai bản giao diện:

- `harbor/`: trang 3D bằng Three.js, là bản pipeline đưa lên production.
- `src/`: bản React, chạy bằng `npm run dev`. Pipeline không deploy bản này.

## Pipeline

| Cổng | Việc | Hỏng khi |
|---|---|---|
| Build | Kiểm tra cú pháp, ghi `version.json`, tạo image | Lỗi cú pháp, build lỗi |
| Quét | Trivy quét image, thư viện của server, khoá bị lộ, Dockerfile | Có lỗi HIGH/CRITICAL (với lỗ hổng: chỉ tính lỗi đã có bản vá) |
| Staging | Chạy image ở chế độ chỉ đọc, smoke test | Sai phiên bản, thiếu file hoặc header |
| Production | Đưa lên GitHub Pages, smoke test lại | Trang thật không chạy đúng commit |

Pull request dừng sau Staging. Chỉ nhánh `main` mới lên production.

## Bật lần đầu

Trong repo: **Settings → Pages → Source → GitHub Actions**. Repo cần để công khai nếu dùng GitHub Free.

## Chạy trên máy

```bash
docker build -t portfolio . && docker run --rm -p 8080:8080 portfolio
```

Mở http://localhost:8080.

## Lùi bản

`git revert <commit>` rồi push. Pipeline kiểm tra lại từ đầu và đưa bản cũ lên.

## Lưu ý

GitHub Pages phục vụ cùng bộ file đã qua staging nhưng không dùng `server.toml`, nên các header bảo mật chỉ có khi chạy bằng image.
