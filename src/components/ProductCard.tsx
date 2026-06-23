import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface Props {
  image: string;
  name: string;
  origin?: string;
  description: string;
  tag: string;
  price?: number;
}

export default function ProductCard(props: Props) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      style={{
        background: 'var(--cream)',
        borderRadius: '12px',
        padding: '1.5rem 1.75rem',
        border: '1px solid rgba(192,120,64,0.12)',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.25s, transform 0.25s',
        cursor: 'default'
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = '0 8px 32px rgba(0,0,0,0.10)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = '';
        e.currentTarget.style.boxShadow = '';
      }}
    >
      <div
        style={{
          width: '100%',
          height: '180px',
          borderRadius: '8px',
          marginBottom: '1rem',
          overflow: 'hidden',
          background: 'var(--cream)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {props.image && !imgError ? (
          <img
            src={props.image}
            alt={props.name}
            loading="lazy"
            width="100%"
            height="180"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover'
            }}
            onError={() => setImgError(true)}
          />
        ) : (
          <span style={{ fontSize: '2.5rem' }}>
            <Coffee size={40} color="var(--caramel)" />
          </span>
        )}
      </div>

      {props.origin && (
        <p
          style={{
            fontSize: '0.68rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--caramel)',
            fontWeight: 500,
            marginBottom: '0.35rem'
          }}
        >
          {props.origin}
        </p>
      )}

      <h3
        style={{
          fontFamily: "'Playfair Display', serif",
          fontSize: '1.25rem',
          fontWeight: 700,
          color: 'var(--espresso)',
          marginBottom: '0.5rem'
        }}
      >
        {props.name}
      </h3>

      <p
        style={{
          fontSize: '0.88rem',
          color: 'var(--muted)',
          lineHeight: 1.65
        }}
      >
        {props.description}
      </p>

      <span
        style={{
          display: 'inline-block',
          marginTop: '0.85rem',
          fontSize: '0.68rem',
          background: 'var(--cream)',
          color: 'var(--roast)',
          padding: '0.2rem 0.65rem',
          borderRadius: '20px',
          letterSpacing: '0.08em'
        }}
      >
        {props.tag}
      </span>
      {props.price && (
        <p
          style={{
            marginTop: '0.5rem',
            fontSize: '0.9rem',
            color: 'var(--caramel)',
            fontFamily: "'Tajawal', sans-serif",
            fontWeight: 600
          }}
        >
          {props.price} ر.س
        </p>
      )}
    </div>
  );
}
