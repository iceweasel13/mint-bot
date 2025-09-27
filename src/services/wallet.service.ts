import { ethers } from 'ethers';

// Geri dönüş tipleri için interface'ler. Kodun genelinde tutarlılık sağlar.
export interface INewWallet {
  address: string;
  privateKey: string;
  mnemonic: string;
}

class WalletService {
  /**
   * Yeni bir Ethereum cüzdanı oluşturur.
   * @returns {INewWallet} Oluşturulan cüzdanın adresi, özel anahtarı ve kurtarma ifadesi.
   */
  public createWallet(): INewWallet {
    const wallet = ethers.Wallet.createRandom();
    // mnemonic can be null on wallets derived from extended keys.
    // createRandom() should include a mnemonic, but guard to satisfy TS and runtime safety.
    const phrase = wallet.mnemonic?.phrase;
    if (!phrase) {
      throw new Error('Mnemonic is not available for the generated wallet.');
    }
    return {
      address: wallet.address,
      privateKey: wallet.privateKey,
      mnemonic: phrase,
    };
  }

  /**
   * Belirtilen cüzdan adresinin bakiyesini sorgular.
   * @param {string} address - Bakiye sorgulanacak cüzdan adresi.
   * @param {string} rpcUrl - Bağlanılacak RPC node'unun adresi.
   * @returns {Promise<string>} Cüzdanın ETH cinsinden bakiyesi.
   */
  public async getBalance(address: string, rpcUrl: string): Promise<string> {
    if (!rpcUrl) {
      throw new Error('RPC URL is not provided.');
    }
    const provider = new ethers.JsonRpcProvider(rpcUrl);
    const balance = await provider.getBalance(address);
    return ethers.formatEther(balance);
  }
}

// Servisi singleton olarak export ediyoruz.
export const walletService = new WalletService();
