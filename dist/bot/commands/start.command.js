"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerStartCommand = registerStartCommand;
const telegraf_1 = require("telegraf");
const homeMenuText = 'Welcome to the Mint Bot! Your main dashboard is below.';
function getHomeKeyboard() {
    return telegraf_1.Markup.inlineKeyboard([
        [
            telegraf_1.Markup.button.callback('Create Order', 'create_order'),
            telegraf_1.Markup.button.callback('Fund', 'fund_wallet'),
        ],
        [
            telegraf_1.Markup.button.callback('Help', 'help'),
            telegraf_1.Markup.button.callback('Past Orders', 'past_orders'),
        ],
        [
            telegraf_1.Markup.button.callback('Settings', 'settings'),
            telegraf_1.Markup.button.callback('Wallet', 'wallet_menu'),
        ],
        [telegraf_1.Markup.button.callback('🔄 Refresh', 'refresh_home')],
    ]);
}
function registerStartCommand(bot) {
    bot.command('start', (ctx) => {
        ctx.reply(homeMenuText, getHomeKeyboard());
    });
}
