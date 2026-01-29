import { useConnection, useWallet } from "@solana/wallet-adapter-react"
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from "@solana/web3.js";

export function SendSol(){
    const wallet = useWallet();
    const {connection} = useConnection();

    async function sendingAmount(){
        const to = document.getElementById("to").value ;
        const amount = document.getElementById("amount").value ;
        const transaction = new Transaction();
        transaction.add(SystemProgram.transfer({
            toPubkey: new PublicKey(to),
            fromPubkey : wallet.publicKey,
            lamports: amount * LAMPORTS_PER_SOL
        }))
        await wallet.sendTransaction(transaction,connection);
        alert("Sent "+ amount + " SOL to account : "+ to);
    }
    return(
        <div>
            <input id="to" type="text" placeholder="to"/> 
            <input id="amount" type="text" placeholder="amount"/>
            <button onClick={sendingAmount}>Send SOL</button>
        </div>
    )
}