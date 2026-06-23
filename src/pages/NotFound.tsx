import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div dir="rtl" style={{
      minHeight: '80vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      padding: '2rem',
      fontFamily: "'Tajawal', sans-serif"
    }}>
      <h1 style={{
        fontFamily: "'Playfair Display', serif",
        fontSize: '6rem',
        fontWeight: 900,
        color: 'var(--caramel)',
        lineHeight: 1,
        marginBottom: '1rem'
      }}>404</h1>
      <p style={{ fontSize: '1.1rem', color: 'var(--muted)', marginBottom: '2rem' }}>
        الصفحة التي تبحث عنها غير موجودة
      </p>
      <button
        onClick={() => navigate('/')}
        style={{
          background: 'var(--caramel)',
          color: '#fff',
          border: 'none',
          borderRadius: '40px',
          padding: '0.65rem 2rem',
          fontSize: '1rem',
          cursor: 'pointer',
          fontFamily: "'Tajawal', sans-serif"
        }}
      >
        العودة للرئيسية
      </button>
    </div>
  );
}
