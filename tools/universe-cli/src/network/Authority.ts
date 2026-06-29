export enum AuthorityMode {
  Server = "server",
  Client = "client",
  Shared = "shared"
}

export interface AuthorityInfo {
  entityId: string;
  authority: AuthorityMode;
  ownerId?: string;
}
