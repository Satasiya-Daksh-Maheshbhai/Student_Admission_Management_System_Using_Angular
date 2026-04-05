const { spawn } = require('child_process');
const net = require('net');

const isWindows = process.platform === 'win32';
const children = [];
let shuttingDown = false;

function runScript(name, scriptName) {
  const command = isWindows ? 'cmd.exe' : 'npm';
  const args = isWindows
    ? ['/d', '/s', '/c', `npm.cmd run ${scriptName}`]
    : ['run', scriptName];

  const child = spawn(command, args, {
    stdio: 'inherit',
    shell: false,
  });

  child.on('exit', (code) => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    for (const processRef of children) {
      if (!processRef.killed) {
        processRef.kill();
      }
    }

    process.exit(code || 0);
  });

  child.on('error', () => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    for (const processRef of children) {
      if (!processRef.killed) {
        processRef.kill();
      }
    }

    process.exit(1);
  });

  children.push(child);
  console.log(`Started ${name}...`);
}

function shutdown() {
  if (shuttingDown) {
    return;
  }
  shuttingDown = true;

  for (const processRef of children) {
    if (!processRef.killed) {
      processRef.kill();
    }
  }

  process.exit(0);
}

function isPortInUse(port) {
  return new Promise((resolve) => {
    const server = net.createServer();

    server.once('error', (error) => {
      if (error && error.code === 'EADDRINUSE') {
        resolve(true);
        return;
      }
      resolve(false);
    });

    server.once('listening', () => {
      server.close(() => resolve(false));
    });

    server.listen(port);
  });
}

async function start() {
  const apiPortBusy = await isPortInUse(3000);
  const uiPortBusy = await isPortInUse(4201);

  if (apiPortBusy) {
    console.log('Port 3000 already in use. Skipping API start and assuming it is already running.');
  } else {
    runScript('Student Data API', 'api');
  }

  if (uiPortBusy) {
    console.log('Port 4201 already in use. Skipping Angular UI start and assuming it is already running.');
  } else {
    runScript('Angular UI', 'start:ui');
  }

  if (apiPortBusy && uiPortBusy) {
    console.log('Both services appear to be already running.');
  }
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

void start();
