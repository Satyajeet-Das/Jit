const db = require('../db/db');

module.exports = (program) => {
  program
    .command('stats')
    .description('Display journaling statistics and analytics')
    .action(() => {
      try {
        // Total entries
        const totalStmt = db.prepare('SELECT COUNT(*) as count FROM entries');
        const total = totalStmt.get().count;

        // Entries this week
        const weekStmt = db.prepare(`
          SELECT COUNT(*) as count FROM entries 
          WHERE DATE(timestamp) >= DATE('now', '-7 days')
        `);
        const thisWeek = weekStmt.get().count;

        // Entries this month
        const monthStmt = db.prepare(`
          SELECT COUNT(*) as count FROM entries 
          WHERE DATE(timestamp) >= DATE('now', 'start of month')
        `);
        const thisMonth = monthStmt.get().count;

        // Entries today
        const todayStmt = db.prepare(`
          SELECT COUNT(*) as count FROM entries 
          WHERE DATE(timestamp) = DATE('now')
        `);
        const today = todayStmt.get().count;

        // First and last entry dates
        const dateRangeStmt = db.prepare(`
          SELECT MIN(timestamp) as first, MAX(timestamp) as last FROM entries
        `);
        const dateRange = dateRangeStmt.get();

        // Average words per entry
        const avgWordsStmt = db.prepare(`
          SELECT AVG(LENGTH(message) - LENGTH(REPLACE(message, ' ', '')) + 1) as avg 
          FROM entries
        `);
        const avgWords = avgWordsStmt.get().avg;

        // Current streak (consecutive days with entries)
        let streak = 0;
        let currentDate = new Date();
        currentDate.setHours(0, 0, 0, 0);
        
        while (true) {
          const dateStr = currentDate.toISOString().split('T')[0];
          const checkStmt = db.prepare(`
            SELECT COUNT(*) as count FROM entries 
            WHERE DATE(timestamp) = ?
          `);
          const result = checkStmt.get(dateStr);
          
          if (result.count > 0) {
            streak++;
            currentDate.setDate(currentDate.getDate() - 1);
          } else {
            // If today has no entries, check yesterday to start streak from there
            if (streak === 0) {
              currentDate.setDate(currentDate.getDate() - 1);
              const yesterdayStr = currentDate.toISOString().split('T')[0];
              const yesterdayResult = checkStmt.get(yesterdayStr);
              if (yesterdayResult.count > 0) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
                continue;
              }
            }
            break;
          }
        }

        // Display stats
        console.log('\n╔═══════════════════════════════════════╗');
        console.log('║      JOURNAL STATISTICS               ║');
        console.log('╚═══════════════════════════════════════╝\n');

        console.log(`📊 Total Entries:        ${total}`);
        console.log(`📅 Today:                ${today}`);
        console.log(`📆 This Week:            ${thisWeek}`);
        console.log(`📈 This Month:           ${thisMonth}`);
        console.log(`🔥 Current Streak:       ${streak} ${streak === 1 ? 'day' : 'days'}`);
        
        if (avgWords) {
          console.log(`📝 Avg Words/Entry:      ${Math.round(avgWords)}`);
        }

        if (dateRange.first) {
          const firstDate = new Date(dateRange.first).toLocaleDateString();
          const lastDate = new Date(dateRange.last).toLocaleDateString();
          const daysSince = Math.floor((new Date(dateRange.last) - new Date(dateRange.first)) / (1000 * 60 * 60 * 24));
          
          console.log(`\n📌 First Entry:          ${firstDate}`);
          console.log(`📌 Latest Entry:         ${lastDate}`);
          console.log(`⏱️  Journaling For:       ${daysSince} ${daysSince === 1 ? 'day' : 'days'}`);
        }

        console.log('\n');
      } catch (error) {
        console.error('Error displaying statistics:', error.message);
      }
    });
};
