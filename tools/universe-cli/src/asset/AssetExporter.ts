import { BaseAssetSDK, AssetExporter } from "./AssetAPI.js";
import { Asset } from "./Asset.js";

export class AssetExporterManager extends BaseAssetSDK {
  async export(asset: Asset, outputPath: string): Promise<boolean> {
    const exporter = this.getExporters().find((exp) =>
      exp.supportedTypes.includes(asset.type)
    );

    if (!exporter) {
      console.error(`No exporter found for asset type: ${asset.type}`);
      return false;
    }

    await exporter.export(asset, outputPath);
    return true;
  }
}
