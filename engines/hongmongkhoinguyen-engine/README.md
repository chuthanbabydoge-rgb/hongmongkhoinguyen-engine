# HongMongKhoiNguyen Core Engine

Core engine coordination for the HongMongKhoiNguyen platform with Lifecycle System.

## Lifecycle System

The HongMongKhoiNguyen Engine implements a unified Lifecycle System for all engine components.

### Lifecycle Stages

- **Created**: Component has been instantiated
- **Initializing**: Component is being initialized
- **Loading**: Component is loading resources
- **Loaded**: Component has finished loading
- **Starting**: Component is starting up
- **Running**: Component is actively running
- **Stopping**: Component is shutting down
- **Stopped**: Component has stopped
- **Restarting**: Component is restarting
- **Destroyed**: Component has been destroyed

### Lifecycle Interface

```typescript
interface Lifecycle {
  initialize(): Promise<void>;
  load(...args: unknown[]): Promise<void>;
  start(): Promise<void>;
  stop(): Promise<void>;
  restart(): Promise<void>;
  destroy(): Promise<void>;
  status(): LifecycleStatus;
}
```

### Lifecycle Events

- **lifecycleCreated**: Emitted when component is created
- **lifecycleStarted**: Emitted when component starts
- **lifecycleStopped**: Emitted when component stops
- **lifecycleDestroyed**: Emitted when component is destroyed

### Components

- **LifecycleStage**: Defines lifecycle stage names and hooks
- **LifecycleHook**: Hook system for before/after actions
- **LifecycleContext**: Context information for lifecycle operations
- **LifecycleRegistry**: Registry for managing lifecycle components
- **LifecycleLogger**: Logging for lifecycle operations
- **LifecycleExecutor**: Executes lifecycle actions
- **LifecycleManager**: Manages multiple lifecycle components

### Usage

```typescript
import { HongMongKhoiNguyenEngine } from '@hongmongkhoinguyen/hongmongkhoinguyen-engine';

const engine = new HongMongKhoiNguyenEngine();
await engine.start();
console.log(engine.status());
await engine.stop();
```

### CLI Commands

```bash
# Show lifecycle status
hongmongkhoinguyen lifecycle status

# Start all lifecycle components
hongmongkhoinguyen lifecycle start

# Stop all lifecycle components
hongmongkhoinguyen lifecycle stop

# Restart all lifecycle components
hongmongkhoinguyen lifecycle restart
```

## Development

```bash
# Install dependencies
pnpm install

# Run in development
pnpm dev

# Build
pnpm build

# Run tests
pnpm test

# Watch mode
pnpm watch
```

## Architecture

The engine follows SOLID principles:
- **Registry Pattern**: For component management
- **Observer Pattern**: For event emission
- **State Pattern**: For lifecycle state management
- **Template Method**: For lifecycle operations
- **Command Pattern**: For CLI command execution
