# Roadmap HongMongKhoiNguyen

> Sử dụng file này làm nguồn chính để xác định tính năng đúng roadmap.
> Sau khi build xong một tính năng, tick vào checkbox tương ứng.
> Nếu cần tham khảo quy trình chi tiết, mở `tientrinhhethong.md`.

## Giai đoạn 0: Chuẩn bị
- [x] Hoàn thiện cấu trúc monorepo.
- [x] Xác định file manifest `package.json`, `pnpm-workspace.yaml`, `turbo.json`.
- [x] Thiết lập môi trường Docker.
- [x] Thiết lập môi trường Kubernetes và Terraform.

## Giai đoạn 1: Cốt lõi nền tảng
- [x] Triển khai `auth-service`, `user-service`, `world-service`.
- [x] Phát triển `hongmongkhoinguyen-engine`, `network-engine`, `game-engine`.
- [x] Xây dựng client cơ bản: `launcher`, `desktop-client`.
- [x] Tạo skeleton `web-client`.
- [x] Định nghĩa giao thức và SDK trong `packages/protocol`, `packages/sdk`.

## Giai đoạn 2: Tính năng gameplay
- [x] Thêm `chat-service`, `voice-service`, `npc-service`, `matchmaking-service`.
- [x] Xây dựng `economy-service`, `inventory-service`, `guild-service`, `quest-service`.
- [x] Tích hợp `avatar-engine`, `physics-engine`, `render-engine`.
- [x] Triển khai asset và world data từ `assets/` và `database/`.

## Giai đoạn 3: Mở rộng và đa nền tảng
- [x] Hoàn thiện `mobile-client` và `vr-client`.
- [x] Nâng cao AI và analytics qua `ai-service` và `analytics-service`.
- [x] Thực hiện persistence cho thế giới, seeds và migrations.
- [x] Tối ưu hóa hiệu năng, scale và trải nghiệm người dùng.
  - [x] Đánh giá và tối ưu hóa hiệu năng client mobile/VR/web.
  - [x] Cải thiện backend/engine để hỗ trợ scale và tải cao.
  - [x] Thêm caching, queue và autoscaling cho dịch vụ chính.
  - [x] Cải thiện UX onboarding, phản hồi và luồng tương tác người dùng.
  - [x] Kiểm thử tải và thu thập metrics qua `analytics-service`.

## Giai đoạn 4: Vận hành và phát triển
- [x] Triển khai hệ thống giám sát và quản lý log.
- [x] Xây dựng pipeline CI/CD và nâng cao độ ổn định.
- [ ] Ra mắt bản alpha, beta và sản phẩm hoàn chỉnh.
- [ ] Mở rộng nội dung thế giới, assets và scenarios.

## Đề xuất bước tiếp theo
- [ ] Hoàn thiện manifest và pipeline monorepo (`package.json`, `pnpm-workspace.yaml`, `turbo.json`).
- [ ] Bắt đầu với `auth-service` và `user-service` trong `services/`.
- [ ] Chuẩn hóa giao thức và SDK trong `packages/protocol` và `packages/sdk`.
- [ ] Xây dựng client web đơn giản trước để kiểm thử các service cốt lõi.
