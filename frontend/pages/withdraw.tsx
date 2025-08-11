import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Withdraw page – allows a user to withdraw funds back to their bank account
 * (USD) or to Bolivian currency (BOB).  In this prototype the backend simply
 * returns a mock response.  Real implementation should integrate with ACH
 * payout or local payment rails.
 */
export default function Withdraw() {
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<'usd' | 'bob'>('usd');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Submitting withdrawal…');
    const endpoint = currency === 'usd' ? '/withdraw/usd' : '/withdraw/bob';
    try {
      const res = await fetch(`http://localhost:3001${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: 'user', amount: parseFloat(amount) })
      });
      const data = await res.json();
      setMessage(`${data.message}: ${data.amount} ${currency.toUpperCase()}`);
    } catch (err) {
      setMessage('Withdrawal failed');
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Withdraw funds</h2>
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
          <label>
            Amount:
            <input
              type="number"
              step="0.01"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              required
              style={{ marginLeft: '0.5rem' }}
            />
          </label>
          <label style={{ marginLeft: '1rem' }}>
            Currency:
            <select value={currency} onChange={e => setCurrency(e.target.value as 'usd' | 'bob')} style={{ marginLeft: '0.5rem' }}>
              <option value="usd">USD</option>
              <option value="bob">BOB</option>
            </select>
          </label>
          <button type="submit" style={{ marginLeft: '1rem' }}>Withdraw</button>
        </form>
        {message && <p>{message}</p>}
      </main>
      <Footer />
    </>
  );
}