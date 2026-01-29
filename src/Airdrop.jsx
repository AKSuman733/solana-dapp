import { useConnection,useWallet } from "@solana/wallet-adapter-react";

export function Airdrop(){
    const wallet = useWallet();
    const {connection} = useConnection();
    async function airdropSol(){
        const amount = document.getElementById("inputBox").value ;
        await connection.requestAirdrop(wallet.publicKey, amount * 1000000000);
        alert("SOL Airdroped!");
    }
    return (
    <div>
        hello and welcome 
        
        <input id="inputBox" type="text" placeholder="Enter Amount"></input>
        <button onClick={airdropSol}>Add SOL</button>
    </div>
    )
}