const db = require('../db/db');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('view [id]')
    .description('View journal entries (or specific entry by ID)')
    .option('-n, --number <count>', 'Number of recent entries to show', '10')
    .option('--full', 'Show full content without truncation')
    .action((id, options) => {
      try {
        // View specific entry by ID
        if (id) {
          const entryId = parseInt(id, 10);
          if (isNaN(entryId)) {
            throw new Error('Entry ID must be a valid number.');
          }
          
          const stmt = db.prepare('SELECT e.id, e.message, e.timestamp, c.username FROM entries e LEFT JOIN config c ON e.user_id = c.id WHERE e.id = ?');
          const entry = stmt.get(entryId);
          
          if (!entry) {
            console.log(`Entry #${entryId} not found.`);
            return;
          }
          
          const wordCount = entry.message.split(/\s+/).length;
          
          console.log('\n' + '═'.repeat(60));
          console.log(`Entry #${entry.id}`);
          console.log('─'.repeat(60));
          console.log(`📅 ${convertLocalTime(entry.timestamp)}`);
          console.log(`👤 ${entry.username || 'Unknown User'}`);
          console.log(`📝 ${wordCount} word${wordCount !== 1 ? 's' : ''}`);
          console.log('─'.repeat(60));
          console.log(`\n${entry.message}\n`);
          console.log('═'.repeat(60) + '\n');
          return;
        }
        
        // View multiple entries
        const limit = parseInt(options.number, 10);
        const stmt = db.prepare('SELECT e.id, e.message, e.timestamp, c.username FROM entries e LEFT JOIN config c ON e.user_id = c.id ORDER BY e.timestamp DESC LIMIT ?');
        const entries = stmt.all(limit);
        
        if (entries.length === 0) {
          console.log('\nNo journal entries found.');
          console.log('Create your first entry with: jit commit -m "Your entry"\n');
          return;
        }
        
        console.log(`\nShowing ${entries.length} most recent ${entries.length === 1 ? 'entry' : 'entries'}:\n`);
        
        entries.forEach((entry, index) => {
          const message = options.full 
            ? entry.message 
            : (entry.message.length > 120 
                ? entry.message.substring(0, 120) + '...' 
                : entry.message);
          
          console.log(`[${entry.id}] ${convertLocalTime(entry.timestamp)}`);
          console.log(`    ${message}`);
          
          if (index < entries.length - 1) {
            console.log('');
          }
        });
        console.log('');
      } catch (error) {
        console.error('Error viewing entries:', error.message);
      }
    });
}