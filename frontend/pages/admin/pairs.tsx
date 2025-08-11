import { useState } from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

/**
 * Admin page to create or update FX pairs.  Administrators can specify the
 * base and quote currencies, the source type (manual/oracle/dex/feed), the
 * spread (in basis points) and a fixed markup.  A real implementation would
 * display a list of existing pairs and allow edits/deletes; here we only
 * support creation.
 */
export default function ManagePairs() {
  const [base, setBase] = useState('USDC');
  const [quote, setQuote] = useState('BOB');
  const [sourceType, setSourceType] = useState('manual');
  const [spreadBps, setSpreadBps] = useState('0');
  const [markupFixed, setMarkupFixed] = useState('0');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage('Submitting…');
    try {
      const res = await fetch('http://localhost:3001/admin/fx/pair', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          base,
          quote,
          sourceType,
          spreadBps: parseFloat(spreadBps),
          markupFixed: parseFloat(markupFixed)
        })
      });
      const data = await res.json();
      setMessage(`Pair created: ${data.pair.id}`);
    } catch (err) {
      setMessage('Failed to create pair');
    }
  };

  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Manage FX pairs</h2>
        <form onSubmit={handleSubmit} style={{ marginBottom: '1rem' }}>
          <div style={{ marginBottom: '0.5rem' }}>
            <label>
              Base currency:
              <input type="text" value={base} onChange={e => setBase(e.target.value)} style={{ marginLeft: '0.5rem' }} />
            </label>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <label>
              Quote currency:
              <input type="text" value={quote} onChange={e => setQuote(e.target.value)} style={{ marginLeft: '0.5rem' }} />
            </label>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <label>
              Source type:
              <select value={sourceType} onChange={e => setSourceType(e.target.value)} style={{ marginLeft: '0.5rem' }}>
                <option value="manual">manual</option>
                <option value="oracle">oracle</option>
                <option value="dex">dex</option>
                <option value="feed">feed</option>
              </select>
            </label>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <label>
              Spread (bps):
              <input type="number" value={spreadBps} onChange={e => setSpreadBps(e.target.value)} style={{ marginLeft: '0.5rem' }} />
            </label>
          </div>
          <div style={{ marginBottom: '0.5rem' }}>
            <label>
              Markup (fixed):
              <input type="number" step="0.01" value={markupFixed} onChange={e => setMarkupFixed(e.target.value)} style={{ marginLeft: '0.5rem' }} />
            </label>
          </div>
          <button type="submit">Save pair</button>
        </form>
        {message && <p>{message}</p>}
      </main>
      <Footer />
    </>
  );
}