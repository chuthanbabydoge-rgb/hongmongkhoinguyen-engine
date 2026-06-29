import { BaseAssetSDK, AssetPipeline, AssetProcessor } from "./AssetAPI.js";
import { Asset } from "./Asset.js";

export class AssetPipelineManager extends BaseAssetSDK {
  async process(asset: Asset, pipelineName: string): Promise<unknown> {
    const pipeline = this.getPipelines().find((p) => p.name === pipelineName);
    if (!pipeline) {
      throw new Error(`Pipeline not found: ${pipelineName}`);
    }

    let result: unknown = asset;
    for (const stage of pipeline.stages) {
      result = await stage.process(result);
    }

    return result;
  }

  async runDefaultPipeline(asset: Asset): Promise<unknown> {
    const defaultPipeline = this.getPipelines().find((p) => p.name === "default");
    if (defaultPipeline) {
      return this.process(asset, "default");
    }
    return asset;
  }
}
