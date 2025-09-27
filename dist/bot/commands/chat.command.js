"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerChatCommand = registerChatCommand;
const CHAT_GROUP_LINK = 'https://t.me/YourTelegramGroup'; // BURAYI KENDİ GRUP LİNKİNLE DEĞİŞTİR
function registerChatCommand(bot) {
    bot.command('chat', (ctx) => {
        ctx.reply(`Join our community chat: ${CHAT_GROUP_LINK}`);
    });
}
