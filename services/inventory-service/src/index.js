const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4015;
const metricsManager = buildMetrics();

const inventory = {
  playerId: 'user-demo',
  items: [
    { id: 'item-1', name: 'Starter Sword', quantity: 1 },
    { id: 'item-2', name: 'Health Potion', quantity: 5 }
  ]
};

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'inventory-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/inventory') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(inventory));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`inventory-service listening on http://localhost:${port}`);
});
