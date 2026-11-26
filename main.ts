// backup-cli: print a small reminder for operators.
// Supports --help for usage and --shout for uppercase output.

const LINE = 'A backup you have never restored is a bedtime story you tell your servers.';

function usage() {
  return 'Usage: node main.ts [--shout] [--help]';
}

function renderLine(shout) {
  return shout ? LINE.toUpperCase() : LINE;
}

function parseArgs(argv) {
  const flags = { help: false, shout: false, unknown: [] };
  let scanning = true;

  for (const arg of argv.slice(2)) {
    if (scanning && arg === '--') scanning = false;
    else if (scanning && arg === '--help') flags.help = true;
    else if (scanning && arg === '--shout') flags.shout = true;
    else if (scanning && arg.startsWith('-')) flags.unknown.push(arg);
  }

  return flags;
}

function hasFlag(name, argv) {
  const flags = parseArgs(argv || process.argv);
  return (name === '--help' && flags.help) || (name === '--shout' && flags.shout);
}

function main() {
  const options = parseArgs(process.argv);

  if (options.help) {
    console.error(usage());
    process.exit(0);
  }

  if (options.unknown.length > 0) {
    console.error(`Unknown option: ${options.unknown[0]}`);
    console.error(usage());
    process.exit(1);
  }

  console.log(renderLine(hasFlag('--shout')));
}

main();
