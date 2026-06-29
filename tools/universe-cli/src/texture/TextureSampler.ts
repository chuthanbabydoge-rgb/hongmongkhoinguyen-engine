import { FilterMode, WrapMode } from "./Texture.js";

export interface SamplerState {
  filterMode: FilterMode;
  wrapMode: WrapMode;
  anisotropy: number;
  mipLodBias: number;
  minLod: number;
  maxLod: number;
}

export class TextureSampler {
  private state: SamplerState = {
    filterMode: "Bilinear",
    wrapMode: "Repeat",
    anisotropy: 4,
    mipLodBias: 0,
    minLod: 0,
    maxLod: 1000
  };

  setState(state: Partial<SamplerState>): void {
    this.state = { ...this.state, ...state };
  }

  getState(): SamplerState {
    return { ...this.state };
  }

  setFilterMode(filterMode: FilterMode): void {
    this.state.filterMode = filterMode;
  }

  setWrapMode(wrapMode: WrapMode): void {
    this.state.wrapMode = wrapMode;
  }

  setAnisotropy(anisotropy: number): void {
    this.state.anisotropy = anisotropy;
  }

  reset(): void {
    this.state = {
      filterMode: "Bilinear",
      wrapMode: "Repeat",
      anisotropy: 4,
      mipLodBias: 0,
      minLod: 0,
      maxLod: 1000
    };
  }
}
