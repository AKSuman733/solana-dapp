import { useWallet } from "@solana/wallet-adapter-react"
import { ed25519 } from "@noble/curves/ed25519.js"
import bs58 from 'bs58';
import React from 'react';


export function SignMsg(){
    const wallet = useWallet();
    async function signing(){
        if (!wallet.publicKey) throw new Error('Wallet not connected!');
        if (!wallet.signMessage) throw new Error('Wallet does not support message signing!');

        const msg = document.getElementById("msg").value ;
        const encodedMsg = new TextEncoder().encode(msg);
        const signature = await wallet.signMessage(encodedMsg);

        if(!ed25519.verify(signature, encodedMsg, wallet.publicKey.toBytes()))throw new Error('Message signature invalid!');
        alert('success');
        console.log(`Message signature: ${bs58.encode(signature)}`)
    }
    return <div>
        <input id="msg" type="text" placeholder="enter msg"/>
        <button onClick={signing}>Sign Msg</button>
    </div>
}