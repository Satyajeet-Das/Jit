module.exports = (program) => {
  program
    .command('commit <message>')
    .description('Commit your journal entry with a message')
    .action((message) => {
      console.log(`Journal entry committed with message: "${message}"`);
    });
}