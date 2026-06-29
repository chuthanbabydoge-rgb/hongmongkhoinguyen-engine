# HongMongKhoiNguyen CLI

## Project Initialization

HongMongKhoiNguyen CLI provides a template-based project initialization system with multiple built-in templates for different project types.

### Available Templates

- **MMORPG** - Large-scale MMORPG with combat, inventory, and world management services
- **FPS** - First-person shooter with fast-paced gameplay and multiplayer support
- **RPG** - RPG with narrative, progression, and companion systems
- **Sandbox** - Open-ended simulation world template
- **Survival** - Survival game with resource management and exploration
- **Metaverse** - Social spaces with persistent world support
- **Education** - Learning experiences and training worlds
- **Business** - Commerce, analytics, and workflow integrations
- **Social** - Chat, friends, and shared spaces
- **Blank** - Minimal template for custom projects

### Init Commands

```bash
# Interactive template selection
hongmongkhoinguyen init mygame

# Specify template directly
hongmongkhoinguyen init mygame --template mmorpg
hongmongkhoinguyen init mygame --template fps
hongmongkhoinguyen init mygame --template education
hongmongkhoinguyen init mygame --template business
hongmongkhoinguyen init mygame --template sandbox
hongmongkhoinguyen init mygame --template survival
hongmongkhoinguyen init mygame --template metaverse
hongmongkhoinguyen init mygame --template social
hongmongkhoinguyen init mygame --template rpg
hongmongkhoinguyen init mygame --template blank
```

### Project Manifest

After initialization, a `hongmeng.json` manifest is created:

```json
{
  "name": "mygame",
  "template": "mmorpg",
  "engine": "HongMongKhoiNguyen Engine",
  "version": "1.0.0"
}
```

### Template Auto-Discovery

The CLI automatically loads templates from:
- `/templates` directory
- `/plugins/templates` directory

This allows Marketplace templates to be copied and used without additional configuration.

### Validation

If a template doesn't exist, the CLI suggests the closest match using fuzzy matching.

## Framework System

HongMongKhoiNguyen CLI includes a comprehensive Framework System for managing pre-configured game frameworks with lifecycle support, dependency resolution, validation, and configuration management.

### Available Frameworks

- **MMORPG Framework** - Full MMORPG with account, wallet, avatar, inventory, combat, quest, npc, chat, voice, analytics, notification, and physics modules
- **FPS Framework** - First-person shooter with account, avatar, combat, physics, and analytics modules
- **Sandbox Framework** - Open-world creation with inventory, physics, chat, and social modules
- **Survival Framework** - Survival gameplay with inventory, combat, quest, npc, and analytics modules
- **Education Framework** - Educational platform with account, avatar, chat, analytics, and notification modules
- **Business Framework** - Enterprise platform with account, wallet, analytics, notification, and social modules
- **Creator Framework** - Content creation with avatar, social, chat, and analytics modules
- **Social Framework** - Social platform with account, social, chat, voice, analytics, and notification modules
- **Metaverse Framework** - Metaverse platform with avatar, physics, social, chat, voice, analytics, and xr modules
- **Digital Universe Framework** - Digital universe with account, avatar, social, analytics, world, and xr modules

### Framework Commands

```bash
# List available frameworks
hongmongkhoinguyen framework list

# Show framework information
hongmongkhoinguyen framework info <frameworkId>

# Install a framework
hongmongkhoinguyen framework install <frameworkId> [-p <projectRoot>]

# Remove a framework
hongmongkhoinguyen framework remove <frameworkId> [-p <projectRoot>]

# Validate framework installation
hongmongkhoinguyen framework validate <frameworkId> [-p <projectRoot>] [-d]

# Validate all frameworks
hongmongkhoinguyen framework validate-all [-p <projectRoot>]

# Show framework dependencies
hongmongkhoinguyen framework deps <frameworkId>

# Show dependency graph
hongmongkhoinguyen framework deps-graph <frameworkId>

# Manage framework configuration
hongmongkhoinguyen framework config <frameworkId> [--get <key>] [--set <key=value>] [--enable] [--disable]

# Manage framework modules
hongmongkhoinguyen framework module <frameworkId> <moduleId> [--enable] [--disable]
```

### Framework Components

- **FrameworkManager** - Manages framework lifecycle with events (frameworkLoaded, frameworkInstalled, frameworkRemoved, frameworkValidated)
- **FrameworkRegistry** - Registry for framework management with fuzzy matching
- **FrameworkInstaller** - Handles framework installation and uninstallation
- **FrameworkLoader** - Loads external frameworks from frameworks/ and plugins/frameworks/ directories
- **FrameworkConfigManager** - Manages framework configuration, settings, module overrides, and custom paths
- **FrameworkDependencyResolver** - Resolves framework and module dependencies with cycle detection
- **FrameworkValidator** - Validates framework installations with customizable rules

### Framework Lifecycle

The FrameworkManager implements the Lifecycle interface with the following stages:
- **Created** - Framework manager instantiated
- **Initializing** - Loading frameworks and clearing state
- **Loading** - Loading all frameworks into memory
- **Loaded** - All frameworks loaded
- **Starting** - Starting framework manager
- **Running** - Framework manager active
- **Stopping** - Stopping framework manager
- **Stopped** - Framework manager stopped
- **Restarting** - Restarting framework manager
- **Destroyed** - Framework manager destroyed

### Framework Events

- **frameworkLoaded** - Emitted when a framework is loaded
- **frameworkInstalled** - Emitted when a framework is installed
- **frameworkRemoved** - Emitted when a framework is removed
- **frameworkValidated** - Emitted when a framework is validated

### Example Usage

```bash
# Install MMORPG framework
hongmongkhoinguyen framework install mmorpg

# Validate installation
hongmongkhoinguyen framework validate mmorpg -d

# Check dependencies
hongmongkhoinguyen framework deps mmorpg

# Disable a module
hongmongkhoinguyen framework module mmorpg voice --disable
```

## Runtime Engine

HongMongKhoiNguyen CLI includes a comprehensive Runtime System for managing build, run, dev, watch, test, clean, and publish operations.

### Commands

```bash
# Build the workspace or project
hongmongkhoinguyen build

# Run the workspace or project
hongmongkhoinguyen run

# Start development workflow
hongmongkhoinguyen dev

# Watch for changes
hongmongkhoinguyen watch

# Run tests
hongmongkhoinguyen test

# Clean build artifacts
hongmongkhoinguyen clean

# Publish the workspace or project
hongmongkhoinguyen publish

# Runtime lifecycle management
hongmongkhoinguyen runtime start
hongmongkhoinguyen runtime stop
hongmongkhoinguyen runtime restart
hongmongkhoinguyen runtime status
```

### Architecture

The runtime stack is composed of:
- **RuntimeManager** - Main manager with lifecycle control and task orchestration
- **RuntimeRegistry** - Registry for runtime task management
- **RuntimeExecutor** - Executes runtime tasks with logging and rollback
- **RuntimePipeline** - Pipeline stages for build, run, and publish workflows
- **RuntimeContext** - Workspace context with framework, modules, plugins, and project info
- **RuntimeTask** - Abstract base class for custom runtime tasks
- **RuntimeLogger** - Logging utility for runtime operations

### Built-in Tasks

- **build** - Build the workspace or project
- **run** - Run the workspace or project
- **dev** - Start the development workflow
- **watch** - Watch for changes
- **test** - Run tests
- **clean** - Clean build artifacts
- **publish** - Publish the workspace or project

### Pipeline Stages

The runtime pipeline supports the following stages:
- **BeforeBuild** → Build → **AfterBuild**
- **BeforeRun** → Run → **AfterRun**
- **BeforePublish** → Publish → **AfterPublish**
- **BeforeStop** → Stop → **AfterStop**

### Runtime Context

Runtime reads from `hongmeng.workspace.json` to get:
- Framework
- Modules
- Plugins
- Apps
- Services
- Packages

Runtime works through WorkspaceManager and does not read files directly.

### Plugin Support

Plugins can register custom Runtime Tasks. For example, a Docker plugin could register:
- `docker-build`
- `docker-run`

### Logging

All Runtime Tasks log:
- START
- SUCCESS
- FAILED
- TIME (elapsed milliseconds)

### Example Usage

```bash
# Build workspace
hongmongkhoinguyen build

# Start development
hongmongkhoinguyen dev

# Run tests
hongmongkhoinguyen test

# Clean build artifacts
hongmongkhoinguyen clean

# Publish project
hongmongkhoinguyen publish
```

## Dependency Injection Container

HongMongKhoiNguyen CLI includes a lightweight Dependency Injection Container for managing service dependencies and enabling plugin integration.

### Commands

```bash
# List registered services
hongmongkhoinguyen container list

# Show service information
hongmongkhoinguyen container info <service>

# Validate container registrations
hongmongkhoinguyen container validate
```

### Container Architecture

```text
Container
  ├─ ContainerRegistry
  ├─ ContainerScopeManager
  ├─ ContainerResolver
  ├─ ContainerFactory
  └─ ContainerManager
```

### Service Lifetimes

- **Singleton** - Single instance shared across the entire application
- **Scoped** - Single instance per scope (application, workspace, runtime, project)
- **Transient** - New instance created on each resolution

### Container API

```typescript
// Register services
container.registerSingleton(key, factory)
container.registerScoped(key, factory)
container.registerTransient(key, factory)

// Resolve services
container.resolve<T>(key, scope?)
container.resolveAll<T>(key)

// Manage registrations
container.remove(key)
container.has(key)
container.clear()
```

### Decorators

```typescript
@Injectable()
class MyService {
  constructor(@Inject("Dependency") public readonly dep: Dependency) {}
}
```

### Container Factory

The ContainerFactory automatically registers core engine services:
- WorkspaceManager
- RuntimeManager
- LifecycleManager
- FrameworkManager
- ModuleInstaller
- PluginManager
- WorkspaceGenerator

### Plugin Support

Third-party plugins can register their own services into the container:

```typescript
const container = await ContainerFactory.create();
container.registerSingleton("MyPluginService", () => new MyPluginService());
```

### Example Usage

```typescript
// Using the container
const container = await ContainerFactory.create();
const workspaceManager = container.resolve<WorkspaceManager>("WorkspaceManager");

// Using decorators
@Injectable()
class MyService {
  constructor(@Inject("Dependency") public readonly dep: Dependency) {}
}
```

### Design Patterns

- **Dependency Injection** - Inversion of control for service dependencies
- **Factory Pattern** - ContainerFactory for container creation
- **Registry Pattern** - ContainerRegistry for service management
- **Builder Pattern** - ContainerBuilder for fluent configuration
- **Scope Pattern** - ContainerScopeManager for scoped instances

## Event Bus System

HongMongKhoiNguyen CLI includes a comprehensive Event Bus System for decoupled communication between engine components.

### Commands

```bash
# List all registered event types
hongmongkhoinguyen event list

# Emit an event
hongmongkhoinguyen event emit <eventType> [--data <data>] [--source <source>]

# List listeners for an event type
hongmongkhoinguyen event listeners <eventType>

# Validate event bus configuration
hongmongkhoinguyen event validate
```

### Event Types

- **workspace.created** - Workspace created
- **workspace.loaded** - Workspace loaded
- **workspace.destroyed** - Workspace destroyed
- **runtime.starting** - Runtime starting
- **runtime.started** - Runtime started
- **runtime.stopped** - Runtime stopped
- **lifecycle.changed** - Lifecycle state changed
- **module.installed** - Module installed
- **module.removed** - Module removed
- **plugin.loaded** - Plugin loaded
- **plugin.unloaded** - Plugin unloaded
- **framework.loaded** - Framework loaded
- **build.started** - Build started
- **build.finished** - Build finished
- **test.started** - Test started
- **test.finished** - Test finished

### Event Priority

- **low** - Low priority events
- **normal** - Normal priority events (default)
- **high** - High priority events
- **critical** - Critical priority events

### EventBus API

```typescript
// Emit events
eventBus.emit(eventType, data?, source?, priority?)
eventBus.emitAsync(eventType, data?, source?, priority?)

// Subscribe to events
eventBus.on(eventType, listener, priority?)
eventBus.once(eventType, listener, priority?)

// Manage listeners
eventBus.off(eventType, subscriptionId)
eventBus.removeAll(eventType?)
eventBus.listenerCount(eventType)
eventBus.listeners(eventType)
```

### Middleware

Middleware allows you to intercept events before they reach listeners:

```typescript
eventBus.use((event, next) => {
  console.log(`Event: ${event.type}`);
  next();
});
```

### Example Usage

```typescript
import { EventManager } from "@hongmongkhoinguyen/events";
import { EventTypes } from "@hongmongkhoinguyen/events";

// Get the singleton event bus
const eventBus = EventManager.getInstance();

// Subscribe to events
eventBus.on(EventTypes.WorkspaceCreated, (event) => {
  console.log("Workspace created:", event.data);
});

// Emit events
eventBus.emit(EventTypes.WorkspaceCreated, { name: "my-workspace" }, "MyPlugin");

// Use middleware
eventBus.use((event, next) => {
  console.log(`[${event.type}] Processing...`);
  next();
});
```

### Plugin Support

Third-party plugins can emit and listen to events without modifying engine code:

```typescript
// Plugin emits custom event
eventBus.emit("my-plugin.custom", { data: "value" }, "MyPlugin");

// Plugin listens to engine events
eventBus.on(EventTypes.BuildFinished, (event) => {
  console.log("Build completed, running plugin tasks");
});
```

### Design Patterns

- **Observer Pattern** - Event listeners observe event emissions
- **Mediator Pattern** - EventBus mediates communication between components
- **Publish/Subscribe** - Decoupled event publishing and subscription
- **Middleware Pattern** - Interceptors for event processing

```bash
# Initialize the animation SDK
hongmongkhoinguyen animation init

# Shutdown the animation SDK
hongmongkhoinguyen animation shutdown

# Show animation statistics
hongmongkhoinguyen animation stats

# Create a new animation clip
hongmongkhoinguyen animation create-clip --name "Walk" --duration 1.5 --framerate 30

# Create a new skeleton
hongmongkhoinguyen animation create-skeleton --name "Humanoid"

# Create a new avatar
hongmongkhoinguyen animation create-avatar --type humanoid

# List all animation clips
hongmongkhoinguyen animation list-clips

# List all skeletons
hongmongkhoinguyen animation list-skeletons

# Validate animation assets
hongmongkhoinguyen animation validate

# Clear animation cache
hongmongkhoinguyen animation clear-cache

# Show animation SDK version
hongmongkhoinguyen animation version
```

### Animation SDK Architecture

The Animation SDK provides a comprehensive animation system with the following components:

- **Animation Core**: Animation, AnimationClip, AnimationClipLibrary
- **Animator System**: Animator, AnimatorController, AnimatorState, AnimatorTransition, AnimatorParameter
- **Animation Layers**: AnimationLayer, AvatarMask for layered animation blending
- **Animation Graph**: AnimationGraph, AnimationNode, BlendTree, BlendNode for complex animation blending
- **State Machine**: AnimationStateMachine, AnimationStateMachineBuilder for state-based animation control
- **Animation Events**: AnimationEvent, AnimationCurve, AnimationTrack, AnimationChannel for animation data
- **Skeleton System**: Skeleton, Bone, BoneHierarchy, Avatar for skeletal animation
- **IK Solvers**: IKSolver, FABRIK, CCD, TwoBoneIK for inverse kinematics
- **Root Motion**: RootMotion, MotionExtractor for character movement from animation
- **Retargeting**: AnimationRetarget for adapting animations between different skeletons
- **Compression**: AnimationCompression for optimizing animation data
- **Streaming**: AnimationStreaming for background loading and memory management
- **Animation Mixer**: AnimationMixer, AnimationPose, PoseCache for pose blending
- **Player & Recorder**: AnimationPlayer, AnimationRecorder for playback and recording
- **Import/Export**: AnimationImporter, AnimationExporter, AnimationLoader, AnimationSerializer for file operations
- **Management**: AnimationFactory, AnimationRegistry, AnimationManager, AnimationContext, AnimationValidator, AnimationLogger

### Animation SDK API

```typescript
import { AnimationSDK, AnimationManager, AnimationFactory } from "./animation/index.js";

// Initialize the SDK
const sdk = AnimationSDK.getInstance();
sdk.initialize();

// Create an animation clip
const clip = AnimationFactory.createAnimationClip("walk_id", "Walk", 1.5);

// Create a skeleton
const skeleton = AnimationFactory.createSkeleton("Humanoid");

// Get the animation manager
const manager = AnimationManager.getInstance();

// Load an animation
await manager.loadAnimation("path/to/animation.fbx");

// Get statistics
const stats = manager.getStatistics();
console.log(`Clips: ${stats.clipCount}`);

// Shutdown
sdk.shutdown();
```

## Audio Engine SDK

HongMongKhoiNguyen CLI includes a comprehensive Audio Engine SDK for managing audio playback, spatial audio, effects, voice chat, streaming, and more.

### Commands

```bash
# Start the audio engine
hongmongkhoinguyen audio start

# Stop the audio engine
hongmongkhoinguyen audio stop

# Pause audio playback
hongmongkhoinguyen audio pause

# Resume audio playback
hongmongkhoinguyen audio resume

# List all audio clips
hongmongkhoinguyen audio list

# Show audio engine information
hongmongkhoinguyen audio info

# Show audio statistics
hongmongkhoinguyen audio stats

# Validate audio assets
hongmongkhoinguyen audio validate

# Play an audio clip
hongmongkhoinguyen audio play --clip <clipId> --source <sourceId>

# Show mixer information
hongmongkhoinguyen audio mixer

# List audio effects
hongmongkhoinguyen audio effects

# Show audio cache information
hongmongkhoinguyen audio cache

# List audio devices
hongmongkhoinguyen audio devices

# Show audio backend information
hongmongkhoinguyen audio backend

# Show audio SDK version
hongmongkhoinguyen audio version
```

### Audio SDK Architecture

The Audio SDK provides a comprehensive audio system with the following components:

- **Audio Core**: Audio, AudioType, AudioFormat, AudioState enums and Audio class
- **Audio Clips**: AudioClip with loading, streaming, compression support
- **Audio Sources**: AudioSource with playback control, spatial properties, volume, pitch, loop, priority, mute, doppler, cone angles
- **Audio Listeners**: AudioListener with position, orientation, velocity, enable state, priority
- **Audio Management**: AudioManager (singleton), AudioRegistry, AudioFactory
- **Audio Mixer**: AudioMixer, AudioBus with volume control, mute, solo, effects, sends, snapshots
- **DSP Effects**: AudioEffect, AudioDSP, AudioFilter with Reverb, Echo, Chorus, Distortion, LowPass, HighPass
- **Spatial Audio**: SpatialAudio with distance attenuation, doppler, panning, HRTFProcessor, OcclusionProcessor
- **Voice System**: VoiceManager, VoiceChannel, VoiceRecorder with noise gate and suppression
- **Streaming Audio**: StreamingAudio, StreamingBuffer, AudioCache for background streaming
- **Import/Export**: AudioImporter, AudioExporter, AudioLoader, AudioSerializer for file operations
- **Backend & Device**: AudioDevice, AudioBackend with device enumeration and management
- **Utilities**: AudioSettings, AudioStatistics, AudioProfiler, AudioContext, AudioValidator, AudioLogger

### Audio SDK API

```typescript
import { AudioSDK, AudioManager, AudioFactory, AudioClip, AudioSource, AudioListener } from "./audio/index.js";

// Initialize the SDK
const sdk = AudioSDK.getInstance();
await sdk.initialize();

// Create an audio clip
const clip = AudioFactory.createAudioClip("music_id", "Background Music", "music" as any, "mp3" as any, 120.5, 44100, 2);

// Create an audio source
const source = AudioFactory.createAudioSource("source_id");
source.setClip(clip);
source.play();

// Create an audio listener
const listener = AudioFactory.createAudioListener("main", "main" as any);

// Get the audio manager
const manager = AudioManager.getInstance();

// Set master volume
manager.setMasterVolume(0.8);

// Get statistics
const stats = manager.getStatistics();
console.log(`Sources: ${stats.getSourceCount()}`);

// Shutdown
await sdk.shutdown();
```

### Audio Types

The Audio SDK supports the following audio types:

- **Music** - Background music and ambient tracks
- **SFX** - Sound effects for gameplay actions
- **Voice** - Voice dialogue and speech
- **Ambient** - Environmental audio
- **UI** - User interface sounds
- **Dialogue** - Character dialogue
- **Cutscene** - Cinematic audio
- **Streaming** - Streamed audio content
- **Custom** - Custom audio types

### Audio Formats

Supported audio formats include:

- **WAV** - Uncompressed PCM audio
- **MP3** - Compressed audio format
- **OGG** - Open-source compressed format
- **FLAC** - Lossless compression
- **AAC** - Advanced Audio Coding
- **PCM** - Raw PCM data
- **Streaming** - Streamed audio
- **Compressed** - Compressed audio data

### Spatial Audio Features

The SpatialAudio class provides:

