# ninhphuoc.cv

Trang CV cá nhân (Astro + Tailwind), tiếng Việt `/` và tiếng Anh `/en/`.

- Nội dung: sửa `src/data/cv.vi.ts`, `src/data/cv.en.ts`.
- Chạy dev: `npm install && npm run dev`
- Build tĩnh: `npm run build` → thư mục `dist/` (cần Node ≥ 20), phục vụ bằng nginx/caddy.
- PDF tải về: `public/cv-ninh-phuoc-vi.pdf`, `public/cv-ninh-phuoc-en.pdf`.
- Đổi domain: `site` trong `astro.config.mjs`.
