import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Swap page – allows a user to quote and execute currency swaps.  The user
 * specifies a pair (e.g. "USDC/BOB") and an input quantity.  Quotes and
 * execution are performed by calling the backend.  You must define the
 * desired pair through the admin console before performing swaps.
 */
export default function Swap() {
  const [pair, setPair] = useState('USDC/BOB');
  const [qty, setQty] = useState('');
  const [quote, setQuote] = useState<any>(null);
  const [error, setError] = useState('');

  const handleQuote = async () => {
    setError('');
    try {
      const res = await fetch(
        `http://localhost:3001/rates/quote?pair=${encodeURIComponent(pair)}&qty=${qty}`
      );
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Failed to get quote');
        setQuote(null);
        return;
      }
      const data = await res.json();
      setQuote(data);
    } catch (err) {
      setError('Failed to get quote');
    }
  };

  const handleSwap = async () => {
    setError('');
    try {
      const res = await fetch('http://localhost:3001/swap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pair, qty: parseFloat(qty) })
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Swap failed');
        return;
      }
      const data = await res.json();
      setQuote(data);
    } catch (err) {
      setError('Swap failed');
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Swap currencies</h2>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            Pair:
            <input
              type="text"
              value={pair}
              onChange={e => setPair(e.target.value)}
              style={{ marginLeft: '0.5rem' }}
            />
          </label>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            Quantity:
            <input
              type="number"
              step="0.01"
              value={qty}
              onChange={e => setQty(e.target.value)}
              style={{ marginLeft: '0.5rem' }}
            />
          </label>
        </div>
        <button onClick={handleQuote} style={{ marginRight: '0.5rem' }}>Get Quote</button>
        <button onClick={handleSwap}>Execute Swap</button>
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {quote && (
          <div style={{ marginTop: '1rem' }}>
            {'price' in quote && <p>Price: {quote.price}</p>}
            {'rate' in quote && <p>Rate: {quote.rate}</p>}
            <p>Fee: {quote.fee}</p>
            {'qtyOut' in quote && <p>Output quantity: {quote.qtyOut}</p>}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}