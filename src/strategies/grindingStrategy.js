import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class GrindingStrategy {
  constructor(config, cooldownManager) {
    this.config = config;
    this.cooldownManager = cooldownManager;
    this.isRunning = false;
    this.mode = 'balanced';
  }

  start() {
    this.isRunning = true;
    logger.success('Grinding strategy started');
  }

  stop() {
    this.isRunning = false;
    logger.warn('Grinding strategy stopped');
  }

  async getNextCommands() {
    if (!this.isRunning) return [];

    const commands = [];
    const strategy = this.config.get(`grinding.strategies.${this.mode}`);

    // Hunt cycle
    if (strategy.huntEnabled && !this.cooldownManager.isOnCooldown('hunt')) {
      commands.push({
        text: 'owo hunt',
        delay: strategy.minDelay + Math.random() * (strategy.maxDelay - strategy.minDelay)
      });
      this.cooldownManager.setCooldown('hunt', 10000);
    }

    // Battle
    if (strategy.battleEnabled && !this.cooldownManager.isOnCooldown('battle')) {
      commands.push({
        text: 'owo battle',
        delay: strategy.minDelay + Math.random() * (strategy.maxDelay - strategy.minDelay)
      });
      this.cooldownManager.setCooldown('battle', 15000);
    }

    // Pray
    if (strategy.prayEnabled && !this.cooldownManager.isOnCooldown('pray')) {
      commands.push({
        text: 'owo pray',
        delay: strategy.minDelay + Math.random() * (strategy.maxDelay - strategy.minDelay)
      });
      this.cooldownManager.setCooldown('pray', 5000);
    }

    // Curse
    if (strategy.curseEnabled && !this.cooldownManager.isOnCooldown('curse')) {
      commands.push({
        text: 'owo curse',
        delay: strategy.minDelay + Math.random() * (strategy.maxDelay - strategy.minDelay)
      });
      this.cooldownManager.setCooldown('curse', 8000);
    }

    return commands;
  }

  getRandomDelay(min, max) {
    const minDelay = min || 800;
    const maxDelay = max || 2500;
    return minDelay + Math.random() * (maxDelay - minDelay);
  }

  setMode(mode) {
    const validModes = ['safe', 'balanced', 'aggressive'];
    if (validModes.includes(mode)) {
      this.mode = mode;
      logger.info(`Strategy mode changed to: ${mode}`);
    }
  }
}
