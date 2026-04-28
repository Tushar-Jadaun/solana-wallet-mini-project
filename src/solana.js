import{ Connection,Keypair,LAMPORTS_PER_SOL,SystemProgram,Transaction,sendAndConfirmTransaction,clusterApiUrl } from "@solana/web3.js";

//create connection 
export const connection = new Connection(clusterApiUrl('devnet'),"confirmed");

//