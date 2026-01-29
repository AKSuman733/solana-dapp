import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export function ShowBalance(){
    const [balance, setBalance] = useState(0);
    const wallet = useWallet();
    const {connection} = useConnection();

    async function getBalance(){
        if(wallet.publicKey){
            const amount = await connection.getBalance(wallet.publicKey); 
            setBalance(amount/LAMPORTS_PER_SOL);
        }
       
    }
    getBalance();
    return (
        <h3>Balance : {balance} SOL</h3>
    )
}