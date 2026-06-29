export class FrameworkLogger {
  private prefix: string;

  constructor(frameworkName: string) {
    this.prefix = `[framework:${frameworkName}]`;
  }

  log(message: string): void {
    console.log(`${this.prefix} ${message}`);
  }

  info(message: string): void {
    console.info(`${this.prefix} ${message}`);
  }

  warn(message: string): void {
    console.warn(`${this.prefix} ${message}`);
  }

  error(message: string): void {
    console.error(`${this.prefix} ${message}`);
  }

  success(message: string): void {
    console.log(`${this.prefix} ${message}`);
  }

  debug(message: string): void {
    console.debug(`${this.prefix} ${message}`);
  }
}
