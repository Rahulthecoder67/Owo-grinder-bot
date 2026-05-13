import { Logger } from './logger.js';

const logger = new Logger();

export class CooldownManager {
  constructor() {
    this.cooldowns = new Map();
  }

  setCooldown(command, duration) {
    this.cooldowns.set(command, Date.now() + duration);
  }

  isOnCooldown(command) {
    if (!this.cooldowns.has(command)) return false;

    const cooldownExpiry = this.cooldowns.get(command);
    if (Date.now() > cooldownExpiry) {
      this.cooldowns.delete(command);
      return false;
    }

    return true;
  }

  getRemainingCooldown(command) {
    if (!this.cooldowns.has(command)) return 0;

    const remaining = this.cooldowns.get(command) - Date.now();
    return Math.max(0, remaining);
  }

  clearCooldown(command) {
    this.cooldowns.delete(command);
  }

  clearAll() {
    this.cooldowns.clear();
  }

  getStatus() {
    const status = {};
    for (const [command, expiry] of this.cooldowns) {
      const remaining = expiry - Date.now();
      if (remaining > 0) {
        status[command] = Math.ceil(remaining / 1000);
      }
    }
    return status;
  }
}
