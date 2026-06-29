import { Command } from "commander";
import { PhysicsManager, PhysicsWorld, PhysicsSettings, PhysicsDebugger, PhysicsValidator, PhysicsQuery, CollisionLayer, CollisionMatrix, PhysicsFactory } from "../physics/index.js";

export const physicsCommand = new Command("physics");

physicsCommand
  .description("Physics engine management commands");

physicsCommand
  .command("start")
  .description("Start the physics engine")
  .action(async () => {
    const manager = PhysicsManager.getInstance();
    await manager.initialize();
    console.log("Physics engine started");
  });

physicsCommand
  .command("stop")
  .description("Stop the physics engine")
  .action(async () => {
    const manager = PhysicsManager.getInstance();
    await manager.shutdown();
    console.log("Physics engine stopped");
  });

physicsCommand
  .command("pause")
  .description("Pause physics simulation")
  .action(() => {
    const manager = PhysicsManager.getInstance();
    manager.pause();
    console.log("Physics simulation paused");
  });

physicsCommand
  .command("resume")
  .description("Resume physics simulation")
  .action(() => {
    const manager = PhysicsManager.getInstance();
    manager.resume();
    console.log("Physics simulation resumed");
  });

physicsCommand
  .command("worlds")
  .description("List all physics worlds")
  .action(() => {
    const manager = PhysicsManager.getInstance();
    const worlds = manager.getWorlds();
    console.log("Physics Worlds:");
    if (worlds.length === 0) {
      console.log("  No worlds created");
    } else {
      for (const world of worlds) {
        console.log(`  - ${world.id} (Bodies: ${world.getBodies().length}, Colliders: ${world.getColliders().length})`);
      }
    }
  });

physicsCommand
  .command("create-world")
  .description("Create a new physics world")
  .argument("[id]", "World ID")
  .action((id) => {
    const manager = PhysicsManager.getInstance();
    const world = manager.createWorld(id);
    console.log(`Created world: ${world.id}`);
  });

physicsCommand
  .command("destroy-world")
  .description("Destroy a physics world")
  .argument("<id>", "World ID")
  .action((id) => {
    const manager = PhysicsManager.getInstance();
    manager.destroyWorld(id);
    console.log(`Destroyed world: ${id}`);
  });

physicsCommand
  .command("stats")
  .description("Show physics statistics")
  .action(() => {
    const manager = PhysicsManager.getInstance();
    const worlds = manager.getWorlds();
    console.log("Physics Statistics:");
    console.log(`  Worlds: ${worlds.length}`);
    for (const world of worlds) {
      console.log(`  World ${world.id}:`);
      console.log(`    Bodies: ${world.getBodies().length}`);
      console.log(`    Colliders: ${world.getColliders().length}`);
      console.log(`    Constraints: ${world.getConstraints().length}`);
      console.log(`    Gravity: ${world.getGravity()}`);
    }
  });

physicsCommand
  .command("validate")
  .description("Validate physics configuration")
  .action(() => {
    const validator = new PhysicsValidator();
    const result = validator.validateCurrent();
    console.log("Physics Validation:");
    console.log(`  Valid: ${result.valid}`);
    if (result.errors.length > 0) {
      console.log("  Errors:");
      for (const error of result.errors) {
        console.log(`    - ${error}`);
      }
    }
    if (result.warnings.length > 0) {
      console.log("  Warnings:");
      for (const warning of result.warnings) {
        console.log(`    - ${warning}`);
      }
    }
  });

physicsCommand
  .command("debug")
  .description("Debug mode control")
  .argument("<mode>", "Debug mode (enable, disable, list)")
  .action((mode) => {
    const physicsDebugger = new PhysicsDebugger();
    if (mode === "enable") {
      physicsDebugger.enable();
      console.log("Physics debug mode enabled");
    } else if (mode === "disable") {
      physicsDebugger.disable();
      console.log("Physics debug mode disabled");
    } else if (mode === "list") {
      console.log("Debug Modes:");
      console.log(`  Enabled: ${physicsDebugger.isEnabled()}`);
      console.log(`  Active Modes: ${physicsDebugger.getModes().join(", ")}`);
    }
  });

physicsCommand
  .command("layers")
  .description("Collision layer management")
  .argument("<action>", "Action (list, add, remove)")
  .argument("[index]", "Layer index (for add/remove)")
  .argument("[name]", "Layer name (for add)")
  .action((action, index, name) => {
    const layer = new CollisionLayer();
    if (action === "list") {
      console.log("Collision Layers:");
      const layers = layer.getLayers();
      for (const [idx, layerName] of layers.entries()) {
        console.log(`  ${idx}: ${layerName}`);
      }
      console.log(`  Max Layers: ${layer.getMaxLayers()}`);
    } else if (action === "add" && index !== undefined && name) {
      const idx = parseInt(index);
      const success = layer.addLayer(idx, name);
      if (success) {
        console.log(`Added layer: ${name} at index ${idx}`);
      } else {
        console.log(`Failed to add layer at index ${idx}`);
      }
    } else if (action === "remove" && index !== undefined) {
      const idx = parseInt(index);
      const success = layer.removeLayer(idx);
      if (success) {
        console.log(`Removed layer at index ${idx}`);
      } else {
        console.log(`Failed to remove layer at index ${idx}`);
      }
    }
  });

