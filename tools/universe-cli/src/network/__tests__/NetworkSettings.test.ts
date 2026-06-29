import { describe, it, expect, beforeEach } from "vitest";
import { NetworkSettings } from "../NetworkSettings.js";

describe("NetworkSettings", () => {
  let settings: NetworkSettings;

  beforeEach(() => {
    settings = new NetworkSettings();
  });

  it("should have default values", () => {
    expect(settings.getPort()).toBe(7777);
    expect(settings.getMaxConnections()).toBe(100);
    expect(settings.getTickRate()).toBe(30);
    expect(settings.getSnapshotRate()).toBe(20);
    expect(settings.isPredictionEnabled()).toBe(true);
    expect(settings.isInterpolationEnabled()).toBe(true);
    expect(settings.isRollbackEnabled()).toBe(true);
    expect(settings.isCompressionEnabled()).toBe(true);
    expect(settings.isEncryptionEnabled()).toBe(false);
    expect(settings.getTimeout()).toBe(30000);
    expect(settings.getHeartbeatInterval()).toBe(1000);
  });

  it("should set and get port", () => {
    settings.setPort(8080);
    expect(settings.getPort()).toBe(8080);
  });

  it("should set and get max connections", () => {
    settings.setMaxConnections(200);
    expect(settings.getMaxConnections()).toBe(200);
  });

  it("should set and get tick rate", () => {
    settings.setTickRate(60);
    expect(settings.getTickRate()).toBe(60);
  });

  it("should set and get snapshot rate", () => {
    settings.setSnapshotRate(30);
    expect(settings.getSnapshotRate()).toBe(30);
  });

  it("should set and get prediction enabled", () => {
    settings.setPredictionEnabled(false);
    expect(settings.isPredictionEnabled()).toBe(false);
    settings.setPredictionEnabled(true);
    expect(settings.isPredictionEnabled()).toBe(true);
  });

  it("should set and get interpolation enabled", () => {
    settings.setInterpolationEnabled(false);
    expect(settings.isInterpolationEnabled()).toBe(false);
  });

  it("should set and get rollback enabled", () => {
    settings.setRollbackEnabled(false);
    expect(settings.isRollbackEnabled()).toBe(false);
  });

  it("should set and get compression enabled", () => {
    settings.setCompressionEnabled(false);
    expect(settings.isCompressionEnabled()).toBe(false);
  });

  it("should set and get encryption enabled", () => {
    settings.setEncryptionEnabled(true);
    expect(settings.isEncryptionEnabled()).toBe(true);
  });

  it("should set and get timeout", () => {
    settings.setTimeout(60000);
    expect(settings.getTimeout()).toBe(60000);
  });

  it("should set and get heartbeat interval", () => {
    settings.setHeartbeatInterval(2000);
    expect(settings.getHeartbeatInterval()).toBe(2000);
  });

  it("should reset to default values", () => {
    settings.setPort(8080);
    settings.setTickRate(60);
    settings.setPredictionEnabled(false);
    settings.reset();
    expect(settings.getPort()).toBe(7777);
    expect(settings.getTickRate()).toBe(30);
    expect(settings.isPredictionEnabled()).toBe(true);
  });
});