- 3D position-based audio
- Distance attenuation (linear, inverse, exponential models)
- Doppler effect calculation
- Stereo panning
- HRTF (Head-Related Transfer Function) processing
- Occlusion detection and processing

### Voice Chat Features

The Voice system includes:

- Voice channel management
- Voice recording with noise gate
- Noise suppression
- Voice streaming and playback
- Multi-user voice channels

### Audio Mixer Features

The AudioMixer provides:

- Master volume control
- Bus-based audio routing
- Volume, mute, and solo per bus
- Effect chain per bus
- Send routing between buses
- Snapshot management for preset configurations

## Configuration System

HongMongKhoiNguyen CLI includes a centralized Configuration System for managing all engine configuration.

### Commands

```bash
# List all configuration values
hongmongkhoinguyen config list [--scope <scope>]

# Get a configuration value
hongmongkhoinguyen config get <key> [--scope <scope>]

# Set a configuration value
hongmongkhoinguyen config set <key> <value> [--scope <scope>]

# Validate configuration
hongmongkhoinguyen config validate [--scope <scope>]

# Reload configuration from files
hongmongkhoinguyen config reload <scope>
```

### Configuration Files

- **hongmeng.config.json** - Main configuration file
- **.env** - Environment variables
- **.env.local** - Local environment overrides
- **.env.production** - Production environment
- **.env.development** - Development environment
- **.env.testing** - Testing environment
- **.env.staging** - Staging environment

### Configuration Scopes

- **application** - Application-wide configuration
- **workspace** - Workspace-specific configuration
- **project** - Project-specific configuration
- **runtime** - Runtime configuration
- **plugin** - Plugin configuration
- **framework** - Framework configuration

### Environments

- **development** - Development environment
- **testing** - Testing environment
- **staging** - Staging environment
- **production** - Production environment

### Configuration API

```typescript
// Load configuration
configManager.load({ scope, environment?, root? })

// Reload configuration
configManager.reload(scope)

// Save configuration
configManager.save(scope, filePath)

// Get configuration value
configManager.get(key, scope?)

// Set configuration value
configManager.set(key, value, scope)

// Check if key exists
configManager.has(key, scope?)

// Remove configuration value
configManager.remove(key, scope)

// Validate configuration
configManager.validate(scope, schema)

// Merge configurations
configManager.merge(sourceScope, targetScope)
```

### Configuration Schema

Define validation schemas for configuration:

```typescript
const schema: ConfigurationSchema = {
  port: {
    type: "number",
    required: true,
    default: 3000
  },
  environment: {
    type: "string",
    enum: ["development", "production"],
    required: true
  },
  email: {
    type: "string",
    pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },
  apiKey: {
    type: "string",
    validator: (value) => value && value.length > 10
  }
};
```

### Example Usage

```typescript
import { ConfigurationManager } from "@hongmongkhoinguyen/config";

// Get the singleton manager
const configManager = ConfigurationManager.getInstance();

// Load configuration
configManager.load({
  scope: "workspace",
  environment: "development",
  root: process.cwd()
});

// Get configuration values
const port = configManager.get("port", "workspace");
const environment = configManager.get("environment", "workspace");

// Set configuration values
configManager.set("port", 8080, "workspace");

// Validate configuration
const schema = {
  port: { type: "number", required: true }
};
const result = configManager.validate("workspace", schema);
```

### Plugin Support

Third-party plugins can register their own configuration:

```typescript
// Plugin registers its configuration schema
const pluginSchema: ConfigurationSchema = {
  pluginSetting: { type: "string", required: true }
};
configManager.validate("plugin", pluginSchema);

// Plugin reads its configuration
const setting = configManager.get("pluginSetting", "plugin");
```

### Design Patterns

- **Provider Pattern** - Configuration providers for different sources
- **Registry Pattern** - ConfigurationRegistry for configuration management
- **Strategy Pattern** - Different loading strategies for JSON and ENV files
- **Factory Pattern** - ConfigurationFactory for creating configurations

## Package Manager

HongMongKhoiNguyen CLI includes a custom Package Manager for installing frameworks, plugins, modules, SDKs, templates, and third-party packages without depending on npm or pnpm.

### Commands

```bash
# Install a package
hongmongkhoinguyen package install <package> [--version <version>]

# Remove a package
hongmongkhoinguyen package remove <package>

# Update a package
hongmongkhoinguyen package update <package>

# List installed packages
hongmongkhoinguyen package list

# Search for packages
hongmongkhoinguyen package search <keyword>

# Publish a package
hongmongkhoinguyen package publish [--manifest <path>] [--tarball <path>]

# Clean package cache
hongmongkhoinguyen package cache clean

# Show package information
hongmongkhoinguyen package info <package>

# Validate package manifest
hongmongkhoinguyen package validate [--manifest <path>]
```

### Package Types

- **framework** - Framework packages
- **plugin** - Plugin packages
- **module** - Module packages
- **template** - Template packages
- **sdk** - SDK packages
- **asset** - Asset packages
- **tool** - Tool packages
- **runtime** - Runtime packages
- **library** - Library packages

### Package Manifest (hmk-package.json)

```json
{
  "name": "@hmk/mmorpg",
  "version": "1.0.0",
  "description": "MMORPG Framework",
  "type": "framework",
  "author": "HongMongKhoiNguyen",
  "license": "Commercial",
  "dependencies": {
    "@hmk/runtime": "1.0.0"
  },
  "devDependencies": {},
  "peerDependencies": {},
  "optionalDependencies": {}
}
```

### Package Lock (hmk-lock.json)

```json
{
  "lockfileVersion": 1,
  "packages": {
    "@hmk/mmorpg": {
      "name": "@hmk/mmorpg",
      "version": "1.0.0",
      "resolved": "https://registry.hmk.com/@hmk/mmorpg-1.0.0.tgz",
      "dependencies": {
        "@hmk/runtime": "1.0.0"
      }
    }
  }
}
```

### Version Management

Semantic Versioning (SemVer) is supported:
- **major** - Breaking changes
- **minor** - New features
- **patch** - Bug fixes

Version ranges:
- `^1.2.3` - Compatible with >=1.2.3 <2.0.0
- `~1.2.3` - Compatible with >=1.2.3 <1.3.0
- `>=1.2.3` - Greater than or equal to
- `<=1.2.3` - Less than or equal to
- `>1.2.3` - Greater than
- `<1.2.3` - Less than
- `1.2.3` - Exact version

### Dependency Resolution

The package manager automatically:
- Resolves dependency trees
- Detects circular dependencies
- Detects missing packages
- Validates version compatibility

### Cache

Packages are cached in `.cache/packages/` to speed up installations and reduce network requests.

### Example Usage

```typescript
import { PackageManager } from "@hongmongkhoinguyen/package";

// Get the singleton manager
const packageManager = PackageManager.getInstance();

// Install a package
await packageManager.install("@hmk/mmorpg", "1.0.0");

// List installed packages
const packages = packageManager.list();

// Search for packages
const results = packageManager.search("mmorpg");

// Update a package
await packageManager.update("@hmk/mmorpg");

// Remove a package
await packageManager.remove("@hmk/mmorpg");

// Get package information
const info = packageManager.info("@hmk/mmorpg");
```

### Plugin Support

Third-party plugins can publish their own packages to the HongMongKhoiNguyen registry:

```bash
# Publish a plugin
hongmongkhoinguyen package publish \
  --manifest hmk-package.json \
  --tarball my-plugin-1.0.0.tgz
```

### Design Patterns

- **Repository Pattern** - PackageRepository for package sources
- **Registry Pattern** - PackageRegistry for package management
- **Factory Pattern** - PackageFactory for creating packages
- **Builder Pattern** - PackageBuilder for package configuration
- **Strategy Pattern** - Different download strategies for repositories

## Plugin SDK

HongMongKhoiNguyen CLI includes a comprehensive Plugin SDK for third-party developers to extend the engine without modifying the core codebase.

### Commands

```bash
# Create a new plugin
hongmongkhoinguyen plugin create <name> [--author <author>] [--description <description>]

# Install a plugin
hongmongkhoinguyen plugin install <plugin> [--version <version>]

# Uninstall a plugin
hongmongkhoinguyen plugin uninstall <plugin>

# Enable a plugin
hongmongkhoinguyen plugin enable <plugin>

# Disable a plugin
hongmongkhoinguyen plugin disable <plugin>

# List all plugins
hongmongkhoinguyen plugin list

# Show plugin information
hongmongkhoinguyen plugin info <plugin>

# Validate plugin manifest
hongmongkhoinguyen plugin validate [--manifest <path>]
```

### Plugin Manifest (hmk-plugin.json)

```json
{
  "name": "@company/chat-plugin",
  "version": "1.0.0",
  "displayName": "Chat Plugin",
  "description": "Realtime Chat",
  "author": "Company",
  "engine": ">=1.0.0",
  "permissions": [
    "filesystem",
    "workspace",
    "runtime",
    "events"
  ],
  "main": "dist/index.js"
}
```

### Plugin Permissions

- **filesystem** - File system access
- **network** - Network access
- **workspace** - Workspace operations
- **runtime** - Runtime operations
- **event** - Event system access
- **configuration** - Configuration access
- **package** - Package management
- **storage** - Storage access

### Plugin Lifecycle

1. **Load** - Plugin manifest is loaded and validated
2. **Validate** - Plugin permissions and dependencies are validated
3. **Resolve** - Plugin dependencies are resolved
4. **Activate** - Plugin is activated and API is called
5. **Running** - Plugin is running and active
6. **Deactivate** - Plugin is deactivated
7. **Unload** - Plugin is unloaded from memory

### Plugin API

```typescript
interface PluginAPI {
  activate(context: PluginContext): Promise<void>;
  deactivate(context: PluginContext): Promise<void>;
  dispose(): Promise<void>;
}
```

### Plugin Context

The plugin context provides access to engine services:

```typescript
interface PluginContext {
  workspace: WorkspaceManager;
  runtime: RuntimeManager;
  configuration: ConfigurationManager;
  events: EventManager;
  container: Container;
  packageManager: PackageManager;
  logger: PluginLogger;
  plugin: Plugin;
}
```

### Plugin SDK

Plugins can extend the engine by:

- **Registering Commands** - Add custom CLI commands
- **Registering Events** - Listen to engine events
- **Registering Services** - Provide custom services
- **Registering Templates** - Add project templates
- **Registering Frameworks** - Add framework support
- **Registering Generators** - Add code generators

### Example Plugin

```typescript
import { PluginAPI, PluginContext } from "@hongmongkhoinguyen/plugin-sdk";

export default class ChatPlugin implements PluginAPI {
  async activate(context: PluginContext): Promise<void> {
    context.logger.info("Chat Plugin activated");

    // Register a custom command
    context.sdk.registerCommand({
      name: "chat",
      description: "Start chat server",
      handler: async (args) => {
        context.logger.info("Starting chat server...");
      }
    });

    // Listen to events
    context.events.on("workspace.created", (event) => {
      context.logger.info("Workspace created:", event.data);
    });
  }

  async deactivate(context: PluginContext): Promise<void> {
    context.logger.info("Chat Plugin deactivated");
  }

  async dispose(): Promise<void> {
    // Cleanup resources
  }
}
```

### Plugin Events

- **plugin.loading** - Plugin is being loaded
- **plugin.loaded** - Plugin has been loaded
- **plugin.activated** - Plugin has been activated
- **plugin.deactivated** - Plugin has been deactivated
- **plugin.unloaded** - Plugin has been unloaded
- **plugin.error** - Plugin error occurred

### Design Patterns

- **Factory Pattern** - PluginFactory for creating plugins
- **Strategy Pattern** - Different plugin loading strategies
- **Registry Pattern** - PluginRegistry for plugin management
- **Dependency Injection** - PluginContext for service injection
- **Observer Pattern** - Plugin event system

## Asset System

HongMongKhoiNguyen CLI includes a comprehensive Asset System for managing digital assets across Game, MMORPG, Mobile App, Desktop App, Web, VR, AR, MR, XR, Education, Business, Creator Studio, Digital Twin, AI, Universe, and Metaverse applications.

### Commands

```bash
# Import an asset
hongmongkhoinguyen asset import <filepath> [--type <type>] [--author <author>]

# Export an asset
hongmongkhoinguyen asset export <uuid> <outputPath> [--format <format>]

# Create an asset bundle
hongmongkhoinguyen asset bundle <name> <outputPath> [uuids...]

# Load an asset bundle
hongmongkhoinguyen asset unbundle <bundlePath>

# Validate an asset
hongmongkhoinguyen asset validate <uuid>

# List all assets
hongmongkhoinguyen asset list

# Show asset information
hongmongkhoinguyen asset info <uuid>

# Remove an asset
hongmongkhoinguyen asset remove <uuid>

# Clean asset cache
hongmongkhoinguyen asset cache clean
```

### Asset Types

- **image** - Image assets (PNG, JPG, GIF, SVG, etc.)
- **texture** - Texture assets (DDS, KTX, PVR, ASTC, etc.)
- **sprite** - Sprite assets
- **material** - Material assets
- **mesh** - Mesh assets
- **model** - 3D Model assets (FBX, OBJ, GLTF, USD, etc.)
- **animation** - Animation assets
- **skeleton** - Skeleton assets
- **shader** - Shader assets
- **audio** - Audio assets (WAV, MP3, OGG, FLAC, etc.)
- **music** - Music assets
- **voice** - Voice assets
- **video** - Video assets (MP4, WEBM, MOV, AVI, etc.)
- **subtitle** - Subtitle assets (SRT, VTT, ASS, etc.)
- **scene** - Scene assets
- **prefab** - Prefab assets
- **world** - World assets
- **terrain** - Terrain assets
- **map** - Map assets
- **ui** - UI assets
- **widget** - Widget assets
- **script** - Script assets
- **font** - Font assets (TTF, OTF, WOFF, WOFF2, etc.)
- **localization** - Localization assets
- **document** - Document assets (PDF, DOCX, TXT, etc.)
- **spreadsheet** - Spreadsheet assets (XLSX, CSV, etc.)
- **presentation** - Presentation assets (PPTX, etc.)
- **pdf** - PDF assets
- **dataset** - Dataset assets
- **aimodel** - AI Model assets
- **prompt** - Prompt assets
- **workflow** - Workflow assets
- **avatar** - Avatar assets
- **nft** - NFT assets
- **land** - Land assets
- **package** - Package assets
- **plugin** - Plugin assets
- **template** - Template assets
- **framework** - Framework assets
- **custom** - Custom asset types

### Asset Database

Assets are managed by UUID, not filename. Each asset includes:

- **uuid** - Unique identifier
- **name** - Asset name
- **displayName** - Display name
- **version** - Asset version
- **type** - Asset type
- **author** - Asset author
- **description** - Asset description
- **tags** - Asset tags
- **license** - Asset license
- **checksum** - MD5 checksum
- **hash** - SHA256 hash
- **size** - Asset size in bytes
- **mimeType** - MIME type
- **createdAt** - Creation timestamp
- **updatedAt** - Update timestamp
- **dependencies** - Asset dependencies
- **metadata** - Asset metadata
- **location** - Asset location

### Dependency Graph

The Asset System maintains a dependency graph to track relationships between assets:

```
Scene
  ↓
Prefab
  ↓
Model
  ↓
Material
  ↓
Texture
```

The system automatically:
- Resolves dependency trees
- Detects circular dependencies
- Detects missing dependencies
- Validates version compatibility

### Import Pipeline

Assets go through a configurable import pipeline:

1. **Import** - Load asset from file
2. **Validate** - Validate asset structure
3. **Convert** - Convert to engine format
4. **Optimize** - Optimize asset
5. **Compress** - Compress asset
6. **Serialize** - Serialize to engine format
7. **Bundle** - Bundle with dependencies
8. **Cache** - Cache for fast access

Plugins can insert custom pipeline steps.

### Asset Bundles

Assets can be bundled together for distribution:

- **education.bundle** - Education assets
- **mmorpg.bundle** - MMORPG assets
- **business.bundle** - Business assets
- **vr.bundle** - VR assets
- **creator.bundle** - Creator Studio assets

Each bundle has its own manifest.

### Asset Cache

Assets are cached in `.cache/assets/` for fast access:

- **add()** - Add to cache
- **remove()** - Remove from cache
- **clear()** - Clear all cache
- **exists()** - Check if cached
- **load()** - Load from cache
- **save()** - Save to cache

### Asset Events

- **asset.importing** - Asset is being imported
- **asset.imported** - Asset has been imported
- **asset.updated** - Asset has been updated
- **asset.deleted** - Asset has been deleted
- **asset.bundle.created** - Bundle has been created
- **asset.bundle.loaded** - Bundle has been loaded
- **asset.cache.hit** - Cache hit
- **asset.cache.miss** - Cache miss

### Plugin API

Plugins can extend the Asset System by:

- **registerImporter()** - Register custom asset importer
- **registerExporter()** - Register custom asset exporter
- **registerAssetType()** - Register custom asset type
- **registerBundleFormat()** - Register custom bundle format
- **registerPipeline()** - Register custom pipeline step

### Example Usage

```typescript
import { AssetManager } from "@hongmongkhoinguyen/assets";

// Get the singleton manager
const assetManager = AssetManager.getInstance();

// Import an asset
const asset = await assetManager.import("/path/to/image.png", {
  type: "image",
  author: "My Company",
  tags: ["ui", "icon"]
});

// List all assets
const assets = assetManager.list();

// Get asset information
const info = assetManager.info(asset.uuid);

// Create a bundle
await assetManager.createBundle("ui-bundle", [asset.uuid], "/output/bundle");

// Load a bundle
await assetManager.loadBundle("/output/bundle");

// Clean cache
assetManager.cleanCache();
```

### Design Patterns

- **Factory Pattern** - AssetFactory for creating assets
- **Strategy Pattern** - Different import/export strategies
- **Registry Pattern** - AssetRegistry for asset management
- **Observer Pattern** - Asset event system
- **Pipeline Pattern** - Configurable import/export pipeline

## Framework System

HongMongKhoiNguyen CLI includes a comprehensive Framework System that allows the engine to support any type of application framework. Frameworks sit above plugins and define the structure of products.

### Architecture

```
Package
  ↓
Plugin
  ↓
Framework
  ↓
Project
  ↓
Runtime
```

### Commands

```bash
# Create a new framework
hongmongkhoinguyen framework create <name> <type> [--output <outputPath>]

# Install a framework
hongmongkhoinguyen framework install <frameworkId> [--project <projectRoot>]

# Uninstall a framework
hongmongkhoinguyen framework uninstall <frameworkId> [--project <projectRoot>]

# Enable a framework
hongmongkhoinguyen framework enable <frameworkId>

# Disable a framework
hongmongkhoinguyen framework disable <frameworkId>

# List all frameworks
hongmongkhoinguyen framework list

# Show framework information
hongmongkhoinguyen framework info <frameworkId>

# Validate a framework
hongmongkhoinguyen framework validate <frameworkId>
```

### Framework Types

- **game** - General game framework
- **mmorpg** - Massively Multiplayer Online Role-Playing Game
- **fps** - First-Person Shooter
- **moba** - Multiplayer Online Battle Arena
- **sandbox** - Sandbox game
- **survival** - Survival game
- **education** - Education and learning applications
- **ecommerce** - E-commerce applications
- **ai** - AI and machine learning applications
- **social** - Social networking applications
- **business** - Business applications
- **streaming** - Streaming applications
- **vr** - Virtual Reality applications
- **ar** - Augmented Reality applications
- **xr** - Mixed Reality applications
- **digitaltwin** - Digital Twin applications
- **metaverse** - Metaverse applications
- **simulator** - Simulator applications
- **mobile** - Mobile applications
- **desktop** - Desktop applications
- **web** - Web applications
- **custom** - Custom framework types

### Framework Manifest

Each framework has a `hmk-framework.json` manifest:

```json
{
  "name": "@hmk/mmorpg",
  "displayName": "MMORPG Framework",
  "version": "1.0.0",
  "engine": ">=1.0.0",
  "type": "mmorpg",
  "author": "HongMongKhoiNguyen",
  "entry": "dist/index.js",
  "dependencies": {},
  "permissions": [
    "runtime",
    "workspace",
    "event",
    "configuration"
  ]
}
```

### Framework Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Installed
  ↓
Initialized
  ↓
Running
  ↓
Stopped
  ↓
Disposed
```

### Framework Permissions

Frameworks can request permissions:

- **runtime** - Runtime access
- **workspace** - Workspace access
- **event** - Event bus access
- **configuration** - Configuration access
- **package** - Package management access
- **plugin** - Plugin management access
- **asset** - Asset management access

### Framework Context

The framework context injects:

- **Runtime** - Runtime manager
- **Workspace** - Workspace manager
- **Container** - DI container
- **Configuration** - Configuration manager
- **EventBus** - Event manager
- **PackageManager** - Package manager
- **PluginManager** - Plugin manager
- **Logger** - Framework logger

### Framework SDK

Frameworks can register:

- **Commands** - Custom CLI commands
- **Templates** - Project templates
- **Modules** - Framework modules
- **Generators** - Code generators
- **Pipelines** - Build pipelines
- **Assets** - Asset types
- **Services** - Custom services
- **Packages** - Package dependencies
- **Plugins** - Plugin dependencies

### Example Frameworks

- **MMORPGFramework** - Massively Multiplayer Online Role-Playing Game framework
- **FPSFramework** - First-Person Shooter framework
- **EducationFramework** - Education and learning framework
- **BusinessFramework** - Business application framework
- **MetaverseFramework** - Metaverse and virtual world framework

### Example Usage

```typescript
import { FrameworkManager } from "@hongmongkhoinguyen/framework";

