const db = require('../db/db');
const inquirer = require('inquirer');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('edit <id>')
    .description('Edit an existing journal entry')
    .action(async (id) => {
      try {
        const entryId = parseInt(id, 10);
        
        if (isNaN(entryId)) {
          throw new Error('Entry ID must be a valid number.');
        }

        // Fetch the entry
        const stmt = db.prepare('SELECT id, message, timestamp FROM entries WHERE id = ?');
        const entry = stmt.get(entryId);

        if (!entry) {
          throw new Error(`Entry with ID ${entryId} not found.`);
        }

        console.log(`\nCurrent entry [${entry.id}] (${convertLocalTime(entry.timestamp)}):`);
        console.log(entry.message);
        console.log('');

        const answer = await inquirer.prompt([
          {
            type: 'editor',
            name: 'newMessage',
            message: 'Edit your entry:',
            default: entry.message
          }
        ]);

        if (!answer.newMessage || answer.newMessage.trim().length === 0) {
          throw new Error('Entry message cannot be empty.');
        }

        const updateStmt = db.prepare('UPDATE entries SET message = ? WHERE id = ?');
        updateStmt.run(answer.newMessage.trim(), entryId);

        console.log(`Entry ${entryId} updated successfully.`);
      } catch (error) {
        console.error('Error editing entry:', error.message);
      }
    });
};
