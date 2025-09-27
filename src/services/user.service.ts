import { supabase } from '../config';
import { encryptionService } from './encryption.service';

interface Wallet {
    address: string;
    privateKey: string; // Bu plaintext (şifresiz) hali
}

class UserService {
    // Kullanıcıyı bulur, yoksa oluşturur.
    async findOrCreateUser(telegramId: number, username?: string) {
        const { data, error } = await supabase
            .from('users')
            .select('*')
            .eq('telegram_id', telegramId)
            .single();

        if (error && error.code === 'PGRST116') { // 'PGRST116' = no rows found
            const { data: newUser, error: insertError } = await supabase
                .from('users')
                .insert({ telegram_id: telegramId, username: username || 'unknown' })
                .select()
                .single();
            
            if (insertError) throw insertError;
            return newUser;
        }
        if (error) throw error;
        return data;
    }

    // Bir kullanıcıya yeni bir cüzdan ekler.
    async addWallet(telegramId: number, wallet: Wallet) {
        const encryptedPrivateKey = encryptionService.encrypt(wallet.privateKey);

        const { data, error } = await supabase
            .from('wallets')
            .insert({
                user_id: telegramId,
                address: wallet.address,
                encrypted_private_key: encryptedPrivateKey,
            })
            .select();

        if (error) throw error;
        return data;
    }

    // Bir kullanıcının tüm cüzdanlarını getirir (private key'ler decrypt edilmiş şekilde).
    async getWallets(telegramId: number): Promise<Wallet[]> {
        const { data, error } = await supabase
            .from('wallets')
            .select('address, encrypted_private_key')
            .eq('user_id', telegramId);
        
        if (error) throw error;
        
        return data.map(wallet => ({
            address: wallet.address,
            privateKey: encryptionService.decrypt(wallet.encrypted_private_key),
        }));
    }
}

export const userService = new UserService();