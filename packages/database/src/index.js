const fs = require('fs');
const path = require('path');

const ROOT_DIR = path.resolve(__dirname, '..', '..', '..');
const DATABASE_DIR = path.join(ROOT_DIR, 'database');
const MIGRATIONS_DIR = path.join(DATABASE_DIR, 'migrations');
const SEEDS_DIR = path.join(DATABASE_DIR, 'seeds');
const BACKUP_DIR = path.join(DATABASE_DIR, 'backups');
const BACKUP_RETENTION = 10;
const jsonCache = new Map();

function ensureDirectory(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function loadJsonFile(filePath) {
  if (!fs.existsSync(filePath)) return null;
  if (jsonCache.has(filePath)) {
    return jsonCache.get(filePath);
  }

  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const payload = JSON.parse(content);
    jsonCache.set(filePath, payload);
    return payload;
  } catch (error) {
    console.warn(`Unable to parse JSON file ${filePath}:`, error.message);
    return null;
  }
}

function saveJsonFile(filePath, data) {
  ensureDirectory(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n', 'utf8');
  jsonCache.set(filePath, data);
}

function backupFile(filePath) {
  ensureDirectory(BACKUP_DIR);
  if (!fs.existsSync(filePath)) return;
  const fileName = path.basename(filePath);
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupName = `${fileName}.${timestamp}.bak`;
  const backupPath = path.join(BACKUP_DIR, backupName);
  fs.copyFileSync(filePath, backupPath);
  const backups = fs.readdirSync(BACKUP_DIR)
    .filter((file) => file.startsWith(fileName))
    .sort()
    .reverse();
  if (backups.length > BACKUP_RETENTION) {
    backups.slice(BACKUP_RETENTION).forEach((oldFile) => {
      fs.unlinkSync(path.join(BACKUP_DIR, oldFile));
    });
  }
}

function clearJsonCache(filePath) {
  jsonCache.delete(filePath);
}

function clearJsonCacheByDir(dirPath) {
  for (const key of Array.from(jsonCache.keys())) {
    if (key.startsWith(dirPath)) {
      jsonCache.delete(key);
    }
  }
}

function backupDatabase() {
  ensureDirectory(BACKUP_DIR);
  ['db-state.json', 'migration-status.json'].forEach((fileName) => {
    const filePath = path.join(DATABASE_DIR, fileName);
    backupFile(filePath);
  });
}

function mergeCollections(existingCollections, seedCollections) {
  const result = { ...existingCollections };
  Object.entries(seedCollections).forEach(([collectionName, seedValue]) => {
    const existingValue = existingCollections[collectionName];
    if (Array.isArray(existingValue) && Array.isArray(seedValue)) {
      const existingById = new Map(
        existingValue
          .filter((item) => item && item.id)
          .map((item) => [item.id, item])
      );
      const merged = [...existingValue];
      seedValue.forEach((item) => {
        if (!item || !item.id) {
          return;
        }

        const existingItem = existingById.get(item.id);
        if (existingItem) {
          const updatedItem = { ...existingItem, ...item };
          const index = merged.findIndex((arrayItem) => arrayItem && arrayItem.id === item.id);
          if (index !== -1) {
            merged[index] = updatedItem;
          }
        } else {
          merged.push(item);
        }
      });
      result[collectionName] = merged;
    } else if (existingValue && typeof existingValue === 'object' && typeof seedValue === 'object') {
      result[collectionName] = { ...existingValue, ...seedValue };
    } else {
      result[collectionName] = seedValue;
    }
  });
  return result;
}

function listMigrations() {
  ensureDirectory(MIGRATIONS_DIR);
  return fs.readdirSync(MIGRATIONS_DIR)
    .filter((file) => file.endsWith('.js'))
    .sort();
}

function getMigrationStatus() {
  const migrations = listMigrations();
  const statusFile = path.join(DATABASE_DIR, 'migration-status.json');
  const status = loadJsonFile(statusFile) || { applied: [] };

  return {
    available: migrations,
    applied: status.applied,
    pending: migrations.filter((name) => !status.applied.includes(name)),
  };
}

function applyMigration(migrationName) {
  const migrationPath = path.join(MIGRATIONS_DIR, migrationName);
  if (!fs.existsSync(migrationPath)) {
    throw new Error(`Migration not found: ${migrationName}`);
  }

  const migration = require(migrationPath);
  if (typeof migration.up !== 'function') {
    throw new Error(`Migration ${migrationName} must export an up() function`);
  }

  const statePath = path.join(DATABASE_DIR, 'db-state.json');
  const state = loadJsonFile(statePath) || { collections: {} };
  backupFile(statePath);
  const nextState = migration.up(state);
  saveJsonFile(statePath, nextState);
  clearJsonCache(statePath);

  const statusFile = path.join(DATABASE_DIR, 'migration-status.json');
  backupFile(statusFile);
  const status = loadJsonFile(statusFile) || { applied: [] };
  status.applied = Array.from(new Set([...status.applied, migrationName]));
  saveJsonFile(statusFile, status);
  clearJsonCache(statusFile);

  return nextState;
}

function resetDatabase() {
  const statePath = path.join(DATABASE_DIR, 'db-state.json');
  const statusPath = path.join(DATABASE_DIR, 'migration-status.json');
  if (fs.existsSync(statePath)) fs.unlinkSync(statePath);
  if (fs.existsSync(statusPath)) fs.unlinkSync(statusPath);
  return { collections: {} };
}

function listSeeds() {
  ensureDirectory(SEEDS_DIR);
  return fs.readdirSync(SEEDS_DIR)
    .filter((file) => file.endsWith('.js') || file.endsWith('.json'))
    .sort();
}

function loadSeed(fileName) {
  const seedPath = path.join(SEEDS_DIR, fileName);
  if (!fs.existsSync(seedPath)) return null;
  if (seedPath.endsWith('.js')) {
    return require(seedPath);
  }
  return loadJsonFile(seedPath);
}

function applySeed(fileName) {
  const seed = loadSeed(fileName);
  if (!seed) {
    throw new Error(`Seed file not found: ${fileName}`);
  }

  const statePath = path.join(DATABASE_DIR, 'db-state.json');
  backupFile(statePath);
  const state = loadJsonFile(statePath) || { collections: {} };
  const mergedCollections = mergeCollections(state.collections, seed.collections || {});
  const nextState = { ...state, collections: mergedCollections };
  saveJsonFile(statePath, nextState);
  clearJsonCache(statePath);
  return nextState;
}

function loadState() {
  return loadJsonFile(path.join(DATABASE_DIR, 'db-state.json')) || { collections: {} };
}

function saveState(state) {
  saveJsonFile(path.join(DATABASE_DIR, 'db-state.json'), state);
}

function applyAllMigrations() {
  const status = getMigrationStatus();
  status.pending.forEach((migrationName) => applyMigration(migrationName));
  return getMigrationStatus();
}

module.exports = {
  ROOT_DIR,
  DATABASE_DIR,
  MIGRATIONS_DIR,
  SEEDS_DIR,
  ensureDirectory,
  loadJsonFile,
  saveJsonFile,
  listMigrations,
  getMigrationStatus,
  applyMigration,
  applyAllMigrations,
  resetDatabase,
  loadSeed,
  applySeed,
  listSeeds,
  backupDatabase,
  loadState,
  saveState,
};
