import { Link } from 'wouter';

export default function NotFound() {
  return (
    <div
      className="container"
      style={{
        paddingTop: '96px',
        paddingBottom: '96px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '60vh',
      }}
    >
      <h1 style={{ fontSize: '48px', marginBottom: '12px' }}>404</h1>
      <p style={{ fontSize: '17px', color: 'var(--muted)', marginBottom: '28px' }}>
        Page not found
      </p>
      <Link href="/" className="action-btn">
        Back to Home
      </Link>
    </div>
  );
}
