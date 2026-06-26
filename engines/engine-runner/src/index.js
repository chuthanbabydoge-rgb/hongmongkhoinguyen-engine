const UniverseEngine = require('@hongmongkhoinguyen/universe-engine');
const NetworkEngine = require('@hongmongkhoinguyen/network-engine');
const GameEngine = require('@hongmongkhoinguyen/game-engine');

const universeEngine = new UniverseEngine();
const networkEngine = new NetworkEngine();
const gameEngine = new GameEngine();

universeEngine.on('started', () => {
  networkEngine.connect('player-1');
  networkEngine.broadcast('Universe core is live.');
  gameEngine.spawnEntity({ id: 'player-1', type: 'avatar' });
  universeEngine.queueSessionRegistration('player-1');
});

networkEngine.on('message', ({ clientId, payload }) => {
  console.log(`[EngineRunner] network message from ${clientId}`, payload);
  gameEngine.updateEntity('player-1', { lastAction: payload.action });
});

universeEngine.on('tick', (state) => {
  console.log('[EngineRunner] universe tick', state.tick);
  gameEngine.tick();
});

console.log('Starting engine runner...');
universeEngine.start();
setInterval(() => universeEngine.tick(), 4000);
