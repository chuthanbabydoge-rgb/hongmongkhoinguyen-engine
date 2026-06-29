import { AudioClip } from "./AudioClip.js";
import { SpatialAudio } from "./SpatialAudio.js";

export enum ValidationSeverity {
  Error = "error",
  Warning = "warning",
  Info = "info"
}

export interface ValidationError {
  message: string;
  severity: ValidationSeverity;
  timestamp: number;
}

export class AudioValidator {
  private errors: ValidationError[] = [];

  validateClip(clip: AudioClip): { isValid: boolean; errors: ValidationError[] } {
    this.errors = [];

    if (!clip.id || clip.id.length === 0) {
      this.addError("Clip ID is empty", ValidationSeverity.Error);
    }

    if (!clip.name || clip.name.length === 0) {
      this.addError("Clip name is empty", ValidationSeverity.Warning);
    }

    if (clip.duration <= 0) {
      this.addError("Clip duration must be positive", ValidationSeverity.Error);
    }

    if (clip.sampleRate <= 0) {
      this.addError("Sample rate must be positive", ValidationSeverity.Error);
    }

    if (clip.channels < 1 || clip.channels > 8) {
      this.addError("Invalid channel count", ValidationSeverity.Warning);
    }

    if (!clip.isLoaded()) {
      this.addError("Clip is not loaded", ValidationSeverity.Warning);
    }

    return {
      isValid: this.errors.filter(e => e.severity === ValidationSeverity.Error).length === 0,
      errors: [...this.errors]
    };
  }

  validateSpatial(spatial: SpatialAudio): { isValid: boolean; errors: ValidationError[] } {
    this.errors = [];

    if (spatial.getSpeedOfSound() <= 0) {
      this.addError("Speed of sound must be positive", ValidationSeverity.Error);
    }

    const validModels = ["linear", "inverse", "exponential"];
    if (!validModels.includes(spatial.getDistanceModel())) {
      this.addError("Invalid distance model", ValidationSeverity.Warning);
    }

    return {
      isValid: this.errors.filter(e => e.severity === ValidationSeverity.Error).length === 0,
      errors: [...this.errors]
    };
  }

  private addError(message: string, severity: ValidationSeverity): void {
    this.errors.push({
      message,
      severity,
      timestamp: Date.now()
    });
  }

  getErrors(): ValidationError[] {
    return [...this.errors];
  }

  clearErrors(): void {
    this.errors = [];
  }

  clone(): AudioValidator {
    return new AudioValidator();
  }
}
