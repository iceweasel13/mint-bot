import * as CryptoJS from 'crypto-js';
import config from '../config';

class EncryptionService {
    private secretKey = config.encryptionKey!;

    encrypt(text: string): string {
        return CryptoJS.AES.encrypt(text, this.secretKey).toString();
    }

    decrypt(ciphertext: string): string {
        const bytes = CryptoJS.AES.decrypt(ciphertext, this.secretKey);
        return bytes.toString(CryptoJS.enc.Utf8);
    }
}

export const encryptionService = new EncryptionService();