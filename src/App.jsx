import React, { useMemo } from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
import {
    WalletModalProvider,
    WalletDisconnectButton,
    WalletMultiButton
} from '@solana/wallet-adapter-react-ui';

import { useWallet } from '@solana/wallet-adapter-react';
import { clusterApiUrl } from '@solana/web3.js';


// Default styles that can be overridden by your app
import '@solana/wallet-adapter-react-ui/styles.css';
import { Airdrop } from './Airdrop';
import { ShowBalance } from './ShowBalance';
import { SendSol } from './SendSol';
import { SignMsg } from './SignMsg';

function App() {
  

  return (
    <>
      <ConnectionProvider endpoint={"https://devnet.helius-rpc.com/?api-key=3a44abc1-d401-497b-b577-ee96577fca99"}>
            <WalletProvider wallets={[]} autoConnect>
                <WalletModalProvider>
                    <WalletMultiButton />
                    <WalletDisconnectButton />
                    {/* Your app's components go here, nested within the context providers. */ }
                    <Airdrop></Airdrop>
                    <ShowBalance></ShowBalance>
                    <SendSol></SendSol>
                    <SignMsg></SignMsg>
                </WalletModalProvider>
            </WalletProvider>
        </ConnectionProvider>
      
    </>
  )
}

export default App
