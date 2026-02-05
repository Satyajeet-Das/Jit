const db = require('../db/db');
const { validateEmail, validateUsername } = require('../../../packages/validators');

module.exports = (program) => {
  program
    .command('config')
    .description('View or configure your journaling settings')
    .option('-u, --username <username>', 'Set your username')
    .option('-e, --email <email>', 'Set your email address')
    .option('-s, --show', 'Show current configuration')
    .action((options) => {
      try {
        // If no options provided or --show flag, display current config
        if (!options.username && !options.email || options.show) {
          const stmt = db.prepare('SELECT username, email FROM config WHERE id = 1');
          const config = stmt.get();
          
          if (!config) {
            console.log('No configuration found. Set up your profile with:');
            console.log('  jit config -u <username> -e <email>');
            return;
          }
          
          console.log('\n╔═══════════════════════════════════════╗');
          console.log('║      CURRENT CONFIGURATION            ║');
          console.log('╚═══════════════════════════════════════╝\n');
          console.log(`👤 Username: ${config.username}`);
          console.log(`📧 Email:    ${config.email}`);
          console.log('');
          return;
        }

        // Get current config
        const currentStmt = db.prepare('SELECT username, email FROM config WHERE id = 1');
        const current = currentStmt.get() || { username: '', email: '' };

        // Use provided values or keep existing ones
        const username = options.username || current.username;
        const email = options.email || current.email;

        if (options.username && !validateUsername(username)) {
          throw new Error('Invalid username. It must be at least 3 characters long and contain no spaces.');
        }

        if (options.email && !validateEmail(email)) {
          throw new Error('Invalid email format.');
        }
        
        const stmt = db.prepare('INSERT OR REPLACE INTO config (id, username, email) VALUES (1, ?, ?)');
        stmt.run(username, email);
        
        console.log('\n✅ Configuration updated:');
        if (options.username) console.log(`   Username: ${username}`);
        if (options.email) console.log(`   Email: ${email}`);
        console.log('');
      } catch (error) {
        console.error('Error with configuration:', error.message);
      }
    });
}