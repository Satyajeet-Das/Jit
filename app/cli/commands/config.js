const db = require('../db/db');
const { validateEmail, validateUsername } = require('../../../packages/validators');

module.exports = (program) => {
  program
    .command('config')
    .description('Configure your journaling settings')
    .requiredOption('-u, --username <username>', 'Set your username')
    .requiredOption('-e, --email <email>', 'Set your email address')
    .action((options) => {
      try{
        const { username, email } = options;
        if (!validateUsername(username)) {
          throw new Error('Invalid username. It must be at least 3 characters long and contain no spaces.');
        }

        if (!validateEmail(email)) {
          throw new Error('Invalid email format.');
        }
        
        const stmt = db.prepare('INSERT OR REPLACE INTO config (id, username, email) VALUES (1, ?, ?)');
        stmt.run(username, email);
        console.log(`Configuration set:\nUsername: ${username}\nEmail: ${email}`);
      } catch (error) {
        console.error('Error setting configuration:', error.message);
      }
    });
}