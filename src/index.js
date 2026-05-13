import { Client, GatewayIntentBits, ChannelType } from 'discord.js';
import dotenv from 'dotenv';
import chalk from 'chalk';
import { Logger } from './utils/logger.js';
import { ConfigManager } from './utils/configManager.js';
import { CommandHandler } from './handlers/commandHandler.js';
import { MessageHandler } from './handlers/messageHandler.js';
import { CooldownManager } from './utils/cooldownManager.js';
import { StatisticsManager } from './utils/statisticsManager.js';
import { GrindingStrategy } from './strategies/grindingStrategy.js';
import { Dashboard } from './ui/dashboard.js';

dotenv.config();

const logger = new Logger();
const config = new ConfigManager();
const stats = new StatisticsManager();
const cooldownManager = new CooldownManager();
const grindingStrategy = new GrindingStrategy(config, cooldownManager);
const dashboard = new Dashboard(stats);

// Initialize Discord Client
const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.DirectMessages
  ],
  partials: ['Channel', 'Message']
});

// Event: Ready
client.on('ready', async () => {
  logger.success(`✅ Bot logged in as ${client.user.tag}`);
  logger.info(`🎮 Mode: ${config.get('bot.mode')}`);
  
  await client.user.setPresence({
    activities: [{
      name: '🔄 OwO Grinding',
      type: 'PLAYING'
    }],
    status: 'online'
  });

  // Start main grinding loop
  if (process.env.BOT_MODE !== 'manual') {
    startGrindingLoop();
  }

  dashboard.displayHeader();
});

// Event: Message
client.on('messageCreate', async (message) => {
  if (!message.guild) return;

  try {
    // Update statistics based on messages
    if (message.author.id === client.user.id) {
      stats.recordCommand();
    }

    // Handle OwO bot responses
    if (message.author.id === '408785106942164993') {
      await handleOwoResponse(message);
    }

    // Handle bot commands
    if (message.content.startsWith(config.get('bot.prefix')) && !message.author.bot) {
      await CommandHandler.handle(message, client, config, grindingStrategy, stats);
    }
  } catch (error) {
    logger.error(`Message handler error: ${error.message}`);
  }
});

// Event: Error
client.on('error', (error) => {
  logger.error(`Discord client error: ${error.message}`);
  if (process.env.AUTO_RECONNECT === 'true') {
    logger.warn('⚠️ Attempting automatic reconnection...');
    client.login(process.env.DISCORD_TOKEN);
  }
});

// Event: Disconnect
client.on('disconnect', () => {
  logger.warn('❌ Bot disconnected from Discord');
  if (process.env.AUTO_RECONNECT === 'true') {
    setTimeout(() => {
      logger.info('🔄 Attempting reconnect...');
      client.login(process.env.DISCORD_TOKEN);
    }, 5000);
  }
});

/**
 * Handle OwO bot responses
 */
async function handleOwoResponse(message) {
  try {
    const content = message.content.toLowerCase();
    
    // Detect caught animals
    if (content.includes('caught')) {
      const animalMatch = content.match(/caught.*?(\w+)/i);
      if (animalMatch) {
        stats.recordAnimalCaught(animalMatch[1]);
      }
    }

    // Detect coin gains
    const coinMatch = content.match(/(\d+)\s*(?:coins?|🪙)/i);
    if (coinMatch) {
      stats.recordCoinsEarned(parseInt(coinMatch[1]));
    }

    // Detect captcha/verification (emergency stop)
    if (content.includes('verify') || content.includes('captcha')) {
      logger.error('🚨 CAPTCHA DETECTED - EMERGENCY STOP ACTIVATED');
      stats.emergencyStop();
    }

    // Update dashboard
    dashboard.update(stats);
  } catch (error) {
    logger.error(`OWO response handler error: ${error.message}`);
  }
}

/**
 * Main grinding loop
 */
async function startGrindingLoop() {
  logger.success('🚀 Starting grinding loop');
  const channel = client.channels.cache.get(process.env.CHANNEL_ID);

  if (!channel || channel.type !== ChannelType.GuildText) {
    logger.error('❌ Channel not found or invalid type');
    return;
  }

  while (client.isReady()) {
    try {
      // Execute grinding strategy
      const commands = await grindingStrategy.getNextCommands();
      
      for (const command of commands) {
        if (!client.isReady()) break;

        // Send command
        await channel.send(command.text);
        stats.recordCommand();
        logger.info(`📤 Sent: ${command.text}`);

        // Wait before next command
        const delay = command.delay || grindingStrategy.getRandomDelay();
        await new Promise(resolve => setTimeout(resolve, delay));

        // Health check
        if (stats.shouldPerformHealthCheck()) {
          await performHealthCheck();
        }
      }

      // Update dashboard
      dashboard.update(stats);

      // Pause before next cycle
      const cyclePause = grindingStrategy.getRandomDelay(3000, 5000);
      await new Promise(resolve => setTimeout(resolve, cyclePause));
    } catch (error) {
      logger.error(`Grinding loop error: ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, 5000));
    }
  }
}

/**
 * Perform health checks
 */
async function performHealthCheck() {
  try {
    const memUsage = process.memoryUsage().heapUsed / 1024 / 1024;
    logger.info(`💾 Memory usage: ${memUsage.toFixed(2)}MB`);

    if (memUsage > parseInt(process.env.MEMORY_THRESHOLD || 500)) {
      logger.warn(`⚠️ High memory usage detected: ${memUsage.toFixed(2)}MB`);
    }
  } catch (error) {
    logger.error(`Health check error: ${error.message}`);
  }
}

// Login
try {
  await client.login(process.env.DISCORD_TOKEN);
} catch (error) {
  logger.error(`🔴 Failed to login: ${error.message}`);
  process.exit(1);
}

// Graceful shutdown
process.on('SIGINT', async () => {
  logger.warn('⚠️ Shutting down gracefully...');
  dashboard.displayFinalStats(stats);
  await client.destroy();
  process.exit(0);
});
