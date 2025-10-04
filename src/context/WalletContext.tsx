import { createContext, useContext, useState, ReactNode } from "react";
import { WalletContextType } from "../types";

const WalletContext = createContext<WalletContextType>({
  account: null,
  connectWallet: async () => {},
});

export const WalletProvider = ({ children }: { children: ReactNode }) => {
  const [account, setAccount] = useState<string | null>('');

  const connectWallet = async () => {
    try {
      const provider = window.ethereum?.providers
      ? window.ethereum.providers.find((p: any) => p.isMetaMask)
      : window.ethereum;
        console.log('provider-->', provider)
        if (!provider) {
            alert("MetaMask not found. Please install it: https://metamask.io/download/");
            return;
        }

        const accounts = await provider.request({ method: "eth_requestAccounts" });
        if (accounts && accounts.length > 0) {
            setAccount(accounts[0]);
        }
    } catch (err: any) {
        console.error("MetaMask connection error:", err);
        if (err.code === 4001) alert("Connection request rejected by user.");
        else alert("Wallet connection failed. Check console for details.");
    }
  };

  return (
    <WalletContext.Provider value={{ account, connectWallet }}>
      {children}
    </WalletContext.Provider>
  );
};

export const useWallet = () => useContext(WalletContext);