// Get the singleton manager
const frameworkManager = FrameworkManager.getInstance();

// Create a framework
await frameworkManager.create("my-framework", "game", "/output/path");

// Install a framework
await frameworkManager.install("@hmk/mmorpg", "/project/root");

// Enable a framework
frameworkManager.enable("@hmk/mmorpg");

// List all frameworks
const frameworks = frameworkManager.list();

// Get framework information
const info = frameworkManager.info("@hmk/mmorpg");

// Validate a framework
const valid = await frameworkManager.validate("@hmk/mmorpg");
```

### Design Patterns

- **Factory Pattern** - FrameworkFactory for creating frameworks
- **Strategy Pattern** - Different framework loading strategies
- **Registry Pattern** - FrameworkRegistry for framework management
- **Builder Pattern** - FrameworkTemplate for generating frameworks
- **Template Method Pattern** - Framework lifecycle methods
- **Dependency Injection** - FrameworkContext for service injection
- **Observer Pattern** - Framework event system

## Project System

HongMongKhoiNguyen CLI includes a comprehensive Project System for managing project lifecycle, building, and validation. Projects sit above frameworks and represent actual applications built using the engine.

### Architecture

```
Package
  ↓
Plugin
  ↓
Framework
  ↓
Project
  ↓
Runtime
```

### Commands

```bash
# Create a new project
hongmongkhoinguyen project create <name> [--framework <framework>] [--output <outputPath>]

# Open a project
hongmongkhoinguyen project open <projectId>

# Close a project
hongmongkhoinguyen project close <projectId>

# List all projects
hongmongkhoinguyen project list

# Show project information
hongmongkhoinguyen project info <projectId>

# Validate a project
hongmongkhoinguyen project validate <projectId>

# Build a project
hongmongkhoinguyen project build <projectId>

# Clean a project
hongmongkhoinguyen project clean <projectId>

# Run diagnostics on a project
hongmongkhoinguyen project doctor <projectId>

# Remove a project
hongmongkhoinguyen project remove <projectId>
```

### Project Manifest

Each project has a `hmk-project.json` manifest:

```json
{
  "name": "MyMMO",
  "displayName": "My MMORPG",
  "version": "1.0.0",
  "framework": "mmorpg",
  "engine": ">=1.0.0",
  "workspace": "default",
  "runtime": "runtime",
  "plugins": [],
  "packages": [],
  "modules": [],
  "assets": "assets",
  "build": "build"
}
```

### Project Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Opened
  ↓
Running
  ↓
Building
  ↓
Built
  ↓
Closed
  ↓
Disposed
```

### Project Types

- **game** - Game projects
- **application** - Application projects
- **education** - Education projects
- **business** - Business projects
- **simulation** - Simulation projects
- **metaverse** - Metaverse projects
- **digitaltwin** - Digital Twin projects
- **vr** - Virtual Reality projects
- **ar** - Augmented Reality projects
- **xr** - Mixed Reality projects
- **mobile** - Mobile projects
- **desktop** - Desktop projects
- **web** - Web projects
- **service** - Service projects
- **custom** - Custom project types

### Project Structure

When creating a project, the engine generates:

```
MyGame/
├── hmk-project.json
├── assets/
│   ├── audio/
│   ├── video/
│   ├── textures/
│   ├── materials/
│   ├── meshes/
│   ├── animations/
│   ├── worlds/
│   ├── scenes/
│   └── levels/
├── scripts/
├── configs/
├── runtime/
├── plugins/
├── packages/
├── modules/
├── tests/
├── docs/
├── build/
├── dist/
├── temp/
└── logs/
```

### Project Context

The project context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **FrameworkManager** - Framework management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **Logger** - Project logger

### Project Events

- **project.created** - Project created
- **project.loaded** - Project loaded
- **project.opened** - Project opened
- **project.closed** - Project closed
- **project.build.started** - Build started
- **project.build.finished** - Build finished
- **project.cleaned** - Project cleaned
- **project.removed** - Project removed
- **project.error** - Project error

### Example Usage

```typescript
import { ProjectManager } from "@hongmongkhoinguyen/project";

// Get the singleton manager
const projectManager = ProjectManager.getInstance();

// Create a project
projectManager.create("MyGame", "mmorpg", "/output/path");

// Load a project
await projectManager.load("MyGame");

// Validate a project
const valid = await projectManager.validate("MyGame");

// Open a project
await projectManager.open("MyGame");

// Build a project
await projectManager.build("MyGame");

// Clean a project
await projectManager.clean("MyGame");

// Close a project
await projectManager.close("MyGame");

// Remove a project
await projectManager.remove("MyGame");
```

### Design Patterns

- **Factory Pattern** - ProjectFactory for creating projects
- **Builder Pattern** - ProjectBuilder for building projects
- **Registry Pattern** - ProjectRegistry for project management
- **Template Method Pattern** - Project lifecycle methods
- **Dependency Injection** - ProjectContext for service injection
- **Observer Pattern** - Project event system

## Template System

HongMongKhoiNguyen CLI includes a Template System for generating complete projects from predefined templates. Templates sit between Frameworks and Projects, providing a way to scaffold new projects quickly.

### Architecture

```
Package
  ↓
Plugin
  ↓
Framework
  ↓
Template
  ↓
Project
  ↓
Runtime
```

### Commands

```bash
# Create a new template
hongmongkhoinguyen template create <name> [--type <type>] [--output <outputPath>]

# Install a template
hongmongkhoinguyen template install <template>

# Uninstall a template
hongmongkhoinguyen template uninstall <template>

# Enable a template
hongmongkhoinguyen template enable <template>

# Disable a template
hongmongkhoinguyen template disable <template>

# List all templates
hongmongkhoinguyen template list

# Show template information
hongmongkhoinguyen template info <template>

# Validate a template
hongmongkhoinguyen template validate <template>

# Generate a project from a template
hongmongkhoinguyen template generate <template> <project> [--output <outputPath>]
```

### Template Manifest

Each template has a `hmk-template.json` manifest:

```json
{
  "name": "@hmk/mmorpg-template",
  "displayName": "MMORPG Starter",
  "version": "1.0.0",
  "type": "mmorpg",
  "framework": "mmorpg",
  "engine": ">=1.0.0",
  "author": "HongMongKhoiNguyen",
  "description": "MMORPG starter template",
  "permissions": [
    "runtime",
    "workspace",
    "configuration",
    "package"
  ]
}
```

### Template Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Installed
  ↓
Enabled
  ↓
Generating
  ↓
Generated
  ↓
Disabled
  ↓
Disposed
```

### Template Types

- **game** - Game templates
- **mmorpg** - MMORPG templates
- **fps** - First-person shooter templates
- **moba** - MOBA templates
- **sandbox** - Sandbox templates
- **survival** - Survival templates
- **education** - Education templates
- **business** - Business templates
- **social** - Social templates
- **ecommerce** - E-commerce templates
- **streaming** - Streaming templates
- **vr** - Virtual Reality templates
- **ar** - Augmented Reality templates
- **mr** - Mixed Reality templates
- **xr** - Extended Reality templates
- **digitaltwin** - Digital Twin templates
- **metaverse** - Metaverse templates
- **simulator** - Simulator templates
- **aiagent** - AI Agent templates
- **mobile** - Mobile templates
- **desktop** - Desktop templates
- **web** - Web templates
- **service** - Service templates
- **library** - Library templates
- **blank** - Blank templates
- **custom** - Custom templates

### Built-in Templates

- **BlankTemplate** - Minimal blank template
- **MMORPGTemplate** - MMORPG starter template
- **FPSTemplate** - First-person shooter template
- **RPGTemplate** - Role-playing game template
- **MOBATemplate** - MOBA template
- **SandboxTemplate** - Sandbox template
- **SurvivalTemplate** - Survival game template
- **MetaverseTemplate** - Metaverse template
- **EducationTemplate** - Education template
- **BusinessTemplate** - Business template
- **SocialTemplate** - Social template

### Project Structure

When generating a project from a template, the engine creates:

```
MyGame/
├── hmk-project.json
├── assets/
│   ├── audio/
│   ├── video/
│   ├── textures/
│   ├── materials/
│   ├── meshes/
│   ├── animations/
│   ├── worlds/
│   ├── scenes/
│   └── levels/
├── configs/
├── runtime/
├── scripts/
├── modules/
├── plugins/
├── packages/
├── worlds/
├── levels/
├── ui/
├── audio/
├── video/
├── textures/
├── meshes/
├── animations/
├── tests/
├── docs/
├── build/
├── dist/
├── temp/
└── logs/
```

### Template Context

The template context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **ProjectManager** - Project management
- **FrameworkManager** - Framework management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **Logger** - Template logger

### Template Events

- **template.created** - Template created
- **template.loaded** - Template loaded
- **template.installed** - Template installed
- **template.enabled** - Template enabled
- **template.disabled** - Template disabled
- **template.generating** - Project generation started
- **template.generated** - Project generated
- **template.removed** - Template removed
- **template.error** - Template error

### Template SDK

Templates can register:

- **Commands** - Custom CLI commands
- **Modules** - Template modules
- **Generators** - Code generators
- **Assets** - Template assets
- **Pipelines** - Build pipelines
- **Packages** - Template packages
- **Plugins** - Template plugins
- **Frameworks** - Template frameworks
- **Services** - Template services
- **Configurations** - Template configurations

### Example Usage

```typescript
import { TemplateManager } from "@hongmongkhoinguyen/template";

// Get the singleton manager
const templateManager = await TemplateManager.getInstance();

// Create a template
templateManager.create("MyTemplate", "game", "/output/path");

// Install a template
await templateManager.install("mmorpg");

// Enable a template
templateManager.enable("mmorpg");

// Generate a project from a template
await templateManager.generate("mmorpg", "MyGame", "/output/path");

// Disable a template
templateManager.disable("mmorpg");

// Uninstall a template
await templateManager.uninstall("mmorpg");
```

### Design Patterns

- **Factory Pattern** - TemplateFactory for creating templates
- **Builder Pattern** - TemplateBuilder for building templates
- **Registry Pattern** - TemplateRegistry for template management
- **Template Method Pattern** - Template lifecycle methods
- **Dependency Injection** - TemplateContext for service injection
- **Observer Pattern** - Template event system

## Asset System

HongMongKhoiNguyen CLI includes a comprehensive Asset System for managing all engine resources. The Asset SDK serves as the foundation for Editor, Project, Template, Framework, Marketplace, Build Pipeline, Runtime, and Universe Creator.

### Commands

```bash
# Import an asset
hongmongkhoinguyen asset import <file> [--output <outputPath>]

# Export an asset
hongmongkhoinguyen asset export <asset> <outputPath>

# Build all assets
hongmongkhoinguyen asset build

# Clean build artifacts
hongmongkhoinguyen asset clean

# List all assets
hongmongkhoinguyen asset list

# Show asset information
hongmongkhoinguyen asset info <asset>

# Validate an asset
hongmongkhoinguyen asset validate <asset>

# Create an asset bundle
hongmongkhoinguyen asset bundle <bundleName> [--output <outputPath>]

# Clean asset cache
hongmongkhoinguyen asset cache clean

# Rebuild asset database
hongmongkhoinguyen asset database rebuild
```

### Asset Manifest

Each asset has a `hmk-asset.json` manifest:

```json
{
  "id": "grass01",
  "name": "Grass",
  "type": "texture",
  "version": "1.0.0",
  "author": "HongMongKhoiNguyen",
  "source": "Assets/Textures/grass.png",
  "output": "Library/Textures",
  "compression": "default",
  "platform": "all"
}
```

### Asset Types

- **texture** - Texture assets
- **image** - Image assets
- **material** - Material assets
- **shader** - Shader assets
- **mesh** - Mesh assets
- **model** - Model assets
- **animation** - Animation assets
- **skeleton** - Skeleton assets
- **audio** - Audio assets
- **music** - Music assets
- **voice** - Voice assets
- **video** - Video assets
- **movie** - Movie assets
- **scene** - Scene assets
- **world** - World assets
- **terrain** - Terrain assets
- **level** - Level assets
- **prefab** - Prefab assets
- **particle** - Particle assets
- **physics** - Physics assets
- **navigation** - Navigation assets
- **ai** - AI assets
- **behaviortree** - Behavior tree assets
- **dialogue** - Dialogue assets
- **localization** - Localization assets
- **font** - Font assets
- **sprite** - Sprite assets
- **atlas** - Atlas assets
- **ui** - UI assets
- **script** - Script assets
- **config** - Config assets
- **database** - Database assets
- **savedata** - Save data assets
- **package** - Package assets
- **custom** - Custom assets

### Asset Pipeline

```
Import
  ↓
Validate
  ↓
Metadata
  ↓
Dependency Resolve
  ↓
Compile
  ↓
Optimize
  ↓
Bundle
  ↓
Cache
  ↓
Runtime
```

### Asset Database

The asset database stores metadata for all assets:

- **add()** - Add asset entry
- **remove()** - Remove asset entry
- **update()** - Update asset metadata
- **find()** - Find asset by ID
- **query()** - Query assets with predicate
- **save()** - Save database to disk
- **load()** - Load database from disk
- **rebuild()** - Rebuild database from scratch

### Asset Cache

The asset cache manages compiled asset data:

- **store()** - Store asset in cache
- **restore()** - Restore asset from cache
- **clear()** - Clear all cache
- **exists()** - Check if asset is cached

### Asset Bundle

Asset bundles allow grouping assets for efficient loading:

- **Base.bundle** - Base assets
- **UI.bundle** - UI assets
- **Audio.bundle** - Audio assets
- **World.bundle** - World assets
- **Character.bundle** - Character assets

### Importers

- **ImageImporter** - Import image files
- **TextureImporter** - Import texture files
- **AudioImporter** - Import audio files
- **VideoImporter** - Import video files
- **MeshImporter** - Import mesh files
- **ModelImporter** - Import model files
- **AnimationImporter** - Import animation files
- **SceneImporter** - Import scene files
- **ScriptImporter** - Import script files
- **ConfigImporter** - Import config files

### Compilers

- **TextureCompiler** - Compile textures
- **ShaderCompiler** - Compile shaders
- **MeshCompiler** - Compile meshes
- **AnimationCompiler** - Compile animations
- **AudioCompiler** - Compile audio
- **SceneCompiler** - Compile scenes

### Asset Watcher

The asset watcher monitors file changes and automatically:

- Re-imports changed files
- Re-compiles affected assets
- Updates the asset database

### Asset Thumbnails

Thumbnail generation is supported for:

- Textures
- Materials
- Meshes
- Scenes
- Videos

### Asset Context

The asset context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **ProjectManager** - Project management
- **FrameworkManager** - Framework management
- **TemplateManager** - Template management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **Logger** - Asset logger

### Asset Events

- **asset.imported** - Asset imported
- **asset.changed** - Asset changed
- **asset.compiled** - Asset compiled
- **asset.bundled** - Asset bundled
- **asset.cached** - Asset cached
- **asset.removed** - Asset removed
- **asset.validated** - Asset validated
- **asset.error** - Asset error

### Example Usage

```typescript
import { AssetManager } from "@hongmongkhoinguyen/asset";

// Get the singleton manager
const assetManager = await AssetManager.getInstance();

// Import an asset
await assetManager.import("grass.png", "Assets/Textures");

// Export an asset
await assetManager.export("grass01", "output/grass.png");

// Build all assets
await assetManager.build();

// Clean build artifacts
await assetManager.clean();

// List all assets
const assets = assetManager.list();

// Validate an asset
const valid = await assetManager.validate("grass01");

// Create a bundle
await assetManager.bundle("UI", "output");

// Clean cache
await assetManager.cacheClean();

// Rebuild database
await assetManager.databaseRebuild();
```

### Design Patterns

- **Factory Pattern** - AssetFactory for creating assets
- **Builder Pattern** - AssetBuilder for building assets
- **Registry Pattern** - AssetRegistry for asset management
- **Pipeline Pattern** - AssetPipeline for processing assets
- **Observer Pattern** - Asset event system
- **Dependency Injection** - AssetContext for service injection
- **Strategy Pattern** - Importers and compilers

## Scene System

HongMongKhoiNguyen CLI includes a comprehensive Scene System for managing all engine scenes. The Scene SDK provides the foundation for scene graph management, hierarchy operations, component systems, and prefab support.

### Commands

```bash
# Create a new scene
hongmongkhoinguyen scene create <name>

# Open a scene
hongmongkhoinguyen scene open <scene>

# Save a scene
hongmongkhoinguyen scene save <scene>

# Close a scene
hongmongkhoinguyen scene close <scene>

# List all scenes
hongmongkhoinguyen scene list

# Show scene information
hongmongkhoinguyen scene info <scene>

# Validate a scene
hongmongkhoinguyen scene validate <scene>

# Build a scene
hongmongkhoinguyen scene build <scene>

# Clone a scene
hongmongkhoinguyen scene clone <scene>

# Remove a scene
hongmongkhoinguyen scene remove <scene>
```

### Scene Structure

Each scene consists of:

- **id** - Unique identifier
- **name** - Scene name
- **version** - Scene version
- **author** - Scene author
- **description** - Scene description
- **createdAt** - Creation timestamp
- **updatedAt** - Last update timestamp
- **rootNode** - Root scene node
- **metadata** - Custom metadata
- **settings** - Scene settings (gravity, ambient light, skybox, fog)

### Scene Node

Each scene node has:

- **id** - Unique identifier
- **name** - Node name
- **parent** - Parent node reference
- **children** - Child nodes array
- **components** - Attached components
- **enabled** - Enabled state
- **active** - Active state
- **transform** - Position, rotation, scale

### Transform

Each node transform includes:

- **Position** - X, Y, Z coordinates
- **Rotation** - Quaternion (X, Y, Z, W)
- **Scale** - X, Y, Z scale factors

### Hierarchy Operations

- **Add Child** - Add a child node to a parent
- **Remove Child** - Remove a child node from a parent
- **Move Child** - Move a child between parents
- **Find Node** - Find node by ID
- **Find By Name** - Find node by name
- **Clone Node** - Clone a node and its children
- **Destroy Node** - Destroy a node and its children

### Scene Graph

The scene graph supports:

- **Traverse DFS** - Depth-first traversal
- **Traverse BFS** - Breadth-first traversal
- **Visit** - Visit all nodes with a callback
- **Query** - Query nodes with predicate
- **Search** - Search for nodes by name
- **Iterator** - Iterate through all nodes

### Components

Nodes can have components attached:

- **Transform** - Transform component
- **Camera** - Camera component
- **Light** - Light component
- **MeshRenderer** - Mesh renderer component
- **Audio** - Audio component
- **Script** - Script component
- **Physics** - Physics component
- **Collider** - Collider component
- **Animator** - Animator component
- **Custom Component** - Custom components can be registered dynamically

### Prefab

Prefab support includes:

- **Create Prefab** - Create a prefab from a node
- **Instantiate** - Instantiate a prefab
- **Update Prefab** - Update prefab definition
- **Apply** - Apply prefab changes to instances
- **Revert** - Revert instance to prefab definition
- **Nested Prefab** - Support for nested prefabs

### Scene Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Opened
  ↓
Running
  ↓
Paused
  ↓
Stopped
  ↓
Saved
  ↓
Closed
  ↓
Disposed
```

### Scene Loader

Supports loading from:

- **hmk-scene.json** - JSON manifest format
- **Binary** - Binary format for large scenes

### Scene Serializer

Supports:

- **Serialize** - Serialize scene to JSON
- **Deserialize** - Deserialize scene from JSON
- **Export** - Export to JSON or binary
- **Import** - Import from JSON or binary

### Dependency

Scenes can have dependencies on:

- **Assets** - Textures, meshes, audio
- **Prefabs** - Prefab references
- **Scripts** - Script files
- **Materials** - Material definitions
- **Shaders** - Shader programs
- **Animation** - Animation clips

Dependency checking includes:

- **Missing** - Detect missing dependencies
- **Circular** - Detect circular dependencies
- **Broken** - Detect broken references

### Validator

Scene validation includes:

- **Hierarchy** - Validate scene hierarchy
- **Components** - Validate component data
- **Transform** - Validate transform data
- **Assets** - Validate asset references
- **Dependency** - Validate dependencies
- **Prefab** - Validate prefab references

### Scene Context

The scene context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **ProjectManager** - Project management
- **FrameworkManager** - Framework management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **AssetManager** - Asset management
- **Logger** - Scene logger

### Scene Events

