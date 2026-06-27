const fetch = (globalThis.fetch || require('node-fetch'));
const { AUTH_LOGIN } = require('@hongmongkhoinguyen/protocol');

const AUTH_BASE = process.env.AUTH_BASE || 'http://localhost:4000';

async function checkHealth() {
  try {
    const r = await fetch(`${AUTH_BASE}/health`, { timeout: 3000 });
    console.log('/health status:', r.status);
    return r.ok;
  } catch (err) {
    console.error('Health check failed:', err.message || err);
    return false;
  }
}

async function tryLogin() {
  try {
    const r = await fetch(`${AUTH_BASE}${AUTH_LOGIN}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'demo', password: 'demo' }),
      timeout: 3000
    });
    console.log('login status:', r.status);
    const body = await r.text();
    console.log('login body:', body);
    return r.ok;
  } catch (err) {
    console.error('Login attempt failed:', err.message || err);
    return false;
  }
}

(async function main() {
  const healthy = await checkHealth();
  if (!healthy) {
    console.error('Auth service not reachable at', AUTH_BASE);
    process.exit(2);
  }

  const logged = await tryLogin();
  if (!logged) {
    console.error('Login failed');
    process.exit(3);
  }

  console.log('Integration smoke test passed');
  process.exit(0);
})();
