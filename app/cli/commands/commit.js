const db = require('../db/db');

module.exports = (program) => {
  program
    .command('commit <message>')
    .description('Commit your journal entry with a message')
    .action((message) => {
      try {
        if (!message || typeof message !== 'string' || message.trim().length === 0) {
          throw new Error('Commit message cannot be empty and must be a valid string.');
        }
        
        const userCountStmt = db.prepare('SELECT COUNT(*) AS count FROM config');
        const userCount = userCountStmt.get().count;

        if (userCount === 0) {
          throw new Error('No user configured. Please run the config command first.');
        }
        
        const userId = 1;  // Offline Always uses the default user with ID 1
        const stmt = db.prepare('INSERT INTO entries (user_id, message) VALUES (?, ?)');
        stmt.run(userId, message);
        console.log('Journal entry committed:', message);
      } catch (error) {
        console.error('Error committing journal entry:', error.message);
      }
    });
}