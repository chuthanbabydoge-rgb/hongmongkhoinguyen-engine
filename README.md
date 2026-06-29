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

## AI Engine SDK

HongMongKhoiNguyen Engine bao gồm một AI Engine SDK đầy đủ với các hệ thống AI tiên tiến:

### Các thành phần AI

**Core AI:**
- `AI`: Base class cho tất cả các thành phần AI
- `Agent`: Đại diện cho thực thể AI với position, velocity, rotation
- `Brain`: Quản lý logic AI (Behavior Tree, State Machine, Utility AI, GOAP)
- `Blackboard`: Lưu trữ dữ liệu chia sẻ giữa các thành phần AI

**Behavior Tree:**
- `BehaviorTree`: Cây hành vi với các node composit, decorator, leaf
- `BehaviorSequence`, `BehaviorSelector`, `BehaviorParallel`: Các node composit
- `BehaviorRepeat`, `BehaviorUntilSuccess`, `BehaviorUntilFailure`: Các node decorator
- `BehaviorAction`, `BehaviorCondition`: Các node leaf
- `BehaviorTreeBuilder`: Fluent builder pattern để xây dựng cây hành vi

**State Machine:**
- `StateMachine`: Máy trạng thái với các state và transition
- `State`: Đại diện cho một trạng thái
- `Transition`: Điều kiện chuyển đổi giữa các trạng thái

**Utility AI:**
- `UtilityAI`: Hệ thống AI dựa trên utility score
- `UtilityAction`: Hành động với các consideration
- `UtilityConsideration`: Đánh giá utility dựa trên curve
- `UtilityCurve`: Các loại curve (Linear, Quadratic, Exponential, Logarithmic, Sigmoid, Custom)

**GOAP (Goal-Oriented Action Planning):**
- `GOAPPlanner`: Planner để tìm chuỗi hành động đạt được goal
- `GOAPAction`: Hành động với precondition và effect
- `GOAPGoal`: Mục tiêu với target state
- `GOAPWorldState`: Trạng thái thế giới dưới dạng key-value

**Navigation & Pathfinding:**
- `NavigationMesh`: Lưới điều hướng với vertices và triangles
- `NavigationGraph`: Đồ thị điều hướng với nodes và edges
- `NavigationAgent`: Agent điều hướng với pathfinding
- `Pathfinder`: Base class cho pathfinding
- `AStar`: Thuật toán A* với heuristic
- `Dijkstra`: Thuật toán Dijkstra

**Crowd Simulation:**
- `CrowdManager`: Quản lý đám đông với separation, cohesion, alignment
- `CrowdAgent`: Agent trong đám đông

**Steering Behaviors:**
- `SteeringBehavior`: Base class cho steering
- `Seek`, `Flee`, `Arrival`, `Wander`: Các steering cơ bản
- `Pursuit`, `Evade`: Steering theo đuổi/trốn chạy
- `ObstacleAvoidance`: Tránh vật cản

**Perception:**
- `PerceptionSystem`: Hệ thống nhận thức tổng hợp
- `VisionSensor`: Cảm biến thị giác với range và field of view
- `HearingSensor`: Cảm biến thính giác với range
- `MemorySensor`: Cảm biến nhớ với memory duration

**AI Management:**
- `AIManager`: Quản lý tất cả AI agents
- `AIRegistry`: Registry cho AI components
- `AIFactory`: Factory để tạo AI components
- `AIScheduler`: Scheduler để update agents theo priority

**AI Utilities:**
- `AISettings`: Cấu hình AI (debug mode, log level, max agents)
- `AIStatistics`: Thống kê AI (update times, tick counts)
- `AIProfiler`: Profiling cho AI components
- `AIContext`: Context cho AI execution
- `AIValidator`: Validation cho AI configuration
- `AILogger`: Logging cho AI với các level

**CLI Commands:**
```bash
# AI Engine commands
hongmongkhoinguyen ai start      # Khởi động AI engine
hongmongkhoinguyen ai stop       # Dừng AI engine
hongmongkhoinguyen ai list       # Liệt kê tất cả agents
hongmongkhoinguyen ai stats      # Hiển thị thống kê
hongmongkhoinguyen ai validate   # Validate AI configuration
hongmongkhoinguyen ai logs       # Hiển thị logs
hongmongkhoinguyen ai settings   # Hiển thị settings
hongmongkhoinguyen ai set-debug  # Bật/tắt debug mode
hongmongkhoinguyen ai set-log-level <level>  # Set log level
```

### Sử dụng AI SDK

```typescript
import { AISDK, AIType } from '@hongmongkhoinguyen/ai';

// Khởi tạo AI SDK
const sdk = AISDK.getInstance();
sdk.initialize();

// Tạo agent
const agent = sdk.createAgent("agent-1", "Enemy", AIType.BehaviorTree);

// Tạo behavior tree
const tree = sdk.createBehaviorTree("tree-1", "Enemy Behavior");
const builder = sdk.createBehaviorTreeBuilder();
builder.sequence("root")
  .action("patrol", () => console.log("Patrolling"))
  .condition("seePlayer", () => true)
  .action("attack", () => console.log("Attacking"));
tree.setRoot(builder.build());

// Gán behavior tree cho agent
agent.brain.setBehaviorTree(tree);

// Update AI
sdk.update(deltaTime);
```

"# hongmongkhoinguyen-engine"  
