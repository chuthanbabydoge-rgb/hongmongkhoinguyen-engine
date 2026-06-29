import { describe, it, expect, beforeEach } from "vitest";
import { HistoryManager, HistoryAction } from "../../src/editor/HistoryManager.js";
import { UndoManager } from "../../src/editor/UndoManager.js";
import { RedoManager } from "../../src/editor/RedoManager.js";

describe("HistoryManager", () => {
  let history: HistoryManager;

  beforeEach(() => {
    history = new HistoryManager(10);
  });

  it("should create history manager", () => {
    expect(history).toBeDefined();
  });

  it("should push action", () => {
    const action: HistoryAction = {
      type: "test",
      description: "Test action",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    };
    history.push(action);
    expect(history.getUndoCount()).toBe(1);
  });

  it("should undo action", () => {
    let undone = false;
    const action: HistoryAction = {
      type: "test",
      description: "Test action",
      undo: () => { undone = true; },
      redo: () => {},
      timestamp: Date.now()
    };
    history.push(action);
    history.undo();
    expect(undone).toBe(true);
    expect(history.getUndoCount()).toBe(0);
  });

  it("should redo action", () => {
    let redone = false;
    const action: HistoryAction = {
      type: "test",
      description: "Test action",
      undo: () => {},
      redo: () => { redone = true; },
      timestamp: Date.now()
    };
    history.push(action);
    history.undo();
    history.redo();
    expect(redone).toBe(true);
    expect(history.getUndoCount()).toBe(1);
  });

  it("should check can undo", () => {
    expect(history.canUndo()).toBe(false);
    history.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    expect(history.canUndo()).toBe(true);
  });

  it("should check can redo", () => {
    expect(history.canRedo()).toBe(false);
    history.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    history.undo();
    expect(history.canRedo()).toBe(true);
  });

  it("should respect capacity", () => {
    history.setCapacity(3);
    for (let i = 0; i < 5; i++) {
      history.push({
        type: "test",
        description: `Test ${i}`,
        undo: () => {},
        redo: () => {},
        timestamp: Date.now()
      });
    }
    expect(history.getUndoCount()).toBe(3);
  });

  it("should clear history", () => {
    history.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    history.clear();
    expect(history.getUndoCount()).toBe(0);
    expect(history.getRedoCount()).toBe(0);
  });
});

describe("UndoManager", () => {
  let undoManager: UndoManager;

  beforeEach(() => {
    undoManager = new UndoManager(10);
  });

  it("should create undo manager", () => {
    expect(undoManager).toBeDefined();
  });

  it("should push action", () => {
    undoManager.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    expect(undoManager.getUndoCount()).toBe(1);
  });

  it("should undo action", () => {
    let undone = false;
    undoManager.push({
      type: "test",
      description: "Test",
      undo: () => { undone = true; },
      redo: () => {},
      timestamp: Date.now()
    });
    undoManager.undo();
    expect(undone).toBe(true);
  });

  it("should check can undo", () => {
    expect(undoManager.canUndo()).toBe(false);
    undoManager.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    expect(undoManager.canUndo()).toBe(true);
  });
});

describe("RedoManager", () => {
  let redoManager: RedoManager;

  beforeEach(() => {
    redoManager = new RedoManager(10);
  });

  it("should create redo manager", () => {
    expect(redoManager).toBeDefined();
  });

  it("should push action", () => {
    redoManager.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
  });

  it("should redo action", () => {
    let redone = false;
    redoManager.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => { redone = true; },
      timestamp: Date.now()
    });
    redoManager.getHistoryManager().undo();
    redoManager.redo();
    expect(redone).toBe(true);
  });

  it("should check can redo", () => {
    expect(redoManager.canRedo()).toBe(false);
    redoManager.push({
      type: "test",
      description: "Test",
      undo: () => {},
      redo: () => {},
      timestamp: Date.now()
    });
    redoManager.getHistoryManager().undo();
    expect(redoManager.canRedo()).toBe(true);
  });
});
