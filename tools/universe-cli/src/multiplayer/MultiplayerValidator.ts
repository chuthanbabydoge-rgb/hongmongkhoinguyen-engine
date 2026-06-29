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

export class MultiplayerValidator {
  validateClient(client: any): ValidationResult {
    const errors: string[] = [];
    
    if (!client.id) {
      errors.push("Client ID is required");
    }
    
    if (!client.host) {
      errors.push("Client host is required");
    }
    
    if (!client.port || client.port < 1 || client.port > 65535) {
      errors.push("Client port must be between 1 and 65535");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }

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

  validateHost(host: any): ValidationResult {
    const errors: string[] = [];
    
    if (!host.client) {
      errors.push("Host must have a client");
    }
    
    if (!host.server) {
      errors.push("Host must have a server");
    }
    
    return new ValidationResult(errors.length === 0, errors);
  }
}
