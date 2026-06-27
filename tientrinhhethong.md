# Tiến trình hệ thống HongMongKhoiNguyen

## 1. Mục tiêu hệ thống
- Cung cấp nền tảng métaverse với nhiều client và dịch vụ.
- Tách rời UI, logic game, engine và hạ tầng.
- Cho phép phát triển song song thông qua monorepo.

## 2. Kiến trúc hệ thống
- Client: `apps/admin`, `apps/desktop-client`, `apps/launcher`, `apps/mobile-client`, `apps/vr-client`, `apps/web-client`
- Dịch vụ backend: `services/auth-service`, `services/user-service`, `services/world-service`, `services/game-service`, `services/economy-service`, `services/chat-service`, `services/voice-service`, `services/ai-service`, `services/npc-service`, `services/physics-service`, `services/matchmaking-service`, `services/inventory-service`, `services/guild-service`, `services/notification-service`, `services/analytics-service`
- Engine: `engines/hongmongkhoinguyen-engine` (HongMongKhoiNguyen core engine), `engines/game-engine`, `engines/network-engine`, `engines/ai-engine`, `engines/avatar-engine`, `engines/physics-engine`, `engines/render-engine`, `engines/vr-engine`, `engines/world-engine`
- Thư viện chung: `packages/config`, `packages/database`, `packages/protocol`, `packages/sdk`, `packages/shared`, `packages/types`, `packages/ui`, `packages/utils`
- Hạ tầng: `infrastructure/docker`, `infrastructure/kubernetes`, `infrastructure/monitoring`, `infrastructure/nginx`, `infrastructure/terraform`

## 3. Quy trình phát triển
1. Thiết kế kiến trúc và xác định domain boundary.
2. Chuẩn hóa package manager, workspace và pipeline build.
3. Xây dựng service cốt lõi và engine nền tảng.
4. Phát triển client và nội dung world.
5. Tích hợp, kiểm thử và triển khai.

## 4. Luồng chạy hệ thống
- Local: khởi tạo môi trường dev với Docker / pnpm / turbo.
- Backend: các service chạy trên container hoặc cluster.
- Client: kết nối đến API/gateway, nhận trạng thái thế giới và tương tác.
- World service: quản lý dữ liệu thế giới và trạng thái phiên.
- Engine: xử lý game logic, vật lý, AI, render và mạng.

## 5. Kiểm thử và vận hành
- Kiểm thử đơn vị cho packages và services.
- E2E cho luồng client – server – world.
- Giám sát, logging và alert qua `infrastructure/monitoring`.
- Triển khai bằng Docker compose và Kubernetes/Terraform.
