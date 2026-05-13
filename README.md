# 🤖 OwO Grinder Bot v2.0

**Advanced, Professional-Grade Discord Self-Hosted Grinder Assistant Bot**

> Production-ready automation tool for optimized OwO game grinding with anti-detection, smart cooldown management, and 24/7 stability.

## 🎯 Features

### ✨ Core Features
- ✅ Fully modular architecture
- ✅ Smart cooldown management system
- ✅ Human-like randomized delays
- ✅ Auto-reconnect on disconnection
- ✅ Real-time statistics dashboard
- ✅ Multiple grinding modes (Safe, Balanced, Aggressive)
- ✅ Emergency captcha detection
- ✅ Session logging and backup

### 🎮 Grinding Strategies
- **Hunt Cycle**: Automated hunting with smart timing
- **Battle System**: Strategic battle execution
- **Prayer/Curse**: Buff/debuff automation
- **Gambling**: Adaptive betting with stop-loss protection
- **Quests**: Auto-detect and complete high-profit quests
- **Daily Tasks**: Automated daily, vote, cookie, lootbox
- **Animal Management**: Smart sell/keep/sacrifice logic

### 🛡️ Anti-Detection
- Random typing delays
- Human-like timing patterns
- Activity variation
- Emergency stop on captcha
- Suspicious channel blacklist
- Request randomization

## 📦 Installation

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- Discord Bot Token
- Discord Server & Channel IDs

### Setup Steps

```bash
# 1. Clone/Download the project
cd owo-grinder-bot

# 2. Install dependencies
npm install

# 3. Create .env file
cp .env.example .env

# 4. Configure your credentials
# Edit .env with:
#   - DISCORD_TOKEN=your_bot_token
#   - GUILD_ID=your_server_id
#   - CHANNEL_ID=your_channel_id

# 5. Start the bot
npm start
```

## ⚙️ Configuration

### `.env` File
```env
DISCORD_TOKEN=your_token_here
GUILD_ID=server_id
CHANNEL_ID=channel_id
BOT_MODE=balanced
MIN_DELAY=800
MAX_DELAY=2500
GAMBLE_ENABLED=true
AUTO_RECONNECT=true
```

### `config/config.json`
Configure grinding strategies, delays, gambling parameters, and anti-detection settings.

**Modes:**
- `safe` - Low risk, minimal detection
- `balanced` - Optimal profit/safety ratio
- `aggressive` - Maximum grinding speed

## 🚀 Usage

### Commands
```
!start              - Start grinding loop
!stop               - Stop grinding loop
!status             - Check bot status
!stats              - View detailed statistics
!mode <mode>        - Change mode (safe/balanced/aggressive)
!hunt               - Execute hunt command
!battle             - Execute battle command
!pray               - Execute pray command
!help               - Show all commands
```

### Start Bot
```bash
npm start           # Production
npm run dev         # Development mode
npm run debug       # Debug mode with verbose logging
```

## 📊 Statistics Dashboard

Real-time monitoring displays:
- ⏱️ Session uptime
- 📤 Commands sent per hour
- 💰 Coins earned
- 🐾 Animals caught
- 📈 Estimated daily/monthly profit
- 💾 Memory usage
- 🔋 CPU usage

## 📁 Project Structure

```
owo-grinder-bot/
├── src/
│   ├── index.js                 # Main entry point
│   ├── handlers/
│   │   ├── commandHandler.js    # Discord command processing
│   │   └── messageHandler.js    # Message parsing
│   ├── strategies/
│   │   ├── grindingStrategy.js  # Main grinding logic
│   │   ├── gamblingStrategy.js  # Gambling automation
│   │   └── questStrategy.js     # Quest automation
│   ├── utils/
│   │   ├── logger.js            # Colored logging
│   │   ├── configManager.js     # Config system
│   │   ├── cooldownManager.js   # Cooldown tracking
│   │   └── statisticsManager.js # Stats tracking
│   └── ui/
│       └── dashboard.js         # Terminal dashboard
├── config/
│   └── config.json              # Main configuration
├── .env.example                 # Environment template
├── package.json                 # Dependencies
└── README.md                    # This file
```

## 🔧 Advanced Configuration

### Gambling Settings
```json
{
  "gambling": {
    "minBalance": 50000,
    "maxBetPercentage": 10,
    "profitTarget": 100000,
    "stopLossPercentage": 30,
    "adaptiveBetting": true
  }
}
```

### Grinding Strategies
```json
{
  "grinding": {
    "strategies": {
      "balanced": {
        "huntEnabled": true,
        "battleEnabled": true,
        "minDelay": 800,
        "maxDelay": 2500
      }
    }
  }
}
```

## 🎪 Performance Metrics

**Target Performance:**
- 💾 Memory: 50-150MB
- 🔋 CPU: <5% at rest
- ⚡ Commands/Hour: 200-400+
- 💰 Daily Profit: 1M-5M coins
- ✅ Uptime: 99.9%

## 🛡️ Safety & Security

- ✅ No persistent token storage
- ✅ Environment variable isolation
- ✅ Automatic emergency stop
- ✅ Activity logging
- ✅ Graceful shutdown
- ✅ Error recovery

**Always use:**
- Separate bot account
- Dedicated Discord server
- Appropriate delays (avoid detection)
- Regular monitoring

## ⚠️ Disclaimer

This bot is for educational and automation purposes. Users are responsible for:
- Compliance with Discord Terms of Service
- OwO game rules and regulations
- Potential account consequences
- Ethical use of automation

**Use at your own risk.**

## 🔄 Updates & Support

- 📝 Check releases for updates
- 🐛 Report issues with detailed logs
- 💡 Suggestions welcome
- 📚 See documentation

## 📜 License

MIT License - See LICENSE file

## 👨‍💻 Author

**Rahulthecoder67**

---

**Made with ❤️ for Discord automation enthusiasts**

*Happy grinding! 🚀*
