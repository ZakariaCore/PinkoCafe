import { useIsMobile } from '../hooks/useIsMobile';
import baristaImg from '../assets/img/parista.webp';

export default function Hero() {
  const isMobile = useIsMobile();

  return (
    <section
      dir="rtl"
      style={{
        backgroundImage: `url(${baristaImg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        minHeight: isMobile ? '85vh' : '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: isMobile ? '6rem 1.5rem' : '4rem 2rem',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'var(--foam)',
        opacity: 'var(--hero-overlay-opacity)' as any
      }} />
      {/* Original gradient layer */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 60%, var(--cream) 0%, var(--foam) 100%)',
        opacity: 0.5
      }} />

      {/* Hero rings */}
      <div style={{
        position: 'absolute',
        borderRadius: '50%',
        border: '1px solid rgba(192,120,64,0.5)',
        width: '300px',
        height: '300px',
        animation: 'expand 8s ease-in-out infinite'
      }} />
      <div style={{
        position: 'absolute',
        borderRadius: '50%',
        border: '1px solid rgba(192,120,64,0.5)',
        width: '520px',
        height: '520px',
        animation: 'expand 8s ease-in-out infinite',
        animationDelay: '1.5s'
      }} />
      <div style={{
        position: 'absolute',
        borderRadius: '50%',
        border: '1px solid rgba(192,120,64,0.5)',
        width: '740px',
        height: '740px',
        animation: 'expand 8s ease-in-out infinite',
        animationDelay: '3s'
      }} />

      {/* Inject keyframes */}
      <style>{`
        @keyframes expand {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50%       { opacity: 0.9; transform: scale(1.04); }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1 }}>
        <p style={{
          fontSize: '0.75rem', letterSpacing: '0.3em', textTransform: 'uppercase',
          color: 'var(--accent)', marginBottom: '1.5rem', fontWeight: 500
        }}>
          مرحباً بك في
        </p>
        <h1 style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: 'clamp(2.8rem, 8vw, 6rem)', fontWeight: 900,
          color: 'var(--roast)', lineHeight: 1.05, letterSpacing: '-0.02em',
          marginBottom: '1.5rem'
        }}>
          PINKO
          <span style={{ color: 'var(--caramel)', display: 'block', fontStyle: 'italic' }}>
            Coffee
          </span>
        </h1>
        <p style={{
          color: 'var(--muted)', maxWidth: '500px', fontSize: '1rem',
          margin: '0 auto 2.5rem'
        }}>
          قهوة عالية الجودة مع تشكيلة واسعة من المشروبات الساخنة والباردة مع معجنات طازجة يومياً
        </p>
        <div style={{
          display: 'inline-flex', alignItems: 'baseline', gap: '0.4rem',
          background: 'rgba(192,120,64,0.12)', border: '1px solid rgba(192,120,64,0.3)',
          borderRadius: '40px', padding: '0.5rem 1.5rem', color: 'var(--espresso)',
          width: 'fit-content', margin: '0 auto'
        }}>
          <strong style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: '2rem', color: 'var(--caramel)'
          }}>
            30+
          </strong>
          <span>نوع من القهوة والمشروبات</span>
        </div>
      </div>
    </section>
  );
}
