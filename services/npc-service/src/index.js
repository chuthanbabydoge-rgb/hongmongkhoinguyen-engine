const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4012;
const metricsManager = buildMetrics();

const npcState = [
  { id: 'npc-1', name: 'Guide', role: 'helper', message: 'Welcome to HongMongKhoiNguyen.' },
  { id: 'npc-2', name: 'Trader', role: 'merchant', message: 'Need something for your journey?' }
];

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'npc-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/npcs') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(npcState));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`npc-service listening on http://localhost:${port}`);
});
