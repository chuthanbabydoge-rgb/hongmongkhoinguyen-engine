export class PluginLogger {
  constructor(private readonly pluginName: string) {}

  log(message: string): void {
    console.log(`[plugin:${this.pluginName}] ${message}`);
  }

  info(message: string): void {
    console.info(`[plugin:${this.pluginName}][info] ${message}`);
  }

  warn(message: string): void {
    console.warn(`[plugin:${this.pluginName}][warn] ${message}`);
  }

  error(message: string): void {
    console.error(`[plugin:${this.pluginName}][error] ${message}`);
  }

  debug(message: string): void {
    console.debug(`[plugin:${this.pluginName}][debug] ${message}`);
  }
}
