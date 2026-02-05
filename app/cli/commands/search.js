const db = require('../db/db');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('search <query>')
    .alias('find')
    .description('Search journal entries by keyword')
    .option('-d, --date <date>', 'Filter by specific date (YYYY-MM-DD)')
    .option('-l, --limit <number>', 'Limit number of results', '20')
    .action((query, options) => {
      try {
        let sql = `
          SELECT e.id, e.message, e.timestamp, c.username 
          FROM entries e 
          LEFT JOIN config c ON e.user_id = c.id 
          WHERE e.message LIKE ?
        `;
        const params = [`%${query}%`];

        if (options.date) {
          sql += ` AND DATE(e.timestamp) = ?`;
          params.push(options.date);
        }

        sql += ` ORDER BY e.timestamp DESC LIMIT ?`;
        params.push(parseInt(options.limit, 10));

        const stmt = db.prepare(sql);
        const entries = stmt.all(...params);

        if (entries.length === 0) {
          console.log(`No entries found matching "${query}".`);
          return;
        }

        console.log(`\nFound ${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} matching "${query}":\n`);
        
        entries.forEach(entry => {
          const preview = entry.message.length > 150 
            ? entry.message.substring(0, 150) + '...' 
            : entry.message;
          console.log(`[${entry.id}] (${convertLocalTime(entry.timestamp)}) ${entry.username || 'Unknown User'}:`);
          console.log(`  ${preview}`);
          console.log('');
        });
      } catch (error) {
        console.error('Error searching entries:', error.message);
      }
    });
};
