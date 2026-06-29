export enum AuthorityMode {
  Server = "server",
  Client = "client",
  Shared = "shared"
}

export class AuthorityManager {
  private authorities = new Map<string, AuthorityMode>();

  setAuthority(entityId: string, mode: AuthorityMode): void {
    this.authorities.set(entityId, mode);
  }

  getAuthority(entityId: string): AuthorityMode | undefined {
    return this.authorities.get(entityId);
  }

  removeAuthority(entityId: string): void {
    this.authorities.delete(entityId);
  }

  hasAuthority(entityId: string, clientId: string): boolean {
    const mode = this.authorities.get(entityId);
    return mode === AuthorityMode.Shared || mode === AuthorityMode.Client;
  }

  clear(): void {
    this.authorities.clear();
  }

  getAuthorityCount(): number {
    return this.authorities.size;
  }
}
