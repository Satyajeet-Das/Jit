const db = require('../db/db');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('view')
    .description('View your journal entries')
    .action(() => {
      try {
        const stmt = db.prepare('SELECT e.id, e.message, e.timestamp, c.username FROM entries e LEFT JOIN config c ON e.user_id = c.id ORDER BY e.timestamp DESC');
        const entries = stmt.all();
        if (entries.length === 0) {
          console.log('No journal entries found.');
          return;
        }
        entries.forEach(entry => {
          console.log(`[${entry.id}] (${convertLocalTime(entry.timestamp)}) ${entry.username || 'Unknown User'}: ${entry.message}`);
        });
      } catch (error) {
        console.error('Error viewing journal entries:', error.message);
      }
    });
}