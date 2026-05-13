# 🚀 Complete Setup Guide - OwO Grinder Bot

## Step-by-Step Installation

### ✅ Prerequisites
1. **Node.js 18+** - [Download](https://nodejs.org/)
2. **Discord Bot Token** - [Create Bot](https://discord.com/developers/applications)
3. **Server & Channel IDs** - Get from your Discord server

### 📥 Step 1: Initial Setup

```bash
# 1. Extract the project folder
# 2. Open terminal/command prompt in the project directory

# 3. Install all dependencies
npm install

# This will install:
# - discord.js (Discord client library)
# - dotenv (Environment variables)
# - chalk (Colored console output)
# - axios (HTTP requests)
# - uuid (Unique identifiers)
```

### 🔑 Step 2: Get Your Discord Token

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application"
3. Name it "OwO Grinder Bot"
4. Go to "Bot" section → Click "Add Bot"
5. Copy the TOKEN (under USERNAME)
6. **Enable these Intents:**
   - ✅ PRESENCE INTENT
   - ✅ SERVER MEMBERS INTENT
   - ✅ MESSAGE CONTENT INTENT

### 🏠 Step 3: Get Server & Channel IDs

**Enable Developer Mode in Discord:**
1. User Settings → Advanced → Developer Mode ✅
2. Right-click your server → Copy Server ID → Save as GUILD_ID
3. Right-click your channel → Copy Channel ID → Save as CHANNEL_ID

### 🔐 Step 4: Configure Environment

**Create `.env` file in project root:**

```env
# REQUIRED - Discord Configuration
DISCORD_TOKEN=your_bot_token_here
GUILD_ID=your_guild_id_here
CHANNEL_ID=your_channel_id_here

# Bot Settings
PREFIX=!
BOT_MODE=balanced
AUTO_RECONNECT=true

# Grinding Features
HUNT_ENABLED=true
BATTLE_ENABLED=true
PRAY_ENABLED=true
CURSE_ENABLED=true
GAMBLE_ENABLED=true
QUEST_ENABLED=true
DAILY_ENABLED=true

# Timing (milliseconds) - IMPORTANT: Avoid detection
MIN_DELAY=800
MAX_DELAY=2500
HUNT_DELAY=3000
GAMBLE_DELAY=5000

# Gambling
MIN_BALANCE_GAMBLE=50000
MAX_BET_PERCENTAGE=10
PROFIT_TARGET=100000
STOP_LOSS_PERCENTAGE=30

# Logging
LOG_LEVEL=info
LOG_COMMANDS=true
CONSOLE_COLORS=true

# Advanced
ANTI_DETECTION=true
RANDOM_TYPING_DELAY=true
EMERGENCY_STOP=true
MEMORY_THRESHOLD=500
```

### 📋 Step 5: Configure `config/config.json`

**Already included with defaults. Modify as needed:**

- Change `mode` under `grinding.strategies`
- Adjust delays in milliseconds
- Configure gambling parameters
- Set animal rarity filters

### ✔️ Step 6: Verify Setup

```bash
# Test bot connection
npm start

# You should see:
# ✅ Bot logged in as YourBotName#0000
# 🎮 Mode: balanced
# 🚀 Starting grinding loop
```

### 🎮 Step 7: Invite Bot to Server

1. Discord Developer Portal → Your App
2. OAuth2 → URL Generator
3. **Scopes:** bot
4. **Permissions:**
   - ✅ Send Messages
   - ✅ Embed Links
   - ✅ Add Reactions
   - ✅ Read Message History
5. Copy generated URL → Open in browser
6. Select your server → Authorize

### 🚀 Step 8: Start Grinding

```bash
# Start the bot
npm start

# In Discord, use:
!start              # Start grinding
!status             # Check status
!stats              # View earnings
```

---

## ⚙️ Advanced Configuration

### Grinding Modes Explained

**🛡️ SAFE Mode**
```
- Only hunt & pray
- Longer delays (1.5-3.5s)
- Minimal detection risk
- Lower profit
```

**⚖️ BALANCED Mode** (Recommended)
```
- Hunt, Battle, Pray, Curse
- Medium delays (0.8-2.5s)
- Optimal profit/safety
- Good detection avoidance
```

**⚡ AGGRESSIVE Mode**
```
- All commands enabled
- Short delays (0.4-1.2s)
- Maximum profit
- Higher detection risk
```

### Customizing Delays

**For Anti-Detection:**
- MIN_DELAY: 800-1500ms (minimum wait)
- MAX_DELAY: 2000-4000ms (maximum wait)
- Longer delays = safer but slower
- Shorter delays = faster but riskier

### Gambling Strategy Tuning

```
MIN_BALANCE_GAMBLE: Only gamble if balance > this
MAX_BET_PERCENTAGE: Max bet as % of balance (10% = safe)
PROFIT_TARGET: Stop when profit reaches this
STOP_LOSS_PERCENTAGE: Auto-stop if loss exceeds this
```

---

## 🔍 Troubleshooting

### Bot Won't Connect
```
❌ Error: DISCORD_TOKEN not found
Fix: Add DISCORD_TOKEN to .env file
```

### "Channel Not Found"
```
❌ Error: Channel not found or invalid type
Fix: 
1. Verify GUILD_ID and CHANNEL_ID
2. Ensure bot has access to channel
3. Channel must be text-based
```

### High Memory Usage
```
Solution:
1. Reduce MAX_DELAY
2. Check MEMORY_THRESHOLD in .env
3. Reduce LOG_COMMANDS to false
4. Restart bot every 12 hours
```

### Commands Not Working
```
Fix:
1. Verify bot has send message permission
2. Check PREFIX in .env (default: !)
3. Make sure you're in right channel
4. Restart bot
```

### Repeated "On Cooldown"
```
This is normal - OwO has command cooldowns.
Increase MIN_DELAY and MAX_DELAY in .env
```

---

## 📊 Monitoring Your Bot

### Real-Time Dashboard
- Displays automatically in console
- Updates every cycle
- Shows: Commands, Coins, Animals, Uptime

### Check Status Command
```
!status     → Quick overview
!stats      → Detailed statistics
!mode       → View/change mode
```

### Log Files
- Console output only (no file logs in default setup)
- Add logging module for persistent logs

---

## 🔐 Security Best Practices

✅ **DO:**
- Keep `.env` private (add to `.gitignore`)
- Use bot-only Discord account
- Monitor console for errors
- Restart periodically
- Use reasonable delays

❌ **DON'T:**
- Share your DISCORD_TOKEN
- Use aggressive mode continuously
- Set MIN_DELAY below 400ms
- Leave bot unattended indefinitely
- Modify code without understanding

---

## 🚀 Running 24/7

### On Windows
```bash
# Run in background:
# Option 1: Use Task Scheduler
# Option 2: Use PM2

npm install -g pm2
pm2 start src/index.js --name "owo-grinder"
pm2 logs owo-grinder
```

### On Linux/Mac
```bash
# Use screen or tmux
screen -S owo-bot
npm start

# Detach: Ctrl+A then D
# Reattach: screen -r owo-bot
```

### Using PM2 (Recommended)
```bash
# Install PM2 globally
npm install -g pm2

# Start bot
pm2 start src/index.js --name "owo-grinder"

# Auto-start on reboot
pm2 startup
pm2 save

# Monitor
pm2 monit
pm2 logs owo-grinder
```

---

## 📈 Performance Optimization

### Tips for Better Profit
1. **Use Balanced mode** - Best risk/reward
2. **Adjust delays** - 800-2500ms is safe
3. **Enable all commands** - More actions = more profit
4. **Monitor regularly** - Check for issues
5. **Restart daily** - Keeps memory clean

### Expected Results (Daily)
- Safe Mode: 500K - 1M coins
- Balanced: 1M - 3M coins
- Aggressive: 2M - 5M coins
- *(Results vary by luck and settings)*

---

## 🆘 Support & Issues

### Common Issues & Fixes

| Issue | Cause | Fix |
|-------|-------|-----|
| Won't start | Missing token | Add DISCORD_TOKEN to .env |
| High CPU | Short delays | Increase MIN_DELAY |
| No commands executed | Channel access | Check permissions |
| Memory leak | Long uptime | Restart every 12h |
| Detected/Banned | Too aggressive | Use Safe mode, increase delays |

---

## ✨ Next Steps

1. **Start the bot** - `npm start`
2. **Use !help** - See all commands
3. **Monitor !stats** - Track earnings
4. **Adjust settings** - Fine-tune for your needs
5. **Enjoy automation!** - Let it grind 24/7

---

**Happy Grinding! 🚀**

*For issues, check logs and troubleshooting guide.*
