# HongMongKhoiNguyen

HongMongKhoiNguyen là một monorepo nền tảng métaverse / thế giới ảo đa nền tảng. Dự án được tổ chức để hỗ trợ nhiều client, nhiều dịch vụ và nhiều engine, với cơ sở hạ tầng triển khai theo hướng container và Kubernetes.

## Cấu trúc chính
- `apps/`: ứng dụng và client (admin, desktop-client, launcher, mobile-client, vr-client, web-client)
- `services/`: microservice domain-driven (auth, user, world, game, economy, chat, voice, ai, npc, physics, matchmaking, inventory, guild, notification, analytics)
-- `engines/`: engine lõi cho các tác vụ nền tảng (ai-engine, avatar-engine, game-engine, network-engine, physics-engine, render-engine, hongmongkhoinguyen-engine, vr-engine, world-engine)
- `packages/`: thư viện chia sẻ và SDK chung (config, database, protocol, sdk, shared, types, ui, utils)
- `infrastructure/`: hạ tầng triển khai và vận hành (docker, kubernetes, monitoring, nginx, terraform)
- `docs/`: tài liệu thiết kế và tham khảo (api, architecture, database, worlds)
- `assets/`: nội dung media và thế giới (animations, audio, models, textures, videos, worlds)
- `database/`: migration, schema và seed

## Hiện trạng dự án
- Kho chứa đã có cấu trúc thư mục đầy đủ cho hệ sinh thái HongMongKhoiNguyen.
- File cấu hình tiêu chuẩn `package.json`, `pnpm-workspace.yaml`, `docker-compose.yml`, và `turbo.json` đã được khởi tạo với script dev/build/CI.
- `infrastructure/kubernetes` và `infrastructure/monitoring` đã có cấu hình ban đầu cho deploy và scraping metrics.

## Mục tiêu dự án
- Xây dựng nền tảng thế giới ảo đa nền tảng, hỗ trợ client web, desktop, mobile, VR và quản trị.
- Tách rời UI, gameplay, engine và hạ tầng để dễ nâng cấp và mở rộng.
- Triển khai bằng các công nghệ container/k8s, với IaC để vận hành ổn định.
- Cung cấp pipeline CI/CD và cấu hình monitoring ban đầu cho hệ thống.

## Bước tiếp theo khi phát triển
1. Hoàn thiện các file cấu hình và package manifest.
2. Thiết lập pipeline monorepo với `pnpm` và `turbo`.
3. Xây dựng dịch vụ cốt lõi: `auth-service`, `user-service`, `world-service`.
4. Phát triển engine nền tảng: `hongmongkhoinguyen-engine`, `game-engine`, `network-engine`.
5. Tích hợp app client và dịch vụ, sau đó triển khai môi trường dev bằng Docker/Kubernetes.
6. Mở rộng nội dung thế giới và triển khai alpha/beta.

## Chạy demo nhanh
- Khởi động `analytics-service` và `web-client` cùng lúc:

```bash
pnpm run dev:demo
```

- Nếu muốn chạy từng service riêng:

```bash
pnpm --filter @hongmongkhoinguyen/analytics-service dev
pnpm --filter @hongmongkhoinguyen/web-client dev
```

## Tài liệu tham khảo
- `docs/architecture/`
- `docs/api/`
- `docs/database/`
- `docs/worlds/`
- `infrastructure/monitoring/`
- `infrastructure/kubernetes/`
