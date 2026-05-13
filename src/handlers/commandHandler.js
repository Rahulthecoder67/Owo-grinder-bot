import chalk from 'chalk';
import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class CommandHandler {
  static async handle(message, client, config, grindingStrategy, stats) {
    const args = message.content.slice(config.get('bot.prefix').length).trim().split(/ +/);
    const command = args.shift().toLowerCase();

    try {
      switch (command) {
        case 'start':
          await this.handleStart(message, grindingStrategy);
          break;
        case 'stop':
          await this.handleStop(message, grindingStrategy);
          break;
        case 'status':
          await this.handleStatus(message, stats);
          break;
        case 'stats':
          await this.handleStats(message, stats);
          break;
        case 'mode':
          await this.handleMode(message, config, args);
          break;
        case 'help':
          await this.handleHelp(message, config);
          break;
        case 'hunt':
          await this.executeCommand(message, 'owo hunt', grindingStrategy, stats);
          break;
        case 'battle':
          await this.executeCommand(message, 'owo battle', grindingStrategy, stats);
          break;
        case 'pray':
          await this.executeCommand(message, 'owo pray', grindingStrategy, stats);
          break;
        default:
          await message.reply('❓ Unknown command. Type `!help` for available commands.');
      }
    } catch (error) {
      logger.error(`Command handler error: ${error.message}`);
      await message.reply(`❌ Error executing command: ${error.message}`);
    }
  }

  static async executeCommand(message, command, grindingStrategy, stats) {
    const channel = message.channel;
    await channel.send(command);
    stats.recordCommand();
    logger.info(`✅ Executed: ${command}`);
    await message.react('✅');
  }

  static async handleStart(message, grindingStrategy) {
    grindingStrategy.start();
    await message.reply('🚀 Grinding loop started!');
    logger.success('Grinding started');
  }

  static async handleStop(message, grindingStrategy) {
    grindingStrategy.stop();
    await message.reply('⏹️ Grinding loop stopped!');
    logger.warn('Grinding stopped');
  }

  static async handleStatus(message, stats) {
    const embed = {
      color: 0x00ff00,
      title: '📊 Bot Status',
      fields: [
        { name: 'Commands Sent', value: `${stats.getStats().commandsSent}`, inline: true },
        { name: 'Coins Earned', value: `${stats.getStats().coinsEarned}`, inline: true },
        { name: 'Animals Caught', value: `${stats.getStats().animalsCaught}`, inline: true },
        { name: 'Uptime', value: `${stats.getUptime()}`, inline: true }
      ],
      timestamp: new Date()
    };
    await message.reply({ embeds: [embed] });
  }

  static async handleStats(message, stats) {
    const fullStats = stats.getFullStats();
    const embed = {
      color: 0x0099ff,
      title: '📈 Detailed Statistics',
      fields: [
        { name: 'Commands/Hour', value: `${fullStats.commandsPerHour.toFixed(2)}`, inline: true },
        { name: 'Estimated Daily Profit', value: `${fullStats.estimatedDailyProfit}`, inline: true },
        { name: 'Session Duration', value: fullStats.sessionDuration, inline: true },
        { name: 'Total Coins', value: `${fullStats.totalCoins}`, inline: false },
        { name: 'Total Animals', value: `${fullStats.totalAnimals}`, inline: false }
      ],
      timestamp: new Date()
    };
    await message.reply({ embeds: [embed] });
  }

  static async handleMode(message, config, args) {
    const newMode = args[0]?.toLowerCase();
    const validModes = ['safe', 'balanced', 'aggressive'];

    if (!validModes.includes(newMode)) {
      await message.reply(`❌ Invalid mode. Valid modes: ${validModes.join(', ')}`);
      return;
    }

    config.set('bot.mode', newMode);
    await message.reply(`✅ Mode changed to **${newMode}**`);
    logger.info(`Mode changed to: ${newMode}`);
  }

  static async handleHelp(message, config) {
    const prefix = config.get('bot.prefix');
    const embed = {
      color: 0xffff00,
      title: '📖 Command Help',
      fields: [
        { name: `${prefix}start`, value: 'Start the grinding loop', inline: false },
        { name: `${prefix}stop`, value: 'Stop the grinding loop', inline: false },
        { name: `${prefix}status`, value: 'Check bot status', inline: false },
        { name: `${prefix}stats`, value: 'View detailed statistics', inline: false },
        { name: `${prefix}mode <safe|balanced|aggressive>`, value: 'Change grinding mode', inline: false },
        { name: `${prefix}hunt`, value: 'Execute hunt command', inline: false },
        { name: `${prefix}battle`, value: 'Execute battle command', inline: false },
        { name: `${prefix}pray`, value: 'Execute pray command', inline: false }
      ],
      timestamp: new Date()
    };
    await message.reply({ embeds: [embed] });
  }
}
