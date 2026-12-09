export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container" style={{ paddingTop: '28px', paddingBottom: '36px' }}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <p style={{ fontSize: '13.5px', color: 'var(--muted)', margin: 0 }}>
            © {currentYear} Xuemin Chi · Robotics &amp; AI
          </p>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <a href="mailto:xueminchisnow@gmail.com" className="footer-link">
              Email
            </a>
            <a
              href="https://github.com/xueminchi"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/xuemin-chi-610b59250/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a
              href="https://scholar.google.com/citations?user=pKMTM_4AAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Scholar
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
