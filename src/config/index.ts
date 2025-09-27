import * as dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const config = {
    botToken: process.env.BOT_TOKEN,
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    encryptionKey: process.env.ENCRYPTION_KEY,
};

// Değişkenlerin varlığını kontrol et
for (const [key, value] of Object.entries(config)) {
    if (!value) {
        throw new Error(`${key} is not defined in the .env file`);
    }
}

// Supabase client'ını oluştur ve export et
export const supabase = createClient(config.supabaseUrl!, config.supabaseAnonKey!);

export default config;