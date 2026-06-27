const http = require('http');
const fs = require('fs');
const path = require('path');
let buildMetrics;
try {
  buildMetrics = require('@hongmongkhoinguyen/utils').buildMetrics;
} catch (error) {
  buildMetrics = require('../../../packages/utils/src').buildMetrics;
}
const port = process.env.PORT || 4002;
const metricsManager = buildMetrics();

const assetPath = path.resolve(__dirname, '../../../assets/worlds/demo-world.json');
let database;
try {
  database = require('@hongmongkhoinguyen/database');
} catch (error) {
  database = require('../../../packages/database/src');
}
const { getMigrationStatus, applyAllMigrations, applySeed, loadState } = database;

const loadJson = (filePath, fallback = {}) => {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    console.warn(`Unable to load ${filePath}:`, error.message);
    return fallback;
  }
};

function initializeDatabase() {
  const migrationStatus = getMigrationStatus();
  if (migrationStatus.pending.length > 0) {
    console.log('Applying pending database migrations:', migrationStatus.pending);
    applyAllMigrations();
  }

  let state = loadState();
  if (!state.collections.worlds || state.collections.worlds.length === 0) {
    console.log('No worlds found in database state. Applying demo seed.');
    applySeed('demo-data.js');
    state = loadState();
  }

  return state;
}

const assetData = loadJson(assetPath, {});
const persistedState = initializeDatabase();
const worldState = {
  ...assetData,
  persistedState,
  message: 'HongMongKhoiNguyen world service is running.',
  startedAt: new Date().toISOString()
};

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'world-service' }));
    return;
  }

  if (req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/world') {
    const body = JSON.stringify(worldState);
    const etag = `"${Buffer.from(worldState.startedAt).toString('base64')}"`;

    if (req.headers['if-none-match'] === etag) {
      metricsManager.increment('cacheHits');
      res.writeHead(304);
      res.end();
      return;
    }

    metricsManager.increment('worldRequests');
    res.writeHead(200, {
      'Content-Type': 'application/json',
      'Cache-Control': 'public, max-age=30',
      ETag: etag
    });
    res.end(body);
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`world-service listening on http://localhost:${port}`);
});
