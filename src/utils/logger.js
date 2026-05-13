import chalk from 'chalk';

export class Logger {
  constructor(prefix = 'OwO Bot') {
    this.prefix = prefix;
  }

  log(message, color = 'white') {
    const timestamp = new Date().toLocaleTimeString();
    const formattedMessage = `${chalk.gray(`[${timestamp}]`)} ${chalk.cyan(`[${this.prefix}]`)} ${chalk[color](message)}`;
    console.log(formattedMessage);
  }

  info(message) {
    this.log(message, 'blue');
  }

  success(message) {
    this.log(message, 'green');
  }

  warn(message) {
    this.log(message, 'yellow');
  }

  error(message) {
    this.log(message, 'red');
  }

  debug(message) {
    if (process.env.DEBUG === 'true') {
      this.log(message, 'magenta');
    }
  }

  section(title) {
    console.log(chalk.cyan('\n' + '='.repeat(50)));
    console.log(chalk.cyan.bold(title));
    console.log(chalk.cyan('='.repeat(50) + '\n'));
  }
}
