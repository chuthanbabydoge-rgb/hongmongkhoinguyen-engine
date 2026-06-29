import { NetworkManager } from "./NetworkManager.js";
import { NetworkSettings } from "./NetworkSettings.js";
import { NetworkEntity } from "./NetworkEntity.js";
import { NetworkLogger } from "./NetworkLogger.js";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
}

export class NetworkValidator {
  private logger: NetworkLogger;

  constructor() {
    this.logger = new NetworkLogger();
  }

  validateManager(manager: NetworkManager): ValidationResult {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: []
    };

    if (!manager.isInitialized()) {
      result.valid = false;
      result.errors.push("NetworkManager is not initialized");
    }

    return result;
  }

  validateSettings(settings: NetworkSettings): ValidationResult {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: []
    };

    if (settings.getPort() < 1 || settings.getPort() > 65535) {
      result.valid = false;
      result.errors.push("Invalid port number");
    }

    if (settings.getMaxConnections() < 1) {
      result.valid = false;
      result.errors.push("Max connections must be at least 1");
    }

    if (settings.getTickRate() < 1) {
      result.valid = false;
      result.errors.push("Tick rate must be at least 1");
    }

    return result;
  }

  validateEntity(entity: NetworkEntity): ValidationResult {
    const result: ValidationResult = {
      valid: true,
      errors: [],
      warnings: []
    };

    if (!entity.id || entity.id.length === 0) {
      result.valid = false;
      result.errors.push("Entity must have a valid ID");
    }

    if (entity.isDestroyed()) {
      result.warnings.push("Entity is destroyed");
    }

    return result;
  }
}
