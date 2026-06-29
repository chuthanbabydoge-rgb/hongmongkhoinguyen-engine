import { BaseAssetSDK, AssetCompiler } from "./AssetAPI.js";
import { Asset } from "./Asset.js";

export class AssetCompilerManager extends BaseAssetSDK {
  async compile(asset: Asset): Promise<boolean> {
    const compiler = this.getCompilers().find((comp) =>
      comp.supportedTypes.includes(asset.type)
    );

    if (!compiler) {
      console.error(`No compiler found for asset type: ${asset.type}`);
      return false;
    }

    await compiler.compile(asset);
    return true;
  }
}
