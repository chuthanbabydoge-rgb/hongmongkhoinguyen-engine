const path = require('path');
const database = require('./index');

const MIGRATION_NAME = process.argv[2];
const SEED_NAME = process.argv[2];

function printUsage() {
  console.log('Usage: node migrate.js <command> [name]');
  console.log('Commands:');
  console.log('  status               Show available, applied, and pending migrations');
  console.log('  up <migration>       Apply a named migration');
  console.log('  seed <filename>      Load a seed file from database/seeds');
  console.log('  seed:list            List available seed files');
  console.log('  backup               Create backups for db-state.json and migration-status.json');
  console.log('  reset                Reset database state and migration history');
}

async function main() {
  const command = process.argv[2];
  const name = process.argv[3];

  if (command === 'status') {
    const status = database.getMigrationStatus();
    console.log('Available migrations:', status.available);
    console.log('Applied migrations:', status.applied);
    console.log('Pending migrations:', status.pending);
    return;
  }

  if (command === 'up') {
    if (!name) {
      console.error('Migration name is required.');
      printUsage();
      process.exit(1);
    }

    const nextState = database.applyMigration(name);
    console.log(`Migration applied: ${name}`);
    console.log('New database state saved to database/db-state.json');
    console.log(JSON.stringify(nextState, null, 2));
    return;
  }

  if (command === 'seed') {
    if (!name) {
      console.error('Seed filename is required.');
      printUsage();
      process.exit(1);
    }

    const state = database.applySeed(name);
    console.log(`Seed loaded: ${name}`);
    console.log('Loaded seed into database/db-state.json');
    console.log(JSON.stringify(state, null, 2));
    return;
  }

  if (command === 'seed:list') {
    const seeds = database.listSeeds();
    console.log('Available seed files:');
    seeds.forEach((seedFile) => console.log(`  - ${seedFile}`));
    return;
  }

  if (command === 'seed:all') {
    const seeds = database.listSeeds();
    if (!seeds.length) {
      console.log('No seed files available.');
      return;
    }
    seeds.forEach((seedFile) => {
      database.applySeed(seedFile);
      console.log(`Seed applied: ${seedFile}`);
    });
    console.log('All seed files loaded.');
    return;
  }

  if (command === 'migrate:all') {
    const status = database.applyAllMigrations();
    console.log('All pending migrations applied.');
    console.log('Applied migrations:', status.applied);
    return;
  }

  if (command === 'backup') {
    database.backupDatabase();
    console.log('Database backups created in database/backups');
    return;
  }

  if (command === 'reset') {
    const state = database.resetDatabase();
    console.log('Database state reset.');
    console.log(JSON.stringify(state, null, 2));
    return;
  }

  printUsage();
  process.exit(1);
}

main().catch((error) => {
  console.error('Migration error:', error.message);
  process.exit(1);
});
