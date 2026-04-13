import { supabase } from '@/lib/supabase';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { logout } from '../actions';

export default async function AdminDashboard() {
  // Перевірка авторизації
  const cookieStore = await cookies();
  if (cookieStore.get('admin_session')?.value !== 'true') {
    redirect('/admin');
  }

  const { data: briefs, error } = await supabase
    .from('project_briefs')
    .select('*')
    .order('created_at', { ascending: false });

  return (
    <div style={{ maxWidth: '1200px', margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' }}>
      
      {/* Header Section */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '40px',
        background: '#fff',
        padding: '20px',
        borderRadius: '16px',
        border: '1px solid #eee'
      }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#111' }}>Панель управління</h1>
          <p style={{ color: '#888', margin: '5px 0 0 0' }}>Всього отримано брифів: {briefs?.length || 0}</p>
        </div>
        
        <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
          <Link href="/" style={{ color: '#666', textDecoration: 'none', fontSize: '0.9rem' }}>На сайт</Link>
          <form action={logout}>
            <button type="submit" style={{ 
              background: '#fff', 
              border: '1px solid #ff4d4f', 
              color: '#ff4d4f', 
              padding: '8px 20px', 
              borderRadius: '8px', 
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'all 0.2s'
            }}>
              Вийти
            </button>
          </form>
        </div>
      </div>

      {/* Table Container */}
      <div style={{ 
        background: '#fff', 
        borderRadius: '16px', 
        border: '1px solid #eee', 
        overflow: 'hidden',
        boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: '#fcfcfc', borderBottom: '1px solid #eee' }}>
              <th style={{ padding: '20px', color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>Дата</th>
              <th style={{ padding: '20px', color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>Клієнт</th>
              <th style={{ padding: '20px', color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>Компанія</th>
              <th style={{ padding: '20px', color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>Проєкт</th>
              <th style={{ padding: '20px', color: '#666', fontWeight: '600', fontSize: '0.9rem' }}>Дія</th>
            </tr>
          </thead>
          <tbody>
            {briefs?.map((brief) => (
              <tr key={brief.id} style={{ borderBottom: '1px solid #f9f9f9', transition: 'background 0.2s' }} className="table-row">
                <td style={{ padding: '20px', color: '#444' }}>
                  {new Date(brief.created_at).toLocaleDateString('uk-UA', { 
                    day: '2-digit', 
                    month: 'short' 
                  })}
                </td>
                <td style={{ padding: '20px', fontWeight: '600', color: '#111' }}>
                  {brief.contact_name}
                  <div style={{ fontSize: '0.8rem', color: '#888', fontWeight: '400' }}>{brief.email}</div>
                </td>
                <td style={{ padding: '20px', color: '#444' }}>
                  {brief.company_name ? (
                    <span style={{ background: '#f0f7ff', padding: '4px 10px', borderRadius: '6px', fontSize: '0.85rem', color: '#0070f3' }}>
                      {brief.company_name}
                    </span>
                  ) : '—'}
                </td>
                <td style={{ 
                  padding: '20px', 
                  maxWidth: '350px', 
                  color: '#666',
                  fontSize: '0.9rem',
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap' 
                }}>
                  {brief.project_description}
                </td>
                <td style={{ padding: '20px' }}>
                  <Link href={`/admin/dashboard/${brief.id}`} style={{ 
                    color: '#75b5fe', 
                    fontWeight: '700', 
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}>
                    Деталі <span>→</span>
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {(!briefs || briefs.length === 0) && (
          <div style={{ padding: '60px', textAlign: 'center', color: '#aaa' }}>
            Брифів поки немає
          </div>
        )}
      </div>

      <style>{`
        .table-row:hover {
          background-color: #fcfdff !important;
        }
      `}</style>
    </div>
  );
}