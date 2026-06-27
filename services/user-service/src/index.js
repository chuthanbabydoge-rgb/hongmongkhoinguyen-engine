const http = require('http');
const { URL } = require('url');
let buildMetrics;
let database;
try {
  const utilsPackage = require('@hongmongkhoinguyen/utils');
  buildMetrics = utilsPackage.buildMetrics;
} catch (error) {
  buildMetrics = require('../../../packages/utils/src').buildMetrics;
}
try {
  database = require('@hongmongkhoinguyen/database');
} catch (error) {
  database = require('../../../packages/database/src');
}
const { getMigrationStatus, applyAllMigrations, applySeed, loadState } = database;
const port = process.env.PORT || 4001;
const metricsManager = buildMetrics();

function initializeDatabase() {
  const status = getMigrationStatus();
  if (status.pending.length > 0) {
    console.log('Applying pending migrations for user-service:', status.pending);
    applyAllMigrations();
  }

  let state = loadState();
  if (!state.collections || !state.collections.users || state.collections.users.length === 0) {
    console.log('No users found for user-service, applying demo seed.');
    applySeed('demo-data.js');
    state = loadState();
  }

  return state;
}

const state = initializeDatabase();
const users = state.collections.users || [];
const CACHE_TTL_MS = 30000;
const userCache = new Map();
let usersCache = { value: null, expiry: 0 };
const cacheUser = (user) => {
  if (!user || !user.id) return;
  userCache.set(user.id, { value: user, expiry: Date.now() + CACHE_TTL_MS });
};

const getCachedUser = (userId) => {
  const cached = userCache.get(userId);
  if (cached && cached.expiry > Date.now()) {
    return cached.value;
  }
  userCache.delete(userId);
  return null;
};

const getCachedUsers = () => {
  if (usersCache.value && usersCache.expiry > Date.now()) {
    return usersCache.value;
  }
  usersCache = { value: users, expiry: Date.now() + CACHE_TTL_MS };
  return users;
};

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  const route = new URL(req.url, `http://localhost:${port}`);

  if (route.pathname === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'user-service' }));
    return;
  }

  if (route.pathname === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && route.pathname === '/users') {
    const cachedUsers = getCachedUsers();
    metricsManager.set('usersFetched', cachedUsers.length);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(cachedUsers));
    return;
  }

  const userMatch = route.pathname.match(/^\/users\/(.+)$/);
  if (req.method === 'GET' && userMatch) {
    const userId = userMatch[1];
    const cached = getCachedUser(userId);
    if (cached) {
      metricsManager.increment('userHits');
      res.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': 'HIT' });
      res.end(JSON.stringify(cached));
      return;
    }

    const user = users.find((item) => item.id === userId);
    if (user) {
      cacheUser(user);
      metricsManager.increment('userMisses');
      res.writeHead(200, { 'Content-Type': 'application/json', 'X-Cache': 'MISS' });
      res.end(JSON.stringify(user));
    } else {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'User not found' }));
    }
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`user-service listening on http://localhost:${port}`);
});
