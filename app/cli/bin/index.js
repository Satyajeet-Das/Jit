#!/usr/bin/env node

const { Command } = require('commander');


const program = new Command();

program
  .name('jit')
  .description('Journel It - A CLI tool for journaling')
  .version('1.0.0');

// Import commands
require('../commands/config')(program);
require('../commands/commit')(program);
require('../commands/view')(program);
require('../commands/open')(program);

program.parse();