import { AuthorityMode } from "./Authority.js";
import { NetworkLogger } from "./NetworkLogger.js";

export interface OwnershipInfo {
  entityId: string;
  ownerId: string;
  authority: AuthorityMode;
  transferable: boolean;
}

export class Ownership {
  private ownerships = new Map<string, OwnershipInfo>();
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
  }

  assign(entityId: string, ownerId: string, authority: AuthorityMode = AuthorityMode.Server): void {
    const info: OwnershipInfo = {
      entityId,
      ownerId,
      authority,
      transferable: true
    };

    this.ownerships.set(entityId, info);
    this.logger.info(`Assigned ownership of ${entityId} to ${ownerId}`);
  }

  transfer(entityId: string, newOwnerId: string): boolean {
    const info = this.ownerships.get(entityId);
    if (!info || !info.transferable) {
      this.logger.warn(`Cannot transfer ownership of ${entityId}`);
      return false;
    }

    info.ownerId = newOwnerId;
    this.logger.info(`Transferred ownership of ${entityId} to ${newOwnerId}`);
    return true;
  }

  revoke(entityId: string): void {
    this.ownerships.delete(entityId);
    this.logger.info(`Revoked ownership of ${entityId}`);
  }

  getOwner(entityId: string): string | undefined {
    const info = this.ownerships.get(entityId);
    return info ? info.ownerId : undefined;
  }

  getAuthority(entityId: string): AuthorityMode | undefined {
    const info = this.ownerships.get(entityId);
    return info ? info.authority : undefined;
  }

  isOwnedBy(entityId: string, ownerId: string): boolean {
    const info = this.ownerships.get(entityId);
    return info ? info.ownerId === ownerId : false;
  }

  hasAuthority(entityId: string, ownerId: string): boolean {
    const info = this.ownerships.get(entityId);
    if (!info) {
      return false;
    }

    if (info.authority === AuthorityMode.Server) {
      return ownerId === "server";
    }

    return info.ownerId === ownerId;
  }
}
