import { Snapshot } from "./Snapshot.js";
import { SnapshotBuffer } from "./SnapshotBuffer.js";
import { NetworkLogger } from "./NetworkLogger.js";

export class SnapshotInterpolation {
  private buffer: SnapshotBuffer;
  private enabled = false;
  private interpolationDelay = 100;
  private logger: NetworkLogger;

  constructor() {
    this.buffer = new SnapshotBuffer();
    this.logger = new NetworkLogger();
  }

  enable(): void {
    this.enabled = true;
    this.logger.info("Snapshot interpolation enabled");
  }

  disable(): void {
    this.enabled = false;
    this.logger.info("Snapshot interpolation disabled");
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  addSnapshot(snapshot: Snapshot): void {
    this.buffer.add(snapshot);
  }

  interpolate(renderTime: number): Snapshot | null {
    if (!this.enabled) {
      return null;
    }

    const targetTime = renderTime - this.interpolationDelay;
    const snapshots = this.buffer.getRange(0, targetTime);

    if (snapshots.length < 2) {
      return null;
    }

    const from = snapshots[snapshots.length - 2];
    const to = snapshots[snapshots.length - 1];

    const alpha = (targetTime - from.timestamp) / (to.timestamp - from.timestamp);
    return this.lerpSnapshots(from, to, alpha);
  }

  private lerpSnapshots(from: Snapshot, to: Snapshot, alpha: number): Snapshot {
    const entities = from.entities.map(entity => {
      const toEntity = to.entities.find(e => e.id === entity.id);
      if (!toEntity) {
        return entity;
      }

      return {
        ...entity,
        position: this.lerpVector3(entity.position, toEntity.position, alpha),
        rotation: this.slerpQuaternion(entity.rotation, toEntity.rotation, alpha),
        velocity: this.lerpVector3(entity.velocity, toEntity.velocity, alpha),
        angularVelocity: this.lerpVector3(entity.angularVelocity, toEntity.angularVelocity, alpha)
      };
    });

    return {
      id: from.id,
      tick: from.tick,
      timestamp: from.timestamp + (to.timestamp - from.timestamp) * alpha,
      entities
    };
  }

  private lerpVector3(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t
    ];
  }

  private slerpQuaternion(a: [number, number, number, number], b: [number, number, number, number], t: number): [number, number, number, number] {
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
      a[3] + (b[3] - a[3]) * t
    ];
  }

  tick(deltaTime: number): void {
    // Cleanup old snapshots
  }
}
