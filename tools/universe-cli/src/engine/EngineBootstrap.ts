import { GameLoop } from "./GameLoop.js";

export class EngineBootstrap {
  private gameLoop: GameLoop;

  constructor() {
    this.gameLoop = new GameLoop();
  }

  bootstrap(): void {
    console.log("Bootstrapping Engine...");
    this.gameLoop.start();
  }

  shutdown(): void {
    console.log("Shutting down Engine...");
    this.gameLoop.stop();
  }

  getGameLoop(): GameLoop {
    return this.gameLoop;
  }
}
