# web-client

Client web demo cho Hồng Mông Khởi Nguyên.

Yêu cầu:
- backend running: `auth-service`, `user-service`, `world-service`, `analytics-service`

Chạy client:
```bash
pnpm --filter @hongmongkhoinguyen/web-client dev
```

Client sẽ:
1. đăng nhập demo,
2. tải thông tin người dùng và thế giới,
3. gửi sự kiện analytics và lấy số liệu metrics từ `analytics-service`.
