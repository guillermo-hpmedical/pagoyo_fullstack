import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function Limits() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Manage limits</h2>
        <p>This feature is not implemented in this prototype.  You can send PUT requests to <code>/admin/limits</code> on the backend to define transaction limits per KYC tier.</p>
      </main>
      <Footer />
    </>
  );
}