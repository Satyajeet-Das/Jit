const db = require('../db/db');
const inqirer = require('inquirer');

module.exports = (program) => {
  program
    .command('commit')
    .option('-m, --message <message>', 'Commit message for the journal entry')
    .description('Commit your journal entry with a message')
    .action(async (options) => {
      try {
        let message = options.message;
        if (!message) {
          ans = await inqirer.prompt([
            {
              type: 'input',
              name: 'msg',
              message: 'Enter your commit message:',
            }
          ]);
          message = ans.msg;
        }

        if (typeof message !== 'string' || message.trim().length === 0) {
          throw new Error('Commit message cannot be empty and must be a valid string.');
        }
        
        const userCountStmt = db.prepare('SELECT COUNT(*) AS count FROM config');
        const userCount = userCountStmt.get().count;

        if (userCount === 0) {
          throw new Error('No user configured. Please run the config command first.');
        }
        
        const userId = 1;  // Offline Always uses the default user with ID 1
        const timestamp = new Date().toISOString();
        console.log('Timestamp for entry:', timestamp);
        const stmt = db.prepare('INSERT INTO entries (user_id, message, timestamp) VALUES (?, ?, ?)');
        stmt.run(userId, message, timestamp);
        console.log('Journal entry committed:', message);
      } catch (error) {
        console.error('Error committing journal entry:', error.message);
      }
    });
}