"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSettingsCommand = registerSettingsCommand;
const telegraf_1 = require("telegraf");
const settingsText = '⚙️ Settings';
function getSettingsKeyboard() {
    return telegraf_1.Markup.inlineKeyboard([
        [telegraf_1.Markup.button.callback('Add Wallet', 'add_wallet')],
        [telegraf_1.Markup.button.callback('RPC Settings', 'rpc_settings')],
        [telegraf_1.Markup.button.callback('Gas Settings', 'gas_settings')],
        [telegraf_1.Markup.button.callback('Priority Settings', 'priority_settings')],
        [telegraf_1.Markup.button.callback('⬅️ Back to Home', 'show_main_menu')], // show_main_menu'yu /home'a yönlendireceğiz
    ]);
}
function registerSettingsCommand(bot) {
    bot.command('settings', (ctx) => {
        ctx.reply(settingsText, getSettingsKeyboard());
    });
    // Ayrıca /home'daki 'Settings' butonuna da bağlayalım
    bot.action('settings', (ctx) => {
        ctx.answerCbQuery();
        ctx.editMessageText(settingsText, getSettingsKeyboard());
    });
}
