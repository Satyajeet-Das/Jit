const db = require('../db/db');
const fs = require('fs');
const path = require('path');
const { convertLocalTime } = require('../../../packages/convertLocalTime');

module.exports = (program) => {
  program
    .command('export')
    .description('Export journal entries to a file')
    .option('-f, --format <format>', 'Export format (json, markdown, txt)', 'json')
    .option('-o, --output <file>', 'Output file path')
    .option('-d, --date <date>', 'Export entries from specific date (YYYY-MM-DD)')
    .option('--from <date>', 'Export entries from this date onwards (YYYY-MM-DD)')
    .option('--to <date>', 'Export entries up to this date (YYYY-MM-DD)')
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

        sql += ' ORDER BY e.timestamp ASC';

        const stmt = db.prepare(sql);
        const entries = stmt.all(...params);

        if (entries.length === 0) {
          console.log('No entries found to export.');
          return;
        }

        const format = options.format.toLowerCase();
        let content;
        let defaultFilename;

        switch (format) {
          case 'json':
            content = JSON.stringify(entries, null, 2);
            defaultFilename = `jit-export-${new Date().toISOString().split('T')[0]}.json`;
            break;

          case 'markdown':
          case 'md':
            content = '# Journal Entries\n\n';
            entries.forEach(entry => {
              content += `## ${convertLocalTime(entry.timestamp)}\n\n`;
              content += `**Author:** ${entry.username || 'Unknown User'}\n\n`;
              content += `${entry.message}\n\n`;
              content += '---\n\n';
            });
            defaultFilename = `jit-export-${new Date().toISOString().split('T')[0]}.md`;
            break;

          case 'txt':
          case 'text':
            content = 'JOURNAL ENTRIES\n';
            content += '='.repeat(50) + '\n\n';
            entries.forEach(entry => {
              content += `[${entry.id}] ${convertLocalTime(entry.timestamp)}\n`;
              content += `Author: ${entry.username || 'Unknown User'}\n`;
              content += '-'.repeat(50) + '\n';
              content += `${entry.message}\n`;
              content += '='.repeat(50) + '\n\n';
            });
            defaultFilename = `jit-export-${new Date().toISOString().split('T')[0]}.txt`;
            break;

          default:
            throw new Error(`Unsupported format: ${format}. Use json, markdown, or txt.`);
        }

        const outputPath = options.output || path.join(process.cwd(), defaultFilename);
        fs.writeFileSync(outputPath, content, 'utf8');

        console.log(`\nExported ${entries.length} ${entries.length === 1 ? 'entry' : 'entries'} to:`);
        console.log(outputPath);
      } catch (error) {
        console.error('Error exporting entries:', error.message);
      }
    });
};
