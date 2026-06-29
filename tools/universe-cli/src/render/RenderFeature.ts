export interface RenderFeature {
  id: string;
  name: string;
  enabled: boolean;
  priority: number;
  setup(): void;
  execute(): void;
  cleanup(): void;
}

export class BloomFeature implements RenderFeature {
  id = "bloom";
  name = "Bloom";
  enabled = true;
  priority = 100;

  setup(): void {
    // Setup bloom resources
  }

  execute(): void {
    if (this.enabled) {
      // Execute bloom pass
    }
  }

  cleanup(): void {
    // Cleanup bloom resources
  }
}

export class SSAOFeature implements RenderFeature {
  id = "ssao";
  name = "Screen Space Ambient Occlusion";
  enabled = true;
  priority = 90;

  setup(): void {
    // Setup SSAO resources
  }

  execute(): void {
    if (this.enabled) {
      // Execute SSAO pass
    }
  }

  cleanup(): void {
    // Cleanup SSAO resources
  }
}

export class ShadowFeature implements RenderFeature {
  id = "shadow";
  name = "Shadow Mapping";
  enabled = true;
  priority = 80;

  setup(): void {
    // Setup shadow resources
  }

  execute(): void {
    if (this.enabled) {
      // Execute shadow pass
    }
  }

  cleanup(): void {
    // Cleanup shadow resources
  }
}

export class TAAFeature implements RenderFeature {
  id = "taa";
  name = "Temporal Anti-Aliasing";
  enabled = false;
  priority = 70;

  setup(): void {
    // Setup TAA resources
  }

  execute(): void {
    if (this.enabled) {
      // Execute TAA pass
    }
  }

  cleanup(): void {
    // Cleanup TAA resources
  }
}

export class MotionBlurFeature implements RenderFeature {
  id = "motionBlur";
  name = "Motion Blur";
  enabled = false;
  priority = 60;

  setup(): void {
    // Setup motion blur resources
  }

  execute(): void {
    if (this.enabled) {
      // Execute motion blur pass
    }
  }

  cleanup(): void {
    // Cleanup motion blur resources
  }
}

export class RenderFeatureManager {
  private features = new Map<string, RenderFeature>();

  register(feature: RenderFeature): void {
    this.features.set(feature.id, feature);
  }

  unregister(featureId: string): boolean {
    return this.features.delete(featureId);
  }

  get(featureId: string): RenderFeature | undefined {
    return this.features.get(featureId);
  }

  list(): RenderFeature[] {
    return Array.from(this.features.values());
  }

  enable(featureId: string): boolean {
    const feature = this.features.get(featureId);
    if (feature) {
      feature.enabled = true;
      return true;
    }
    return false;
  }

  disable(featureId: string): boolean {
    const feature = this.features.get(featureId);
    if (feature) {
      feature.enabled = false;
      return true;
    }
    return false;
  }

  setupAll(): void {
    for (const feature of this.features.values()) {
      feature.setup();
    }
  }

  executeAll(): void {
    const sorted = Array.from(this.features.values())
      .sort((a, b) => b.priority - a.priority);
    
    for (const feature of sorted) {
      if (feature.enabled) {
        feature.execute();
      }
    }
  }

  cleanupAll(): void {
    for (const feature of this.features.values()) {
      feature.cleanup();
    }
  }

  clear(): void {
    this.features.clear();
  }
}
