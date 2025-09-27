"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerHelpCommand = registerHelpCommand;
const CHAT_GROUP_LINK = 'https://t.me/YourTelegramGroup'; // BURAYI KENDİ GRUP LİNKİNLE DEĞİŞTİR
const helpText = `
*Frequently Asked Questions*

**Q: How do I create a wallet?**
A: You can manage your wallets from the 'Wallet' button on the /home screen.

**Q: How do I set custom gas fees?**
A: Go to /settings > Gas Settings.

Further questions? Join our Telegram group: ${CHAT_GROUP_LINK}
`;
function registerHelpCommand(bot) {
    bot.command('help', (ctx) => {
        ctx.reply(helpText, { parse_mode: 'Markdown' });
    });
}
