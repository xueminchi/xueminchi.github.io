import { Link } from 'wouter';
import articles from '../data/articles.json';

const FEATURED_NOTE_IDS = [
  'openwam-pretraining',
  'asynchronous-vla-control',
  'robot-data-pipeline',
];

export default function Home() {
  const featuredNotes = FEATURED_NOTE_IDS.map((id) =>
    articles.find((article) => article.id === id)
  ).filter((post): post is (typeof articles)[number] => Boolean(post));

  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '64px' }}>
      {/* Hero Section */}
      <section style={{ marginBottom: '56px' }}>
        <div className="home-intro">
          <img src="/avatar.jpg" alt="Xuemin Chi" className="home-avatar" />

          <div style={{ flex: 1 }}>
            <h1 style={{ margin: '0 0 6px' }}>Xuemin Chi</h1>
            <p
              style={{
                fontSize: '16px',
                fontWeight: 500,
                color: 'var(--muted)',
                margin: '0 0 22px',
                lineHeight: 1.4,
              }}
            >
              PhD Candidate
            </p>

            <div className="home-bio">
              <p>
                I am currently a PhD candidate in Control Science and Engineering at Zhejiang University, advised by Prof. Zhitao Liu and Sylvain Calinon.
              </p>
              <p>
                My research focuses on imitation learning, reinforcement learning and its applications in robotics and autonomous systems.
              </p>
              <p>
                I am particularly interested in next-generation robot foundation models and world models.
              </p>
              <p>
                This website collects my research, projects, and notes on robotics and AI. Feel free to explore and get in touch.
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
                marginTop: '24px',
              }}
            >
              <a href="mailto:xueminchisnow@gmail.com" className="action-btn">
                Email
              </a>
              <a
                href="https://github.com/xueminchi"
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/xuemin-chi-610b59250/"
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                LinkedIn
              </a>
              <a
                href="https://scholar.google.com/citations?user=pKMTM_4AAAAJ&hl=en"
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn"
              >
                Scholar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Research Notes */}
      <section
        className="research-notes"
        aria-labelledby="notes-title"
        style={{
          marginBottom: '48px',
          borderTop: '1px solid var(--border)',
          paddingTop: '36px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            flexWrap: 'wrap',
            gap: '12px',
            marginBottom: '8px',
          }}
        >
          <h2 id="notes-title" style={{ margin: 0 }}>
            Research notes
          </h2>
          <Link
            href="/blog"
            style={{
              fontSize: '14.5px',
              fontWeight: 500,
              color: 'var(--link)',
            }}
          >
            Browse all {articles.length} articles →
          </Link>
        </div>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--muted)',
            lineHeight: 1.65,
            margin: '0 0 20px',
            maxWidth: '64ch',
          }}
        >
          Experiments and engineering decisions behind world–action models and robot learning.
        </p>

        <div>
          {featuredNotes.map((post) => (
            <a key={post.id} href={post.link} className="note-item">
              <div
                className="mono-label"
                style={{ fontSize: '11.5px', marginBottom: '5px' }}
              >
                {post.group}
              </div>
              <h3 className="note-title">{post.title}</h3>
              <p className="note-excerpt">{post.excerpt}</p>
            </a>
          ))}
        </div>
      </section>

      {/* Quick Navigation */}
      <section
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '28px',
        }}
      >
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
          <Link
            href="/research"
            style={{ fontSize: '15px', fontWeight: 500, color: 'var(--link)' }}
          >
            View all publications →
          </Link>
          <Link
            href="/blog"
            style={{ fontSize: '15px', fontWeight: 500, color: 'var(--link)' }}
          >
            Read blog &amp; notes →
          </Link>
        </div>
      </section>
    </div>
  );
}
