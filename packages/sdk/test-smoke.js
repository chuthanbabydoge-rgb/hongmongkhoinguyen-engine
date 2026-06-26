const sdk = require('./src');
const proto = require('@hongmongkhoinguyen/protocol');

console.log('SDK functions:', Object.keys(sdk));
console.log('Protocol exports:', Object.keys(proto));

if (typeof sdk.login !== 'function') {
  console.error('login() not found');
  process.exit(1);
}

if (typeof proto.resolvePath !== 'function') {
  console.error('resolvePath() not found');
  process.exit(1);
}

console.log('Smoke test passed');
