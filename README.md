# Premium Web Project

Website starter production-ready sử dụng:
- Next.js (App Router)
- TailwindCSS
- Framer Motion

## Chạy local

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Cấu trúc chính

- `src/app`: layout, metadata SEO, trang chủ
- `src/components/ui`: reusable primitives
- `src/components/sections`: các section của homepage
- `src/data/site-content.ts`: nơi thay thông tin khách hàng/dự án
- `docs/PROJECT_BLUEPRINT.md`: website structure, component structure, design direction, homepage layout, implementation plan

## Quy trình customize nhanh

1. Điền thông tin dự án thật trong `src/data/site-content.ts`.
2. Cập nhật thêm page/section theo roadmap trong `docs/PROJECT_BLUEPRINT.md`.
3. Chạy kiểm tra trước khi release:

```bash
npm run lint
npm run build
```