- **scene.created** - Scene created
- **scene.loaded** - Scene loaded
- **scene.saved** - Scene saved
- **scene.closed** - Scene closed
- **scene.deleted** - Scene deleted
- **scene.validated** - Scene validated
- **scene.node.created** - Node created
- **scene.node.removed** - Node removed
- **scene.component.added** - Component added
- **scene.component.removed** - Component removed

### Scene SDK

The Scene SDK allows frameworks and plugins to register:

- **Scene Templates** - Predefined scene templates
- **Scene Generators** - Scene generation logic
- **Scene Components** - Custom component types
- **Scene Importers** - Custom import formats
- **Scene Exporters** - Custom export formats
- **Scene Builders** - Custom scene builders
- **Scene Validators** - Custom validation logic

### Example Usage

```typescript
import { SceneManager } from "@hongmongkhoinguyen/scene";

// Get the singleton manager
const sceneManager = await SceneManager.getInstance();

// Create a new scene
const scene = await sceneManager.create("MainScene");

// Open a scene
await sceneManager.open("main-scene");

// Save a scene
await sceneManager.save("main-scene");

// Close a scene
await sceneManager.close("main-scene");

// List all scenes
const scenes = sceneManager.list();

// Get scene information
const info = sceneManager.info("main-scene");

// Validate a scene
const valid = await sceneManager.validate("main-scene");

// Clone a scene
const cloned = await sceneManager.clone("main-scene");

// Remove a scene
sceneManager.remove("main-scene");
```

### Design Patterns

- **Factory Pattern** - SceneFactory for creating scenes
- **Builder Pattern** - SceneBuilder for building scenes
- **Registry Pattern** - SceneRegistry for scene management
- **Composite Pattern** - SceneNode hierarchy
- **Visitor Pattern** - SceneGraph traversal
- **Iterator Pattern** - SceneGraph iteration
- **Observer Pattern** - Scene event system
- **Dependency Injection** - SceneContext for service injection
- **Template Method** - Scene lifecycle methods

## World System

HongMongKhoiNguyen CLI includes a comprehensive World System for managing large-scale game worlds. The World SDK provides the foundation for world hierarchy, streaming, partitioning, terrain, weather, time, environment, navigation, and spawn systems.

### World Hierarchy

```
Engine
  ↓
Workspace
  ↓
Project
  ↓
World
  ↓
Region
  ↓
Sector
  ↓
Chunk
  ↓
Scene
  ↓
Entity
```

### Commands

```bash
# Create a new world
hongmongkhoinguyen world create <name> <displayName>

# Open a world
hongmongkhoinguyen world open <world>

# Save a world
hongmongkhoinguyen world save <world>

# Close a world
hongmongkhoinguyen world close <world>

# List all worlds
hongmongkhoinguyen world list

# Show world information
hongmongkhoinguyen world info <world>

# Validate a world
hongmongkhoinguyen world validate <world>

# Build a world
hongmongkhoinguyen world build <world>

# Clone a world
hongmongkhoinguyen world clone <world>

# Remove a world
hongmongkhoinguyen world remove <world>
```

### World Structure

Each world consists of:

- **id** - Unique identifier
- **name** - World name
- **displayName** - Display name
- **version** - World version
- **author** - World author
- **description** - World description
- **createdAt** - Creation timestamp
- **updatedAt** - Last update timestamp
- **metadata** - Custom metadata
- **settings** - World settings
- **scenes** - Scene references
- **regions** - World regions
- **environment** - Environment settings

### World Hierarchy

- **World** - Top-level container
- **Region** - Large geographic areas
- **Sector** - Medium-sized subdivisions
- **Chunk** - Smallest loadable units
- **Scene** - Individual scenes within chunks

Each level has its own ID and can be managed independently.

### Chunk Operations

Chunks support:

- **Load** - Load chunk into memory
- **Unload** - Unload chunk from memory
- **Activate** - Activate chunk for processing
- **Deactivate** - Deactivate chunk
- **Visible** - Set visibility state
- **Invisible** - Set invisible state

### Streaming

World streaming supports:

- **Distance Streaming** - Load based on player distance
- **Trigger Streaming** - Load based on trigger zones
- **Portal Streaming** - Load based on portal transitions
- **Async Streaming** - Asynchronous background loading
- **Background Streaming** - Preload in background

### Partition

World partition strategies:

- **Grid** - Regular grid partitioning
- **QuadTree** - Quadtree spatial partitioning
- **Octree** - Octree 3D spatial partitioning
- **Custom** - Custom partitioning strategies

### LOD (Level of Detail)

World LOD levels:

- **Near** - High quality (0-50 units)
- **Medium** - Medium quality (50-200 units)
- **Far** - Low quality (200-500 units)
- **Ultra Far** - Lowest quality (500+ units)

### Terrain

Terrain generation types:

- **Heightmap** - Heightmap-based terrain
- **Voxel** - Voxel-based terrain
- **Procedural** - Procedural terrain generation
- **Mesh** - Mesh-based terrain

### Weather

Weather types:

- **Sunny** - Clear weather
- **Cloudy** - Overcast weather
- **Rain** - Rain weather
- **Storm** - Storm weather
- **Snow** - Snow weather
- **Fog** - Foggy weather
- **Wind** - Windy weather

Plugins can register custom weather systems.

### Time

World time system:

- **Day/Night Cycle** - Full day/night cycle
- **Hours/Minutes/Seconds** - Precise time tracking
- **Speed Control** - Adjustable time speed
- **Time of Day** - Sunrise, Morning, Noon, Evening, Night

### Environment

Environment settings:

- **Gravity** - World gravity vector
- **Ambient Light** - Ambient lighting
- **Skybox** - Skybox texture
- **Fog** - Fog density and color
- **Wind** - Wind vector
- **Temperature** - Ambient temperature

### Navigation

Navigation types:

- **NavMesh** - Navigation mesh
- **Path** - Path-based navigation
- **Waypoint** - Waypoint navigation
- **Region** - Region-based navigation
- **Portal** - Portal-based navigation

### Spawn System

Spawn point types:

- **Player Spawn** - Player spawn points
- **NPC Spawn** - NPC spawn points
- **Monster Spawn** - Monster spawn points
- **Vehicle Spawn** - Vehicle spawn points
- **Object Spawn** - Object spawn points

### Portal

Portal types:

- **Scene Portal** - Scene-to-scene portals
- **World Portal** - World-to-world portals
- **Region Portal** - Region-to-region portals

### World Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Opened
  ↓
Running
  ↓
Paused
  ↓
Streaming
  ↓
Saved
  ↓
Closed
  ↓
Disposed
```

### World Loader

Supports loading from:

- **hmk-world.json** - JSON manifest format
- **Binary** - Binary format for large worlds

### World Serializer

Supports:

- **Serialize** - Serialize world to JSON
- **Deserialize** - Deserialize world from JSON
- **Export** - Export to JSON or binary
- **Import** - Import from JSON or binary

### Dependency

Worlds can have dependencies on:

- **Scenes** - Scene references
- **Assets** - Texture, mesh, audio assets
- **Prefabs** - Prefab references
- **Navigation** - Navigation data
- **Terrain** - Terrain data
- **Weather** - Weather systems
- **Package** - Package dependencies
- **Plugin** - Plugin dependencies

Dependency checking includes:

- **Missing** - Detect missing dependencies
- **Circular** - Detect circular dependencies
- **Broken** - Detect broken references

### Validator

World validation includes:

- **Streaming** - Validate streaming configuration
- **Partition** - Validate partition setup
- **LOD** - Validate LOD configuration
- **Terrain** - Validate terrain data
- **Navigation** - Validate navigation data
- **Dependency** - Validate dependencies
- **Scene** - Validate scene references

### World Context

The world context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **ProjectManager** - Project management
- **FrameworkManager** - Framework management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **AssetManager** - Asset management
- **SceneManager** - Scene management
- **Logger** - World logger

### World Events

- **world.created** - World created
- **world.loaded** - World loaded
- **world.saved** - World saved
- **world.closed** - World closed
- **world.deleted** - World deleted
- **world.validated** - World validated
- **world.streaming.started** - Streaming started
- **world.streaming.finished** - Streaming finished
- **world.chunk.loaded** - Chunk loaded
- **world.chunk.unloaded** - Chunk unloaded
- **world.weather.changed** - Weather changed
- **world.time.changed** - Time changed

### World SDK

The World SDK allows frameworks and plugins to register:

- **World Templates** - Predefined world templates
- **World Generators** - World generation logic
- **Streaming Strategies** - Custom streaming strategies
- **Partition Strategies** - Custom partition strategies
- **Weather Systems** - Custom weather systems
- **Terrain Systems** - Custom terrain systems
- **Navigation Systems** - Custom navigation systems
- **LOD Systems** - Custom LOD systems
- **Builders** - Custom world builders
- **Validators** - Custom validation logic

### Example Usage

```typescript
import { WorldManager } from "@hongmongkhoinguyen/world";

// Get the singleton manager
const worldManager = await WorldManager.getInstance();

// Create a new world
const world = await worldManager.create("fantasy-world", "Fantasy World");

// Open a world
await worldManager.open("fantasy-world");

// Save a world
await worldManager.save("fantasy-world");

// Close a world
await worldManager.close("fantasy-world");

// List all worlds
const worlds = worldManager.list();

// Get world information
const info = worldManager.info("fantasy-world");

// Validate a world
const valid = await worldManager.validate("fantasy-world");

// Clone a world
const cloned = await worldManager.clone("fantasy-world");

// Remove a world
worldManager.remove("fantasy-world");

// Get streaming
const streaming = worldManager.getStreaming("distance");

// Get partition
const partition = worldManager.getPartition("grid");

// Get terrain
const terrain = worldManager.getTerrain("heightmap");

// Get navigation
const navigation = worldManager.getNavigation("navmesh");
```

### Design Patterns

- **Factory Pattern** - WorldFactory for creating worlds
- **Builder Pattern** - WorldBuilder for building worlds
- **Registry Pattern** - WorldRegistry for world management
- **Composite Pattern** - World hierarchy (Region, Sector, Chunk)
- **Strategy Pattern** - Streaming, partition, terrain strategies
- **State Pattern** - World lifecycle states
- **Observer Pattern** - World event system
- **Dependency Injection** - WorldContext for service injection
- **Template Method** - World lifecycle methods

## Entity System

HongMongKhoiNguyen CLI includes a comprehensive Entity System for managing game entities with components, hierarchy, tags, layers, and prefabs. The Entity SDK provides the foundation for ECS (Entity-Component-System) architecture.

### Entity Hierarchy

```
Engine
  ↓
Workspace
  ↓
Project
  ↓
World
  ↓
Scene
  ↓
Entity
  ↓
Component
```

### Commands

```bash
# Create a new entity
hongmongkhoinguyen entity create <name> <displayName>

# Open an entity
hongmongkhoinguyen entity open <entity>

# Save an entity
hongmongkhoinguyen entity save <entity>

# Clone an entity
hongmongkhoinguyen entity clone <entity>

# Remove an entity
hongmongkhoinguyen entity remove <entity>

# List all entities
hongmongkhoinguyen entity list

# Show entity information
hongmongkhoinguyen entity info <entity>

# Validate an entity
hongmongkhoinguyen entity validate <entity>
```

### Entity Structure

Each entity consists of:

- **id** - Unique identifier
- **uuid** - Universally unique identifier
- **name** - Entity name
- **displayName** - Display name
- **type** - Entity type (player, npc, monster, vehicle, item, weapon, quest, building, portal, custom)
- **enabled** - Enabled state
- **active** - Active state
- **layer** - Entity layer
- **tags** - Entity tags
- **createdAt** - Creation timestamp
- **updatedAt** - Last update timestamp
- **metadata** - Custom metadata
- **components** - Attached components
- **children** - Child entities
- **parent** - Parent entity
- **transform** - Transform data

### Transform

Transform includes:

- **Position** - X, Y, Z coordinates
- **Rotation** - Quaternion (X, Y, Z, W)
- **Scale** - X, Y, Z scale factors
- **Matrix** - Transformation matrix (optional)

### Hierarchy

Entity hierarchy supports:

- **Parent** - Parent entity reference
- **Children** - Child entities array
- **Sibling** - Sibling entities
- **Root** - Root entity
- **Depth** - Depth in hierarchy
- **Traversal** - Recursive traversal

### Tags

Entity tags include:

- **Player** - Player entities
- **NPC** - Non-player characters
- **Monster** - Monster entities
- **Vehicle** - Vehicle entities
- **Item** - Item entities
- **Weapon** - Weapon entities
- **Quest** - Quest entities
- **Building** - Building entities
- **Portal** - Portal entities
- **Custom** - Custom tags

### Layers

Entity layers include:

- **Default** - Default layer
- **UI** - UI layer
- **Player** - Player layer
- **NPC** - NPC layer
- **Physics** - Physics layer
- **Trigger** - Trigger layer
- **Water** - Water layer
- **Sky** - Sky layer
- **Custom** - Custom layers

### Component System

Built-in components:

- **TransformComponent** - Transform data
- **MeshComponent** - Mesh rendering
- **RendererComponent** - Rendering
- **CameraComponent** - Camera
- **LightComponent** - Lighting
- **AudioComponent** - Audio
- **AnimationComponent** - Animation
- **PhysicsComponent** - Physics
- **ColliderComponent** - Collision
- **RigidbodyComponent** - Rigidbody
- **AIComponent** - AI behavior
- **NavigationComponent** - Navigation
- **ScriptComponent** - Script execution
- **NetworkComponent** - Network
- **UIComponent** - UI rendering
- **CustomComponent** - Custom components

### Entity Query

Entity query supports:

- **find(id)** - Find by ID
- **findByName(name)** - Find by name
- **findByTag(tag)** - Find by tag
- **findByLayer(layer)** - Find by layer
- **findByComponent(componentType)** - Find by component type
- **query(predicate)** - Custom predicate query
- **all()** - Get all entities
- **active()** - Get active entities
- **inactive()** - Get inactive entities

### Archetype

Entity archetype defines:

- **id** - Archetype ID
- **name** - Archetype name
- **components** - Required component types

Archetypes are used to match entities with specific component combinations.

### Prefab

Prefab operations:

- **Create** - Create prefab from entity
- **Instantiate** - Instantiate prefab
- **Override** - Override prefab with entity
- **Apply** - Apply prefab to entity
- **Revert** - Revert entity to prefab
- **Nested Prefab** - Nested prefab support

### Entity Lifecycle

```
Created
  ↓
Loaded
  ↓
Validated
  ↓
Active
  ↓
Inactive
  ↓
Saved
  ↓
Destroyed
  ↓
Disposed
```

### Entity Loader

Supports loading from:

- **hmk-entity.json** - JSON manifest format
- **Binary** - Binary format

### Entity Serializer

Supports:

- **Serialize** - Serialize entity to JSON
- **Deserialize** - Deserialize entity from JSON
- **Export** - Export to JSON or binary
- **Import** - Import from JSON or binary

### Dependency

Entities can have dependencies on:

- **Other Entities** - Entity references
- **Assets** - Texture, mesh, audio assets
- **Prefabs** - Prefab references
- **Scripts** - Script dependencies

Dependency checking includes:

- **Missing** - Detect missing dependencies
- **Circular** - Detect circular dependencies
- **Broken** - Detect broken references

### Validator

Entity validation includes:

- **Hierarchy** - Validate hierarchy structure
- **Components** - Validate component data
- **Transform** - Validate transform data
- **Tags** - Validate tag assignments
- **Entity** - Full entity validation

### Entity Context

The entity context injects:

- **RuntimeManager** - Runtime management
- **WorkspaceManager** - Workspace management
- **ProjectManager** - Project management
- **FrameworkManager** - Framework management
- **PluginManager** - Plugin management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - DI container
- **EventBus** - Event bus
- **AssetManager** - Asset management
- **SceneManager** - Scene management
- **WorldManager** - World management
- **Logger** - Entity logger

### Entity Events

- **entity.created** - Entity created
- **entity.loaded** - Entity loaded
- **entity.saved** - Entity saved
- **entity.cloned** - Entity cloned
- **entity.removed** - Entity removed
- **entity.validated** - Entity validated
- **entity.activated** - Entity activated
- **entity.deactivated** - Entity deactivated
- **entity.destroyed** - Entity destroyed

### Entity SDK

The Entity SDK allows frameworks and plugins to register:

- **Entity Templates** - Predefined entity templates
- **Entity Generators** - Entity generation logic
- **Component Types** - Custom component types
- **Builders** - Custom entity builders
- **Validators** - Custom validation logic

### Example Usage

```typescript
import { EntityManager } from "@hongmongkhoinguyen/entity";

// Get the singleton manager
const entityManager = await EntityManager.getInstance();

// Create a new entity
const entity = await entityManager.create("player", "Player");

// Open an entity
await entityManager.open("player");

// Save an entity
await entityManager.save("player");

// Clone an entity
const cloned = await entityManager.clone("player");

// Remove an entity
entityManager.remove("player");

// List all entities
const entities = entityManager.list();

// Get entity information
const info = entityManager.info("player");

// Validate an entity
const valid = await entityManager.validate("player");

// Get hierarchy
const hierarchy = entityManager.getHierarchy(entity);

// Get query
const query = entityManager.getQuery();
const byTag = query.findByTag("player");
const byLayer = query.findByLayer("default");
```

### Design Patterns

- **Factory Pattern** - EntityFactory for creating entities
- **Builder Pattern** - EntityBuilder for building entities
- **Registry Pattern** - EntityRegistry for entity management
- **Composite Pattern** - Entity hierarchy
- **Flyweight Pattern** - Shared component data
- **Prototype Pattern** - Prefab instantiation
- **Observer Pattern** - Entity event system
- **Dependency Injection** - EntityContext for service injection

## Component System

HongMongKhoiNguyen CLI includes a comprehensive Component System for the ECS (Entity-Component-System) architecture. Components hold all data, while entities only maintain ID, UUID, parent, and children references.

### Component Structure

Each component consists of:

- **id** - Unique identifier
- **type** - Component type (Transform, Mesh, Camera, Light, Material, Animation, Audio, Physics, Collider, Rigidbody, Script, Network, UI, Inventory, Health, Mana, Quest, Skill, AI, Custom)
- **enabled** - Enabled state
- **data** - Component data
- **init()** - Initialization method
- **update(deltaTime)** - Update method
- **destroy()** - Destruction method

### Standard Components

- **TransformComponent** - Position, rotation, scale
- **MeshComponent** - Mesh rendering
- **CameraComponent** - Camera view projection
- **LightComponent** - Lighting
- **MaterialComponent** - Surface properties
- **AnimationComponent** - Skeletal animation
- **AudioComponent** - Sound playback
- **PhysicsComponent** - Physics simulation
- **ColliderComponent** - Collision detection
- **RigidbodyComponent** - Physics body
- **ScriptComponent** - Custom logic
- **NetworkComponent** - Multiplayer
- **UIComponent** - User interface
- **InventoryComponent** - Item storage
- **HealthComponent** - Health system
- **ManaComponent** - Mana system
- **QuestComponent** - Quest system
- **SkillComponent** - Skill system
- **AIComponent** - AI behavior
- **CustomComponent** - Custom data

### Component API

- **create(type, data)** - Create component
- **destroy(componentId)** - Destroy component
- **attach(entityId, component)** - Attach to entity
- **detach(entityId, componentId)** - Detach from entity
- **clone(componentId)** - Clone component
- **serialize(componentId)** - Serialize to JSON
- **deserialize(data)** - Deserialize from JSON
- **validate(componentId)** - Validate component
- **find(componentId)** - Find component
- **findAll(type)** - Find all by type
- **findByEntity(entityId)** - Find by entity

### Component Storage

- **Registry** - Component registration and lookup
- **Storage** - Entity-component mapping
- **Pool** - Object pooling for performance
- **Factory** - Component creation
- **Serializer** - Serialization/deserialization
- **Validator** - Validation logic
- **Lifecycle** - Lifecycle state management

### Design Patterns

- **Factory Pattern** - ComponentFactory for creating components
- **Registry Pattern** - ComponentRegistry for component management
- **Flyweight Pattern** - Shared component data via pool
- **Pool Pattern** - Object pooling for performance

## System SDK

HongMongKhoiNguyen CLI includes a System SDK for managing game systems that operate on components. Systems contain all game logic.

### System Structure

Each system consists of:

- **id** - Unique identifier
- **name** - System name
- **priority** - Execution priority (lower = earlier)
- **enabled** - Enabled state
- **init()** - Initialization method
- **update(deltaTime)** - Update method
- **destroy()** - Destruction method

### Built-in Systems

- **InputSystem** (Priority: 10) - Input processing
- **NetworkSystem** (Priority: 30) - Network handling
- **AISystem** (Priority: 40) - AI behavior
- **NavigationSystem** (Priority: 45) - Pathfinding
- **PhysicsSystem** (Priority: 50) - Physics simulation
- **CombatSystem** (Priority: 55) - Combat logic
- **AnimationSystem** (Priority: 60) - Animation updates
- **AudioSystem** (Priority: 70) - Audio playback
- **ScriptSystem** (Priority: 80) - Script execution
- **TransformSystem** (Priority: 100) - Transform updates
- **InventorySystem** (Priority: 90) - Inventory management
- **QuestSystem** (Priority: 95) - Quest tracking
- **ParticleSystem** (Priority: 120) - Particle effects
- **LightingSystem** (Priority: 110) - Lighting calculations
- **UISystem** (Priority: 150) - UI updates
- **RenderSystem** (Priority: 200) - Rendering

### Execution Order

```
Input
  ↓
