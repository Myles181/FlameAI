import { useState, useEffect, useRef } from 'react';
import './Hero.css';

const PHRASES = [
  'Your Personal Trader Agent',
  'Your AI Market Analyst',
  'Your Onchain Signal Engine',
];

const CHAINS = ['SOL', 'ETH', 'BASE', 'SUI', 'BSC'];

const useTypewriter = (phrases) => {
  const [displayText, setDisplayText] = useState('');
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = phrases[phraseIdx];
    const speed = deleting ? 38 : 78;

    const t = setTimeout(() => {
      if (!deleting) {
        setDisplayText(current.slice(0, charIdx + 1));
        if (charIdx + 1 === current.length) {
          setTimeout(() => setDeleting(true), 2400);
        } else {
          setCharIdx(c => c + 1);
        }
      } else {
        setDisplayText(current.slice(0, charIdx - 1));
        if (charIdx - 1 === 0) {
          setDeleting(false);
          setPhraseIdx(i => (i + 1) % phrases.length);
          setCharIdx(0);
        } else {
          setCharIdx(c => c - 1);
        }
      }
    }, speed);

    return () => clearTimeout(t);
  }, [charIdx, deleting, phraseIdx, phrases]);

  return displayText;
};

const Hero = () => {
  const displayText = useTypewriter(PHRASES);
  const [activeChain, setActiveChain] = useState('SOL');
  const [searchVal, setSearchVal] = useState('');

  const handleAnalyze = () => {
    if (!searchVal.trim()) return;
    console.log('Analyzing:', searchVal);
  };

  return (
    <>
      {/* ── Hero text ── */}
      <section className="hero" id="hero">
        <div className="hero__badge">
          <span className="hero__badge-dot hero__badge-dot--live" />
          AI-Powered · Powered by <a href="https://bds.birdeye.so" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>Birdeye Data</a>
        </div>

        <h1 className="hero__heading">
          <span className="hero__typed">
            {displayText}
            <span className="hero__cursor">.</span>
          </span>
        </h1>

        <p className="hero__sub">
          Paste any token. Get a conviction score in 10 seconds.<br />
          AI reads the onchain signals so you don't have to.
        </p>
      </section>

      {/* ── Standalone search — free, pill-shaped, no card ── */}
      <div className="search-float" id="analyze">
        <div className="search-float__bar">
          <input
            className="search-float__input"
            type="text"
            placeholder="Paste token address or search by name…"
            value={searchVal}
            onChange={e => setSearchVal(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleAnalyze()}
            id="searchInput"
          />
          <button className="search-float__btn" onClick={handleAnalyze}>
            ANALYZE →
          </button>
        </div>

        <p className="search-float__hint">
          e.g. So11111111111111111111111111111111111111112
        </p>

        <div className="search-float__chains">
          {CHAINS.map(c => (
            <button
              key={c}
              className={`search-float__pill ${activeChain === c ? 'search-float__pill--active' : ''}`}
              onClick={() => setActiveChain(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Hero;
