import articles from '../data/articles.json';

export default function Blog() {
  const groups = Array.from(new Set(articles.map((post) => post.group)));

  return (
    <div className="container research-notes" style={{ paddingTop: '56px', paddingBottom: '64px' }}>
      <header style={{ maxWidth: '66ch', marginBottom: '44px' }}>
        <h1 style={{ margin: '0 0 10px' }}>Blog &amp; research notes</h1>
        <p style={{ fontSize: '15.5px', color: 'var(--muted)', lineHeight: 1.7, margin: 0 }}>
          Experimental evidence and implementation notes on world–action models, robot policies, and the systems behind them.
        </p>
      </header>

      {groups.map((group) => (
        <section key={group} style={{ marginBottom: '44px' }}>
          <h2
            className="mono-label"
            style={{
              margin: '0 0 14px',
              paddingBottom: '10px',
              borderBottom: '1px solid var(--border)',
            }}
          >
            {group}
          </h2>
          <div>
            {articles
              .filter((post) => post.group === group)
              .map((post) => (
                <a key={post.id} href={post.link} className="note-item">
                  <h3 className="note-title">{post.title}</h3>
                  <p className="note-excerpt">{post.excerpt}</p>
                </a>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
