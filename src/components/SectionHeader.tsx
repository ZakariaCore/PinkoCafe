interface Props {
  label: string;
  title: string;
  accentColor?: string;
}

export default function SectionHeader({ label, title, accentColor = 'var(--caramel)' }: Props) {
  return (
    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
      <p style={{
        fontSize: '0.85rem',
        letterSpacing: '0.2em',
        color: accentColor,
        fontFamily: "'Tajawal', sans-serif",
        marginBottom: '0.5rem',
        textTransform: 'uppercase'
      }}>
        {label}
      </p>
      <h2 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 900,
        color: 'var(--roast)',
        position: 'relative',
        display: 'inline-block'
      }}>
        {title}
        <span style={{
          position: 'absolute',
          bottom: '-0.75rem',
          right: '0',
          width: '60%',
          height: '3px',
          background: accentColor,
          opacity: 0.5
        }} />
      </h2>
    </div>
  );
}
