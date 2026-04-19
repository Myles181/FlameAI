import { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <a className="navbar__logo" href="#">
          <div className="navbar__flame">🔥</div>
          Flame<span className="navbar__accent">.ai</span>
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          <li><button className="navbar__link" onClick={() => scrollTo('how-it-works')}>How it works</button></li>
          <li><button className="navbar__link" onClick={() => scrollTo('tokens')}>Markets</button></li>
          <li><button className="navbar__link" onClick={() => scrollTo('features')}>Features</button></li>
          <li>
            <a
              className="navbar__link"
              href="https://bds.birdeye.so"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--silver-bright)' }}
            >
              Sponsored by Birdeye
            </a>
          </li>
          <li>
            <a
              className="navbar__link"
              href="https://github.com/Myles181"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
          </li>
          <li>
            <a className="navbar__cta" href="#analyze">
              Launch App <span className="navbar__arrow">→</span>
            </a>
          </li>
        </ul>

        <button className="navbar__burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