Network
  ↓
AI
  ↓
Navigation
  ↓
Physics
  ↓
Combat
  ↓
Animation
  ↓
Audio
  ↓
Script
  ↓
Inventory
  ↓
Quest
  ↓
Lighting
  ↓
Particle
  ↓
Transform
  ↓
UI
  ↓
Render
```

### System Stages

- **FixedUpdate** - Fixed timestep updates (physics)
- **Update** - Variable timestep updates
- **LateUpdate** - Post-update logic
- **PreRender** - Pre-render preparation
- **Render** - Rendering
- **PostRender** - Post-render cleanup

### System API

- **create(name, priority)** - Create system
- **destroy(systemId)** - Destroy system
- **enable(systemId)** - Enable system
- **disable(systemId)** - Disable system
- **update(deltaTime)** - Update all systems
- **find(systemId)** - Find system
- **list()** - List all systems

### System Features

- **Scheduler** - Stage-based execution scheduling
- **Pipeline** - Execution pipeline management
- **Dependency** - System dependency resolution
- **Execution** - Sequential, parallel, or background execution
- **Priority** - Priority-based execution order
- **Lifecycle** - Lifecycle state management

### Design Patterns

- **Command Pattern** - System execution commands
- **Scheduler Pattern** - Stage-based scheduling
- **Pipeline Pattern** - Execution pipeline
- **Strategy Pattern** - Different execution modes
- **Registry Pattern** - System registration

## ECS Runtime

HongMongKhoiNguyen CLI includes a full ECS (Entity-Component-System) Runtime with data-oriented design, archetypes, chunk storage, and job system.

### ECS Flow

```
Entity
  ↓
Component
  ↓
Query
  ↓
System
  ↓
Scheduler
  ↓
Runtime
```

### ECS World

Each ECS World contains:

- **id** - World identifier
- **name** - World name
- **entities** - Entity map
- **components** - Component map (entity -> component type -> component)
- **systems** - System list

### ECS Query

Query operations:

- **with(componentType)** - Must have component
- **without(componentType)** - Must not have component
- **any(componentTypes)** - Must have any of these
- **none(componentTypes)** - Must have none of these
- **all(componentTypes)** - Must have all of these
- **execute()** - Execute query and return results

### Command Buffer

Command buffer operations:

- **CreateEntity** - Create new entity
- **DestroyEntity** - Destroy entity
- **AddComponent** - Add component to entity
- **RemoveComponent** - Remove component from entity
- **SetComponent** - Set component data
- **CloneEntity** - Clone entity

### Job System

Job system features:

- **Job** - Executable job with completion check
- **Worker** - Worker thread for parallel execution
- **Batch** - Batch of operations
- **Job Manager** - Job scheduling and execution
- **Worker Manager** - Worker pool management

### Chunk Storage

Archetype-based chunk storage:

- **Archetype** - Component type combination
- **Chunk** - Contiguous memory block for entities
- **Component Array** - Cache-friendly component arrays
- **SIMD Ready** - Optimized for SIMD operations

### ECS Features

- **Allocator** - Memory allocation and pooling
- **Serializer** - World serialization/deserialization
- **Debugger** - Debug logging and inspection
- **Logger** - ECS-specific logging

### Design Patterns

- **Data-Oriented Design** - Cache-friendly data layout
- **Archetype ECS** - Archetype-based chunk storage
- **Command Buffer** - Deferred entity modifications
- **Job System** - Parallel job execution
- **Chunk Storage** - Contiguous memory blocks

## Engine Loop

HongMongKhoiNguyen CLI includes a comprehensive Engine Loop system for game loop management, time tracking, and frame control.

### Loop Stages

```
Initialize
  ↓
Load
  ↓
Start
  ↓
Input
  ↓
FixedUpdate
  ↓
Update
  ↓
LateUpdate
  ↓
PreRender
  ↓
Render
  ↓
PostRender
  ↓
Present
  ↓
Shutdown
```

### Game Loop

GameLoop extends EngineLoop with:

- **TimeManager** - Time and delta time management
- **TickManager** - Tick rate management for different systems

### Time API

Time management features:

- **deltaTime** - Time since last frame
- **fixedDeltaTime** - Fixed timestep (default: 0.01667s)
- **elapsedTime** - Total elapsed time
- **timeScale** - Time scale (default: 1)
- **pause()** - Pause time
- **resume()** - Resume time

### Tick Manager

Tick types and rates:

- **Physics** - 60 ticks/sec
- **Animation** - 60 ticks/sec
- **AI** - 30 ticks/sec
- **Update** - 60 ticks/sec
- **LateUpdate** - 60 ticks/sec
- **Render** - 60 ticks/sec
- **Server** - 20 ticks/sec

### Frame Management

Frame features:

- **Frame Count** - Total frame count
- **Max Frames** - Maximum frame limit
- **FPS Counter** - FPS tracking and calculation
- **Frame Time** - Time per frame

### Time Utilities

- **Clock** - High-precision clock
- **Timer** - Countdown timer
- **DeltaTime** - Delta time with smoothing
- **FixedTime** - Fixed timestep accumulator
- **ProfilerClock** - Performance profiling

### Loop Features

- **LoopScheduler** - Priority-based task scheduling
- **LoopPipeline** - Stage-based pipeline execution
- **EngineBootstrap** - Engine initialization
- **EngineShutdown** - Engine cleanup

### Integration

The Engine Loop integrates with:

- **Scheduler** - System scheduler
- **Systems** - Game systems
- **Components** - Component updates
- **Entities** - Entity management
- **Scene** - Scene updates
- **World** - World updates
- **Runtime** - Runtime management

### Design Patterns

- **Loop Pattern** - Main game loop
- **Scheduler Pattern** - Task scheduling
- **Pipeline Pattern** - Stage-based execution
- **State Pattern** - Loop state management

## Renderer Core

HongMongKhoiNguyen CLI includes a comprehensive Renderer Core for managing graphics rendering backends and device capabilities.

### Renderer Types

Supported rendering backends:

- **Software** - Software rendering (fallback)
- **OpenGL** - OpenGL 4.6
- **DirectX11** - DirectX 11.0
- **DirectX12** - DirectX 12.0
- **Vulkan** - Vulkan 1.3
- **Metal** - Metal 2.4 (macOS/iOS)
- **WebGPU** - WebGPU 1.0 (Web)
- **Headless** - Headless rendering (server)

### Device Information

Each renderer provides device information:

- **Renderer Name** - Backend name
- **Vendor** - Driver vendor
- **Driver** - Driver version
- **API Version** - API version
- **GPU Name** - GPU model
- **GPU Vendor** - GPU manufacturer
- **VRAM** - Video memory (MB)
- **Max Texture Size** - Maximum texture dimension
- **Max Render Targets** - Maximum render targets
- **Max Uniform Buffers** - Maximum uniform buffers
- **Max Compute Units** - Maximum compute units

### Capabilities

Renderer capability flags:

- **SupportsCompute** - Compute shader support
- **SupportsRayTracing** - Ray tracing support
- **SupportsMeshShader** - Mesh shader support
- **SupportsGeometryShader** - Geometry shader support
- **SupportsTessellation** - Tessellation support
- **SupportsInstancing** - Instanced rendering
- **SupportsMSAA** - Multi-sample anti-aliasing
- **SupportsHDR** - High dynamic range
- **SupportsVR** - Virtual reality
- **SupportsXR** - Extended reality
- **SupportsBindless** - Bindless resources

### Statistics

Rendering statistics tracked:

- **Draw Calls** - Number of draw calls per frame
- **Triangles** - Triangle count
- **Vertices** - Vertex count
- **FPS** - Frames per second
- **Frame Time** - Time per frame (ms)
- **GPU Time** - GPU execution time (ms)
- **CPU Time** - CPU execution time (ms)
- **Memory Usage** - GPU memory usage (MB)
- **Texture Count** - Number of textures loaded
- **Mesh Count** - Number of meshes loaded

### Renderer Lifecycle

```
Created
  ↓
Initialized
  ↓
Running
  ↓
Paused
  ↓
Stopped
  ↓
Disposed
```

### Renderer API

RendererManager methods:

- **initialize()** - Initialize renderer
- **shutdown()** - Shutdown renderer
- **start()** - Start rendering
- **stop()** - Stop rendering
- **pause()** - Pause rendering
- **resume()** - Resume rendering
- **status()** - Get current status
- **validate()** - Validate configuration
- **getStatistics()** - Get rendering statistics

### Registry

Renderer registry operations:

- **register(renderer)** - Register renderer
- **unregister(rendererId)** - Unregister renderer
- **find(rendererId)** - Find renderer by ID
- **list()** - List all renderers
- **getCurrent()** - Get current renderer
- **setCurrent(rendererId)** - Set current renderer
- **exists(rendererId)** - Check if renderer exists

### Factory

Renderer factory operations:

- **create(type)** - Create renderer of type
- **destroy(renderer)** - Destroy renderer
- **getDefaultRendererType()** - Get default type

### Validation

Renderer validation:

- **validate(renderer)** - Validate renderer
- **validateCurrent()** - Validate current renderer
- **validateCapabilities(capabilities)** - Validate capabilities

### Configuration

Renderer configuration options:

- **type** - Renderer type
- **width** - Render width
- **height** - Render height
- **fullscreen** - Fullscreen mode
- **vsync** - Vertical sync
- **multisample** - MSAA samples
- **targetFPS** - Target FPS
- **quality** - Quality preset

### CLI Commands

Renderer CLI commands:

- **hongmongkhoinguyen render list** - List all renderers
- **hongmongkhoinguyen render info** - Show renderer information
- **hongmongkhoinguyen render status** - Show renderer status
- **hongmongkhoinguyen render validate** - Validate renderer configuration
- **hongmongkhoinguyen render start** - Start renderer
- **hongmongkhoinguyen render stop** - Stop renderer

### Events

Renderer events emitted:

- **renderer.created** - Renderer created
- **renderer.initialized** - Renderer initialized
- **renderer.started** - Renderer started
- **renderer.paused** - Renderer paused
- **renderer.stopped** - Renderer stopped
- **renderer.destroyed** - Renderer destroyed

### Integration

The Renderer Core integrates with:

- **RuntimeManager** - Runtime lifecycle
- **EngineLoop** - Game loop integration
- **ConfigurationManager** - Configuration management
- **Container** - Dependency injection
- **EventBus** - Event emission
- **ComponentManager** - Component updates
- **SystemManager** - System updates
- **ECSManager** - ECS integration

### Design Patterns

- **Factory Pattern** - Renderer creation
- **Registry Pattern** - Renderer management
- **State Pattern** - Lifecycle state management
- **Dependency Injection** - Context injection
- **Observer Pattern** - Event emission

## Material SDK

HongMongKhoiNguyen CLI includes a comprehensive Material SDK for managing material definitions, parameters, and instances.

### Material Types

Supported material types:

- **Lit** - Standard lit material
- **Unlit** - Unlit material (no lighting)
- **PBR** - Physically Based Rendering
- **Phong** - Phong shading model
- **Blinn** - Blinn-Phong shading model
- **Toon** - Toon/cel shading
- **Transparent** - Transparent material
- **Masked** - Masked/alpha test material
- **Terrain** - Terrain material
- **Water** - Water material
- **Skybox** - Skybox material
- **UI** - UI material
- **Particle** - Particle material
- **PostProcess** - Post-process material
- **Custom** - Custom shader material

### Material Parameters

Standard material parameters:

- **BaseColor** - Base color (RGBA)
- **Metallic** - Metallic value (0-1)
- **Roughness** - Roughness value (0-1)
- **Smoothness** - Smoothness value (0-1)
- **Specular** - Specular color (RGB)
- **Emission** - Emission color (RGB)
- **NormalScale** - Normal map scale
- **Occlusion** - Ambient occlusion (0-1)
- **Alpha** - Alpha value (0-1)
- **Cutoff** - Alpha cutoff value
- **Tiling** - UV tiling (XY)
- **Offset** - UV offset (XY)

### Material Instance

Material instances allow per-object parameter overrides:

- **Base Material** - Reference to base material
- **Parameter Overrides** - Override specific parameters
- **Texture Overrides** - Override specific textures
- **Clear Overrides** - Reset to base material values

### Material Library

Material library provides categorization:

- **Add Material** - Add material to library with category
- **Remove Material** - Remove material from library
- **Get by Category** - Get materials by category
- **List Categories** - List all categories
- **List All** - List all materials

### Material Lifecycle

```
Created
  ↓
Imported
  ↓
Validated
  ↓
Loaded
  ↓
Ready
  ↓
Streaming
  ↓
Unloaded
  ↓
Disposed
```

### Material API

MaterialManager methods:

- **create(name, type)** - Create new material
- **clone(materialId)** - Clone existing material
- **destroy(materialId)** - Destroy material
- **load(path)** - Load material from file
- **save(materialId, path)** - Save material to file
- **validate(materialId)** - Validate material
- **list()** - List all materials
- **find(materialId)** - Find material by ID

### CLI Commands

Material CLI commands:

- **hongmongkhoinguyen material create <name> <type>** - Create a new material
- **hongmongkhoinguyen material list** - List all materials
- **hongmongkhoinguyen material info <id>** - Show material information
- **hongmongkhoinguyen material validate <id>** - Validate a material
- **hongmongkhoinguyen material clone <id>** - Clone a material
- **hongmongkhoinguyen material remove <id>** - Remove a material

### Events

Material events emitted:

- **material.created** - Material created
- **material.loaded** - Material loaded
- **material.saved** - Material saved
- **material.changed** - Material changed
- **material.destroyed** - Material destroyed

## Texture SDK

HongMongKhoiNguyen CLI includes a comprehensive Texture SDK for managing texture import, compression, streaming, and caching.

### Texture Types

Supported texture types:

- **Diffuse** - Diffuse/albedo map
- **Albedo** - Albedo color map
- **BaseColor** - Base color map
- **Normal** - Normal map
- **Height** - Height/displacement map
- **Displacement** - Displacement map
- **Specular** - Specular map
- **Metallic** - Metallic map
- **Roughness** - Roughness map
- **AO** - Ambient occlusion map
- **Emission** - Emission map
- **Opacity** - Opacity/alpha map
- **Mask** - Mask map
- **Noise** - Noise map
- **HDR** - HDR texture
- **CubeMap** - Cubemap texture
- **Volume** - Volume texture
- **Array** - Texture array
- **Atlas** - Texture atlas
- **RenderTexture** - Render target texture
- **Depth** - Depth texture
- **Custom** - Custom texture type

### Texture Formats

Supported texture formats:

- **PNG** - Portable Network Graphics
- **JPG/JPEG** - JPEG format
- **DDS** - DirectDraw Surface
- **KTX/KTX2** - Khronos Texture
- **TGA** - Targa
- **BMP** - Bitmap
- **EXR** - OpenEXR
- **HDR** - HDR format
- **WEBP** - WebP format
- **ASTC** - Adaptive Scalable Texture Compression
- **BC1/BC3/BC5/BC7** - Block Compression
- **ETC2** - Ericsson Texture Compression
- **PVRTC** - PowerVR Texture Compression

### Filter Modes

Texture filtering modes:

- **Point** - Point sampling (no filtering)
- **Bilinear** - Bilinear filtering
- **Trilinear** - Trilinear filtering
- **Anisotropic** - Anisotropic filtering

### Wrap Modes

Texture wrap modes:

- **Repeat** - Repeat texture
- **Clamp** - Clamp to edge
- **Mirror** - Mirror repeat
- **Border** - Border color

### Import Pipeline

Texture import settings:

- **Compression** - Compression format
- **Mipmaps** - Generate mipmaps
- **sRGB** - sRGB color space
- **GenerateNormal** - Generate normal from height
- **Readable** - Make readable in code
- **Streaming** - Enable streaming
- **MaxSize** - Maximum texture size
- **Quality** - Import quality
- **PlatformOverride** - Platform-specific override

### Texture Streaming

Texture streaming features:

- **Load** - Request texture load with priority
- **Unload** - Unload texture
- **Preload** - Set high priority for preload
- **Priority** - Get texture priority
- **Memory Budget** - Set memory budget (MB)

### Texture Cache

Texture cache features:

- **Add** - Add texture to cache
- **Get** - Get texture from cache
- **Unload** - Remove from cache
- **Evict** - Evict least recently used
- **Clean** - Clean cache
- **Statistics** - Get cache statistics (count, size)

### Texture Atlas

Texture atlas operations:

- **Create** - Create atlas from textures
- **Pack** - Pack textures into atlas
- **Unpack** - Unpack atlas to textures
- **Optimize** - Optimize atlas layout
- **Save** - Save atlas to file
- **Load** - Load atlas from file
- **Get Region** - Get texture region in atlas

### Texture Lifecycle

```
Created
  ↓
Imported
  ↓
Validated
  ↓
Loaded
  ↓
Ready
  ↓
Streaming
  ↓
Unloaded
  ↓
Disposed
```

### Texture API

TextureManager methods:

- **import(path, type)** - Import texture
- **export(textureId, path)** - Export texture
- **compress(textureId, format)** - Compress texture
- **createAtlas(textureIds)** - Create texture atlas
- **addToCache(textureId)** - Add to cache
- **stream(textureId, priority)** - Stream texture
- **validate(textureId)** - Validate texture
- **list()** - List all textures
- **find(textureId)** - Find texture by ID

### CLI Commands

Texture CLI commands:

- **hongmongkhoinguyen texture import <path> <type>** - Import a texture
- **hongmongkhoinguyen texture export <id> <path>** - Export a texture
- **hongmongkhoinguyen texture compress <id> <format>** - Compress a texture
- **hongmongkhoinguyen texture atlas <ids>** - Create texture atlas
- **hongmongkhoinguyen texture list** - List all textures
- **hongmongkhoinguyen texture info <id>** - Show texture information
- **hongmongkhoinguyen texture validate <id>** - Validate a texture

### Events

Texture events emitted:

- **texture.imported** - Texture imported
- **texture.loaded** - Texture loaded
- **texture.streaming** - Texture streaming
- **texture.cached** - Texture cached
- **texture.unloaded** - Texture unloaded
- **texture.destroyed** - Texture destroyed

### Integration

The Material & Texture SDKs integrate with:

- **RendererManager** - Rendering integration
- **AssetManager** - Asset management
- **PackageManager** - Package management
- **ConfigurationManager** - Configuration management
- **Container** - Dependency injection
- **EventBus** - Event emission
- **SceneManager** - Scene integration
- **WorldManager** - World integration
- **EntityManager** - Entity integration
- **ComponentManager** - Component integration
- **RenderSystem** - Render system integration

### Design Patterns

- **Factory Pattern** - Material/Texture creation
- **Registry Pattern** - Material/Texture management
- **Builder Pattern** - Material/Texture construction
- **Prototype Pattern** - Material cloning
- **Strategy Pattern** - Import/Export strategies
- **Observer Pattern** - Event emission
- **Dependency Injection** - Context injection

## Shader SDK

HongMongKhoiNguyen CLI includes a comprehensive Shader SDK for managing shader compilation, reflection, variants, and uniform management.

### Shader Stages

Supported shader stages:

- **Vertex** - Vertex shader
- **Fragment** - Fragment shader
- **Pixel** - Pixel shader
- **Geometry** - Geometry shader
- **TessellationControl** - Tessellation control shader
- **TessellationEvaluation** - Tessellation evaluation shader
- **Compute** - Compute shader
- **Mesh** - Mesh shader
- **Task** - Task shader
- **RayGeneration** - Ray generation shader
- **AnyHit** - Any hit shader
- **ClosestHit** - Closest hit shader
- **Miss** - Miss shader
- **Intersection** - Intersection shader
- **Callable** - Callable shader

### Supported Languages

Supported shader languages:

- **GLSL** - OpenGL Shading Language
- **HLSL** - High-Level Shading Language
- **WGSL** - WebGPU Shading Language
- **MSL** - Metal Shading Language
- **SPIRV** - SPIR-V binary format

### Compilation Targets

Supported compilation targets:

- **OpenGL** - OpenGL
- **OpenGLES** - OpenGL ES
- **DirectX11** - DirectX 11
- **DirectX12** - DirectX 12
- **Vulkan** - Vulkan
- **Metal** - Metal
- **WebGPU** - WebGPU

### Resource Types

Supported resource types:

- **Texture2D** - 2D texture
- **Texture3D** - 3D texture
- **TextureCube** - Cubemap texture
- **TextureArray** - Texture array
- **Sampler** - Sampler state
- **Uniform** - Uniform variable
- **UniformBuffer** - Uniform buffer
- **StorageBuffer** - Storage buffer
- **StorageImage** - Storage image
- **PushConstant** - Push constant
- **AccelerationStructure** - Acceleration structure

### Uniform Types

Supported uniform types:

- **bool** - Boolean
- **int** - Integer
- **uint** - Unsigned integer
- **float** - Float
- **double** - Double precision
- **vec2** - 2-component vector
- **vec3** - 3-component vector
- **vec4** - 4-component vector
- **ivec2** - 2-component integer vector
- **ivec3** - 3-component integer vector
- **ivec4** - 4-component integer vector
- **mat3** - 3x3 matrix
- **mat4** - 4x4 matrix
- **array** - Array
- **struct** - Structure

### Keywords

Keyword types:

- **Static** - Static keyword
- **Local** - Local keyword
- **Global** - Global keyword
- **MultiCompile** - Multi compile
- **ShaderFeature** - Shader feature

### Macros

Macro types:

- **#define** - Define macro
- **#ifdef** - If defined
- **#ifndef** - If not defined
- **#elif** - Else if
- **#else** - Else
- **#endif** - End if
- **#include** - Include file
- **#pragma** - Pragma directive

### Shader Variants

Shader variant operations:

- **Create** - Create variant with keywords/macros
- **Compile** - Compile variant
- **Cache** - Cache variant
- **Strip** - Strip unused variants
- **Load** - Load variant
- **Unload** - Unload variant

### Shader Library

Shader library operations:

- **Register** - Register shader to library
- **Unregister** - Unregister shader
- **Find** - Find shader by ID
- **Load** - Load shader
- **Reload** - Reload shader
- **List** - List all shaders

### Reflection

Reflection features:

- **Input Attributes** - Vertex input attributes
- **Output Attributes** - Output attributes
- **Uniforms** - Uniform variables
- **Buffers** - Buffer bindings
- **Textures** - Texture bindings
- **Samplers** - Sampler bindings
- **Bindings** - Resource bindings
- **Descriptor Sets** - Descriptor set layouts
- **Push Constants** - Push constant ranges
- **Workgroup Size** - Compute workgroup size

### Optimization

Optimization features:

- **Dead Code Removal** - Remove unused code
- **Constant Folding** - Fold constant expressions
- **Inline Expansion** - Inline functions
- **Variant Stripping** - Strip unused variants
- **Binary Optimization** - Optimize binary output

### Cache

Cache types:

- **Compile Cache** - Compiled shader cache
- **Binary Cache** - Binary shader cache
- **Reflection Cache** - Reflection data cache
- **Variant Cache** - Variant cache

### Shader Lifecycle

```
Created
  ↓
