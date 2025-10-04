import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { WalletModalProps } from "../../types";
import { CopyAddress } from "../../utils/helper";

export const WalletModal: React.FC<WalletModalProps> = ({
  isOpen,
  onClose,
  onConnectMetaMask,
  account,
}) => {
    const [copied, setCopied] = useState(false);
    if (!isOpen) return null;

  return (
    <div className="top-80 fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-lg p-6 w-[400px]">
        <h2 className="text-xl font-semibold mb-4 text-center">Connect Wallet</h2>

        {account ? (
          <div className="text-center">
                <p className="text-gray-700 mb-4">Connected Account:</p>
                <div className="flex items-center gap-1">   
                    <p className="font-mono text-sm bg-gray-100 p-2 rounded-md">{account}</p>
                    <button
                    onClick={() => CopyAddress(account, setCopied)}
                    className="p-1 rounded-md"
                    title="Copy address"
                    >
                        {copied ? <Check size={16} color="green" /> : <Copy size={16} />}
                    </button>
                </div>
            <button
              className="mt-4 w-full bg-blue-600 text-white py-2 rounded-xl"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        ) : (
            <div className="space-y-3">
                
                <button
                onClick={onConnectMetaMask}
                className="w-full bg-yellow-500 text-white py-2 rounded-xl hover:bg-yellow-600"
                >
                    Connect MetaMask
                </button>
                <button
                onClick={onClose}
                className="w-full border border-gray-300 text-gray-700 py-2 rounded-xl"
                >
                    Cancel
                </button>
            </div>
        )}
      </div>
    </div>
  );
};
