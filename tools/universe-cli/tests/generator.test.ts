import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = path.resolve(__dirname, '..');
const tmpDir = path.join(root, 'tmp-test');

function cleanup() {
  if (fs.existsSync(tmpDir)) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

beforeEach(() => {
  cleanup();
  fs.mkdirSync(tmpDir, { recursive: true });
});

afterEach(() => {
  cleanup();
});

describe('HongMongKhoiNguyen CLI generator', () => {
  it('builds without errors', () => {
    execSync('pnpm build', { cwd: root, stdio: 'inherit' });
  });

  it('generates a project successfully', () => {
    execSync('pnpm dev generate project demo', { cwd: root, stdio: 'inherit' });
    expect(fs.existsSync(path.join(root, '..', '..', 'projects', 'demo-project', 'src', 'DemoProject.ts'))).toBe(true);
  });

  it('generates a plugin successfully', () => {
    execSync('pnpm dev generate plugin demo', { cwd: root, stdio: 'inherit' });
    expect(fs.existsSync(path.join(root, '..', '..', 'plugins', 'demo-plugin', 'src', 'DemoPlugin.ts'))).toBe(true);
  });

  it('generates an sdk successfully', () => {
    execSync('pnpm dev generate sdk demo', { cwd: root, stdio: 'inherit' });
    expect(fs.existsSync(path.join(root, '..', '..', 'packages', 'demo-sdk', 'src', 'DemoSDK.ts'))).toBe(true);
  });
});