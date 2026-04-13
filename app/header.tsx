import Link from 'next/link';

export const Header = () => {
  return (
    <header style={{
      borderBottom: '1px solid #eee',
      backgroundColor: '#fff',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      width: '100%',
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        padding: '1.5rem 20px', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{ fontWeight: 800, fontSize: '1.4rem', letterSpacing: '-0.5px' }}>
          <Link href="/" style={{ textDecoration: 'none', color: '#333' }}>
            Amalia <span style={{ color: '#75b5fe' }}>Agency</span>
          </Link>
        </div>
      </div>
    </header>
  );
};