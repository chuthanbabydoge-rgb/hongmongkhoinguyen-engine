import { ReplicationEntity } from "./ReplicationEntity.js";
import { ReplicationComponent } from "./ReplicationComponent.js";

export class ReplicationFactory {
  createEntity(id: string): ReplicationEntity {
    return new ReplicationEntity(id);
  }

  createComponent(id: string, type: string): ReplicationComponent {
    return new ReplicationComponent(id, type);
  }
}
