import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h1>PagoYo Exchange Prototype</h1>
        <p>
          Welcome to the PagoYo multi‑currency exchange prototype.  Use the
          navigation bar above to deposit funds, perform currency swaps, withdraw
          funds or access the admin console.
        </p>
      </main>
      <Footer />
    </>
  );
}