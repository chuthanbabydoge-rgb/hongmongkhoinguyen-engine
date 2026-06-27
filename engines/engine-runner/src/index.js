const HongMongKhoiNguyenEngine = require('@hongmongkhoinguyen/hongmongkhoinguyen-engine');
const NetworkEngine = require('@hongmongkhoinguyen/network-engine');
const GameEngine = require('@hongmongkhoinguyen/game-engine');

const engine = new HongMongKhoiNguyenEngine();
const networkEngine = new NetworkEngine();
const gameEngine = new GameEngine();

engine.on('started', () => {
  networkEngine.connect('player-1');
  networkEngine.broadcast('HongMongKhoiNguyen core is live.');
  gameEngine.spawnEntity({ id: 'player-1', type: 'avatar' });
  engine.queueSessionRegistration('player-1');
});

networkEngine.on('message', ({ clientId, payload }) => {
  console.log(`[EngineRunner] network message from ${clientId}`, payload);
  gameEngine.updateEntity('player-1', { lastAction: payload.action });
});

engine.on('tick', (state) => {
  console.log('[EngineRunner] HongMongKhoiNguyen tick', state.tick);
  gameEngine.tick();
});

console.log('Starting engine runner...');
engine.start();
setInterval(() => engine.tick(), 4000);
