export interface RenderSettings {
  vsync: boolean;
  msaa: number;
  hdr: boolean;
  gamma: number;
  exposure: number;
  bloom: boolean;
  shadows: boolean;
  ambientOcclusion: boolean;
  ssr: boolean;
  fog: boolean;
}

export class RenderSettingsManager {
  private settings: RenderSettings = {
    vsync: true,
    msaa: 1,
    hdr: false,
    gamma: 2.2,
    exposure: 1.0,
    bloom: true,
    shadows: true,
    ambientOcclusion: true,
    ssr: false,
    fog: true
  };

  getSettings(): RenderSettings {
    return { ...this.settings };
  }

  setSettings(settings: Partial<RenderSettings>): void {
    this.settings = { ...this.settings, ...settings };
  }

  setVSync(enabled: boolean): void {
    this.settings.vsync = enabled;
  }

  setMSAA(samples: number): void {
    this.settings.msaa = samples;
  }

  setHDR(enabled: boolean): void {
    this.settings.hdr = enabled;
  }

  setShadows(enabled: boolean): void {
    this.settings.shadows = enabled;
  }
}
