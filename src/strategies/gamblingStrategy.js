import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class GamblingStrategy {
  constructor(config) {
    this.config = config;
    this.balance = 0;
    this.gamblingHistory = [];
    this.consecutiveLosses = 0;
  }

  shouldGamble(currentBalance) {
    const minBalance = this.config.get('gambling.minBalance');
    return currentBalance >= minBalance;
  }

  calculateBet(currentBalance) {
    const maxBetPercentage = this.config.get('gambling.maxBetPercentage');
    const baseBet = (currentBalance * maxBetPercentage) / 100;

    // Adaptive betting based on losses
    const adaptiveFactor = Math.max(0.5, 1 - (this.consecutiveLosses * 0.1));
    return Math.floor(baseBet * adaptiveFactor);
  }

  recordGamble(bet, won, profit) {
    this.gamblingHistory.push({
      bet,
      won,
      profit,
      timestamp: Date.now()
    });

    if (won) {
      this.consecutiveLosses = 0;
    } else {
      this.consecutiveLosses++;
    }

    // Reset counter after 5 losses
    if (this.consecutiveLosses > 5) {
      this.consecutiveLosses = 0;
    }
  }

  shouldStopLoss(currentBalance, startBalance) {
    const stopLossPercentage = this.config.get('gambling.stopLossPercentage');
    const lossThreshold = (startBalance * stopLossPercentage) / 100;
    return (startBalance - currentBalance) > lossThreshold;
  }

  getCommand(bet) {
    return `owo cf ${bet}`;
  }
}
