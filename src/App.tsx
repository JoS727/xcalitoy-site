import { useEffect, useState } from 'react';
import { Router, Route, Switch, useLocation } from 'wouter';
import { useHashLocation } from 'wouter/use-hash-location';
import Home from './pages/Home';
import SongPage from './pages/SongPage';
import Merch from './pages/Merch';
import Skateboards from './pages/Skateboards';
import About from './pages/About';
import EPK from './pages/EPK';
import MerchModal from './components/MerchModal';
import DJ from './pages/DJ';
import Desmu5 from './pages/Desmu5';
import Lyrics from './pages/Lyrics';
import Tarosyn from './pages/Tarosyn';

const MERCH_URL = 'https://merch.calitoy.com';

const navLinks = [
  { href: '/', label: 'Music' },
  { href: '/lyrics', label: 'Lyrics' },
  { href: MERCH_URL, label: 'Merch' },
  { href: '/epk', label: 'EPK' },
];

const CALITOY_WINDOW_SRC = 'https://calitoy.com/assets/calitoy-window.js';

/** Load the shared Calitoy window script once React has rendered its slot in the header. */
function useCalitoyWindow() {
  useEffect(() => {
    if (document.querySelector(`script[src="${CALITOY_WINDOW_SRC}"]`)) return;
    const script = document.createElement('script');
    script.src = CALITOY_WINDOW_SRC;
    script.defer = true;
    document.body.appendChild(script);
  }, []);
}

function NavLink({ href, label, className = 'site-nav__link', onNavigate }: { href: string; label: string; className?: string; onNavigate?: () => void }) {
  const [, navigate] = useLocation();

  const isExternal = /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a href={href} className={className} target="_blank" rel="noreferrer" onClick={onNavigate}>
        {label}
      </a>
    );
  }

  return (
    <a
      href={`#${href}`}
      className={className}
      onClick={(event) => {
        event.preventDefault();
        navigate(href);
        onNavigate?.();
      }}
    >
      {label}
    </a>
  );
}

function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  useCalitoyWindow();

  return (
    <header className={`site-nav-wrap${menuOpen ? ' is-open' : ''}`}>
      <div data-calitoy-window></div>
      <div className="container site-nav">
        <div className="site-nav__brand" style={{ flexDirection: 'row', alignItems: 'center', gap: '.55rem' }}>
          <img src="/love-louder-crest.png" alt="" style={{ width: 30, transform: 'rotate(4deg)' }} data-testid="img-nav-crest" />
          <NavLink href="/" label="Calitoy" className="site-nav__brand-mark" />
          <span className="site-nav__brand-sub" style={{ marginLeft: '.35rem' }}>XCalitoy</span>
        </div>
        <button
          type="button"
          className="site-nav__toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="site-nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <nav id="site-nav-links" className="site-nav__links" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} onNavigate={() => setMenuOpen(false)} />
          ))}
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <Router hook={useHashLocation}>
      <Navigation />
      <MerchModal />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/epk" component={EPK} />
        <Route path="/desmu5" component={Desmu5} />
        <Route path="/lyrics" component={Lyrics} />
        <Route path="/music/:slug" component={SongPage} />
        <Route path="/lyrics/:slug" component={SongPage} />
        <Route path="/boards" component={Skateboards} />
        <Route path="/merch" component={Merch} />
        <Route path="/dj" component={DJ} />
        <Route path="/tarosyn" component={Tarosyn} />
        <Route>
          <div className="container section" style={{ textAlign: 'center' }}>
            <h1>404</h1>
            <p style={{ color: 'var(--muted)', marginTop: '1rem' }}>Page not found.</p>
            <NavLink href="/" label="← Home" className="btn" />
          </div>
        </Route>
      </Switch>
    </Router>
  );
}
