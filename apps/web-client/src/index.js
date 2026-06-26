const { login, getUser, getWorld, sendAnalyticsEvent, getAnalyticsMetrics } = require('@hongmongkhoinguyen/sdk');

const authBase = process.env.AUTH_BASE || 'http://localhost:4000';
const userBase = process.env.USER_BASE || 'http://localhost:4001';
const worldBase = process.env.WORLD_BASE || 'http://localhost:4002';
const analyticsBase = process.env.ANALYTICS_BASE || 'http://localhost:4019';

const DEFAULT_RETRY = 3;
const DEFAULT_RETRY_DELAY = 700; // ms

async function withRetries(fn, attempts = DEFAULT_RETRY, delay = DEFAULT_RETRY_DELAY) {
  let lastErr;
  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const backoff = delay * Math.pow(2, i);
      console.warn(`Attempt ${i + 1} failed: ${err.message || err}. Retrying in ${backoff}ms`);
      await new Promise((r) => setTimeout(r, backoff));
    }
  }
  throw lastErr;
}

function showOnboarding() {
  console.log('--- Web client onboarding ---');
  console.log('1. Đăng nhập với tài khoản demo `demo`');
  console.log('2. Tải dữ liệu người dùng và thế giới');
  console.log('3. Gửi sự kiện analytics để tối ưu UX');
  console.log('-----------------------------');
}

function showFeedback(message) {
  console.log(`UX TIP: ${message}`);
}

(async () => {
  showOnboarding();
  console.log('Web client starting...');

  try {
    const auth = await withRetries(() => login(authBase, { username: 'demo', password: 'demo' }), 4, 500);
    console.log('Auth response:', JSON.stringify(auth));
    const currentUserId = auth.userId || auth.user?.id || 'user-1';
    console.log('Login success:', auth.token ? 'OK' : 'WARN', `(userId=${currentUserId})`);
    // Best-effort analytics; don't fail the flow
    sendAnalyticsEvent(analyticsBase, {
      type: 'user_login',
      userId: currentUserId,
      client: 'web',
      timestamp: new Date().toISOString()
    }).catch((e) => console.debug('Analytics send failed (ignored):', e && e.message));

    showFeedback('Đăng nhập thành công. Tiếp theo tải thông tin người dùng.');
    const user = await withRetries(() => getUser(userBase, currentUserId), 3, 400);
    if (!user || user.error) {
      throw new Error(user?.error || 'User service returned invalid user data');
    }
    console.log('User loaded:', JSON.stringify(user));
    await sendAnalyticsEvent(analyticsBase, {
      type: 'user_profile_loaded',
      userId: user.id,
      client: 'web',
      timestamp: new Date().toISOString()
    });

    showFeedback('Dữ liệu người dùng đã sẵn sàng. Đang tải thế giới...');
    const world = await withRetries(() => getWorld(worldBase), 3, 400);
    console.log('World loaded:', world?.message || 'Demo world ready');
    sendAnalyticsEvent(analyticsBase, {
      type: 'world_loaded',
      worldId: world?.id || 'demo-world',
      client: 'web',
      timestamp: new Date().toISOString()
    }).catch(() => undefined);

    // Non-blocking metrics; attempt but don't crash the client if analytics are down
    try {
      const metricsBefore = await getAnalyticsMetrics(analyticsBase).catch(() => null);
      console.log('Analytics metrics before ready:', metricsBefore);
    } catch (e) {
      console.debug('Metrics before failed:', e && e.message);
    }

    try {
      const metrics = await sendAnalyticsEvent(analyticsBase, {
        type: 'client_ready',
        client: 'web',
        timestamp: new Date().toISOString()
      }).catch(() => null);
      console.log('Analytics event recorded:', metrics);
    } catch (e) {
      console.debug('Analytics event failed:', e && e.message);
    }

    try {
      const metricsAfter = await getAnalyticsMetrics(analyticsBase).catch(() => null);
      console.log('Analytics metrics after ready:', metricsAfter);
    } catch (e) {
      console.debug('Metrics after failed:', e && e.message);
    }
    showFeedback('Web client đã sẵn sàng. Bạn có thể bắt đầu tương tác với dịch vụ HongMongKhoiNguyen.');
  } catch (error) {
    console.error('Web client error:', error.message || error);
    showFeedback('Có lỗi xảy ra. Hãy kiểm tra kết nối tới backend và thử lại.');
    await sendAnalyticsEvent(analyticsBase, {
      type: 'client_error',
      error: error.message,
      client: 'web',
      timestamp: new Date().toISOString()
    }).catch(() => undefined);
    process.exit(1);
  }
})();
