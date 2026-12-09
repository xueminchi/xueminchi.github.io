// Highlighted author names
const HIGHLIGHT_AUTHORS = ["Xuemin Chi", "Xuemin Chi*", "Jihao Huang*"];

function getVenueBadgeClass(conference: string): string {
  if (conference.includes("Finalist") || conference.includes("Award")) {
    return "venue-badge award";
  }
  if (conference === "arXiv") {
    return "venue-badge muted";
  }
  return "venue-badge";
}

const researchItems = [
  {
    id: 1,
    title: "Efficient and Real-Time Manipulation Planning for Robotics Using Projection-Based Optimization",
    authors: ["Xuemin Chi*", "Hakan Girgin*", "Tobias Löw", "Yiming Li", "Teng Xue", "Jihao Huang", "Cheng Hu", "Zhitao Liu", "Sylvain Calinon"],
    conference: "IROS",
    conferenceUrl: "https://sites.google.com/view/alspg-oc",
    date: "2025",
    description: "Bridge learning and optimization through projections for efficient manipulation planning.",
    pdfUrl: "https://arxiv.org/pdf/2506.14865"
  },
  {
    id: 2,
    title: "FSDP: Fast and Safe Data-Driven Overtaking Trajectory Planning for Head-to-Head Autonomous Racing Competitions",
    authors: ["Cheng Hu", "Jihao Huang", "Weiye Mao", "Yiming Fu", "Xuemin Chi", "Haotong Qin", "Nicolas Baumann", "Zhitao Liu", "Michele Magno"],
    conference: "IROS",
    conferenceUrl: "https://github.com/ZJU-DDRX/FSDP",
    date: "2025",
    description: "Learn opponent behavior and plan overtaking trajectories in real-time for autonomous racing.",
    pdfUrl: "https://arxiv.org/pdf/2503.06075"
  },
  {
    id: 3,
    title: "Dynamic collision avoidance using velocity obstacle-based control barrier functions",
    authors: ["Jihao Huang", "Jun Zeng", "Xuemin Chi", "Koushil Sreenath", "Zhitao Liu", "Hongye Su"],
    conference: "IEEE Transactions on Control Systems Technology",
    conferenceUrl: "https://ieeexplore.ieee.org/document/10916817",
    date: "2025",
    description: "Dynamic collision avoidance using velocity obstacle-based control barrier functions.",
    pdfUrl: "https://arxiv.org/pdf/2503.00606"
  },
  {
    id: 4,
    title: "Safe dynamic motion generation in configuration space using differentiable distance fields",
    authors: ["Xuemin Chi*", "Jihao Huang*", "Yiming Li", "Bolun Dai", "Zhitao Liu", "Sylvain Calinon"],
    conference: "ICRA",
    conferenceUrl: "https://sites.google.com/view/sdfcdf-tvcbfs-qp",
    date: "2025",
    description: "Learning-based differentiable distance fields for safe dynamic motion generation in configuration space.",
    pdfUrl: "https://arxiv.org/pdf/2412.16456"
  },
  {
    id: 5,
    title: "Projection-Based Optimization for Dynamic Obstacle Avoidance Using Velocity Obstacle",
    authors: ["Xuemin Chi*", "Jihao Huang*", "Jun Zeng", "Zhitao Liu", "Hongye Su"],
    conference: "ICRA",
    conferenceUrl: "https://sites.google.com/view/geopro-vo",
    date: "2025",
    description: "Velocity Obstacle-based projections for multi-robot dynamic obstacle avoidance.",
    pdfUrl: "https://xueminchi.github.io/research"
  },
  {
    id: 6,
    title: "Configuration space distance fields for manipulation planning",
    authors: ["Yiming Li", "Xuemin Chi", "Amirreza Razmjoo", "Sylvain Calinon"],
    conference: "RSS Best Paper Finalist",
    conferenceUrl: "https://sites.google.com/view/cdfmp/home",
    date: "2024",
    description: "Learning-based robot representation in configuration space for manipulation planning.",
    pdfUrl: "https://arxiv.org/pdf/2406.01137"
  },
  {
    id: 7,
    title: "Whole-body Dynamic Collision Avoidance with Time-varying Control Barrier Functions",
    authors: ["Jihao Huang", "Xuemin Chi", "Zhitao Liu", "Hongye Su"],
    conference: "CCDC",
    conferenceUrl: "https://sites.google.com/view/cdfmp/home",
    date: "2024",
    description: "Distance field-based time-varying control barrier functions for whole-body dynamic collision avoidance.",
    pdfUrl: "https://arxiv.org/pdf/2406.01137"
  },
  {
    id: 8,
    title: "Fast Path Planning for Autonomous Vehicle Parking with Safety-Guarantee using Hamilton-Jacobi Reachability",
    authors: ["Xuemin Chi", "Jun Zeng", "Jihao Huang", "Zhitao Liu", "Hongye Su"],
    conference: "IEEE Transactions on Vehicle Technology",
    conferenceUrl: "https://www.youtube.com/watch?v=lafie7BW9oE",
    date: "2024",
    description: "A hierarchical path planning framework for autonomous vehicle parking with safety guarantee.",
    pdfUrl: "https://arxiv.org/pdf/2310.15190"
  },
  {
    id: 9,
    title: "Velocity obstacle for polytopic collision avoidance for distributed multi-robot systems",
    authors: ["Jihao Huang", "Jun Zeng", "Xuemin Chi", "Koushil Sreenath", "Zhitao Liu", "Hongye Su"],
    conference: "RAL",
    conferenceUrl: "https://github.com/HybridRobotics/vo-polytope",
    date: "2024",
    description: "First time use of velocity obstacle for polytopic collision avoidance in multi-robot systems.",
    pdfUrl: "https://arxiv.org/pdf/2304.07954"
  },
  {
    id: 10,
    title: "Geometric Projectors: Geometric Constraints based Optimization for Robot Behaviors",
    authors: ["Xuemin Chi", "Tobias Löw", "Yiming Li", "Zhitao Liu", "Sylvain Calinon"],
    conference: "arXiv",
    conferenceUrl: "https://sites.google.com/view/geopro-oc/geopro",
    date: "2023",
    description: "First time use of geometric projectors for planning robot behaviors.",
    pdfUrl: "https://arxiv.org/pdf/2309.08802"
  },
  {
    id: 11,
    title: "Obstacle avoidance for unicycle-modelled mobile robots with time-varying control barrier functions",
    authors: ["Jihao Huang", "Zhitao Liu", "Jun Zeng", "Xuemin Chi", "Hongye Su"],
    conference: "IECON",
    conferenceUrl: "https://xueminchi.github.io/research",
    date: "2023",
    description: "First time use of velocity obstacle for polytopic collision avoidance in multi-robot systems.",
    pdfUrl: "https://arxiv.org/pdf/2307.08227"
  },
  {
    id: 12,
    title: "Optimization-based Motion Planning for Autonomous Parking Considering Dynamic Obstacle: A Hierarchical Framework",
    authors: ["Xuemin Chi", "Zhitao Liu", "Jihao Huang", "Feng Hong", "Hongye Su"],
    conference: "CCDC",
    conferenceUrl: "https://xueminchi.github.io/research",
    date: "2022",
    description: "Hierarchical optimization-based motion planning for autonomous parking with dynamic obstacle avoidance.",
    pdfUrl: "https://arxiv.org/pdf/2210.13112"
  },
];

