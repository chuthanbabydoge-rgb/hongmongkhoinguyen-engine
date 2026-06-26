const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4013;

const queue = [];
const MAX_QUEUE_SIZE = 200;
const MATCH_SIZE = 2;
const metricsManager = buildMetrics();

function enqueuePlayer(playerId, priority = 0) {
  if (queue.length >= MAX_QUEUE_SIZE) {
    return false;
  }
  queue.push({ playerId, priority, joinedAt: Date.now() });
  queue.sort((a, b) => b.priority - a.priority || a.joinedAt - b.joinedAt);
  return true;
}

function processMatches() {
  const matches = [];
  while (queue.length >= MATCH_SIZE) {
    const matchPlayers = queue.splice(0, MATCH_SIZE);
    metricsManager.increment('matches');
    const waitMs = matchPlayers.reduce((sum, item) => sum + (Date.now() - item.joinedAt), 0) / matchPlayers.length;
    metricsManager.increment('totalWaitMs', waitMs);
    metricsManager.set('averageWaitMs', Math.round(metricsManager.getMetrics().totalWaitMs / metricsManager.getMetrics().matches));
    matches.push(matchPlayers.map((item) => item.playerId));
  }
  return matches;
}

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'matchmaking-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/status') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ queueSize: queue.length, metrics: metricsManager.getMetrics() }));
    return;
  }

  if (req.method === 'POST' && req.url === '/join') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const payload = body ? JSON.parse(body) : {};
      const accepted = payload.playerId ? enqueuePlayer(payload.playerId, payload.priority || 0) : false;
      metricsManager.increment('joins', accepted ? 1 : 0);
      let matches = [];
      if (accepted) {
        matches = processMatches();
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ accepted, queueSize: queue.length, matches, metrics: metricsManager.getMetrics() }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`matchmaking-service listening on http://localhost:${port}`);
});
