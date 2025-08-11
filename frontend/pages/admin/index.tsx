import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';

/**
 * Admin dashboard.  Provides links to various administrative pages such as
 * managing FX pairs, fees and limits.  In a real application you would
 * restrict access to these routes via authentication and role checks.
 */
export default function Admin() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem' }}>
        <h2>Admin Console</h2>
        <ul>
          <li>
            <Link href="/admin/pairs">Manage FX pairs</Link>
          </li>
          <li>
            <Link href="/admin/fees">Manage fees (not implemented)</Link>
          </li>
          <li>
            <Link href="/admin/limits">Manage limits (not implemented)</Link>
          </li>
        </ul>
      </main>
      <Footer />
    </>
  );
}