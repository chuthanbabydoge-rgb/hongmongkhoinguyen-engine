const EventEmitter = require('events');

class GameEngine extends EventEmitter {
  constructor() {
    super();
    this.entities = [];
    this.tickCount = 0;
  }

  spawnEntity(entity) {
    this.entities.push({ ...entity, createdAt: Date.now() });
    console.log(`[GameEngine] spawned entity=${entity.id} type=${entity.type}`);
    this.emit('entitySpawned', entity);
  }

  updateEntity(entityId, changes) {
    const entity = this.entities.find((item) => item.id === entityId);
    if (entity) {
      Object.assign(entity, changes);
      console.log(`[GameEngine] updated entity=${entityId}`, changes);
      this.emit('entityUpdated', entity);
    }
  }

  tick() {
    this.tickCount += 1;
    console.log(`[GameEngine] tick=${this.tickCount}, entities=${this.entities.length}`);
    this.entities.forEach((entity) => {
      // simulate simple position updates
      if (!entity.position) {
        entity.position = { x: 0, y: 0, z: 0 };
      }
      entity.position.x += 1;
      entity.position.y += 0.5;
    });
    this.emit('tick', { tick: this.tickCount, entities: this.entities });
  }
}

if (require.main === module) {
  const engine = new GameEngine();
  engine.spawnEntity({ id: 'player-1', type: 'player' });
  setInterval(() => engine.tick(), 2500);
}

module.exports = GameEngine;
