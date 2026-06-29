import { describe, it, expect, beforeEach } from "vitest";
import { AudioEffect, EffectType } from "../AudioEffect.js";

describe("AudioEffect", () => {
  let effect: AudioEffect;

  beforeEach(() => {
    effect = new AudioEffect(EffectType.Reverb);
  });

  it("should create effect with correct type", () => {
    expect(effect.type).toBe(EffectType.Reverb);
    expect(effect.enabled).toBe(true);
    expect(effect.wet).toBe(0.5);
    expect(effect.dry).toBe(0.5);
  });

  it("should set enabled", () => {
    effect.setEnabled(false);
    expect(effect.isEnabled()).toBe(false);
  });

  it("should set wet level", () => {
    effect.setWet(0.8);
    expect(effect.getWet()).toBe(0.8);
  });

  it("should clamp wet level", () => {
    effect.setWet(1.5);
    expect(effect.getWet()).toBe(1.0);
    effect.setWet(-0.5);
    expect(effect.getWet()).toBe(0.0);
  });

  it("should set dry level", () => {
    effect.setDry(0.3);
    expect(effect.getDry()).toBe(0.3);
  });

  it("should clamp dry level", () => {
    effect.setDry(1.5);
    expect(effect.getDry()).toBe(1.0);
    effect.setDry(-0.5);
    expect(effect.getDry()).toBe(0.0);
  });

  it("should set parameter", () => {
    effect.setParameter("decay", 0.5);
    expect(effect.getParameter("decay")).toBe(0.5);
  });

  it("should get all parameters", () => {
    effect.setParameter("decay", 0.5);
    effect.setParameter("room", 0.3);
    const params = effect.getParameters();
    expect(params.size).toBe(2);
  });

  it("should clone effect", () => {
    effect.setEnabled(false);
    effect.setWet(0.8);
    const clone = effect.clone();
    expect(clone.type).toBe(effect.type);
    expect(clone.enabled).toBe(effect.enabled);
    expect(clone.wet).toBe(effect.wet);
  });
});
