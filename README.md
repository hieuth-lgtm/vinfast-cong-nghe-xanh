# VinFast Công Nghệ Xanh

Website thương mại xe máy điện VinFast cho đại lý **VinFast Công Nghệ Xanh**.

## Stack

- Next.js App Router + TypeScript + Tailwind CSS
- Prisma + SQLite (có thể đổi sang PostgreSQL qua `DATABASE_URL`)
- Auth.js (NextAuth) cho CMS quản trị
- Form lead + xuất Excel
- Deploy: Next standalone + PM2 + Nginx + Let’s Encrypt

## Chạy local

```bash
npm install
cp .env.production.example .env   # rồi sửa AUTH_URL / SITE_URL về localhost nếu cần
npm run db:setup
npm run dev
```

- Website: http://localhost:3000
- CMS: http://localhost:3000/admin/login
- Tài khoản mặc định (local): xem `ADMIN_EMAIL` / `ADMIN_PASSWORD` trong `.env`

Đổi mật khẩu và `AUTH_SECRET` trước khi lên production. Checklist: [deploy/SECRETS.md](deploy/SECRETS.md).

## CMS — thêm xe mới

Vào **Admin → Sản phẩm → Thêm xe mới**:

1. Nhập tên, slug, phân khúc, giá, thông số, ảnh (`/img/...` hoặc URL).
2. Chọn trạng thái `ACTIVE`.
3. Lưu — website tự hiện ở danh mục và trang chi tiết, không cần sửa code.

## Deploy VPS (Ubuntu 22.04/24.04)

Mặc định:

- App path: `/var/www/vinfast-cnx`
- Domain: `vinfastcongnghexanh.vn`
- Runtime: Node 20 + PM2 + Nginx + Certbot
- DB: SQLite tại `/var/www/vinfast-cnx/data/prod.db`

### 0) DNS

Trỏ bản ghi A (và ideally AAAA nếu có) của:

- `vinfastcongnghexanh.vn`
- `www.vinfastcongnghexanh.vn`

về IP VPS. Đợi DNS lan trước khi chạy Certbot.

### 1) Upload code

```bash
sudo mkdir -p /var/www/vinfast-cnx
# Cách A — git
sudo git clone <REPO_URL> /var/www/vinfast-cnx
# Cách B — từ máy Windows (PowerShell), ví dụ:
# scp -r . user@VPS_IP:/var/www/vinfast-cnx
```

### 2) Tạo `.env` production

```bash
cd /var/www/vinfast-cnx
cp .env.production.example .env
nano .env
```

Bắt buộc đổi:

- `AUTH_SECRET` → `openssl rand -base64 48`
- `ADMIN_PASSWORD` → mật khẩu mạnh
- `DATABASE_URL="file:/var/www/vinfast-cnx/data/prod.db"`
- `AUTH_URL` / `NEXT_PUBLIC_SITE_URL` = `https://vinfastcongnghexanh.vn`

Chi tiết: [deploy/SECRETS.md](deploy/SECRETS.md).

### 3) Chạy bootstrap (lần đầu)

```bash
cd /var/www/vinfast-cnx
chmod +x deploy/*.sh
sudo bash deploy/setup-vps.sh
```

Script sẽ:

1. Cài Node 20, Nginx, Certbot, PM2
2. `npm ci` → Prisma push/seed → `next build`
3. Chuẩn hóa standalone (`deploy/prepare-standalone.sh`)
4. Bật Nginx reverse proxy → `127.0.0.1:3000`
5. `pm2 start ecosystem.config.cjs`
6. Xin SSL Let’s Encrypt (nếu DNS đã đúng)

### 4) Kiểm tra

- https://vinfastcongnghexanh.vn
- https://vinfastcongnghexanh.vn/admin/login
- Form tư vấn / tuyển dụng
- Ảnh sản phẩm, tem Bộ Công Thương

```bash
pm2 status
pm2 logs vinfast-cnx
sudo nginx -t
```

### 5) Cập nhật code sau này

```bash
cd /var/www/vinfast-cnx
git pull   # hoặc upload lại
bash deploy/update.sh
```

### File liên quan

| File | Vai trò |
|---|---|
| [.env.production.example](.env.production.example) | Mẫu biến môi trường |
| [ecosystem.config.cjs](ecosystem.config.cjs) | PM2 |
| [deploy/nginx.conf](deploy/nginx.conf) | Nginx site |
| [deploy/prepare-standalone.sh](deploy/prepare-standalone.sh) | Copy `public` + `.next/static` vào standalone |
| [deploy/setup-vps.sh](deploy/setup-vps.sh) | Bootstrap VPS lần đầu |
| [deploy/update.sh](deploy/update.sh) | Redeploy nhanh |
| [deploy/VERIFY.md](deploy/VERIFY.md) | Checklist xác minh sau deploy |

### PostgreSQL (tuỳ chọn)

Đổi `provider` trong `prisma/schema.prisma` sang `postgresql`, cập nhật `DATABASE_URL`, rồi `npx prisma db push`.

## Ghi chú

- Ảnh seed lấy từ `_legacy/assets/img` đã copy vào `public/img`.
- Thông số/giá mang tính dữ liệu đại lý; cần xác minh trước khi công bố chính thức.
- Không sao chép mã nguồn website VinFast chính thức.
- Backup định kỳ: `data/prod.db` + `public/img`.
