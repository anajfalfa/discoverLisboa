import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Schedule from './components/Schedule';
import Shop from './components/Shop';
import Club from './components/Club';
import Community from './components/Community';
import Gallery from './components/Gallery';
import { Instagram, Facebook, Mail, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { href: '#about', label: 'Sobre' },
  { href: '#training', label: 'Treinos' },
  { href: '#club', label: 'Clube' },
  { href: '#community', label: 'Comunidade' },
  { href: '#gallery', label: 'Galeria' },
  { href: '#shop', label: 'Loja' },
  { href: '#contact', label: 'Contacto' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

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

          {/* Desktop links */}
          <div className="nav-links" style={{ display: 'flex', gap: '2rem', fontWeight: '600', fontSize: '0.9rem' }}>
            {NAV_LINKS.map(l => (
              <a key={l.href} href={l.href} style={{ color: 'var(--text-muted)', transition: 'color 0.2s' }}
                onMouseOver={e => (e.currentTarget.style.color = 'white')}
                onMouseOut={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >{l.label}</a>
            ))}
          </div>

          {/* Mobile hamburger */}
          <button
            className="nav-hamburger"
            onClick={() => setMenuOpen(o => !o)}
            style={{ display: 'none', background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem' }}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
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

      <Hero />
      <About />
      <Schedule />
      <Club />
      <Community />
      <Gallery />
      <Shop />

      {/* Contact Section */}
      <section id="contact" className="container" style={{ textAlign: 'center' }}>
        <h2 className="section-title">Queres Experimentar?</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '550px', margin: '0 auto 3rem' }}>
          Aparece num treino sem compromisso, ou envia-nos uma mensagem!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
          <a href="https://www.instagram.com/discoverultimatefrisbee/" target="_blank" rel="noopener noreferrer"
            className="glass-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', width: '150px', textDecoration: 'none', color: 'white' }}>
            <Instagram size={32} color="#E4405F" />
            <span style={{ fontWeight: '600' }}>Instagram</span>
          </a>
          <a href="https://www.facebook.com/ultimatediscoverlisboa" target="_blank" rel="noopener noreferrer"
            className="glass-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', width: '150px', textDecoration: 'none', color: 'white' }}>
            <Facebook size={32} color="#1877F2" />
            <span style={{ fontWeight: '600' }}>Facebook</span>
          </a>
          <a href="mailto:discover.lisboa@gmail.com"
            className="glass-card"
            style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.8rem', width: '150px', textDecoration: 'none', color: 'white' }}>
            <Mail size={32} color="var(--accent)" />
            <span style={{ fontWeight: '600' }}>Email</span>
          </a>
        </div>
      </section>

      <footer style={{ padding: '3rem 0 2rem', borderTop: '1px solid var(--glass-border)', textAlign: 'center', marginTop: '6rem' }}>
        <div style={{ color: 'var(--accent)', fontFamily: 'var(--font-heading)', fontWeight: '900', fontSize: '1.2rem', marginBottom: '0.5rem' }}>
          DISC'OVER <span style={{ color: 'white' }}>LISBOA</span>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
          Alameda da Universidade, 1649-013 Lisboa &nbsp;·&nbsp;
          <a href="mailto:discover.lisboa@gmail.com" style={{ color: 'var(--accent)' }}>discover.lisboa@gmail.com</a>
        </p>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '1rem' }}>
          © 2025 Disc'Over Lisboa — 1ª Equipa de Ultimate Frisbee de Relva em Portugal
        </p>
      </footer>
    </main>
  );
}

export default App;
