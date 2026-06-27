const readline = require('readline');
const { spawn } = require('child_process');
const path = require('path');

const desktopClientPath = path.resolve(__dirname, '../desktop-client/src/index.js');
const webClientPath = path.resolve(__dirname, '../web-client/src/index.js');

function launchScript(scriptPath) {
  console.log(`Starting script: ${scriptPath}`);
  const child = spawn(process.execPath, [scriptPath], {
    stdio: 'inherit'
  });

  child.on('close', (code) => {
    console.log(`Child process exited with code ${code}`);
    showMenu();
  });
}

function showMenu() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  rl.question(
    '\nHongMongKhoiNguyen Launcher:\n1) Start Desktop Client\n2) Start Web Client Demo\n3) Exit\nSelect option: ',
    (answer) => {
      rl.close();

      if (answer === '1') {
        launchScript(desktopClientPath);
      } else if (answer === '2') {
        launchScript(webClientPath);
      } else if (answer === '3') {
        console.log('Exiting HongMongKhoiNguyen Launcher.');
        process.exit(0);
      } else {
        console.log('Invalid option, please choose 1, 2, or 3.');
        showMenu();
      }
    }
  );
}

console.log('HongMongKhoiNguyen Launcher starting...');
showMenu();
