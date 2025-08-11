import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Fees() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Manage fees</h2>
        <p>This feature is not implemented in this prototype.  You can send POST requests to <code>/admin/fees</code> on the backend to define fee schedules.</p>
      </main>
      <Footer />
    </>
  );
}