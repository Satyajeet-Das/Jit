const { spawn } = require('child_process');
const path = require('path');

module.exports = (program) => {
  program
    .command('open')
    .alias('ui')
    .description('Open the Jit desktop application')
    .action(() => {
      try {
        const uiPath = path.join(__dirname, '..', '..', 'ui');
        
        console.log('Opening Jit desktop app...');
        
        const isWindows = process.platform === 'win32';
        const command = isWindows ? 'npm.cmd' : 'npm';
        
        const child = spawn(command, ['start'], {
          cwd: uiPath,
          detached: true,
          stdio: 'ignore',
          shell: isWindows
        });
        
        child.unref();
        
        console.log('Desktop app is starting...');
        process.exit(0);
      } catch (error) {
        console.error('Error opening desktop app:', error.message);
        process.exit(1);
      }
    });
};
