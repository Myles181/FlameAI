import './HowItWorks.css';

const steps = [
  {
    num: '01',
    title: 'Paste a token address',
    desc: 'Drop any contract address from Solana, Ethereum, Base, Sui or BSC into the search bar.',
  },
  {
    num: '02',
    title: 'AI runs onchain analysis',
    desc: 'Birdeye streams live holder data, liquidity, smart money flows and dev wallet activity to Claude.',
  },
  {
    num: '03',
    title: 'Get your conviction score',
    desc: 'Receive a 0–100 conviction score, plain-English verdict and recommended position size in under 10 seconds.',
  },
  {
    num: '04',
    title: 'Execute with one click',
    desc: 'Trade directly from the verdict screen via Jupiter-powered swaps — no tab-switching required.',
  },
];

const HowItWorks = () => (
  <section className="how-section" id="how-it-works">
    <div className="section-label">
      <span>— How it works</span>
    </div>
    <div className="how-grid">
      {steps.map((s, i) => (
        <div className="how-step" key={s.num}>
          <div className="how-connector">
            <div className="how-num">{s.num}</div>
            {i < steps.length - 1 && <div className="how-line" />}
          </div>
          <div className="how-content">
            <div className="how-title">{s.title}</div>
            <p className="how-desc">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default HowItWorks;
