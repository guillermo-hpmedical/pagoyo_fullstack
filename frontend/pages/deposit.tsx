import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Deposit page – allows a user to deposit USD via ACH.  The backend will
 * credit USDC (or another stable token) in return.  This page uses a simple
 * form to capture the deposit amount.  In a real application you would also
 * capture payment details (bank account, routing number, etc.).
 */
export default function Deposit() {
  const [amount, setAmount] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Processing deposit…');
    try {
      const res = await fetch('http://localhost:3001/ach/deposit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user', amount: parseFloat(amount) })
      });
      const data = await res.json();
      setMessage(`Deposited ${data.amount} USD – you received ${data.token}`);
    } catch (err) {
      setMessage('Deposit failed');
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Deposit USD</h2>
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
          <label>
            Amount (USD):
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
              style={{ marginLeft: '0.5rem' }}
            />
          </label>
          <button type="submit" style={{ marginLeft: '1rem' }}>Deposit</button>
        </form>
        {message && <p>{message}</p>}
      </main>
      <Footer />
    </>
  );
}