const { spawn, spawnSync } = require('child_process');
const http = require('http');
const net = require('net');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const services = [
  { name: 'auth-service', port: 4000 },
  { name: 'user-service', port: 4001 },
  { name: 'world-service', port: 4002 },
  { name: 'analytics-service', port: 4019 }
];

const getCommand = (pkg) => {
  if (process.platform === 'win32') {
    return {
      command: 'cmd.exe',
      args: ['/c', 'corepack.cmd', 'pnpm@9', '--filter', pkg, 'dev']
    };
  }

  return {
    command: 'corepack',
    args: ['pnpm@9', '--filter', pkg, 'dev']
  };
};

const runService = (pkg) => {
  const { command, args } = getCommand(pkg);
  const child = spawn(command, args, {
    stdio: 'inherit'
  });

  child.on('error', (error) => {
    console.error(`${pkg} failed to start:`, error.message);
  });

  return child;
};

const runCommandSync = (command, args) => {
  try {
    return spawnSync(command, args, { encoding: 'utf8' });
  } catch (error) {
    return { stdout: '', stderr: error.message, status: 1 };
  }
};

const getPidsOnPort = (port) => {
  if (process.platform === 'win32') {
    const result = runCommandSync('netstat', ['-ano']);
    if (result.status !== 0 || !result.stdout) {
      return [];
    }

    return result.stdout
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter((line) => line.includes(`:${port}`) && /LISTENING/i.test(line))
      .map((line) => {
        const parts = line.split(/\s+/);
        return parts[parts.length - 1] ? Number(parts[parts.length - 1]) : null;
      })
      .filter((pid) => Number.isInteger(pid));
  }

  const result = runCommandSync('lsof', ['-i', `:${port}`, '-t']);
  if (result.status !== 0 || !result.stdout) {
    return [];
  }

  return result.stdout
    .split(/\r?\n/)
    .map((line) => Number(line.trim()))
    .filter((pid) => Number.isInteger(pid));
};

const getCommandLine = (pid) => {
  if (process.platform === 'win32') {
    const result = runCommandSync('wmic', ['process', 'where', `ProcessId=${pid}`, 'get', 'CommandLine', '/FORMAT:LIST']);
    return result.stdout || '';
  }

  const result = runCommandSync('ps', ['-p', String(pid), '-o', 'args=']);
  return result.stdout || '';
};

const killPid = (pid) => {
  if (process.platform === 'win32') {
    runCommandSync('taskkill', ['/PID', String(pid), '/T', '/F']);
    return;
  }

  try {
    process.kill(pid, 'SIGTERM');
  } catch (error) {
    try {
      process.kill(pid, 'SIGKILL');
    } catch (killError) {
      // ignore
    }
  }
};

const cleanupPort = async (port) => {
  const pids = getPidsOnPort(port);
  if (pids.length === 0) {
    return false;
  }

  let killedAny = false;
  for (const pid of pids) {
    const cmdline = getCommandLine(pid).toLowerCase();
    const isHongMongKhoiNguyenProcess = cmdline.includes(repoRoot.toLowerCase())
      || cmdline.includes('@hongmongkhoinguyen')
      || /node\s+src[\\/]index\.js/.test(cmdline)
      || cmdline.includes('node  src/index.js');
    if (isHongMongKhoiNguyenProcess) {
      console.log(`Cleaning up stale HongMongKhoiNguyen process PID=${pid} on port ${port}`);
      killPid(pid);
      killedAny = true;
    }
  }

  return killedAny;
};

const isPortFree = async (port) => new Promise((resolve, reject) => {
  const testServer = net.createServer();

  testServer.once('error', (error) => {
    if (error.code === 'EADDRINUSE') {
      resolve(false);
    } else {
      reject(error);
    }
  });

  testServer.once('listening', () => {
    testServer.close(() => resolve(true));
  });

  testServer.listen(port);
});

const ensurePortsFree = async () => {
  const blocked = [];
  for (const service of services) {
    const free = await isPortFree(service.port);
    if (!free) {
      const cleaned = await cleanupPort(service.port);
      if (!cleaned) {
        blocked.push(service.port);
      }
    }
  }

  if (blocked.length > 0) {
    throw new Error(`Ports already in use: ${blocked.join(', ')}. Stop existing HongMongKhoiNguyen demo processes or free these ports before running dev:demo.`);
  }
};

const waitForHealth = (port, timeout = 20000) => new Promise((resolve, reject) => {
  const start = Date.now();
  const check = () => {
    const req = http.request({ method: 'GET', hostname: '127.0.0.1', port, path: '/health', timeout: 2000 }, (res) => {
      if (res.statusCode === 200) {
        resolve();
      } else if (Date.now() - start > timeout) {
        reject(new Error(`Timeout waiting for health on port ${port}`));
      } else {
        setTimeout(check, 250);
      }
    });

    req.on('timeout', () => {
      req.destroy();
      if (Date.now() - start > timeout) {
        reject(new Error(`Timeout waiting for health on port ${port}`));
      } else {
        setTimeout(check, 250);
      }
    });

    req.on('error', () => {
      if (Date.now() - start > timeout) {
        reject(new Error(`Timeout waiting for health on port ${port}`));
      } else {
        setTimeout(check, 250);
      }
    });

    req.end();
  };

  check();
});

const startDemo = async () => {
  console.log('Starting HongMongKhoiNguyen demo stack:');
  services.forEach((service) => console.log(`  ${service.name} (port ${service.port})`));

  await ensurePortsFree();

  const children = [];
  let shuttingDown = false;

  const shutdown = (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log('Stopping demo stack...');
    children.forEach(({ child }) => {
      if (!child.killed) {
        child.kill('SIGTERM');
      }
    });
    process.exit(exitCode);
  };

  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));

  services.forEach((service) => {
    const child = runService(`@hongmongkhoinguyen/${service.name}`);
    children.push({ service, child });

    child.on('exit', (code, signal) => {
      if (!shuttingDown && code !== 0) {
        console.error(`${service.name} exited unexpectedly with code=${code} signal=${signal}`);
        shutdown(1);
      }
    });
  });

  await Promise.all(services.map((service) => waitForHealth(service.port)));
  console.log('All backend services are healthy. Starting demo client.');

  const clientCommand = process.platform === 'win32' ? 'cmd.exe' : 'corepack';
  const clientArgs = process.platform === 'win32'
    ? ['/c', 'corepack.cmd', 'pnpm@9', '--filter', '@hongmongkhoinguyen/web-client', 'dev']
    : ['pnpm@9', '--filter', '@hongmongkhoinguyen/web-client', 'dev'];

  const client = spawn(clientCommand, clientArgs, {
    stdio: 'inherit'
  });

  client.on('error', (error) => {
    console.error('web-client failed to start:', error.message);
    shutdown(1);
  });

  client.on('exit', (code, signal) => {
    console.log(`web-client finished with code=${code} signal=${signal}`);
    shutdown(code === 0 ? 0 : 1);
  });
};

startDemo().catch((error) => {
  console.error('Demo startup failed:', error.message);
  process.exit(1);
});
