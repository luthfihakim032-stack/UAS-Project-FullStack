import React, { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import './App.css';

function App() {
  const [account, setAccount] = useState("");
  const [balance, setBalance] = useState("");
  const [dbTransactions, setDbTransactions] = useState([]);
  const [error, setError] = useState(null);

 
  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
        const provider = new ethers.BrowserProvider(window.ethereum);
        const balance = await provider.getBalance(accounts[0]);
        
        setAccount(accounts[0]);
        setBalance(ethers.formatEther(balance));
        setError(null);
      } catch (err) {
        setError("Gagal menghubungkan ke MetaMask.");
      }
    } else {
      setError("Pasang MetaMask terlebih dahulu!");
    }
  };

 
  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(data => setDbTransactions(data));
  }, []);

  return (
    <div className="container">
      <header>
        <h1>DApp Dashboard</h1>
        <button onClick={connectWallet}>
          {account ? "Connected" : "Connect Wallet"}
        </button>
      </header>

      {error && <p className="error">{error}</p>}

      <section className="info-card">
        <h3>Wallet Info</h3>
        <p>Address: {account || "Not Connected"}</p>
        <p>Balance: {balance} ETH</p>
      </section>

      <section className="transaction-list">
        <h3>Dummy Transactions (Backend)</h3>
        <div className="grid">
          {dbTransactions.map(tx => (
            <div key={tx.id} className="card">
              <p>Sender: {tx.sender}</p>
              <p>Amount: {tx.amount}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;