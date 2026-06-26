const http = require('http');
const { URL } = require('url');

const totalRequests = parseInt(process.env.TOTAL || '120', 10);
const concurrency = parseInt(process.env.CONCURRENCY || '10', 10);
const endpoints = [
  {
    name: 'auth-login',
    url: 'http://localhost:4000/login',
    method: 'POST',
    body: { email: 'demo', password: 'demo' }
  },
  {
    name: 'user-list',
    url: 'http://localhost:4001/users',
    method: 'GET'
  },
  {
    name: 'world-info',
    url: 'http://localhost:4002/world',
    method: 'GET'
  },
  {
    name: 'matchmaking-join',
    url: 'http://localhost:4013/join',
    method: 'POST',
    body: { playerId: `demo-player-${Math.floor(Math.random() * 10000)}` }
  }
];

function request(endpoint) {
  return new Promise((resolve, reject) => {
    const parsed = new URL(endpoint.url);
    const payload = endpoint.body ? JSON.stringify(endpoint.body) : null;
    const options = {
      hostname: parsed.hostname,
      port: parsed.port,
      path: parsed.pathname,
      method: endpoint.method,
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': payload ? Buffer.byteLength(payload) : 0
      }
    };

    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({ name: endpoint.name, statusCode: res.statusCode, body: data.slice(0, 1024) });
      });
    });

    req.on('error', (err) => reject(err));
    if (payload) {
      req.write(payload);
    }
    req.end();
  });
}

async function runLoadTest() {
  console.log(`Running load test: total=${totalRequests}, concurrency=${concurrency}`);

  const requests = Array.from({ length: totalRequests }, (_, index) => {
    const endpoint = endpoints[index % endpoints.length];
    return endpoint;
  });

  let completed = 0;
  let failures = 0;
  const results = [];

  async function worker() {
    while (requests.length > 0) {
      const endpoint = requests.shift();
      try {
        const result = await request(endpoint);
        results.push(result);
      } catch (error) {
        failures += 1;
        results.push({ name: endpoint.name, error: error.message });
      } finally {
        completed += 1;
        if (completed % 10 === 0 || completed === totalRequests) {
          process.stdout.write(`\rCompleted ${completed}/${totalRequests} requests`);
        }
      }
    }
  }

  const workers = Array.from({ length: concurrency }, () => worker());
  await Promise.all(workers);

  console.log('\nLoad test finished');
  console.log(`Failures: ${failures}`);
  const statusCounts = results.reduce((counts, item) => {
    const status = item.statusCode ? `status_${item.statusCode}` : 'error';
    counts[status] = (counts[status] || 0) + 1;
    return counts;
  }, {});
  console.table(statusCounts);
}

runLoadTest().catch((error) => {
  console.error('Load test failed:', error);
  process.exit(1);
});
