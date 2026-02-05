const db = require('../db/db');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('list')
    .alias('ls')
    .description('List journal entries with filtering options')
    .option('-l, --limit <number>', 'Limit number of entries', '10')
    .option('-d, --date <date>', 'Filter by specific date (YYYY-MM-DD)')
    .option('--from <date>', 'List entries from this date onwards (YYYY-MM-DD)')
    .option('--to <date>', 'List entries up to this date (YYYY-MM-DD)')
    .option('--full', 'Show full entry content (default shows preview)')
    .action((options) => {
      try {
        let sql = `
          SELECT e.id, e.message, e.timestamp, c.username 
          FROM entries e 
          LEFT JOIN config c ON e.user_id = c.id
        `;
        const params = [];
        const conditions = [];

        if (options.date) {
          conditions.push('DATE(e.timestamp) = ?');
          params.push(options.date);
        } else {
          if (options.from) {
            conditions.push('DATE(e.timestamp) >= ?');
            params.push(options.from);
          }
          if (options.to) {
            conditions.push('DATE(e.timestamp) <= ?');
            params.push(options.to);
          }
        }

        if (conditions.length > 0) {
          sql += ' WHERE ' + conditions.join(' AND ');
        }

        sql += ' ORDER BY e.timestamp DESC LIMIT ?';
        params.push(parseInt(options.limit, 10));

        const stmt = db.prepare(sql);
        const entries = stmt.all(...params);

        if (entries.length === 0) {
          console.log('No journal entries found.');
          return;
        }

        console.log('');
        entries.forEach((entry, index) => {
          const message = options.full 
            ? entry.message 
            : (entry.message.length > 100 
                ? entry.message.substring(0, 100) + '...' 
                : entry.message);
          
          console.log(`[${entry.id}] (${convertLocalTime(entry.timestamp)}) ${entry.username || 'Unknown User'}:`);
          console.log(`  ${message}`);
          
          if (index < entries.length - 1) {
            console.log('');
          }
        });
        console.log('');
      } catch (error) {
        console.error('Error listing entries:', error.message);
      }
    });
};
