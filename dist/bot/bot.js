"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const telegraf_1 = require("telegraf");
const config_1 = __importDefault(require("../config"));
const start_command_1 = require("./commands/start.command");
const home_command_1 = require("./commands/home.command");
const chat_command_1 = require("./commands/chat.command");
const help_command_1 = require("./commands/help.command");
const settings_command_1 = require("./commands/settings.command");
// Artık main-menu.action'a ihtiyacımız yok, silebiliriz veya yorum satırı yapabiliriz.
// import { registerMainMenuAction } from './actions/main-menu.action';
const bot = new telegraf_1.Telegraf(config_1.default.botToken);
// Tüm komutları burada bota kaydediyoruz.
(0, start_command_1.registerStartCommand)(bot);
(0, home_command_1.registerHomeCommand)(bot);
(0, chat_command_1.registerChatCommand)(bot);
(0, help_command_1.registerHelpCommand)(bot);
(0, settings_command_1.registerSettingsCommand)(bot);
// registerMainMenuAction(bot);
exports.default = bot;
