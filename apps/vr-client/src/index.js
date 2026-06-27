const { login, getUser, getWorld, sendAnalyticsEvent } = require('@hongmongkhoinguyen/sdk');

const authBase = 'http://localhost:4000';
const userBase = 'http://localhost:4001';
const worldBase = 'http://localhost:4002';
const analyticsBase = 'http://localhost:4019';

async function runVrClient() {
  console.log('VR client starting...');

  try {
    const auth = await login(authBase, { username: 'demo', password: 'demo' });
    console.log('VR auth:', auth);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'user_login',
      userId: 'demo',
      client: 'vr',
      timestamp: new Date().toISOString()
    });

    const user = await getUser(userBase, 'user-demo');
    console.log('VR user:', user);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'user_profile_loaded',
      userId: user.id,
      client: 'vr',
      timestamp: new Date().toISOString()
    });

    const world = await getWorld(worldBase);
    console.log('VR world:', world);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'world_loaded',
      worldId: world?.id || 'demo-world',
      client: 'vr',
      timestamp: new Date().toISOString()
    });

    console.log('VR client connected to HongMongKhoiNguyen backend.');
  } catch (error) {
    console.error('VR client error:', error);
    await sendAnalyticsEvent(analyticsBase, {
      type: 'client_error',
      error: error.message,
      client: 'vr',
      timestamp: new Date().toISOString()
    }).catch(() => undefined);
    process.exit(1);
  }
}

runVrClient();
