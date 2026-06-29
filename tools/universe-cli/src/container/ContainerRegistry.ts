import { ContainerLifetime } from "./ContainerLifetime.js";

export interface ContainerRegistration {
  key: string | symbol | Function;
  lifetime: ContainerLifetime;
  factory: () => unknown;
  instance?: unknown;
}

export class ContainerRegistry {
  private readonly registrations = new Map<string, ContainerRegistration>();

  register(registration: ContainerRegistration): void {
    this.registrations.set(this.toKey(registration.key), registration);
  }

  get(key: string | symbol | Function): ContainerRegistration | undefined {
    return this.registrations.get(this.toKey(key));
  }

  remove(key: string | symbol | Function): boolean {
    return this.registrations.delete(this.toKey(key));
  }

  clear(): void {
    this.registrations.clear();
  }

  entries(): ContainerRegistration[] {
    return Array.from(this.registrations.values());
  }

  private toKey(key: string | symbol | Function): string {
    if (typeof key === "string" || typeof key === "symbol") {
      return String(key);
    }
    return key.name || key.toString();
  }
}
