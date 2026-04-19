import './TokenGrid.css';

const tokens = [
  { symbol: 'SOL',  name: 'Solana',        price: '$142.30',   change: '+4.2%',  vol: '$2.1B',  up: true,  type: 'stable' },
  { symbol: 'WIF',  name: 'dogwifhat',      price: '$2.84',     change: '+11.7%', vol: '$480M',  up: true,  type: 'hot' },
  { symbol: 'BONK', name: 'Bonk',           price: '$0.000021', change: '-2.1%',  vol: '$310M',  up: false, type: 'hot' },
  { symbol: 'JUP',  name: 'Jupiter',        price: '$1.12',     change: '+6.8%',  vol: '$220M',  up: true,  type: 'stable' },
  { symbol: 'BOME', name: 'Book of Meme',   price: '$0.0082',   change: '+18.3%', vol: '$190M',  up: true,  type: 'hot' },
];

const TokenGrid = () => (
  <section className="token-section" id="tokens">
    <div className="section-label">
      <span>— Top tokens right now</span>
    </div>
    <div className="tokens-grid">
      {tokens.map(t => (
        <div key={t.symbol} className={`token-card token-card--${t.type}`}>
          <div className={`token-badge token-badge--${t.type}`}>
            {t.type === 'hot' ? '🔥 Hot & New' : '📊 High Volume'}
          </div>
          <div className="token-symbol">{t.symbol}</div>
          <div className="token-name">{t.name}</div>
          <div className="token-price">{t.price}</div>
          <div className={`token-change token-change--${t.up ? 'up' : 'down'}`}>
            {t.up ? '▲' : '▼'} {t.change}
          </div>
          <div className="token-vol">Vol {t.vol}</div>
          <div className="token-actions">
            <button className="token-btn token-btn--analyze">Analyze</button>
            <button className="token-btn token-btn--ape">Ape In</button>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default TokenGrid;
