# Dependency Injection Container

The container provides a lightweight DI layer for engine services.

## Lifetimes

- singleton: one shared instance per container
- scoped: one instance per scope (`application`, `workspace`, `runtime`, `project`)
- transient: a new instance every resolution

## Example

```ts
const container = new Container();
container.registerSingleton(GreeterService, () => new GreeterService());
const service = container.resolve(GreeterService);
```

## CLI

```bash
hongmongkhoinguyen container list
hongmongkhoinguyen container info WorkspaceManager
hongmongkhoinguyen container validate
```
