"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.walletService = void 0;
const ethers_1 = require("ethers");
class WalletService {
    createWallet() {
        const wallet = ethers_1.ethers.Wallet.createRandom();
        const mnemonic = wallet.mnemonic?.phrase;
        if (!mnemonic) {
            throw new Error('Oluşturulan cüzdanın mnemonic değeri bulunamadı.');
        }
        return {
            address: wallet.address,
            privateKey: wallet.privateKey,
            mnemonic,
        };
    }
    async getBalance(address, rpcUrl) {
        if (!rpcUrl) {
            throw new Error('RPC URL is not provided.');
        }
        const provider = new ethers_1.ethers.JsonRpcProvider(rpcUrl);
        const balance = await provider.getBalance(address);
        return ethers_1.ethers.formatEther(balance);
    }
}
// Servisi singleton olarak export edelim ki uygulama boyunca tek bir örneği kullanılsın.
exports.walletService = new WalletService();