physicsCommand
  .command("matrix")
  .description("Collision matrix management")
  .argument("<action>", "Action (show, set)")
  .argument("[layerA]", "Layer A index")
  .argument("[layerB]", "Layer B index")
  .argument("[value]", "Collision value (true/false)")
  .action((action, layerA, layerB, value) => {
    const matrix = new CollisionMatrix();
    if (action === "show") {
      console.log("Collision Matrix:");
      for (let i = 0; i < 32; i++) {
        for (let j = 0; j < 32; j++) {
          if (matrix.getCollision(i, j)) {
            console.log(`  Layer ${i} <-> Layer ${j}: enabled`);
          }
        }
      }
    } else if (action === "set" && layerA !== undefined && layerB !== undefined && value !== undefined) {
      const la = parseInt(layerA);
      const lb = parseInt(layerB);
      const val = value === "true";
      matrix.setCollision(la, lb, val);
      console.log(`Set collision: Layer ${la} <-> Layer ${lb} = ${val}`);
    }
  });

physicsCommand
  .command("raycast")
  .description("Perform a raycast test")
  .argument("<origin>", "Origin (x,y,z)")
  .argument("<direction>", "Direction (x,y,z)")
  .argument("[distance]", "Max distance")
  .action((origin, direction, distance) => {
    const originArr = origin.split(",").map(Number) as [number, number, number];
    const dirArr = direction.split(",").map(Number) as [number, number, number];
    const maxDist = distance ? parseFloat(distance) : 1000;
    const hit = PhysicsQuery.raycast(originArr, dirArr, maxDist);
    console.log("Raycast Result:");
    if (hit) {
      console.log(`  Hit: ${hit.collider}`);
      console.log(`  Point: ${hit.point}`);
      console.log(`  Distance: ${hit.distance}`);
    } else {
      console.log("  No hit");
    }
  });

physicsCommand
  .command("overlap")
  .description("Perform an overlap test")
  .argument("<type>", "Overlap type (sphere, box)")
  .argument("<position>", "Position (x,y,z)")
  .argument("[params]", "Parameters (radius for sphere, size for box)")
  .action((type, position, params) => {
    const posArr = position.split(",").map(Number) as [number, number, number];
    let colliders;
    if (type === "sphere" && params) {
      const radius = parseFloat(params);
      colliders = PhysicsQuery.overlapSphere(posArr, radius);
    } else if (type === "box" && params) {
      const size = params.split(",").map(Number) as [number, number, number];
      colliders = PhysicsQuery.overlapBox(posArr, size);
    } else {
      console.log("Invalid overlap type or missing parameters");
      return;
    }
    console.log("Overlap Result:");
    console.log(`  Colliders found: ${colliders.length}`);
    for (const collider of colliders) {
      console.log(`    - ${collider.id}`);
    }
  });

physicsCommand
  .command("sweep")
  .description("Perform a sweep test")
  .argument("<type>", "Sweep type (sphere, box)")
  .argument("<start>", "Start position (x,y,z)")
  .argument("<end>", "End position (x,y,z)")
  .argument("[params]", "Parameters (radius for sphere, size for box)")
  .action((type, start, end, params) => {
    const startArr = start.split(",").map(Number) as [number, number, number];
    const endArr = end.split(",").map(Number) as [number, number, number];
    let hit;
    if (type === "sphere" && params) {
      const radius = parseFloat(params);
      hit = PhysicsQuery.sweepSphere(startArr, endArr, radius);
    } else if (type === "box" && params) {
      const size = params.split(",").map(Number) as [number, number, number];
      hit = PhysicsQuery.sweepBox(startArr, endArr, size);
    } else {
      console.log("Invalid sweep type or missing parameters");
      return;
    }
    console.log("Sweep Result:");
    if (hit) {
      console.log(`  Hit: ${hit.collider}`);
      console.log(`  Point: ${hit.point}`);
      console.log(`  Distance: ${hit.distance}`);
    } else {
      console.log("  No hit");
    }
  });

physicsCommand
  .command("settings")
  .description("Physics settings management")
  .argument("<action>", "Action (show, set)")
  .argument("[key]", "Setting key")
  .argument("[value]", "Setting value")
  .action((action, key, value) => {
    const settings = new PhysicsSettings();
    if (action === "show") {
      console.log("Physics Settings:");
      console.log(`  Gravity: ${settings.getGravity()}`);
      console.log(`  Solver Iterations: ${settings.getSolverIterations()}`);
      console.log(`  Velocity Iterations: ${settings.getVelocityIterations()}`);
      console.log(`  Substeps: ${settings.getSubsteps()}`);
      console.log(`  Fixed Delta Time: ${settings.getFixedDeltaTime()}`);
      console.log(`  CCD: ${settings.getCCD()}`);
      console.log(`  Sleeping: ${settings.getSleeping()}`);
      console.log(`  Max Bodies: ${settings.getMaxBodies()}`);
      console.log(`  Max Contacts: ${settings.getMaxContacts()}`);
    } else if (action === "set" && key && value) {
      switch (key) {
        case "gravity":
          const grav = value.split(",").map(Number) as [number, number, number];
          settings.setGravity(grav);
          break;
        case "solverIterations":
          settings.setSolverIterations(parseInt(value));
          break;
        case "velocityIterations":
          settings.setVelocityIterations(parseInt(value));
          break;
        case "substeps":
          settings.setSubsteps(parseInt(value));
          break;
        case "ccd":
          settings.setCCD(value === "true");
          break;
        case "sleeping":
          settings.setSleeping(value === "true");
          break;
        default:
          console.log(`Unknown setting: ${key}`);
          return;
      }
      console.log(`Set ${key} = ${value}`);
    }
  });
