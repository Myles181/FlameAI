import './Ticker.css';

const tickerData = [
  { sym: 'SOL',  price: '$142.30',  change: '+4.2%',  up: true },
  { sym: 'WIF',  price: '$2.84',    change: '+11.7%', up: true },
  { sym: 'BONK', price: '$0.000021',change: '-2.1%',  up: false },
  { sym: 'JUP',  price: '$1.12',    change: '+6.8%',  up: true },
  { sym: 'BOME', price: '$0.0082',  change: '+18.3%', up: true },
  { sym: 'RAY',  price: '$3.41',    change: '+2.9%',  up: true },
  { sym: 'PYTH', price: '$0.42',    change: '-1.4%',  up: false },
  { sym: 'JITO', price: '$4.88',    change: '+7.1%',  up: true },
  { sym: 'MNGO', price: '$0.031',   change: '+3.5%',  up: true },
  { sym: 'ORCA', price: '$1.92',    change: '-0.8%',  up: false },
];

const doubled = [...tickerData, ...tickerData];

const Ticker = () => (
  <div className="ticker-wrap">
    <div className="ticker-inner">
      {doubled.map((t, i) => (
        <div className="ticker-item" key={i}>
          <span className="ticker-sym">{t.sym}</span>
          <span className="ticker-price">{t.price}</span>
          <span className={`ticker-change ticker-change--${t.up ? 'up' : 'down'}`}>
            {t.change}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default Ticker;
