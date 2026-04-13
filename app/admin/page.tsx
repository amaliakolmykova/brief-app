import { login } from './actions';

// Next.js 15 вимагає, щоб searchParams були Promise
export default async function AdminLogin({ 
  searchParams 
}: { 
  searchParams: Promise<{ error?: string }> 
}) {
  const params = await searchParams;
  const hasError = params.error === 'unauthorized';

  return (
    <div style={{ 
      maxWidth: '400px', 
      margin: '100px auto', 
      textAlign: 'center', 
      fontFamily: 'system-ui, sans-serif',
      padding: '40px',
      background: '#fff',
      borderRadius: '24px',
      boxShadow: '0 20px 40px rgba(0,0,0,0.07)',
      border: '1px solid #f0f0f0'
    }}>
      <div style={{ marginBottom: '30px' }}>
        <h1 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#111', margin: '0 0 10px 0' }}>
          Адмін-панель
        </h1>
        <p style={{ color: '#888', fontSize: '0.95rem', margin: 0 }}>
          Будь ласка, авторизуйтесь
        </p>
      </div>
      
      <form action={login} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Блок помилки */}
        {hasError && (
          <div style={{ 
            background: '#fff2f0', 
            border: '1px solid #ffccc7', 
            padding: '12px', 
            borderRadius: '10px',
            color: '#ff4d4f',
            fontSize: '0.9rem',
            fontWeight: '500',
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <span style={{ fontSize: '1.1rem' }}>⚠</span>
            Невірний email або пароль
          </div>
        )}

        <div style={{ textAlign: 'left' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#555', marginLeft: '4px' }}>Email</label>
          <input 
            name="email" 
            type="email" 
            placeholder="admin@example.com" 
            required 
            style={{ 
              width: '100%',
              marginTop: '6px',
              padding: '14px', 
              borderRadius: '12px', 
              border: hasError ? '1px solid #ff4d4f' : '1px solid #ddd',
              fontSize: '1rem',
              background: '#fcfcfc',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <div style={{ textAlign: 'left' }}>
          <label style={{ fontSize: '0.85rem', fontWeight: '600', color: '#555', marginLeft: '4px' }}>Пароль</label>
          <input 
            name="password" 
            type="password" 
            placeholder="••••••••" 
            required 
            style={{ 
              width: '100%',
              marginTop: '6px',
              padding: '14px', 
              borderRadius: '12px', 
              border: hasError ? '1px solid #ff4d4f' : '1px solid #ddd',
              fontSize: '1rem',
              background: '#fcfcfc',
              boxSizing: 'border-box'
            }}
          />
        </div>

        <button type="submit" style={{ 
          padding: '16px', 
          background: '#75b5fe', 
          color: '#fff', 
          border: 'none', 
          borderRadius: '12px', 
          cursor: 'pointer',
          fontSize: '1rem',
          fontWeight: '700',
          marginTop: '10px',
          boxShadow: '0 8px 20px rgba(117, 181, 254, 0.3)',
          transition: 'transform 0.2s'
        }}>
          Увійти в систему
        </button>
      </form>
    </div>
  );
}