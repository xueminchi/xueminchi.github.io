import articles from '../data/articles.json';

export default function Blog() {
  return (
    <div className="container research-notes" style={{ paddingTop: '64px', paddingBottom: '64px' }}>
      <header style={{ maxWidth: '800px', marginBottom: '48px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: '400', marginBottom: '16px' }}>Blog & research notes</h1>
        <p style={{ fontSize: '16px', color: 'rgb(100 100 100)', lineHeight: 1.7 }}>Experimental evidence and implementation notes on world–action models, robot policies, and the systems behind them.</p>
      </header>
      {Array.from(new Set(articles.map(post => post.group))).map(group => (
        <section key={group} style={{ maxWidth: '800px', marginBottom: '48px' }}>
          <h2 style={{ fontSize: '14px', letterSpacing: '.07em', textTransform: 'uppercase', color: '#245c8a', marginBottom: '24px' }}>{group}</h2>
          {articles.filter(post => post.group === group).map(post => (
            <article key={post.id} style={{ borderBottom: '1px solid #d5d8dd', paddingBottom: '24px', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '21px', fontWeight: '400', lineHeight: 1.4, marginBottom: '10px' }}><a href={post.link}>{post.title}</a></h3>
              <p style={{ fontSize: '15px', lineHeight: 1.7, color: '#58616c', margin: 0 }}>{post.excerpt}</p>
            </article>
          ))}
        </section>
      ))}
    </div>
  );
}
