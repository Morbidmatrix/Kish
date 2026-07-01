# 🤖 Kish - Advanced WhatsApp Bot

A lightweight, feature-rich WhatsApp bot designed for Termux deployment. Kish is your personal WhatsApp companion with status monitoring, view-once decryption, AI chat, and advanced anti-ban features.

## ✨ Features

- **📊 Status Viewer**: View all WhatsApp statuses in real-time
- **🔔 Status Alerts**: Get notified when someone views your status (even hidden viewers)
- **👁️ View-Once Decryption**: Automatically decrypt and forward view-once messages to your personal inbox
- **🤖 AI Chat**: Talk to an integrated AI using a custom prefix
- **⚙️ Customizable Prefix**: Adjustable command prefix through interactive menu
- **🎯 Selective Message Processing**: Only reads messages with the set prefix (privacy-first)
- **🛡️ Anti-Ban Features**: Message throttling, rate limiting, random delays, user agent rotation
- **📱 Easy Login**: QR code or phone code authentication
- **💻 Termux Optimized**: Lightweight deployment with minimal dependencies
- **🚀 Zero-Configuration Deployment**: Clone, run, and go!

## 🚀 Quick Start

### Prerequisites
- Termux or any Linux environment
- Node.js 16+ (auto-installable)
- ~150MB free storage

### Installation

```bash
# Clone the repository
git clone https://github.com/Morbidmatrix/kish.git
cd kish

# Run the setup script (auto-installs dependencies)
chmod +x setup.sh
./setup.sh

# Start the bot
npm start
```

### First Run
1. Choose authentication method (QR or Phone Code)
2. Scan QR code or enter verification code
3. Configure your prefix when prompted
4. Bot is ready to use!

## 📖 Usage

### Commands

```
!help           - Show all available commands
!prefix <new>   - Change command prefix
!status         - View latest status updates
!alerts on/off   - Enable/disable status alerts
!aioff/aion     - Toggle AI chat feature
!settings       - View current configuration
!restart        - Restart the bot
```

### AI Chat Example
```
User: !ask what's the weather today?
Bot: [AI response integrated]
```

### Status Alert Example
```
System: 🔔 @username viewed your status at 2:45 PM
Status: Hidden from settings
```

## 🔧 Configuration

Edit `config.json` after first run:

```json
{
  "prefix": "!",
  "aiEnabled": true,
  "statusAlertsEnabled": true,
  "viewOnceDecryption": true,
  "messageReadDelay": 500,
  "antibanThrottle": 2000,
  "sessionName": "kish_session"
}
```

## 🛡️ Anti-Ban Features

- ✅ Message throttling (2000ms default)
- ✅ Random request delays
- ✅ User-agent rotation
- ✅ Connection pooling
- ✅ Rate limiting per contact
- ✅ Automated status checks
- ✅ Session rotation support

## 📱 Supported Platforms

- ✅ Android (Termux)
- ✅ Linux (Ubuntu, Debian, etc.)
- ✅ macOS
- ✅ Windows (WSL)

## ⚠️ Disclaimer

This bot is for educational purposes. Ensure you comply with WhatsApp's Terms of Service. Unauthorized access or automated messaging may violate WhatsApp's policies.

## 🤝 Contributing

Contributions are welcome! Please ensure:
- Code follows ESLint standards
- New features include error handling
- Anti-ban features remain intact

## 📄 License

MIT License - See LICENSE file

## 🆘 Troubleshooting

### Bot crashes on Termux?
```bash
# Increase Node.js memory limit
export NODE_OPTIONS="--max-old-space-size=512"
npm start
```

### Can't scan QR code?
- Ensure terminal supports colors
- Try phone code authentication instead
- Check internet connection stability

### Anti-ban warnings?
- Increase `antibanThrottle` in config.json
- Reduce message frequency
- Use longer delays between commands

## 📞 Support

- Report issues on GitHub Issues
- Check FAQ in docs/ folder
- Review logs in logs/ directory

## 🎯 Roadmap

- [ ] Group message forwarding
- [ ] Media status downloads
- [ ] Custom webhook integration
- [ ] Database persistence
- [ ] Web dashboard
- [ ] Multi-device support

---

**Made with ❤️ for privacy-conscious users**
