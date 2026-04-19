import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__left">
        <a className="footer__logo" href="#">
          <div className="footer__flame">🔥</div>
          Flame<span className="footer__accent">.ai</span>
        </a>
        <p className="footer__tagline">Your Personal Trader Agent — Built for the Birdeye Data BIP Sprint 1 · 2026</p>
      </div>

      <div className="footer__links">
        <a href="https://github.com/Myles181" target="_blank" rel="noopener noreferrer" className="footer__link">
          GitHub
        </a>
        <a href="#how-it-works" className="footer__link">How it works</a>
        <a href="#tokens" className="footer__link">Markets</a>
        <a href="#features" className="footer__link">Features</a>
      </div>
    </div>

    <div className="footer__bottom">
      <p className="footer__copy">© 2026 Flame.ai · All rights reserved</p>
      <div className="footer__powered">
        <span>Data</span> Birdeye
        <span className="footer__sep">·</span>
        <span>Execution</span> Jupiter
        <span className="footer__sep">·</span>
        <span>Intelligence</span> Claude
      </div>
    </div>
  </footer>
);

export default Footer;
