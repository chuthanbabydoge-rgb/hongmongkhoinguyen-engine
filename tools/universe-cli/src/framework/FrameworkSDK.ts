import { FrameworkSDK, BaseFrameworkSDK } from "./FrameworkAPI.js";
import { FrameworkContext, FrameworkContextFactory } from "./FrameworkContext.js";

export function createFrameworkSDK(context: FrameworkContext): FrameworkSDK {
  return new BaseFrameworkSDK();
}

export { FrameworkSDK, BaseFrameworkSDK };
export { FrameworkContext, FrameworkContextFactory };
