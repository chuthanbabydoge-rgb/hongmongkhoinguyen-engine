export class ValidationResult {
  private valid: boolean;
  private errors: string[];

  constructor(valid: boolean, errors: string[] = []) {
    this.valid = valid;
    this.errors = errors;
  }

  isValid(): boolean {
    return this.valid;
  }

  getErrors(): string[] {
    return this.errors;
  }
}

export class ServerValidator {
  validateServer(server: any): ValidationResult {
    const errors: string[] = [];
    
    if (!server.id) {
      errors.push("Server ID is required");
    }
    
    if (!server.host) {
      errors.push("Server host is required");
    }
    
    if (!server.port || server.port < 1 || server.port > 65535) {
      errors.push("Server port must be between 1 and 65535");
    }
    
    if (!server.maxPlayers || server.maxPlayers < 1) {
      errors.push("Server max players must be greater than 0");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }

  validateServerId(id: string): ValidationResult {
    const errors: string[] = [];
    
    if (!id || id.trim().length === 0) {
      errors.push("Server ID cannot be empty");
    }
    
    if (id.length > 100) {
      errors.push("Server ID cannot exceed 100 characters");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }

  validatePort(port: number): ValidationResult {
    const errors: string[] = [];
    
    if (!port || port < 1 || port > 65535) {
      errors.push("Port must be between 1 and 65535");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }

  validateMaxPlayers(maxPlayers: number): ValidationResult {
    const errors: string[] = [];
    
    if (!maxPlayers || maxPlayers < 1) {
      errors.push("Max players must be greater than 0");
    }
    
    if (maxPlayers > 10000) {
      errors.push("Max players cannot exceed 10000");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }
}
