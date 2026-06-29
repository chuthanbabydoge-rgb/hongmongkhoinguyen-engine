import { Asset } from "./Asset.js";
import { BaseAssetSDK, AssetCompiler } from "./AssetAPI.js";

export class AssetBuilder extends BaseAssetSDK {
  async build(assets: Asset[]): Promise<boolean> {
    for (const asset of assets) {
      const compiler = this.getCompilers().find((comp) =>
        comp.supportedTypes.includes(asset.type)
      );

      if (compiler) {
        await compiler.compile(asset);
      }
    }
    return true;
  }

  async clean(): Promise<boolean> {
    return true;
  }
}