Loaded
  ↓
Preprocessed
  ↓
Compiled
  ↓
Validated
  ↓
Reflected
  ↓
Cached
  ↓
Ready
  ↓
Disposed
```

### Shader API

ShaderManager methods:

- **create(name, stage, language)** - Create new shader
- **compile(shaderId, target)** - Compile shader
- **validate(shaderId)** - Validate shader
- **reflect(shaderId)** - Reflect shader
- **cache(shaderId)** - Cache shader
- **load(path)** - Load shader from file
- **reload(shaderId)** - Reload shader
- **destroy(shaderId)** - Destroy shader
- **find(shaderId)** - Find shader by ID
- **list()** - List all shaders

### CLI Commands

Shader CLI commands:

- **hongmongkhoinguyen shader create <name> <stage> <language>** - Create a new shader
- **hongmongkhoinguyen shader compile <id> <target>** - Compile a shader
- **hongmongkhoinguyen shader validate <id>** - Validate a shader
- **hongmongkhoinguyen shader reflect <id>** - Reflect a shader
- **hongmongkhoinguyen shader variants <id>** - List shader variants
- **hongmongkhoinguyen shader cache clean** - Clean shader cache
- **hongmongkhoinguyen shader library list** - List shader library categories
- **hongmongkhoinguyen shader info <id>** - Show shader information

### Events

Shader events emitted:

- **shader.created** - Shader created
- **shader.loaded** - Shader loaded
- **shader.compiling** - Shader compiling
- **shader.compiled** - Shader compiled
- **shader.validated** - Shader validated
- **shader.reflected** - Shader reflected
- **shader.cached** - Shader cached
- **shader.destroyed** - Shader destroyed

### Integration

The Shader SDK integrates with:

- **RendererManager** - Rendering integration
- **MaterialManager** - Material shader integration
- **TextureManager** - Texture binding integration
- **AssetManager** - Asset management
- **ConfigurationManager** - Configuration management
- **PackageManager** - Package management
- **Container** - Dependency injection
- **EventBus** - Event emission
- **RenderSystem** - Render system integration

### Design Patterns

- **Factory Pattern** - Shader creation
- **Registry Pattern** - Shader management
- **Builder Pattern** - Shader construction
- **Strategy Pattern** - Compilation strategies
- **Bridge Pattern** - Language abstraction
- **Flyweight Pattern** - Variant sharing
- **Observer Pattern** - Event emission
- **Dependency Injection** - Context injection

## Render Pipeline SDK

HongMongKhoiNguyen CLI includes a comprehensive Render Pipeline SDK for managing the complete rendering pipeline, from render graphs to command buffers.

### Render Pipeline Architecture

The render pipeline follows this hierarchy:

```
Runtime
  │
Render Pipeline
  │
Render Graph
  │
Render Pass
  │
Render Queue
  │
Command Buffer
  │
Renderer Backend
  │
GPU
```

### Render Pipeline

Pipeline manages render passes with priority-based execution.

**Built-in Passes:**
- **Shadow** - Shadow mapping pass
- **DepthPrePass** - Depth pre-pass
- **Opaque** - Opaque geometry pass
- **Skybox** - Skybox rendering pass
- **Transparent** - Transparent geometry pass
- **Particle** - Particle system pass
- **PostProcess** - Post-processing pass
- **UI** - User interface pass
- **Debug** - Debug rendering pass
- **Present** - Present to screen pass

**API:**
- **registerPass(pass)** - Register a render pass
- **removePass(passId)** - Remove a render pass
- **execute()** - Execute the pipeline
- **clear()** - Clear all passes
- **enable()** - Enable pipeline
- **disable()** - Disable pipeline
- **list()** - List all passes

### Render Graph

DAG-based render graph for resource dependencies.

**Node Types:**
- **Pass** - Render pass node
- **Texture** - Texture resource node
- **Buffer** - Buffer resource node
- **Target** - Render target node

**Edge Types:**
- **Read** - Read dependency
- **Write** - Write dependency
- **Sample** - Sample dependency
- **Dependency** - General dependency

**API:**
- **createNode(id, type, data)** - Create a graph node
- **connect(from, to, type)** - Connect two nodes
- **disconnect(from, to)** - Disconnect two nodes
- **compile()** - Compile the graph
- **execute()** - Execute the graph
- **validate()** - Validate the graph (checks for cycles)

### Render Pass

Each pass has inputs, outputs, and lifecycle methods.

**Pass Properties:**
- **id** - Unique identifier
- **name** - Pass name
- **type** - Pass type
- **enabled** - Enable/disable state
- **priority** - Execution priority
- **inputs** - Input resources
- **outputs** - Output resources

**Lifecycle:**
- **setup()** - Setup pass
- **execute()** - Execute pass
- **cleanup()** - Cleanup pass

### Render Queue

Queue for sorting render items by various criteria.

**Queue Types:**
- **Opaque** - Opaque geometry queue
- **Transparent** - Transparent geometry queue
- **Overlay** - Overlay queue
- **UI** - UI queue
- **Custom** - Custom queue

**Sort Modes:**
- **FrontToBack** - Sort by distance (front to back)
- **BackToFront** - Sort by distance (back to front)
- **Material** - Sort by material
- **Shader** - Sort by shader
- **Distance** - Sort by distance
- **Priority** - Sort by priority

**API:**
- **enqueue(item)** - Add item to queue
- **dequeue(queueType)** - Remove item from queue
- **sort(mode)** - Sort queue
- **clear(queueType)** - Clear queue
- **count(queueType)** - Get item count

### Render Command

Commands for recording GPU operations.

**Command Types:**
- **SetPipeline** - Set render pipeline
- **SetShader** - Set shader
- **SetMaterial** - Set material
- **SetTexture** - Set texture
- **SetBuffer** - Set buffer
- **SetRenderTarget** - Set render target
- **SetViewport** - Set viewport
- **SetScissor** - Set scissor
- **Draw** - Draw command
- **DrawIndexed** - Draw indexed command
- **Dispatch** - Compute dispatch
- **Copy** - Copy resource
- **Blit** - Blit resource
- **Present** - Present frame

### Command Buffer

Command buffer for recording and submitting commands.

**API:**
- **begin()** - Begin recording
- **end()** - End recording
- **record(command)** - Record a command
- **submit()** - Submit commands
- **clear()** - Clear buffer
- **execute()** - Execute commands

### Renderer

Base renderer with backend abstraction.

**API:**
- **initialize()** - Initialize renderer
- **shutdown()** - Shutdown renderer
- **resize(width, height)** - Resize renderer
- **beginFrame()** - Begin frame
- **endFrame()** - End frame
- **render(context)** - Render frame
- **present()** - Present frame

### Renderer Backend

Abstract backend for different graphics APIs.

**Backends:**
- **Null** - Null renderer (no-op)
- **OpenGL** - OpenGL renderer (stub)
- **Vulkan** - Vulkan renderer (stub)
- **DirectX12** - DirectX 12 renderer (stub)
- **Metal** - Metal renderer (stub)
- **WebGPU** - WebGPU renderer (stub)

### Render State

Manages render state (blend, depth, stencil, cull, rasterizer).

**State Components:**
- **Blend** - Blend state
- **Depth** - Depth state
- **Stencil** - Stencil state
- **Cull** - Cull state
- **Rasterizer** - Rasterizer state
- **Viewport** - Viewport
- **Scissor** - Scissor

### Render Settings

Global render settings.

**Settings:**
- **VSync** - Vertical sync
- **MSAA** - Multi-sample anti-aliasing
- **HDR** - High dynamic range
- **Gamma** - Gamma correction
- **Exposure** - Exposure
- **Bloom** - Bloom effect
- **Shadows** - Shadow mapping
- **AmbientOcclusion** - Ambient occlusion
- **SSR** - Screen space reflections
- **Fog** - Fog effect

### Render Statistics

Performance statistics tracking.

**Metrics:**
- **Frame Count** - Total frames rendered
- **Draw Calls** - Number of draw calls
- **Triangles** - Number of triangles
- **Vertices** - Number of vertices
- **Shader Switches** - Number of shader switches
- **Material Switches** - Number of material switches
- **Texture Bindings** - Number of texture bindings
- **FPS** - Frames per second
- **Frame Time** - Frame time in ms

### Render Profiler

Performance profiling for render passes.

**API:**
- **begin(name)** - Begin profiling section
- **end()** - End profiling section
- **push(name)** - Push profiling section
- **pop()** - Pop profiling section
- **report()** - Get profiling report

### Render Scheduler

Scheduler for pass execution order.

**Dependencies:**
- **Before** - Execute before specified pass
- **After** - Execute after specified pass
- **Priority** - Execution priority

### Render Stages

Render stages for pipeline organization.

**Stages:**
- **Prepare** - Prepare stage
- **Cull** - Culling stage
- **Shadow** - Shadow stage
- **Geometry** - Geometry stage
- **Lighting** - Lighting stage
- **Transparency** - Transparency stage
- **PostProcess** - Post-processing stage
- **UI** - UI stage
- **Present** - Present stage

### CLI Commands

Render CLI commands:

- **hongmongkhoinguyen render list** - List all renderers
- **hongmongkhoinguyen render info** - Show renderer information
- **hongmongkhoinguyen render backend** - Show backend information
- **hongmongkhoinguyen render pipeline <action>** - Pipeline management (list, execute)
- **hongmongkhoinguyen render graph <action>** - Graph management (validate)
- **hongmongkhoinguyen render stats** - Show render statistics
- **hongmongkhoinguyen render profiler <action>** - Profiler management (report)
- **hongmongkhoinguyen render status** - Show renderer status
- **hongmongkhoinguyen render validate** - Validate renderer configuration
- **hongmongkhoinguyen render start** - Start the renderer
- **hongmongkhoinguyen render stop** - Stop the renderer

### Integration

The Render Pipeline SDK integrates with:

- **Scene** - Scene rendering
- **Entity** - Entity rendering
- **Component** - Component rendering
- **Material** - Material binding
- **Texture** - Texture sampling
- **Shader** - Shader execution
- **EngineLoop** - Frame loop
- **ECS** - Entity component system
- **Asset** - Asset loading
- **Configuration** - Render configuration
- **EventBus** - Event emission

### Design Patterns

- **Pipeline Pattern** - Render pipeline execution
- **Command Pattern** - Command buffer recording
- **Composite Pattern** - Graph node composition
- **Factory Pattern** - Renderer/pipeline creation
- **Registry Pattern** - Renderer/pipeline management
- **Builder Pattern** - Render state construction
- **Strategy Pattern** - Backend abstraction
- **Observer Pattern** - Event emission
- **Dependency Injection** - Context injection

## Material System

HongMongKhoiNguyen CLI includes a comprehensive Material System for managing rendering materials with PBR support.

### Material Types

- **Lit** - Standard lit material
- **Unlit** - Unlit material
- **PBR** - Physically Based Rendering material
- **Phong** - Phong shading material
- **Blinn** - Blinn-Phong shading material
- **Toon** - Toon/cel shading material
- **Transparent** - Transparent material
- **Masked** - Masked/alpha-test material
- **Terrain** - Terrain material
- **Water** - Water material
- **Skybox** - Skybox material
- **UI** - UI material
- **Particle** - Particle material
- **PostProcess** - Post-processing material
- **Custom** - Custom material

### PBR Material Model

Physically Based Rendering materials include:

- **BaseColor** - Albedo color [r, g, b, a]
- **Metallic** - Metallic value (0-1)
- **Roughness** - Roughness value (0-1)
- **Normal** - Normal map texture
- **Emissive** - Emissive color [r, g, b]
- **Occlusion** - Ambient occlusion value

### Material Instance

Material instances allow per-instance parameter overrides:

- **setOverride(key, value)** - Set parameter override
- **getOverride(key)** - Get parameter override
- **getParameter(key)** - Get parameter (with override fallback)
- **getTexture(key)** - Get texture (with override fallback)
- **clearOverrides()** - Clear all overrides
- **hasOverrides()** - Check if has overrides

### Material Property Block

Property blocks for per-draw parameter overrides:

- **setProperty(name, type, value)** - Set property
- **getProperty(name)** - Get property
- **removeProperty(name)** - Remove property
- **hasProperty(name)** - Check property existence
- **getProperties()** - List all properties
- **clear()** - Clear all properties
- **copy()** - Copy block
- **merge(other)** - Merge another block

### Material Graph

Node-based material graph system:

- **Node Types** - input, output, operation, constant
- **Edge Types** - Read, Write, Sample, Dependency
- **createNode(id, type, data)** - Create graph node
- **connect(from, to, type)** - Connect nodes
- **disconnect(from, to)** - Disconnect nodes
- **compile()** - Compile graph
- **validate()** - Validate graph

### Material Cache

Material caching with LRU eviction:

- **add(material)** - Add material to cache
- **get(materialId)** - Get material from cache
- **remove(materialId)** - Remove material from cache
- **has(materialId)** - Check material existence
- **clear()** - Clear cache
- **evictLRU(count)** - Evict least recently used materials
- **getStatistics()** - Get cache statistics

### Batching Key Generation

Automatic batching key generation for draw call optimization:

- **generateBatchingKey(material)** - Generate batching key
- Includes shader, type, transparency, textures, parameters

### CLI Commands

Material CLI commands:

- **hongmongkhoinguyen material create <name> <type>** - Create material
- **hongmongkhoinguyen material pbr <name> <shader>** - Create PBR material
- **hongmongkhoinguyen material batching-key <id>** - Generate batching key
- **hongmongkhoinguyen material property-block <action>** - Property block operations
- **hongmongkhoinguyen material cache <action>** - Cache operations
- **hongmongkhoinguyen material list** - List materials
- **hongmongkhoinguyen material info <id>** - Show material info
- **hongmongkhoinguyen material validate <id>** - Validate material
- **hongmongkhoinguyen material clone <id>** - Clone material
- **hongmongkhoinguyen material remove <id>** - Remove material

## Texture System

HongMongKhoiNguyen CLI includes a comprehensive Texture System for GPU texture management.

### Texture Types

- **Texture2D** - 2D texture
- **TextureCube** - Cube map texture
- **TextureArray** - Texture array
- **TextureAtlas** - Texture atlas
- **RenderTexture** - Render target texture

### Texture Descriptor

Texture descriptor for texture creation:

- **width** - Texture width
- **height** - Texture height
- **depth** - Texture depth (for 3D textures)
- **format** - Texture format (rgba8, rgb8, r8, rgba16f, etc.)
- **type** - Texture type (texture2d, texture3d, textureCube, textureArray)
- **mipLevels** - Number of mipmap levels
- **arrayLayers** - Number of array layers
- **usage** - Usage (sampled, storage, renderTarget, depthStencil, etc.)
- **samples** - MSAA sample count

### Texture View

Texture view for subresource access:

- **textureId** - Source texture ID
- **format** - View format
- **dimension** - View dimension
- **baseMipLevel** - Base mipmap level
- **mipLevelCount** - Mipmap level count
- **baseArrayLayer** - Base array layer
- **arrayLayerCount** - Array layer count

### Mipmap Generation

Automatic mipmap generation:

- **generateMipmaps(width, height, maxLevels)** - Generate mipmap levels
- **calculateMipmapCount(width, height)** - Calculate mipmap count
- **getMipmapSize(baseSize, level)** - Get mipmap size at level

### Texture Compression

Texture compression support:

- **Formats** - bc1, bc2, bc3, bc4, bc5, bc6h, bc7, etc1, etc2, astc4x4, astc6x6, astc8x8, pvr
- **getSupportedFormats()** - List supported formats
- **isFormatSupported(format)** - Check format support
- **getCompressionRatio(format)** - Get compression ratio
- **estimateCompressedSize(width, height, format)** - Estimate compressed size

### GPU Upload

GPU texture upload with async support:

- **upload(textureId, data, options)** - Upload texture to GPU
- **getUploadStatus(textureId)** - Get upload status
- **cancelUpload(textureId)** - Cancel upload
- **Options** - async, stagingBuffer, priority

### Texture Streaming

Texture streaming with LOD support:

- **load(texture, priority)** - Load texture with priority
- **unload(textureId)** - Unload texture
- **preload(textureId)** - Preload texture
- **getPriority(textureId)** - Get texture priority
- **setMemoryBudget(budget)** - Set memory budget (MB)
- **getMemoryBudget()** - Get memory budget

### CLI Commands

Texture CLI commands:

- **hongmongkhoinguyen texture import <path> <type>** - Import texture
- **hongmongkhoinguyen texture export <id> <path>** - Export texture
- **hongmongkhoinguyen texture compress <id> <format>** - Compress texture
- **hongmongkhoinguyen texture mipmap <action> <width> <height>** - Mipmap operations
- **hongmongkhoinguyen texture compression <action>** - Compression info
- **hongmongkhoinguyen texture upload <action> <id>** - GPU upload operations
- **hongmongkhoinguyen texture streaming <action> <value>** - Streaming operations
- **hongmongkhoinguyen texture atlas <ids>** - Create texture atlas
- **hongmongkhoinguyen texture list** - List textures
- **hongmongkhoinguyen texture info <id>** - Show texture info
- **hongmongkhoinguyen texture validate <id>** - Validate texture

## Shader System

HongMongKhoiNguyen CLI includes a comprehensive Shader System for GPU programming.

### Shader Stages

- **Vertex** - Vertex shader
- **Fragment** - Fragment/Pixel shader
- **Geometry** - Geometry shader
- **TessellationControl** - Tessellation control shader
- **TessellationEvaluation** - Tessellation evaluation shader
- **Compute** - Compute shader
- **Mesh** - Mesh shader
- **Task** - Task shader
- **RayGeneration** - Ray generation shader
- **AnyHit** - Any hit shader
- **ClosestHit** - Closest hit shader
- **Miss** - Miss shader
- **Intersection** - Intersection shader
- **Callable** - Callable shader

### Shader Languages

- **GLSL** - OpenGL Shading Language
- **HLSL** - High-Level Shading Language
- **WGSL** - WebGPU Shading Language
- **MSL** - Metal Shading Language
- **SPIRV** - SPIR-V bytecode

### Shader Compilation

Shader compilation with multiple targets:

- **compile(shaderId, target)** - Compile shader
- **Targets** - OpenGL, OpenGLES, DirectX11, DirectX12, Vulkan, Metal, WebGPU
- **validate(shaderId)** - Validate shader
- **reflect(shaderId)** - Reflect shader uniforms/attributes

### Shader Reflection

Shader reflection for resource discovery:

- **Uniforms** - Shader uniforms
- **Attributes** - Vertex attributes
- **Samplers** - Texture samplers
- **Buffers** - Uniform/storage buffers
- **Inputs/Outputs** - Stage inputs/outputs

### Shader Variants

Keyword-based shader variants:

- **ShaderVariant** - Variant with keyword set
- **ShaderKeyword** - Shader keyword definition
- **ShaderMacro** - Shader macro definition
- **listVariants(shaderId)** - List shader variants
- **getVariant(shaderId, keywords)** - Get specific variant

### Shader Cache

Shader compilation cache:

- **add(shader)** - Add shader to cache
- **get(shaderId)** - Get shader from cache
- **remove(shaderId)** - Remove shader from cache
- **clear()** - Clear cache
- **getStatistics()** - Get cache statistics

### Shader Hot Reload

Hot reload for development:

- **enable()** - Enable hot reload
- **disable()** - Disable hot reload
- **isEnabled()** - Check hot reload status
- **watch(shaderId, filePath, callback)** - Watch shader file
- **unwatch(shaderId)** - Unwatch shader file
- **triggerReload(shaderId)** - Trigger manual reload

### Shader Diagnostics

Shader error diagnostics:

- **analyze(shaderId, source)** - Analyze shader source
- **formatError(error)** - Format error message
- **formatReport(report)** - Format diagnostic report
- **clearReport(shaderId)** - Clear diagnostic report

### CLI Commands

Shader CLI commands:

- **hongmongkhoinguyen shader create <name> <stage> <language>** - Create shader
- **hongmongkhoinguyen shader compile <id> <target>** - Compile shader
- **hongmongkhoinguyen shader validate <id>** - Validate shader
- **hongmongkhoinguyen shader reflect <id>** - Reflect shader
- **hongmongkhoinguyen shader diagnostics <id>** - Shader diagnostics
- **hongmongkhoinguyen shader hotreload <action>** - Hot reload operations
- **hongmongkhoinguyen shader variants <id>** - List shader variants
- **hongmongkhoinguyen shader cache <action>** - Cache operations
- **hongmongkhoinguyen shader library <action>** - Shader library operations
- **hongmongkhoinguyen shader info <id>** - Show shader info

## Render Extensions

HongMongKhoiNguyen CLI includes advanced render extensions for the render pipeline.

### Render Features

Post-processing and render features:

- **BloomFeature** - Bloom post-processing
- **SSAOFeature** - Screen Space Ambient Occlusion
- **ShadowFeature** - Shadow mapping
- **TAAFeature** - Temporal Anti-Aliasing
- **MotionBlurFeature** - Motion blur

**API:**
- **register(feature)** - Register feature
- **unregister(featureId)** - Unregister feature
- **get(featureId)** - Get feature
- **enable(featureId)** - Enable feature
- **disable(featureId)** - Disable feature
- **setupAll()** - Setup all features
- **executeAll()** - Execute all features (priority-sorted)
- **cleanupAll()** - Cleanup all features

### Render Graph Compiler

Render graph optimization:

- **compile(graph, options)** - Compile render graph
- **optimizePassOrder** - Optimize pass execution order
- **removeRedundantPasses** - Remove redundant passes
- **resourceAliasing** - Apply resource aliasing
- **passMerging** - Merge compatible passes
- **validate(graph)** - Validate compiled graph

### GPU Resource Lifetime Manager

GPU resource lifetime management:

- **allocate(resource)** - Allocate GPU resource
- **deallocate(resourceId)** - Deallocate GPU resource
- **acquire(resourceId)** - Acquire resource reference
- **release(resourceId)** - Release resource reference
- **setMemoryBudget(budget)** - Set memory budget (MB)
- **getMemoryBudget()** - Get memory budget
- **getCurrentUsage()** - Get current memory usage
- **getStatistics()** - Get resource statistics

**Resource Lifetimes:**
- **Transient** - Short-lived, evictable
- **Persistent** - Long-lived, not evictable
- **FrameGraph** - Frame graph managed

### Multi-threaded Render Submission

Multi-threaded render job submission:

- **submit(job)** - Submit render job
- **createBatch(batchId)** - Create command batch
- **getBatch(batchId)** - Get command batch
- **setWorkerCount(count)** - Set worker count
- **getWorkerCount()** - Get worker count
- **getActiveWorkers()** - Get active worker count
- **getQueueSize()** - Get queue size

**Job Types:**
- **draw** - Draw job
- **compute** - Compute job
- **copy** - Copy job

## Lifecycle System

HongMongKhoiNguyen CLI includes a unified Lifecycle System for managing the lifecycle of all engine components.

### Lifecycle Stages

All components follow a standardized lifecycle:
- **Created** - Component instantiated
- **Initializing** - Component initializing
- **Loading** - Component loading resources
- **Loaded** - Component loaded
- **Starting** - Component starting
- **Running** - Component running
- **Stopping** - Component stopping
- **Stopped** - Component stopped
- **Restarting** - Component restarting
- **Destroyed** - Component destroyed

### Lifecycle Hooks

Components can register hooks for lifecycle events:
- **beforeInitialize** / **afterInitialize**
- **beforeLoad** / **afterLoad**
- **beforeStart** / **afterStart**
- **beforeStop** / **afterStop**
- **beforeDestroy** / **afterDestroy**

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

Components emit events:
- **lifecycleCreated** - When component is created
- **lifecycleStarted** - When component is started
- **lifecycleStopped** - When component is stopped
- **lifecycleDestroyed** - When component is destroyed

### Commands

```bash
# Show lifecycle status
hongmongkhoinguyen lifecycle status

