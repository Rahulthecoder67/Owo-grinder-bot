import { Logger } from '../utils/logger.js';

const logger = new Logger();

export class QuestStrategy {
  constructor(config) {
    this.config = config;
    this.activeQuests = [];
    this.completedQuests = [];
  }

  async detectQuests(message) {
    // Parse quest information from OwO bot messages
    const questMatch = message.content.match(/quest.*?(\w+)/i);
    if (questMatch) {
      return {
        name: questMatch[1],
        reward: this.extractReward(message.content),
        difficulty: this.calculateDifficulty(message.content)
      };
    }
    return null;
  }

  extractReward(content) {
    const rewardMatch = content.match(/reward:?\s*(\d+)/i);
    return rewardMatch ? parseInt(rewardMatch[1]) : 0;
  }

  calculateDifficulty(content) {
    if (content.includes('hard') || content.includes('legendary')) return 'hard';
    if (content.includes('medium') || content.includes('rare')) return 'medium';
    return 'easy';
  }

  prioritizeQuests() {
    return this.activeQuests.sort((a, b) => b.reward - a.reward);
  }

  getQuestCommand(quest) {
    return `owo quest accept ${quest.name}`;
  }

  getClaimCommand() {
    return 'owo quest claim';
  }
}
