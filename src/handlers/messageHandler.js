import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class MessageHandler {
  static parseOwoResponse(content) {
    const response = {
      type: null,
      data: {}
    };

    if (content.includes('caught')) {
      response.type = 'animal_caught';
      const match = content.match(/caught.*?(\w+)/i);
      if (match) response.data.animal = match[1];
    }

    if (content.includes('gained') || content.includes('earned')) {
      response.type = 'coins_earned';
      const match = content.match(/(\d+)\s*(?:coins?|🪙)/i);
      if (match) response.data.amount = parseInt(match[1]);
    }

    if (content.includes('cooldown')) {
      response.type = 'cooldown';
      const match = content.match(/(\d+)s?/);
      if (match) response.data.seconds = parseInt(match[1]);
    }

    if (content.includes('verify') || content.includes('captcha')) {
      response.type = 'captcha_detected';
    }

    return response;
  }

  static shouldIgnore(message) {
    return (
      message.author.bot ||
      message.author.id === message.client.user.id ||
      message.content.length === 0
    );
  }

  static async logMessage(message) {
    logger.debug(`[${message.author.tag}] ${message.content.substring(0, 50)}`);
  }
}
