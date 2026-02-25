import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Schedule from './components/Schedule';
import Shop from './components/Shop';
import Club from './components/Club';
import Community from './components/Community';
import Gallery from './components/Gallery';
import Members from './components/Members';
import Join from './components/Join';
import { Instagram, Facebook, Mail, Menu, X, Globe } from 'lucide-react';
import { translations } from './translations';

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState<'pt' | 'en'>('pt');
  const t = translations[language];

  const NAV_LINKS = [
    { href: '#about', label: t.nav.about },
    { href: '#training', label: t.nav.training },
    { href: '#club', label: t.nav.club },
    { href: '#community', label: t.nav.community },
    { href: '#members', label: t.nav.members },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#shop', label: t.nav.shop },
    { href: '#join', label: t.nav.contact },
  ];

  return (
    <main>
      {/* Navigation */}
      <nav style={{
        position: 'fixed',
        top: 0,
        width: '100%',
        zIndex: 100,
        background: 'rgba(15, 23, 42, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '80px' }}>
          <a href="#" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: '900', color: 'var(--accent)', textDecoration: 'none', letterSpacing: '-0.5px' }}>
            DISC'OVER <span style={{ color: 'white' }}>LISBOA</span>
          </a>

          {/* Nav & Language Control */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
            {/* Desktop links */}
            <div className="nav-links" style={{ display: 'flex', gap: '1.5rem', fontWeight: '600', fontSize: '0.85rem' }}>
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} style={{ color: 'var(--text-muted)', transition: 'color 0.2s', textDecoration: 'none' }}
                  onMouseOver={e => (e.currentTarget.style.color = 'white')}
                  onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >{l.label}</a>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(l => l === 'pt' ? 'en' : 'pt')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--glass-border)',
                borderRadius: '2rem',
                padding: '0.4rem 0.8rem',
                color: 'white',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: 'bold',
                textTransform: 'uppercase'
              }}
            >
              <Globe size={14} color="var(--accent)" />
              {language}
            </button>

            {/* Mobile hamburger */}
            <button
              className="nav-hamburger"
              onClick={() => setMenuOpen(o => !o)}
              style={{ display: 'none', background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem' }}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div style={{
            background: 'rgba(15, 23, 42, 0.98)',
            borderTop: '1px solid var(--glass-border)',
            padding: '1rem 0',
          }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                style={{ display: 'block', padding: '0.9rem 2rem', color: 'var(--text-muted)', fontWeight: '600', fontSize: '1rem', textDecoration: 'none' }}
              >{l.label}</a>
            ))}
          </div>
        )}
      </nav>

      <Hero t={t.hero} language={language} />
      <About t={t.about} />
      <Schedule t={t.training} />
      <Club t={t.club} />
      <Community t={t.community} />
      <Members t={t.members} language={language} />
      <Gallery t={t.gallery} />
      <Shop t={t.shop} />
      <Join t={t} />

      {/* Footer */}
      <footer style={{ padding: '4rem 0 3rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', marginTop: '6rem' }}>
        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '1.5rem', marginBottom: '1rem' }}>
          DISC'OVER <span style={{ color: 'white' }}>LISBOA</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
          <a href="https://www.instagram.com/discoverlisboateam/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
            <Instagram size={24} />
          </a>
          <a href="https://www.facebook.com/ultimatediscoverlisboa" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-muted)' }}>
            <Facebook size={24} />
          </a>
          <a href="mailto:discover.lisboa@gmail.com" style={{ color: 'var(--text-muted)' }}>
            <Mail size={24} />
          </a>
        </div>

        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
          Alameda da Universidade, 1649-013 Lisboa &nbsp;·&nbsp;
          <a href="mailto:discover.lisboa@gmail.com" style={{ color: 'var(--accent)', textDecoration: 'none' }}>discover.lisboa@gmail.com</a>
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', marginTop: '1.5rem', opacity: 0.6 }}>
          © 2025-2026 Disc'Over Lisboa — {t.about.story_p2.split(',')[0]} — {t.footer.rights}
        </p>
      </footer>
    </main>
  );
}

export default App;
