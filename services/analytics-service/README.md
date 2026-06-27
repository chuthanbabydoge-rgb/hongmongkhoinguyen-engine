# analytics-service

Service analytics demo thu thập sự kiện và cung cấp metrics.

Endpoints:
- `GET /health` - kiểm tra trạng thái service.
- `POST /analytics/event` - gửi sự kiện analytics.
- `GET /analytics/metrics` - lấy metrics hiện tại của dịch vụ.
- `GET /events` - xem lịch sử sự kiện gần đây.

Chạy service:
```bash
pnpm --filter @hongmongkhoinguyen/analytics-service dev
```
