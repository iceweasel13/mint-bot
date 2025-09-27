import { Markup, Telegraf } from 'telegraf';
import { walletService } from '../../services/wallet.service';
import { userService } from '../../services/user.service';

// Metinleri MarkdownV2 için güvenli hale getiren yardımcı fonksiyon
function escapeMarkdownV2(text: string): string {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, '\\$&');
}

// Ana menü butonlarını gösteren fonksiyon (daha sonra /home komutuna taşıyacağız)
function getMainMenuKeyboard() {
    return Markup.inlineKeyboard([
        [Markup.button.callback('🧰 Wallet Management', 'wallet_menu')],
        [Markup.button.callback('Create Order', 'create_order')],
    ]);
}

export function registerStartCommand(bot: Telegraf) {
  bot.command('start', async (ctx) => {
    try {
      const telegramId = ctx.from.id;
      const username = ctx.from.username;

      // 1. Kullanıcıyı veritabanında bul veya yeni bir kullanıcı oluştur.
      await userService.findOrCreateUser(telegramId, username);

      // 2. Kullanıcının mevcut cüzdanı var mı diye kontrol et.
      const existingWallets = await userService.getWallets(telegramId);

      if (existingWallets.length === 0) {
        // 3A. Kullanıcının cüzdanı yoksa: YENİ CÜZDAN OLUŞTUR ve KAYDET
        await ctx.reply('Welcome! Creating and securing your new wallet...');

        // Yeni bir cüzdan oluştur
        const newWallet = walletService.createWallet();
        
        // Cüzdanı veritabanına şifreli olarak kaydet
        await userService.addWallet(telegramId, newWallet);
        
        // Kullanıcıya cüzdan bilgilerini göster
        const welcomeMessage = `
A new wallet has been created and securely linked to your account\\.

**Wallet Address:**
\`${newWallet.address}\`

**🚨 VERY IMPORTANT: Save your Private Key in a SECURE place\\. This is the only time it will be shown\\.**

**Private Key:**
||${newWallet.privateKey}||
        `;

        await ctx.replyWithMarkdownV2(welcomeMessage);
        await ctx.reply("You are now ready. Welcome to the main menu:", getMainMenuKeyboard());

      } else {
        // 3B. Kullanıcının cüzdanı varsa: "HOŞ GELDİN" MESAJI GÖSTER
        await ctx.reply(`Welcome back, ${escapeMarkdownV2(ctx.from.first_name || 'user')}\\!`, { 
            parse_mode: 'MarkdownV2',
            ...getMainMenuKeyboard()
        });
      }
    } catch (error) {
      console.error('Error in /start command:', error);
      await ctx.reply('An error occurred. Please try again later.');
    }
  });
}