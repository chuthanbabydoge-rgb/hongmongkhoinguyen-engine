const fs = require('fs');
const path = require('path');

const rootDir = process.cwd();
const pkgDir = process.argv[2] ? path.resolve(rootDir, process.argv[2]) : rootDir;
const srcDir = path.join(pkgDir, 'src');
const outDir = path.join(pkgDir, 'dist');

function copyDirectory(src, dest) {
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else if (entry.isFile()) {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

console.log(`Building package at ${pkgDir}`);

if (!fs.existsSync(srcDir)) {
  console.log('No src directory found, skipping output generation.');
  process.exit(0);
}

if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}

copyDirectory(srcDir, outDir);
console.log(`Copied ${srcDir} -> ${outDir}`);
