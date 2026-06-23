import { Search } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder = 'ابحث عن صنف...' }: Props) {
  return (
    <div dir="rtl" style={{
      width: '100%',
      maxWidth: '380px',
      position: 'relative'
    }}>
      {/* Search icon */}
      <span style={{
        position: 'absolute',
        right: '1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        fontSize: '1.25rem'
      }}>
        <Search size={18} color="var(--caramel)" />
      </span>
      
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%',
          padding: '0.85rem 3.5rem 0.85rem 1rem',
          borderRadius: '50px',
          border: '1px solid rgba(192,120,64,0.25)',
          backgroundColor: 'var(--cream)',
          fontFamily: "'Tajawal', sans-serif",
          fontSize: '1rem',
          color: 'var(--espresso)',
          outline: 'none',
          transition: 'border-color 0.2s'
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = 'var(--caramel)';
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = 'rgba(192,120,64,0.25)';
        }}
      />
    </div>
  );
}
