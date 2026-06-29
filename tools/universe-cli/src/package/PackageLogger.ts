export class PackageLogger {
  static log(message: string): void {
    console.log(`[package] ${message}`);
  }

  static info(message: string): void {
    console.info(`[package][info] ${message}`);
  }

  static warn(message: string): void {
    console.warn(`[package][warn] ${message}`);
  }

  static error(message: string): void {
    console.error(`[package][error] ${message}`);
  }

  static success(message: string): void {
    console.log(`[package][success] ${message}`);
  }
}
