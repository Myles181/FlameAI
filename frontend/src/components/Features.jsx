import './Features.css';

const features = [
  {
    icon: '🧠',
    title: 'AI Conviction Score',
    desc: 'Claude synthesizes 8+ onchain signals into a single 0–100 score with a plain-English verdict and position sizing guidance.',
    tag: '01',
  },
  {
    icon: '🕵️',
    title: 'Cluster Wallet Detection',
    desc: 'Identifies wallets funded by the same source controlling outsized liquidity — the signal most dashboards miss entirely.',
    tag: '02',
  },
  {
    icon: '⚡',
    title: 'One-click Execution',
    desc: 'Analyze a token and trade without leaving the page. Jupiter-powered swaps built directly into the verdict screen.',
    tag: '03',
  },
  {
    icon: '📡',
    title: 'Realtime Onchain Feed',
    desc: 'Live Birdeye data streams: holder distribution, smart money flows, liquidity depth and dev wallet activity.',
    tag: '04',
  },
  {
    icon: '🛡️',
    title: 'Rug-pull Risk Shield',
    desc: 'Automated honeypot detection, mint authority checks and liquidity lock verification before you take any position.',
    tag: '05',
  },
  {
    icon: '📊',
    title: 'Multi-chain Coverage',
    desc: 'Solana, Ethereum, Base, Sui and BSC — one interface, unified conviction scoring across every major chain.',
    tag: '06',
  },
];

const Features = () => (
  <section className="features-section" id="features">
    <div className="section-label">
      <span>— What the agent does</span>
    </div>
    <div className="features-grid">
      {features.map(f => (
        <div className="feature-cell" key={f.tag}>
          <div className="feature-tag">{f.tag}</div>
          <div className="feature-icon">{f.icon}</div>
          <div className="feature-title">{f.title}</div>
          <p className="feature-desc">{f.desc}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Features;
