const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4014;
const metricsManager = buildMetrics();

const economyState = {
  currency: 'UNICOIN',
  exchangeRate: 1.0,
  entries: [
    { id: 'item-1', name: 'Starter Pack', price: 100 },
    { id: 'item-2', name: 'Energy Boost', price: 50 }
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
    res.end(JSON.stringify({ status: 'ok', service: 'economy-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/economy') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(economyState));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`economy-service listening on http://localhost:${port}`);
});