# Start all managed lifecycle components
hongmongkhoinguyen lifecycle start

# Stop all managed lifecycle components
hongmongkhoinguyen lifecycle stop

# Restart all managed lifecycle components
hongmongkhoinguyen lifecycle restart
```

### Architecture

The lifecycle system is composed of:
- **Lifecycle** - Interface defining lifecycle methods
- **BaseLifecycle** - Abstract base class with EventEmitter support
- **LifecycleManager** - Manages multiple lifecycle components
- **LifecycleRegistry** - Registry for lifecycle components
- **LifecycleExecutor** - Executes lifecycle actions with logging
- **LifecycleLogger** - Logging utility for lifecycle operations
- **LifecycleHook** - Hook system for lifecycle events
- **LifecycleContext** - Context for lifecycle operations

### Integration

The following components implement the Lifecycle interface:
- **WorkspaceManager** - Workspace lifecycle management
- **RuntimeManager** - Runtime lifecycle management
- **FrameworkManager** - Framework lifecycle management
- **ModuleInstaller** - Module installation lifecycle

### Example Usage

```bash
# Check lifecycle status
hongmongkhoinguyen lifecycle status

# Start all components
hongmongkhoinguyen lifecycle start

# Stop all components
hongmongkhoinguyen lifecycle stop

# Restart all components
hongmongkhoinguyen lifecycle restart
```

### Design Patterns

- **Registry Pattern** - LifecycleRegistry for component management
- **Observer Pattern** - EventEmitter for lifecycle events
- **State Pattern** - Lifecycle stages as states
- **Template Method** - BaseLifecycle with abstract methods
- **Command Pattern** - LifecycleExecutor for action execution

## Physics Engine System

HongMongKhoiNguyen CLI includes a comprehensive Physics Engine SDK for realistic physics simulation in games and applications.

### Physics Architecture

The physics system sits between the ECS and Engine Loop, providing:
- **PhysicsManager** - Singleton manager for physics worlds and global settings
- **PhysicsWorld** - Individual physics simulation instances with gravity, bodies, colliders, constraints
- **Rigidbody** - Dynamic, static, and kinematic bodies with mass, velocity, forces
- **Collider** - Box, sphere, capsule, mesh, and terrain colliders with collision layers
- **PhysicsMaterial** - Friction, restitution, and combine modes for materials
- **Collision/Trigger** - Event systems for collision and trigger detection
- **Constraint** - Fixed, hinge, slider, spring, distance, and other constraints
- **CharacterController** - Capsule-based character movement with collision
- **VehicleController** - Wheel-based vehicle simulation with suspension
- **Raycast/Overlap/Sweep** - Physics queries for spatial detection
- **Broadphase/Narrowphase** - Collision detection (AABB tree, SAT, GJK, EPA)
- **PhysicsSolver/IslandSolver** - Impulse and constraint solvers
- **ForceGenerator** - Gravity, wind, explosion, buoyancy, spring forces
- **CollisionLayer/CollisionMatrix** - Layer-based collision filtering
- **PhysicsSettings** - Global physics parameters (gravity, iterations, CCD, sleeping)
- **PhysicsDebugger** - Visualization modes for debugging physics
- **PhysicsFactory** - Factory methods for creating physics objects
- **PhysicsRegistry** - Registry for tracking physics objects
- **PhysicsValidator** - Validation for physics configurations

### Physics Commands

```bash
# Start physics engine
hongmongkhoinguyen physics start

# Stop physics engine
hongmongkhoinguyen physics stop

# Pause/resume simulation
hongmongkhoinguyen physics pause
hongmongkhoinguyen physics resume

# List physics worlds
hongmongkhoinguyen physics worlds

# Create/destroy world
hongmongkhoinguyen physics create-world [id]
hongmongkhoinguyen physics destroy-world <id>

# Show statistics
hongmongkhoinguyen physics stats

# Validate configuration
hongmongkhoinguyen physics validate

# Debug mode
hongmongkhoinguyen physics debug enable
hongmongkhoinguyen physics debug disable
hongmongkhoinguyen physics debug list

# Collision layers
hongmongkhoinguyen physics layers list
hongmongkhoinguyen physics layers add <index> <name>
hongmongkhoinguyen physics layers remove <index>

# Collision matrix
hongmongkhoinguyen physics matrix show
hongmongkhoinguyen physics matrix set <layerA> <layerB> <true/false>

# Raycast test
hongmongkhoinguyen physics raycast <x,y,z> <x,y,z> [distance]

# Overlap test
hongmongkhoinguyen physics overlap sphere <x,y,z> <radius>
hongmongkhoinguyen physics overlap box <x,y,z> <x,y,z>

# Sweep test
hongmongkhoinguyen physics sweep sphere <start> <end> <radius>
hongmongkhoinguyen physics sweep box <start> <end> <size>

# Physics settings
hongmongkhoinguyen physics settings show
hongmongkhoinguyen physics settings set <key> <value>
```

### Example Usage

```typescript
import { PhysicsManager, PhysicsFactory, RigidbodyBuilder, ColliderBuilder } from "./physics/index.js";

// Initialize physics
const manager = PhysicsManager.getInstance();
await manager.initialize();

// Create world
const world = manager.createWorld("main-world");

// Create rigidbody
const body = new RigidbodyBuilder()
  .setType("dynamic")
  .setMass(10)
  .build();
world.addBody(body);

// Create collider
const collider = new ColliderBuilder()
  .setType("box")
  .setSize([1, 1, 1])
  .build();
world.addCollider(collider);

// Step simulation
world.step(0.016);

// Raycast
import { PhysicsQuery } from "./physics/index.js";
const hit = PhysicsQuery.raycast([0, 10, 0], [0, -1, 0], 100);
```

### Rigidbody Types

- **Dynamic** - Fully simulated with mass and forces
- **Static** - Immovable, infinite mass
- **Kinematic** - Moved by code, affects dynamic bodies

### Collider Types

- **Box** - Axis-aligned bounding box
- **Sphere** - Spherical collider
- **Capsule** - Capsule-shaped collider
- **Mesh** - Convex mesh collider
- **Terrain** - Heightmap-based terrain

### Constraint Types

- **Fixed** - Locks bodies together
- **Hinge** - Rotational joint
- **Slider** - Linear joint
- **Spring** - Spring force
- **Distance** - Fixed distance
- **ConeTwist** - Conical rotation
- **6DOF** - Full 6 degrees of freedom

### Collision Layers

32 collision layers with configurable collision matrix:
- Default layers: Default, Static, Dynamic, Kinematic, Trigger, Player, Enemy, Projectile
- Custom layers can be added at runtime

### Physics Settings

Configurable parameters:
- Gravity (default: [0, -9.81, 0])
- Solver iterations (default: 8)
- Velocity iterations (default: 8)
- Substeps (default: 4)
- Fixed delta time (default: 0.02s)
- Continuous Collision Detection (CCD)
- Sleeping for performance
- Max bodies and contacts

### Integration

The physics system integrates with:
- **Engine Loop** - Fixed timestep physics updates
- **ECS** - Rigidbody and Collider as components
- **Scene/World** - Physics world per scene
- **Renderer** - Physics debugger visualization
- **EventBus** - Collision and trigger events

## Networking & Multiplayer SDK

HongMongKhoiNguyen CLI includes a comprehensive Networking Engine SDK for building multiplayer games and networked applications.

### Network Core SDK

The Network Core SDK provides the foundational networking infrastructure for the engine.

#### Architecture

The networking system provides support for multiple game modes:
- **Single Player** - Local simulation without networking
- **Multiplayer** - P2P or client-server multiplayer
- **Listen Server** - Server that also acts as a client
- **Dedicated Server** - Standalone server instance
- **MMO Server** - Massively multiplayer architecture

#### Core Components

- **Network** - Core network configuration and state management
- **NetworkManager** - Singleton manager for networking lifecycle
- **NetworkRegistry** - Registry for network entities, components, and connections
- **NetworkFactory** - Factory for creating network objects
- **NetworkSDK** - Main entry point for the Network Engine

#### Transport Layer

- **Transport** - Abstract transport interface
- **TransportType** - TCP, UDP, WebSocket, Local, Custom
- **Socket** - Socket interface for network connections
- **TCPTransport** - Reliable TCP transport
- **UDPTransport** - Unreliable UDP transport
- **WebSocketTransport** - WebSocket-based transport

#### Packet System

- **Packet** - Network packet with header and payload
- **PacketHeader** - Packet metadata (sequence, timestamp, type, channel, priority, compression, encryption, checksum)
- **PacketBuilder** - Builder pattern for packet construction
- **PacketType** - Connection, Disconnection, Heartbeat, ACK, NAK, Data, RPC, Snapshot, Delta, Replication, Input, State, Custom
- **PacketSerializer** - Serialize/deserialize packet data
- **PacketCompressor** - Compress packet payloads
- **PacketEncryption** - Encrypt packet payloads

#### Connection Management

- **Connection** - Individual network connection wrapper
- **ConnectionPool** - Pool for managing multiple connections
- **ConnectionManager** - Manages connection lifecycle

#### Session Management

- **Session** - User session with authentication and data storage
- **SessionManager** - Manages sessions, cleanup, and lookup by user/connection

#### Channel System

- **Channel** - Channel interface for different delivery modes
- **ChannelType** - Reliable, Unreliable, ReliableOrdered, ReliableSequenced, Voice, File, Custom
- **ReliableChannel** - Reliable delivery with ACK tracking
- **UnreliableChannel** - Unreliable delivery without tracking
- **OrderedChannel** - Ordered delivery with buffering

#### Network Managers

- **BandwidthManager** - Tracks and manages bandwidth usage
- **LatencyMonitor** - Monitors network latency with statistics
- **PingManager** - Manages ping/pong for RTT measurement
- **HeartbeatManager** - Manages heartbeat for connection health

#### Network Utilities

- **NetworkStatistics** - Tracks packets sent/received, bytes, RTT, jitter, packet loss, bandwidth
- **NetworkProfiler** - Performance profiling for network operations
- **NetworkSettings** - Configuration settings for network behavior
- **NetworkContext** - Contextual information for network operations
- **NetworkValidator** - Validation for network configurations
- **NetworkLogger** - Logging utility for network operations

#### Network Modes

- **NetworkMode** - Single, Multiplayer, ListenServer, DedicatedServer, MMO
- **NetworkRole** - Host, Client, Server, None
- **NetworkState** - Disconnected, Connecting, Connected, Disconnecting, Error

#### CLI Commands

```bash
# Start the network engine
hongmongkhoinguyen network start

# Stop the network engine
hongmongkhoinguyen network stop

# Connect to a server
hongmongkhoinguyen network connect <host> <port>

# Disconnect from server
hongmongkhoinguyen network disconnect

# Show network statistics
hongmongkhoinguyen network stats

# Validate network configuration
hongmongkhoinguyen network validate

# Ping a server
hongmongkhoinguyen network ping <host> <port>

# Show latency information
hongmongkhoinguyen network latency

# Show bandwidth usage
hongmongkhoinguyen network bandwidth

# Show network version
hongmongkhoinguyen network version

# Show network logs
hongmongkhoinguyen network logs [-l <level>]

# Clear network logs
hongmongkhoinguyen network clear-logs

# Reset network statistics
hongmongkhoinguyen network reset-stats

# Show network settings
hongmongkhoinguyen network settings
```

#### Usage Example

```typescript
import { NetworkSDK } from "@hongmongkhoinguyen/network";

// Initialize the network SDK
const sdk = NetworkSDK.getInstance();
sdk.initialize();

// Connect to a server
sdk.connect("localhost", 8080);

// Access network components
const manager = sdk.getManager();
const statistics = sdk.getStatistics();
const settings = sdk.getSettings();

// Shutdown when done
sdk.shutdown();
```

### Replication Core SDK

The Replication Core SDK provides state synchronization and entity replication for multiplayer games.

#### Core Components

- **ReplicationManager** - Singleton manager for replication lifecycle
- **ReplicationRegistry** - Registry for replicated entities and components
- **ReplicationContext** - Contextual configuration for replication behavior
- **ReplicationFactory** - Factory for creating replication objects
- **ReplicationSDK** - Main entry point for the Replication Engine

#### Replication Rules

- **ReplicationRule** - Rules defining when and how to replicate data
- **ReplicationFrequency** - Always, OnChange, Periodic, Never
- **ReplicationGroup** - Group of entities with shared replication settings
- **ReplicationChannel** - Channel for replication data transmission

#### Entity & Component Replication

- **ReplicationEntity** - Replicated entity wrapper with ownership and priority
- **ReplicationComponent** - Replicated component with dirty tracking
- **EntityReplication** - Entity-level replication management
- **ComponentReplication** - Component-level replication management
- **TransformReplication** - Transform (position, rotation, scale) replication
- **StateReplication** - Generic state replication with key-value pairs

#### Snapshot System

- **Snapshot** - World state snapshot at a specific tick
- **SnapshotBuffer** - Circular buffer for recent snapshots
- **SnapshotHistory** - Long-term snapshot storage with lookup
- **DeltaCompression** - Compute and apply delta compression for bandwidth optimization

#### Interest & Relevancy

- **InterestManager** - Manage client interest in entities
- **VisibilityManager** - Track entity visibility to clients
- **RelevancySystem** - Distance-based relevancy calculation
- **LODReplication** - Level of Detail based on distance
- **LODLevel** - High, Medium, Low detail levels

#### Replication Utilities

- **ReplicationStatistics** - Track entities, components, snapshots, bandwidth
- **ReplicationProfiler** - Performance profiling for replication operations
- **ReplicationValidator** - Validation for replication configurations
- **ReplicationLogger** - Logging utility for replication operations

#### CLI Commands

```bash
# Start the replication system
hongmongkhoinguyen replication start

# Stop the replication system
hongmongkhoinguyen replication stop

# Show replication statistics
hongmongkhoinguyen replication stats

# Validate replication configuration
hongmongkhoinguyen replication validate

# Show replication version
hongmongkhoinguyen replication version

# Show replication logs
hongmongkhoinguyen replication logs [-l <level>]

# Clear replication logs
hongmongkhoinguyen replication clear-logs

# Reset replication statistics
hongmongkhoinguyen replication reset-stats

# Show replication settings
hongmongkhoinguyen replication settings
```

#### Usage Example

```typescript
import { ReplicationSDK } from "@hongmongkhoinguyen/replication";

// Initialize the replication SDK
const sdk = ReplicationSDK.getInstance();
sdk.initialize();

// Access replication components
const manager = sdk.getManager();
const registry = manager.getRegistry();
const context = manager.getContext();
const statistics = manager.getStatistics();

// Configure replication settings
context.setTickRate(30);
context.setSnapshotInterval(100);
context.setDeltaCompressionEnabled(true);
context.setInterestManagementEnabled(true);
context.setRelevanceRadius(1000);

// Shutdown when done
sdk.shutdown();
```

- **RPCManager** - Remote Procedure Call management
- **RPCCall** - RPC call definition
- **RPCDefinition** - RPC method registration
- Client-to-server and server-to-client RPCs
- Broadcast RPCs to all clients

### Server System

- **ServerManager** - Singleton manager for server system
- **ServerRegistry** - Registry for all server instances
- **ServerContext** - Server configuration context
- **Server** - Base server class with type and status
- **ServerType** - Login, Gateway, World, Zone, Instance, Match
- **ServerStatus** - Starting, Running, Stopping, Stopped, Error
- **DedicatedServer** - Dedicated server with auto-restart
- **LoginServer** - Authentication and login server
- **GatewayServer** - Connection gateway with load balancing
- **WorldServer** - World management server
- **ZoneServer** - Zone-specific entity management
- **InstanceServer** - Dynamic instance management
- **MatchServer** - Matchmaking and match management
- **ClusterManager** - Cluster node management
- **ServerNode** - Individual cluster node
- **LoadBalancer** - Load balancing with multiple strategies
- **LoadBalanceStrategy** - RoundRobin, LeastConnections, LeastLoad, Random
- **PersistenceManager** - Data persistence management
- **SaveManager** - Save game state management
- **DatabaseSync** - Database synchronization
- **ServerStatistics** - Server performance statistics
- **ServerProfiler** - Server operation profiling
- **ServerValidator** - Server configuration validation
- **ServerLogger** - Server logging with levels

#### Server CLI Commands

```bash
# Start server system
hongmongkhoinguyen server start

