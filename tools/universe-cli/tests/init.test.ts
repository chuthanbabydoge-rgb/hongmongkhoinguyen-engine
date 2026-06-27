import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { HongMongKhoiNguyenWizard } from '../src/wizard/HongMongKhoiNguyenWizard.js';

const tmpDir = path.join(path.resolve(__dirname, '..'), 'tmp-init-test');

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

describe('HongMongKhoiNguyen Wizard init', () => {
  it('creates a new project with default template', async () => {
    const wizard = new HongMongKhoiNguyenWizard({ outputDir: tmpDir });

    await wizard.initializeProject('demo-game');

    const projectPath = path.join(tmpDir, 'demo-game');
    expect(fs.existsSync(projectPath)).toBe(true);
    expect(fs.existsSync(path.join(projectPath, 'package.json'))).toBe(true);
    expect(fs.existsSync(path.join(projectPath, 'TEMPLATE.md'))).toBe(true);
    expect(fs.existsSync(path.join(projectPath, 'services', 'auth-service.md'))).toBe(true);
  });

  it('throws when template not found', async () => {
    const wizard = new HongMongKhoiNguyenWizard({ outputDir: tmpDir });

    await expect(wizard.initializeProject('demo-game', 'unknown-template')).rejects.toThrow(/Template 'unknown-template' not found/);
  });
});
