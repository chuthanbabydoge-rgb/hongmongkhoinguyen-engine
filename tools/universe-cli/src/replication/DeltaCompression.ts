export class DeltaCompression {
  static computeDelta(previous: Record<string, unknown>, current: Record<string, unknown>): Record<string, { old: unknown; new: unknown }> {
    const delta: Record<string, { old: unknown; new: unknown }> = {};
    
    for (const key in current) {
      const oldValue = previous[key];
      const newValue = current[key];
      
      if (JSON.stringify(oldValue) !== JSON.stringify(newValue)) {
        delta[key] = { old: oldValue, new: newValue };
      }
    }
    
    for (const key in previous) {
      if (!(key in current)) {
        delta[key] = { old: previous[key], new: undefined };
      }
    }
    
    return delta;
  }

  static applyDelta(base: Record<string, unknown>, delta: Record<string, { old: unknown; new: unknown }>): Record<string, unknown> {
    const result = { ...base };
    
    for (const key in delta) {
      const change = delta[key];
      if (change.new === undefined) {
        delete result[key];
      } else {
        result[key] = change.new;
      }
    }
    
    return result;
  }

  static estimateSize(data: Record<string, unknown>): number {
    return JSON.stringify(data).length;
  }

  static estimateDeltaSize(delta: Record<string, { old: unknown; new: unknown }>): number {
    return JSON.stringify(delta).length;
  }

  static shouldUseDelta(fullSize: number, deltaSize: number, threshold: number = 0.5): boolean {
    if (fullSize === 0) {
      return false;
    }
    const ratio = deltaSize / fullSize;
    return ratio < threshold;
  }
}
