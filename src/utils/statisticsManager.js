import { Logger } from './logger.js';

const logger = new Logger();

export class StatisticsManager {
  constructor() {
    this.startTime = Date.now();
    this.commandsSent = 0;
    this.coinsEarned = 0;
    this.animalsCaught = 0;
    this.animals = {};
    this.stopped = false;
  }

  recordCommand() {
    this.commandsSent++;
  }

  recordCoinsEarned(amount) {
    this.coinsEarned += amount;
  }

  recordAnimalCaught(animal) {
    this.animalsCaught++;
    this.animals[animal] = (this.animals[animal] || 0) + 1;
  }

  emergencyStop() {
    this.stopped = true;
    logger.error('Emergency stop activated!');
  }

  getStats() {
    return {
      commandsSent: this.commandsSent,
      coinsEarned: this.coinsEarned,
      animalsCaught: this.animalsCaught
    };
  }

  getFullStats() {
    const uptime = Date.now() - this.startTime;
    const hours = uptime / (1000 * 60 * 60);
    const commandsPerHour = this.commandsSent / Math.max(1, hours);
    const estimatedDaily = Math.floor((this.coinsEarned / hours) * 24);

    return {
      commandsSent: this.commandsSent,
      commandsPerHour: commandsPerHour.toFixed(2),
      coinsEarned: this.coinsEarned,
      estimatedDailyProfit: estimatedDaily,
      animalsCaught: this.animalsCaught,
      animals: this.animals,
      sessionDuration: this.formatUptime(uptime),
      totalCoins: this.coinsEarned,
      totalAnimals: this.animalsCaught
    };
  }

  formatUptime(ms) {
    const seconds = Math.floor((ms / 1000) % 60);
    const minutes = Math.floor((ms / (1000 * 60)) % 60);
    const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
    const days = Math.floor(ms / (1000 * 60 * 60 * 24));

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }

  getUptime() {
    return this.formatUptime(Date.now() - this.startTime);
  }

  shouldPerformHealthCheck() {
    return this.commandsSent % 100 === 0;
  }
}
