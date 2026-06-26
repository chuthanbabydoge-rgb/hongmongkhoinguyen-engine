const { login, getUser, getWorld, sendAnalyticsEvent } = require('@hongmongkhoinguyen/sdk');

const authBase = 'http://localhost:4000';
const userBase = 'http://localhost:4001';
const worldBase = 'http://localhost:4002';
const analyticsBase = 'http://localhost:4019';

async function runDesktopClient() {
  console.log('Desktop client starting...');

  try {
    const auth = await login(authBase, { username: 'demo', password: 'demo' });
    console.log('Auth response:', auth);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'user_login',
      userId: 'demo',
      client: 'desktop',
      timestamp: new Date().toISOString()
    });

    const user = await getUser(userBase, 'user-demo');
    console.log('User profile:', user);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'user_profile_loaded',
      userId: user.id,
      client: 'desktop',
      timestamp: new Date().toISOString()
    });

    const world = await getWorld(worldBase);
    console.log('World data:', world);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'world_loaded',
      worldId: world?.id || 'demo-world',
      client: 'desktop',
      timestamp: new Date().toISOString()
    });

    console.log('Desktop client connected to HongMongKhoiNguyen backend.');
  } catch (error) {
    console.error('Desktop client error:', error);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'client_error',
      error: error.message,
      client: 'desktop',
      timestamp: new Date().toISOString()
    }).catch(() => undefined);
    process.exit(1);
  }
}

runDesktopClient().catch((error) => {
  console.error('Desktop client error:', error);
  process.exit(1);
});
