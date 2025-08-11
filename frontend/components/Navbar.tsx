import Link from 'next/link';

/**
 * Simple navigation bar used across the application.  It provides links to
 * the main pages (Home, Deposit, Swap, Withdraw and Admin).  Styling is
 * implemented via styled JSX for brevity; you can replace this with your
 * preferred styling solution (e.g. Tailwind, CSS modules, etc.).
 */
const Navbar = () => (
  <nav className="navbar">
    <ul>
      <li><Link href="/">Home</Link></li>
      <li><Link href="/deposit">Deposit</Link></li>
      <li><Link href="/swap">Swap</Link></li>
      <li><Link href="/withdraw">Withdraw</Link></li>
      <li><Link href="/admin">Admin</Link></li>
    </ul>
    <style jsx>{`
      nav {
        background: #f5f5f5;
        padding: 1rem;
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
        display: flex;
        gap: 1rem;
      }
      a {
        text-decoration: none;
        color: #0070f3;
      }
    `}</style>
  </nav>
);

export default Navbar;