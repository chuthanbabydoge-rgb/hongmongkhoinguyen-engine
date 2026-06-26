const http = require('http');
let buildMetrics;
try {
  buildMetrics = require('@hongmongkhoinguyen/utils').buildMetrics;
} catch (error) {
  buildMetrics = require('../../../packages/utils/src').buildMetrics;
}
const port = process.env.PORT || 4019;

const metricsManager = buildMetrics();
const eventCounts = {};
let activeUsers = 1;
let lastEvent = null;
const eventLog = [];
const MAX_EVENT_LOG = 50;

const server = http.createServer((req, res) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    metricsManager.recordRequest({ duration });
  });

  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'ok', service: 'analytics-service' }));
    return;
  }

  if (req.method === 'GET' && req.url === '/analytics/metrics') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
      ...metricsManager.getMetrics(),
      events: eventCounts.__total || 0,
      activeUsers,
      eventCounts,
      lastEvent
    }));
    return;
  }

  if (req.method === 'GET' && req.url === '/events') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ events: eventLog.slice() }));
    return;
  }

  if (req.method === 'POST' && req.url === '/analytics/event') {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      const payload = body ? JSON.parse(body) : {};
      const eventType = payload.event?.type || 'unknown_event';
      metricsManager.increment('events');
      eventCounts[eventType] = (eventCounts[eventType] || 0) + 1;
      eventCounts.__total = (eventCounts.__total || 0) + 1;
      lastEvent = {
        event: eventType,
        payload,
        timestamp: new Date().toISOString()
      };
      eventLog.unshift(lastEvent);
      if (eventLog.length > MAX_EVENT_LOG) {
        eventLog.pop();
      }

      if (payload.event?.activeUsers !== undefined) {
        activeUsers = payload.event.activeUsers;
      }

      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ received: payload, metrics: {
        ...metricsManager.getMetrics(),
        events: eventCounts.__total || 0,
        activeUsers,
        eventCounts,
        lastEvent
      } }));
    });
    return;
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found' }));
});

server.listen(port, () => {
  console.log(`analytics-service listening on http://localhost:${port}`);
});
