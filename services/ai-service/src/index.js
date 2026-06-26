const http = require('http');
const { buildMetrics } = require('@hongmongkhoinguyen/utils');
const port = process.env.PORT || 4018;
const metricsManager = buildMetrics();

const server = http.createServer((req, res) => {
  const startTime = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'ai-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(metricsManager.getMetrics()));
    return;
  }

  if (req.method === 'POST' && req.url === '/ask') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const payload = body ? JSON.parse(body) : {};
      const question = payload.question || 'Hello';
      const answer = `AI service received: ${question}. This is a demo response.`;
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ question, answer }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`ai-service listening on http://localhost:${port}`);
});