function AuthorList({ authors }: { authors: string[] }) {
  return (
    <span style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
      {authors.map((author, index) => {
        const isHighlighted = HIGHLIGHT_AUTHORS.includes(author);
        return (
          <span key={index}>
            {isHighlighted ? (
              <strong style={{ fontWeight: 600, color: 'var(--ink)' }}>{author}</strong>
            ) : (
              <span>{author}</span>
            )}
            {index < authors.length - 1 && ', '}
          </span>
        );
      })}
    </span>
  );
}

export default function Research() {
  return (
    <div className="container" style={{ paddingTop: '56px', paddingBottom: '64px' }}>
      <header style={{ marginBottom: '36px' }}>
        <h1 style={{ margin: '0 0 10px' }}>Research</h1>
        <p style={{ fontSize: '15.5px', color: 'var(--muted)', maxWidth: '62ch', margin: 0 }}>
          Publications and research projects on robotics manipulation planning and generative models.
        </p>
      </header>

      <div>
        {researchItems.map((item) => (
          <article key={item.id} className="paper-item">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                gap: '16px',
                marginBottom: '8px',
              }}
            >
              <h2
                style={{
                  fontSize: '17px',
                  fontWeight: 600,
                  lineHeight: 1.4,
                  margin: 0,
                  flex: 1,
                  letterSpacing: '-0.015em',
                }}
              >
                {item.title}
              </h2>
              <span className="mono-meta" style={{ flexShrink: 0, paddingTop: '2px' }}>
                {item.date}
              </span>
            </div>

            <div style={{ marginBottom: '10px' }}>
              <AuthorList authors={item.authors} />
            </div>

            <div style={{ marginBottom: '10px' }}>
              <span className={getVenueBadgeClass(item.conference)}>{item.conference}</span>
            </div>

            <p
              style={{
                fontSize: '14.5px',
                color: 'var(--ink-secondary)',
                margin: '0 0 14px',
                lineHeight: 1.65,
                maxWidth: '72ch',
              }}
            >
              {item.description}
            </p>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <a
                href={item.conferenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn action-btn-sm"
              >
                Website
              </a>
              <a
                href={item.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="action-btn action-btn-sm"
              >
                PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
