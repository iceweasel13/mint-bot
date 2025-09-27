import { INewWallet } from "../services/wallet.service";

// Key: kullanıcı Telegram ID'si (number), Value: Cüzdan bilgileri (INewWallet)
export const userWallets = new Map<number, INewWallet>();