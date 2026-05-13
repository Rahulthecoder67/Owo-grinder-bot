import fs from 'fs';
import path from 'path';
import { Logger } from './logger.js';

const logger = new Logger();

export class ConfigManager {
  constructor(configPath = './config/config.json') {
    this.configPath = configPath;
    this.config = this.loadConfig();
  }

  loadConfig() {
    try {
      if (fs.existsSync(this.configPath)) {
        const data = fs.readFileSync(this.configPath, 'utf-8');
        logger.success(`✅ Config loaded from ${this.configPath}`);
        return JSON.parse(data);
      } else {
        logger.warn(`⚠️ Config file not found, using defaults`);
        return {};
      }
    } catch (error) {
      logger.error(`Failed to load config: ${error.message}`);
      return {};
    }
  }

  get(key) {
    const keys = key.split('.');
    let value = this.config;

    for (const k of keys) {
      if (value[k] === undefined) return null;
      value = value[k];
    }

    return value;
  }

  set(key, value) {
    const keys = key.split('.');
    let current = this.config;

    for (let i = 0; i < keys.length - 1; i++) {
      if (!current[keys[i]]) {
        current[keys[i]] = {};
      }
      current = current[keys[i]];
    }

    current[keys[keys.length - 1]] = value;
    this.saveConfig();
  }

  saveConfig() {
    try {
      fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2));
      logger.success('✅ Config saved');
    } catch (error) {
      logger.error(`Failed to save config: ${error.message}`);
    }
  }

  reload() {
    this.config = this.loadConfig();
    logger.success('✅ Config reloaded');
  }
}
