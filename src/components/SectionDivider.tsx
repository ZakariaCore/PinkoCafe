export default function SectionDivider({ quote, sub }: { quote: string; sub?: string }) {
  return (
    <div style={{ background: 'var(--divider-bg)', padding: '3.5rem 2rem', textAlign: 'center' }}>
      <p style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.4rem, 3vw, 2.2rem)', fontStyle: 'italic', color: 'var(--caramel)', marginBottom: sub ? '0.75rem' : 0 }}>
        "{quote}"
      </p>
      {sub && <p style={{ color: 'var(--muted)', fontSize: '0.85rem', letterSpacing: '0.15em' }}>{sub}</p>}
    </div>
  );
}
