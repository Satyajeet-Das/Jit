const db = require('../db/db');
const inquirer = require('inquirer');
const { ensureDefaultConfig } = require('../../../packages/jitDb');

module.exports = (program) => {
  program
    .command('commit')
    .alias('add')
    .option('-m, --message <message>', 'Journal entry message')
    .option('-e, --editor', 'Open in default editor for longer entries')
    .description('Create a new journal entry')
    .action(async (options) => {
      try {
        let message = options.message;
        
        // Use editor if flag is set or no message provided
        if (options.editor || !message) {
          const promptType = options.editor ? 'editor' : 'input';
          const answer = await inquirer.prompt([
            {
              type: promptType,
              name: 'msg',
              message: options.editor ? 'Write your journal entry:' : 'Enter your journal entry:',
            }
          ]);
          message = answer.msg;
        }

        if (typeof message !== 'string' || message.trim().length === 0) {
          throw new Error('Journal entry cannot be empty.');
        }
        
        // Ensure default config exists
        ensureDefaultConfig();
        
        const userId = 1;
        const timestamp = new Date().toISOString();
        const stmt = db.prepare('INSERT INTO entries (user_id, message, timestamp) VALUES (?, ?, ?)');
        const result = stmt.run(userId, message.trim(), timestamp);
        
        const wordCount = message.trim().split(/\s+/).length;
        
        console.log(`\n✅ Entry #${result.lastInsertRowid} created`);
        console.log(`   📝 ${wordCount} word${wordCount !== 1 ? 's' : ''}`);
        console.log(`   🕐 ${new Date(timestamp).toLocaleString()}\n`);
      } catch (error) {
        console.error('Error creating entry:', error.message);
      }
    });
}