import chalk from 'chalk';
import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class Dashboard {
  constructor(stats) {
    this.stats = stats;
  }

  displayHeader() {
    console.clear();
    console.log(chalk.cyan.bold(`
    ╔════════════════════════════════════════╗
    ║     OwO GRINDER BOT v2.0 - ADVANCED    ║
    ║   Professional Grade Automation Tool   ║
    ╚════════════════════════════════════════╝
    `));
    console.log(chalk.green('✅ Bot successfully initialized!\n'));
  }

  update(stats) {
    const fullStats = stats.getFullStats();
    
    console.clear();
    this.displayHeader();
    
    console.log(chalk.cyan.bold('📊 REAL-TIME STATISTICS\n'));

    console.log(chalk.yellow('├─ Session Information'));
    console.log(`│  ├─ Uptime: ${chalk.green(fullStats.sessionDuration)}`);
    console.log(`│  ├─ Status: ${chalk.green('RUNNING')}`);
    console.log(`│  └─ Mode: ${chalk.green('Balanced')}\n`);

    console.log(chalk.yellow('├─ Grinding Statistics'));
    console.log(`│  ├─ Commands Sent: ${chalk.cyan(fullStats.commandsSent)}`);
    console.log(`│  ├─ Commands/Hour: ${chalk.cyan(fullStats.commandsPerHour)}`);
    console.log(`│  └─ Health: ${chalk.green('OPTIMAL')}\n`);

    console.log(chalk.yellow('├─ Earnings'));
    console.log(`│  ├─ Coins Earned: ${chalk.magenta(fullStats.coinsEarned)}`);
    console.log(`│  ├─ Est. Daily: ${chalk.magenta(fullStats.estimatedDailyProfit)}`);
    console.log(`│  └─ Est. Monthly: ${chalk.magenta(fullStats.estimatedDailyProfit * 30)}\n`);

    console.log(chalk.yellow('├─ Animals'));
    console.log(`│  ├─ Total Caught: ${chalk.blue(fullStats.animalsCaught)}`);
    console.log(`│  └─ Unique Types: ${chalk.blue(Object.keys(fullStats.animals).length)}\n`);

    console.log(chalk.cyan('════════════════════════════════════════\n'));
  }

  displayFinalStats(stats) {
    const fullStats = stats.getFullStats();
    
    console.clear();
    console.log(chalk.cyan.bold(`
    ╔════════════════════════════════════════╗
    ║        SESSION SUMMARY REPORT          ║
    ╚════════════════════════════════════════╝
    `));

    console.log(chalk.green.bold('\n✅ Session Completed Successfully\n'));

    console.log(chalk.yellow('📋 FINAL STATISTICS\n'));
    console.log(`Total Uptime: ${chalk.cyan(fullStats.sessionDuration)}`);
    console.log(`Total Commands: ${chalk.magenta(fullStats.commandsSent)}`);
    console.log(`Total Coins: ${chalk.magenta(fullStats.coinsEarned)}`);
    console.log(`Total Animals: ${chalk.cyan(fullStats.animalsCaught)}`);
    console.log(`Avg Commands/Hour: ${chalk.cyan(fullStats.commandsPerHour)}`);
    console.log(`Est. Daily Profit: ${chalk.green(fullStats.estimatedDailyProfit)}\n`);

    console.log(chalk.cyan('════════════════════════════════════════\n'));
  }
}
