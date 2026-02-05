const db = require('../db/db');
const inquirer = require('inquirer');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('delete <id>')
    .alias('rm')
    .description('Delete a journal entry')
    .option('-f, --force', 'Skip confirmation prompt')
    .action(async (id, options) => {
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

        console.log(`\nEntry to delete [${entry.id}] (${convertLocalTime(entry.timestamp)}):`);
        console.log(entry.message.substring(0, 100) + (entry.message.length > 100 ? '...' : ''));
        console.log('');

        let confirmed = options.force;

        if (!confirmed) {
          const answer = await inquirer.prompt([
            {
              type: 'confirm',
              name: 'confirm',
              message: 'Are you sure you want to delete this entry?',
              default: false
            }
          ]);
          confirmed = answer.confirm;
        }

        if (confirmed) {
          const deleteStmt = db.prepare('DELETE FROM entries WHERE id = ?');
          deleteStmt.run(entryId);
          console.log(`Entry ${entryId} deleted successfully.`);
        } else {
          console.log('Deletion cancelled.');
        }
      } catch (error) {
        console.error('Error deleting entry:', error.message);
      }
    });
};
