import { Command } from "commander";
import { PackageManager } from "../package/PackageManager.js";
import { Package } from "../package/Package.js";

export const packageCommand = new Command("package")
  .description("Package management commands");

packageCommand
  .command("install")
  .description("Install a package")
  .argument("<package>")
  .option("-v, --version <version>", "Package version")
  .action(async (packageName: string, options: { version?: string }) => {
    const manager = PackageManager.getInstance();
    await manager.install(packageName, options.version);
  });

packageCommand
  .command("remove")
  .description("Remove a package")
  .argument("<package>")
  .action(async (packageName: string) => {
    const manager = PackageManager.getInstance();
    await manager.remove(packageName);
  });

packageCommand
  .command("update")
  .description("Update a package")
  .argument("<package>")
  .action(async (packageName: string) => {
    const manager = PackageManager.getInstance();
    await manager.update(packageName);
  });

packageCommand
  .command("list")
  .description("List installed packages")
  .action(async () => {
    const manager = PackageManager.getInstance();
    const packages = manager.list();
    console.log("Installed packages:");
    packages.forEach((pkg) => {
      console.log(`- ${pkg.name}@${pkg.version}`);
    });
  });

packageCommand
  .command("search")
  .description("Search for packages")
  .argument("<keyword>")
  .action(async (keyword: string) => {
    const manager = PackageManager.getInstance();
    const packages = manager.search(keyword);
    console.log(`Search results for "${keyword}":`);
    packages.forEach((pkg) => {
      console.log(`- ${pkg.name}@${pkg.version} - ${pkg.description ?? "No description"}`);
    });
  });

packageCommand
  .command("publish")
  .description("Publish a package")
  .option("-m, --manifest <path>", "Path to hmk-package.json", "hmk-package.json")
  .option("-t, --tarball <path>", "Path to package tarball")
  .action(async (options: { manifest: string; tarball?: string }) => {
    const manager = PackageManager.getInstance();
    await manager.publish(options.manifest, options.tarball ?? "package.tar.gz");
  });

const cacheCommand = new Command("cache").description("Cache management");
cacheCommand
  .command("clean")
  .description("Clean package cache")
  .action(async () => {
    const manager = PackageManager.getInstance();
    manager.cleanCache();
  });
packageCommand.addCommand(cacheCommand);

packageCommand
  .command("info")
  .description("Show package information")
  .argument("<package>")
  .action(async (packageName: string) => {
    const manager = PackageManager.getInstance();
    const pkg = manager.info(packageName);
    if (pkg) {
      console.log(JSON.stringify(pkg, null, 2));
    } else {
      console.log(`Package not found: ${packageName}`);
    }
  });

packageCommand
  .command("validate")
  .description("Validate package manifest")
  .option("-m, --manifest <path>", "Path to hmk-package.json", "hmk-package.json")
  .action(async (options: { manifest: string }) => {
    const manager = PackageManager.getInstance();
    const result = manager.validate(options.manifest);
    console.log(JSON.stringify(result, null, 2));
  });