# Stop server system
hongmongkhoinguyen server stop

# Show server statistics
hongmongkhoinguyen server stats

# Validate server configuration
hongmongkhoinguyen server validate

# Show server version
hongmongkhoinguyen server version

# Show server logs
hongmongkhoinguyen server logs

# Clear server logs
hongmongkhoinguyen server clear-logs

# Reset server statistics
hongmongkhoinguyen server reset-stats

# Show server settings
hongmongkhoinguyen server settings
```

#### Server Usage Example

```typescript
import { ServerSDK, Server, ServerType, WorldServer } from "@universe/server";

// Initialize server SDK
const sdk = ServerSDK.getInstance();
sdk.initialize();

// Create a world server
const worldServer = new WorldServer(
  "world-1",
  "localhost",
  8080,
  100,  // max players
  "us-east",
  "world-001",
  10  // max zones
);

// Start the server
worldServer.start();
worldServer.setStatus(ServerStatus.Running);

// Register server
const registry = sdk.getManager().getRegistry();
registry.registerServer(worldServer);

// Access statistics
const stats = sdk.getManager().getStatistics();
stats.incrementTotalServers();
stats.incrementActiveServers();
stats.addTotalPlayers(50);

// Configure context
const context = sdk.getManager().getContext();
context.setMaxPlayers(100);
context.setTickRate(30);
context.setRegion("us-east");
context.setPersistenceEnabled(true);
context.setClusteringEnabled(false);
```

### Replication System

- **ReplicationManager** - Manages replicated entities and fields
- **ReplicatedField** - Individual replicated property
- **FieldType** - Number, String, Boolean, Vector3, Quaternion, etc.
- Delta replication for bandwidth optimization

### Snapshot System

- **Snapshot** - World state snapshot at a tick
- **SnapshotBuffer** - Buffer of recent snapshots
- **SnapshotInterpolation** - Interpolate between snapshots for smooth rendering
- EntityState - Individual entity state in snapshot

### Prediction & Rollback

- **Prediction** - Client-side input prediction
- **Rollback** - Server-side state rollback for validation
- **LagCompensation** - Client-side lag compensation for hit detection
- Input buffering and replay

### Interest & Visibility

- **InterestManager** - Manages interest areas (AOI)
- **VisibilityManager** - High-level visibility queries
- **InterestType** - AOI, Distance, Region
- Area of Interest for bandwidth optimization

### Authority & Ownership

- **AuthorityMode** - Server, Client, Shared
- **Ownership** - Entity ownership management
- Authority transfer and revocation
- Ownership validation

### Network Time

- **NetworkTime** - Server/client time synchronization
- **TickSynchronizer** - Tick rate management
- Time offset and scale
- Network time vs local time

### Channels & Reliability

- **ChannelType** - Reliable, Unreliable, Sequenced, Ordered
- **Reliability** - ACK/NAK handling, retransmission
- Packet sequence tracking
- RTT estimation

### Bandwidth & Compression

- **BandwidthManager** - Upload/download bandwidth limits
- **Compression** - Data compression algorithms
- Delta compression for state updates
- Bandwidth usage tracking

### Heartbeat

- **Heartbeat** - Periodic heartbeat sending
- Connection keep-alive
- Timeout detection

### Debugging & Statistics

- **NetworkDebugger** - Debug mode for logging
- **NetworkStatistics** - Packet, byte, RTT, jitter, packet loss tracking
- Bandwidth usage statistics
- Replication count tracking

### Network Settings

Configurable parameters:
- Port (default: 7777)
- Max connections (default: 100)
- Tick rate (default: 30)
- Snapshot rate (default: 20)
- Prediction enabled (default: true)
- Interpolation enabled (default: true)
- Rollback enabled (default: true)
- Compression enabled (default: true)
- Encryption enabled (default: false)
- Timeout (default: 30000ms)
- Heartbeat interval (default: 1000ms)

### Commands

```bash
# Start networking (server or client)
hongmongkhoinguyen network start server [port]
hongmongkhoinguyen network start client <address> [port]

# Stop networking
hongmongkhoinguyen network stop

# Connect to server
hongmongkhoinguyen network connect <address> [port]

# Disconnect from server
hongmongkhoinguyen network disconnect

# Server management
hongmongkhoinguyen network server start [port]
hongmongkhoinguyen network server stop
hongmongkhoinguyen network server status

# Client management
hongmongkhoinguyen network client status

# Show network statistics
hongmongkhoinguyen network stats

# List active sessions
hongmongkhoinguyen network sessions

# Validate network configuration
hongmongkhoinguyen network validate

# Replication management
hongmongkhoinguyen network replication status
hongmongkhoinguyen network replication entities

# Snapshot management
hongmongkhoinguyen network snapshot status
hongmongkhoinguyen network snapshot buffer

# Debug mode control
hongmongkhoinguyen network debug enable
hongmongkhoinguyen network debug disable
hongmongkhoinguyen network debug list

# Network settings management
hongmongkhoinguyen network settings show
hongmongkhoinguyen network settings set <key> <value>
```

### Integration

The networking system integrates with:
- **Engine Loop** - Network tick updates
- **ECS** - NetworkEntity and NetworkComponent as components
- **Scene/World** - NetworkWorld per scene
- **EventBus** - Network events (connected, disconnected, data)
- **Physics** - Lag compensation for hit detection

### Example Usage

```bash
# Start a dedicated server on port 7777
hongmongkhoinguyen network start server 7777

# Connect as a client
hongmongkhoinguyen network start client 127.0.0.1 7777

# Show network statistics
hongmongkhoinguyen network stats

# Show server status
hongmongkhoinguyen network server status

# Configure network settings
hongmongkhoinguyen network settings set tickRate 60
hongmongkhoinguyen network settings set enablePrediction true
```

### Design Patterns

- **Singleton Pattern** - NetworkManager for global state
- **Observer Pattern** - EventEmitter for network events
- **Factory Pattern** - NetworkFactory for object creation
- **Registry Pattern** - NetworkRegistry for entity/component tracking
- **Builder Pattern** - PacketBuilder for packet construction
- **State Pattern** - Network states as state machine

## Multiplayer Module

The Multiplayer module provides high-level multiplayer game functionality including client-server architecture, authority and ownership management, RPC system, prediction and rollback, synchronization, and gameplay replication.

### Core Components

#### MultiplayerManager
- Singleton manager for the entire multiplayer system
- Manages registry, context, statistics, profiler, validator, and logger
- Provides initialization and shutdown methods

#### MultiplayerRegistry
- Static registry for clients and servers
- Client and server registration, retrieval, counting, and clearing

#### MultiplayerContext
- Configuration context for multiplayer settings
- Max players, tick rate, prediction, rollback, and RPC enable flags
- Cloning support for configuration copies

### Client-Server Architecture

#### Client
- Client class with ClientState enum (Disconnected, Connecting, Connected, Disconnecting)
- Connection management, ping tracking, state transitions
- Cloning support for client instances

#### Server
- Server class with ServerState enum (Stopped, Starting, Running, Stopping)
- Player management, lifecycle control, state transitions
- Cloning support for server instances

#### Host
- Combines Client and Server instances for listen server mode
- Lifecycle methods for starting and stopping both client and server
- State queries for combined status

### Authority & Ownership

#### AuthorityManager
- Manages authority modes (Server, Client, Shared) per entity
- Setting, getting, checking, and clearing authorities
- Authority validation for entity operations

#### OwnershipManager
- Manages ownership of entities by clients
- Setting, getting, transferring ownership
- Querying owned entities per client

### RPC System

#### RPCManager
- Manages RPC method registration and unregistration
- Calling RPC methods with arguments
- Serialization and deserialization support

#### RPCRegistry
- Registry for RPC method handlers
- Registration, retrieval, checking, and clearing methods

#### RPCSerializer
- Serializes and deserializes RPCCall objects
- JSON-based serialization for network transmission

### Prediction & Rollback

#### PredictionManager
- Manages prediction buffer for client-side prediction
- Adding predictions, retrieving by index
- Buffer size management and clearing

#### RollbackManager
- Manages state history for server-side rollback
- Saving state, rollback retrieval by tick
- Trimming history and clearing

#### LagCompensation
- Manages client lag compensation
- Setting lag per client, compensating time
- Clearing lag data

### Synchronization

#### TickSynchronizer
- Manages tick rate and current tick
- Tick timing and advancement
- Reset functionality

#### StateSynchronizer
- Manages server and client states
- Setting, getting, removing states
- Clearing all states

#### NetworkClock
- Manages server time, client offset, time scale
- Synchronization status tracking
- Network time calculation

### Buffers

#### CommandBuffer
- Manages buffer of commands
- Add, get, remove, filter, clear operations
- Size management

#### InputBuffer
- Manages inputs keyed by tick
- Add, get, retrieve since tick, remove
- Buffer trimming and clearing

#### ReplayBuffer
- Manages replay frames
- Add, get by tick, get range
- Max frame size management and clearing

### Interest & Gameplay Replication

#### InterestGroup
- Manages group membership for interest-based replication
- Radius, center, membership checks
- Cloning support

#### GameplayReplication
- Manages entities and components for gameplay replication
- Add, get, remove entities and components
- Enable/disable and clearing

### Multiplayer Utilities

#### MultiplayerStatistics
- Tracks multiplayer metrics (total clients, servers, connections, RPCs, predictions, rollbacks)
- Increment and reset methods

#### MultiplayerProfiler
- Performance profiling for multiplayer operations
- Enabling, disabling, starting, ending profiles
- Average calculation

#### MultiplayerValidator
- Validation for Client, Server, and Host objects
- ValidationResult with validity and error messages

#### MultiplayerLogger
- LogLevel enum (Debug, Info, Warning, Error)
- Log entry management, filtering, clearing

### CLI Commands

```bash
# Start the multiplayer system
hongmongkhoinguyen multiplayer start

# Stop the multiplayer system
hongmongkhoinguyen multiplayer stop

# Show multiplayer statistics
hongmongkhoingyen multiplayer stats

# Validate multiplayer configuration
hongmongkhoinguyen multiplayer validate

# Show multiplayer version
hongmongkhoinguyen multiplayer version

# Show multiplayer logs
hongmongkhoinguyen multiplayer logs

# Clear multiplayer logs
hongmongkhoinguyen multiplayer clear-logs

# Reset multiplayer statistics
hongmongkhoinguyen multiplayer reset-stats

# Show multiplayer settings
hongmongkhoinguyen multiplayer settings
```

### Integration

The multiplayer system integrates with:
- **Network Module** - Low-level networking for client-server communication
- **Replication Module** - Entity and component replication
- **Server Module** - Dedicated server functionality
- **Engine Loop** - Multiplayer tick updates
- **ECS** - Multiplayer entities and components
- **EventBus** - Multiplayer events (connected, disconnected, RPC)

### Example Usage

```bash
# Start the multiplayer system
hongmongkhoinguyen multiplayer start

# Show statistics
hongmongkhoinguyen multiplayer stats

# View settings
hongmongkhoinguyen multiplayer settings

# Stop the multiplayer system
hongmongkhoinguyen multiplayer stop
```

### Design Patterns

- **Singleton Pattern** - MultiplayerManager for global state
- **Registry Pattern** - MultiplayerRegistry for client/server tracking
- **Context Pattern** - MultiplayerContext for configuration
- **State Pattern** - ClientState and ServerState enums
- **Manager Pattern** - AuthorityManager, OwnershipManager, RPCManager, etc.
- **Buffer Pattern** - CommandBuffer, InputBuffer, ReplayBuffer
- **Strategy Pattern** - Different transport implementations

## Editor Module

The Editor module provides a comprehensive editor framework similar to Unity Editor / Unreal Editor, including window management, docking, hierarchy, inspector, scene view, game view, asset browser, console, profiler, gizmos, handles, camera, viewport, undo/redo, selection, clipboard, commands, shortcuts, menus, toolbar, and status bar.

### Core Components

#### Editor
- Editor class with EditorState enum (Stopped, Starting, Running, Paused, Stopping)
- Project path management, state transitions
- Cloning support for editor instances

#### EditorContext
- Configuration context for editor settings
- Max undo steps, autosave interval, grid settings, theme, language
- Cloning support for configuration copies

#### EditorManager
- Singleton manager for the entire editor system
- Manages registry, context, statistics, profiler, validator, and logger
- Provides initialization and shutdown methods

#### EditorRegistry
- Static registry for editors
- Editor registration, retrieval, counting, and clearing

#### EditorFactory
- Factory methods for creating editors with different configurations
- Support for context-based and project-based editor creation

#### EditorBuilder
- Builder pattern for constructing editors with fluent API
- Chainable methods for setting various editor properties

### Window System

#### EditorWindow
- Base window class with WindowState enum (Normal, Minimized, Maximized, Closed)
- Title, icon, position, size, visibility, focus, dockable, floating properties
- Render, update, open, close, minimize, maximize, restore methods

#### EditorLayout
- Layout management with save/load/export/import functionality
- DockPosition enum (Left, Right, Top, Bottom, Center, Floating)
- Window layout data structure with position and size information

#### EditorDocking
- Docking system with predefined dock zones
- Dock left, right, top, bottom, center, float operations
- Split vertical, split horizontal, tab group support
- Dock zone management and window assignment

#### EditorWorkspace
- Workspace management for opened projects and scenes
- Manages windows, layout, docking, selection, clipboard, history, preferences
- Save and load workspace functionality

### Editor Windows

#### HierarchyWindow
- Displays world, scene, entity, prefab hierarchy
- Rename, delete, duplicate, drag-drop, reparent operations
- Search, expand, collapse functionality
- Hierarchy item management with parent-child relationships

#### InspectorWindow
- Displays entity components and properties
- Component management (add, remove, copy, paste)
- Property editing with reflection support
- Multi-selection support

#### SceneWindow
- Scene view with orbit and fly camera modes
- View modes (Shaded, Wireframe, Textured)
- Grid, axis, skybox, frustum display options
- Pan, orbit, zoom, reset view operations

#### GameWindow
- Game view with PlayState enum (Stopped, Playing, Paused)
- Play, pause, stop, step functionality
- Resolution, aspect ratio, fullscreen settings
- Statistics display toggle

#### AssetBrowserWindow
- Asset browsing with folders, search, tags
- Import, export, rename, move, duplicate, delete operations
- Thumbnail and preview support
- Filtered asset retrieval

#### ConsoleWindow
- Console log display with level filtering
- Log entry management with timestamps
- Search, collapse, clear functionality
- Error and warning filtering

#### ProfilerWindow
- Performance profiling for CPU, GPU, memory, physics, animation, audio, networking, rendering
- Data point management with configurable maximum
- Average calculation for various metrics
- Enable/disable toggle

### Selection and Clipboard

#### SelectionManager
- Manages selection of entities, scenes, and assets
- Select, deselect, toggle operations
- Multi-selection support
- Selection count and has-selection queries

#### Clipboard
- Clipboard data management with type and data structure
- Copy, cut, paste, duplicate operations
- Data type and content retrieval
- Clear and duplicate functionality

### Undo/Redo System

#### HistoryManager
- Manages undo and redo stacks with configurable capacity
- Push, undo, redo operations with action execution
- CanUndo, canRedo queries
- Clear and capacity management

#### UndoManager
- Wrapper around HistoryManager for undo operations
- Simplified undo-focused interface

#### RedoManager
- Wrapper around HistoryManager for redo operations
- Simplified redo-focused interface

### Gizmos and Handles

#### Gizmo
- Base gizmo class with GizmoType enum (Move, Rotate, Scale, Rect, Universal)
- Visible and enabled state management
- Render functionality

#### Handle
- Base handle class with HandleType enum (Transform, Bounds, Spline, Bezier, Path, Camera, Light, Collider)
- Position, rotation, scale management
- Visible state and render functionality

#### TransformHandle
- Transform-specific handle with TransformMode enum (Translate, Rotate, Scale)
- CoordinateSpace enum (World, Local)
- Snap enabled/value configuration
- Transform mode and coordinate space management

### Camera and Viewport

#### EditorCamera
- Camera with CameraMode enum (Orbit, Fly, Pan)
- Position, rotation, FOV, near/far planes, zoom management
- Orbit, pan, zoom operations
- Reset functionality

#### Viewport
- Viewport with camera association
- Rect management (x, y, width, height)
- Grid, axis, skybox display options
- Render functionality

### Preferences and Settings

#### EditorPreferences
- User preferences for theme, language, font size
- Grid settings (show, snap, size)
- Autosave configuration (enabled, interval)
- Max undo steps setting
- Reset and clone functionality

#### EditorSettings
- Editor settings similar to preferences
- Configuration for editor behavior
- Reset and clone functionality

### Commands and Shortcuts

#### EditorCommand
- Command with CommandType enum (OpenProject, Save, SaveAll, NewScene, Build, Play, Pause, Stop, ImportAsset, Refresh, Recompile)
- CommandHandler interface with execute and canExecute methods
- Command execution with validation
- Clone functionality

#### EditorShortcut
- Shortcut with key combination (key, ctrl, shift, alt)
- Command association and enabled state
- Key matching functionality
- Clone functionality

#### ShortcutRegistry
- Registry for editor shortcuts
- Default shortcuts registration (copy, paste, undo, redo, delete, rename, duplicate, save, saveAll, play)
- Shortcut registration, retrieval, key-based lookup
- Clear functionality

### UI Components

#### EditorMenu
- Menu system with predefined menus (File, Edit, Assets, GameObject, Component, Window, Tools, Build, Help)
- MenuItem structure with label, shortcut, enabled, checked, action, children
- Menu execution and item management
- Set enabled/checked functionality

#### EditorToolbar
- Toolbar with ToolType enum (Select, Move, Rotate, Scale, Pan, Zoom)
- CoordinateSpace enum (World, Local, Screen)
- Snap enabled/value configuration
- Play, pause, stop, step state management
- Tool and coordinate space management

#### EditorStatusBar
- Status bar with FPS, memory, objects, triangles, draw calls
- Selection, build target, git branch display
- Update and reset functionality
- Clone functionality

### Editor Utilities

#### EditorValidator
- Validation for Editor objects
- ValidationResult with validity and error messages
- Editor ID and project path validation

#### EditorLogger
- LogLevel enum (Debug, Info, Warning, Error)
- Log entry management with timestamps
- Level-based filtering
- Clear and min-level configuration

#### EditorStatistics
- Tracks editor metrics (total editors, windows, commands, undo operations, redo operations)
- Increment and reset methods

### CLI Commands

```bash
# Start the editor
hongmongkhoinguyen editor start

# Stop the editor
hongmongkhoinguyen editor stop

# Show editor status
hongmongkhoinguyen editor status

# List all editor windows
hongmongkhoinguyen editor windows

# Show layout information
hongmongkhoinguyen editor layout

# Show profiler information
hongmongkhoinguyen editor profiler

# Show console logs
hongmongkhoinguyen editor console

# Validate editor configuration
hongmongkhoinguyen editor validate

# Show editor preferences
hongmongkhoinguyen editor preferences

# Show editor version
hongmongkhoinguyen editor version
```

### Integration

The editor system integrates with:
- **Project Module** - Project and workspace management
- **Runtime Module** - Game runtime for play mode
- **Scene Module** - Scene editing and management
- **World Module** - World editing and management
- **Entity Module** - Entity creation and manipulation
- **Component Module** - Component editing
- **Asset Module** - Asset browsing and management
- **Rendering Module** - Scene and game view rendering
- **Physics Module** - Physics simulation in editor
- **Animation Module** - Animation editing
- **Audio Module** - Audio editing
- **AI Module** - AI editing
- **Networking Module** - Multiplayer editing
- **EventBus** - Editor events

### Example Usage

```bash
# Start the editor
hongmongkhoinguyen editor start

# Show status
hongmongkhoinguyen editor status

# View preferences
hongmongkhoinguyen editor preferences

# Stop the editor
hongmongkhoinguyen editor stop
```

### Design Patterns

- **Singleton Pattern** - EditorManager for global state
- **Registry Pattern** - EditorRegistry for editor tracking
- **Context Pattern** - EditorContext for configuration
- **State Pattern** - EditorState, WindowState, PlayState enums
- **Manager Pattern** - Various managers (SelectionManager, HistoryManager, etc.)
- **Factory Pattern** - EditorFactory for editor creation
- **Builder Pattern** - EditorBuilder for fluent editor construction
- **Command Pattern** - EditorCommand for command execution
- **Memento Pattern** - HistoryManager for undo/redo
- **Observer Pattern** - Event-driven updates
- **Composite Pattern** - Hierarchy item structure
- **Strategy Pattern** - Different tool and camera implementations

