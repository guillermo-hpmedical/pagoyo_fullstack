/**
 * A simple footer component.  It displays the current year and a short
 * copyright notice.  You can enhance this with links to your documentation
 * or social media.
 */
const Footer = () => (
  <footer style={{ textAlign: 'center', marginTop: '2rem', padding: '1rem', background: '#f5f5f5' }}>
    <small>
      © {new Date().getFullYear()} PagoYo Exchange Prototype
    </small>
  </footer>
);

export default Footer;