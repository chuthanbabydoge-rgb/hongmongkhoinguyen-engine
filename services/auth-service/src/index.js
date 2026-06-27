const http = require('http');
let buildMetrics;
let database;
try {
  buildMetrics = require('@hongmongkhoinguyen/utils').buildMetrics;
} catch (error) {
  buildMetrics = require('../../../packages/utils/src').buildMetrics;
}
try {
  database = require('@hongmongkhoinguyen/database');
} catch (error) {
  database = require('../../../packages/database/src');
}
const { getMigrationStatus, applyAllMigrations, applySeed, loadState } = database;
const port = process.env.PORT || 4000;
const metricsManager = buildMetrics();

function initializeDatabase() {
  const status = getMigrationStatus();
  if (status.pending.length > 0) {
    console.log('Applying pending migrations for auth-service:', status.pending);
    applyAllMigrations();
  }

  let state = loadState();
  if (!state.collections || !state.collections.users || state.collections.users.length === 0) {
    console.log('No users found in auth database, applying demo seed.');
    applySeed('demo-data.js');
    state = loadState();
  }

  return state;
}

const state = initializeDatabase();
const users = state.collections.users || [];

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'auth-service' }));
    return;
  }

  if (req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'POST' && req.url === '/login') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const payload = body ? JSON.parse(body) : {};
      const user = users.find((item) => {
        const emailMatch = payload.email && item.email === payload.email;
        const usernameMatch = payload.username && item.username === payload.username;
        const userIdMatch = payload.userId && item.id === payload.userId;
        const passwordMatch = !item.password || payload.password === item.password;
        return passwordMatch && (emailMatch || usernameMatch || userIdMatch);
      });

      if (!user) {
        metricsManager.increment('failures');
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid credentials' }));
        return;
      }

      metricsManager.increment('logins');
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ token: `demo-token-${user.id}`, userId: user.id, user }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`auth-service listening on http://localhost:${port}`);
});
