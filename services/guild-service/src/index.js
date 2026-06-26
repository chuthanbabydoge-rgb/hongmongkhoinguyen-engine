const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4016;
const metricsManager = buildMetrics();

const guilds = [
  { id: 'guild-1', name: 'Star Wanderers', members: 12 },
  { id: 'guild-2', name: 'Cyber Nomads', members: 8 }
];

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'guild-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'GET' && req.url === '/guilds') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(guilds));
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`guild-service listening on http://localhost:${port}`);
});
