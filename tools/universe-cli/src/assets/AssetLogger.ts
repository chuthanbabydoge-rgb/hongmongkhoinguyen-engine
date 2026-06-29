export class AssetLogger {
  static log(message: string): void {
    console.log(`[asset] ${message}`);
  }

  static info(message: string): void {
    console.info(`[asset][info] ${message}`);
  }

  static warn(message: string): void {
    console.warn(`[asset][warn] ${message}`);
  }

  static error(message: string): void {
    console.error(`[asset][error] ${message}`);
  }

  static success(message: string): void {
    console.log(`[asset][success] ${message}`);
  }

  static debug(message: string): void {
    console.debug(`[asset][debug] ${message}`);
  }
}
