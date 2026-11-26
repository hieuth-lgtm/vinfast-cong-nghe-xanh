# Verify after VPS deploy

Run through this list on the live domain.

## Process & SSL

- [ ] `pm2 status` shows `vinfast-cnx` **online**
- [ ] `curl -I http://127.0.0.1:3000` returns 200/308 from the app
- [ ] `sudo nginx -t` OK
- [ ] https://vinfastcongnghexanh.vn loads (padlock)
- [ ] http → https redirect works
- [ ] www and apex both work (or one redirects)

## App pages

- [ ] Trang chủ, Sản phẩm, Ưu đãi, Tin tức, Hệ thống cửa hàng, Tuyển dụng
- [ ] PDP màu xe / ảnh CDN hoặc `/img/...` hiện đúng
- [ ] Form tư vấn gửi được (Admin → Leads có record)
- [ ] Form tuyển dụng: vị trí ứng tuyển (không còn “Tư vấn mua xe”)
- [ ] Footer: MST, hotline, email, tem Bộ Công Thương
- [ ] Floating Zalo + gọi điện hoạt động

## CMS

- [ ] https://vinfastcongnghexanh.vn/admin/login
- [ ] Đăng nhập bằng `ADMIN_EMAIL` / `ADMIN_PASSWORD` trong `.env`
- [ ] Đổi mật khẩu admin ngay sau lần đăng nhập đầu
- [ ] Thêm/sửa sản phẩm thử nghiệm

## Data & backup

- [ ] File DB tồn tại: `/var/www/vinfast-cnx/data/prod.db`
- [ ] Thư mục `data` ghi được bởi process Node
- [ ] Lịch backup (cron) copy `prod.db` + `public/img` hàng ngày

### Cron mẫu (root crontab)

```cron
0 3 * * * cp /var/www/vinfast-cnx/data/prod.db /var/backups/vinfast-cnx-prod-$(date +\%F).db
```

## Nếu lỗi thường gặp

| Triệu chứng | Cách xử lý |
|---|---|
| PM2 restart loop | `pm2 logs vinfast-cnx` — thiếu `.env`, sai `DATABASE_URL`, chưa `prepare-standalone` |
| 502 Bad Gateway | App chưa listen `127.0.0.1:3000` — `pm2 restart vinfast-cnx` |
| Certbot fail | DNS chưa trỏ / port 80 bị chặn — sửa A record, mở UFW |
| Ảnh 404 | Chạy lại `bash deploy/prepare-standalone.sh` rồi `pm2 restart` |
| Admin login fail | Seed chưa chạy / sai `AUTH_SECRET` / `AUTH_URL` không khớp domain |
