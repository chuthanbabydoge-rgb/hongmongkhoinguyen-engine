const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const roadmapPath = path.join(root, 'roadmap.md');
const roadmap = fs.readFileSync(roadmapPath, 'utf8').split(/\r?\n/);

const existsDir = (relativePath) => {
  try {
    const full = path.join(root, relativePath);
    return fs.existsSync(full) && fs.statSync(full).isDirectory();
  } catch {
    return false;
  }
};

const allExist = (paths) => paths.every((item) => existsDir(item));

const rules = [
  {
    regex: /^- \[[ x]\] Hoàn thiện cấu trúc monorepo\./,
    paths: ['apps', 'services', 'engines', 'packages']
  },
  {
    regex: /^- \[[ x]\] Xác định file manifest `package.json`, `pnpm-workspace.yaml`, `turbo.json`\./,
    paths: ['package.json', 'pnpm-workspace.yaml', 'turbo.json'].filter(Boolean)
  },
  {
    regex: /^- \[[ x]\] Thiết lập môi trường Docker\./,
    paths: ['docker-compose.yml']
  },
  {
    regex: /^- \[[ x]\] Thiết lập môi trường Kubernetes và Terraform\./,
    paths: ['infrastructure/kubernetes', 'infrastructure/terraform']
  },
  {
    regex: /^- \[[ x]\] Triển khai `auth-service`, `user-service`, `world-service`\./,
    paths: ['services/auth-service', 'services/user-service', 'services/world-service']
  },
  {
    regex: /^- \[[ x]\] Phát triển `HongMongKhoiNguyen core engine`, `network-engine`, `game-engine`\./,
    paths: ['engines/hongmongkhoinguyen-engine', 'engines/network-engine', 'engines/game-engine']
  },
  {
    regex: /^- \[[ x]\] Xây dựng client cơ bản: `launcher`, `desktop-client`\./,
    paths: ['apps/launcher', 'apps/desktop-client']
  },
  {
    regex: /^- \[[ x]\] Hoàn thiện `mobile-client` và `vr-client`\./,
    paths: ['apps/mobile-client', 'apps/vr-client']
  },
  {
    regex: /^- \[[ x]\] Tạo skeleton `web-client`\./,
    paths: ['apps/web-client']
  },
  {
    regex: /^- \[[ x]\] Định nghĩa giao thức và SDK trong `packages\/protocol`, `packages\/sdk`\./,
    paths: ['packages/protocol', 'packages/sdk']
  },
  {
    regex: /^- \[[ x]\] Thêm `chat-service`, `voice-service`, `npc-service`, `matchmaking-service`\./,
    paths: ['services/chat-service', 'services/voice-service', 'services/npc-service', 'services/matchmaking-service']
  },
  {
    regex: /^- \[[ x]\] Xây dựng `economy-service`, `inventory-service`, `guild-service`, `quest-service`\./,
    paths: ['services/economy-service', 'services/inventory-service', 'services/guild-service', 'services/quest-service']
  },
  {
    regex: /^- \[[ x]\] Nâng cao AI và analytics qua `ai-service` và `analytics-service`\./,
    paths: ['services/ai-service', 'services/analytics-service']
  },
  {
    regex: /^- \[[ x]\] Tích hợp `avatar-engine`, `physics-engine`, `render-engine`\./,
    paths: ['engines/avatar-engine', 'engines/physics-engine', 'engines/render-engine']
  },
  {
    regex: /^- \[[ x]\] Triển khai asset và world data từ `assets\/` và `database\/`\./,
    paths: ['assets', 'database']
  }
];

const updated = roadmap.map((line) => {
  const rule = rules.find((item) => item.regex.test(line));
  if (!rule) return line;

  const status = allExist(rule.paths) ? 'x' : ' ';
  const updatedLine = line.replace(/^- \[[ x]\]/, `- [${status}]`);
  if (updatedLine !== line) {
    console.log(`Updated roadmap item: ${updatedLine}`);
  }
  return updatedLine;
});

fs.writeFileSync(roadmapPath, updated.join('\n'));
console.log('roadmap.md updated successfully.');
