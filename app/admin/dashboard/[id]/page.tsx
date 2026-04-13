import { supabase } from '@/lib/supabase';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { updateBrief } from '../../actions';

export default async function BriefDetails({ params }: { params: { id: string } }) {
  const cookieStore = await cookies();
  if (cookieStore.get('admin_session')?.value !== 'true') redirect('/admin');

  const { id } = await params;
  const { data: brief } = await supabase.from('project_briefs').select('*').eq('id', id).single();

  if (!brief) return <div style={{ padding: '50px', textAlign: 'center' }}>Бриф не знайдено</div>;

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto', padding: '0 20px', fontFamily: 'system-ui, sans-serif' }}>
      <Link href="/admin/dashboard" style={{ color: '#75b5fe', textDecoration: 'none', display: 'inline-block', marginBottom: '20px', fontWeight: '600' }}>
        ← Назад до списку
      </Link>

      <div style={{ background: '#fff', padding: '40px', borderRadius: '16px', border: '1px solid #eee', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
        <div style={{ marginBottom: '30px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
          <h1 style={{ margin: 0, fontSize: '1.8rem' }}>Редагування брифу</h1>
          <p style={{ color: '#888', marginTop: '10px' }}>Клієнт: <strong>{brief.contact_name}</strong> | ID: {brief.id}</p>
        </div>

        <form action={updateBrief} style={{ display: 'grid', gap: '30px' }}>
          <input type="hidden" name="id" value={brief.id} />

          {/* 1. Контакти */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <h3 style={{ fontSize: '1rem', color: '#75b5fe', borderBottom: '1px solid #f0f0f0', paddingBottom: '5px' }}>1. Контактна інформація</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <AdminField label="Ім'я клієнта" name="contact_name" defaultValue={brief.contact_name} />
              <AdminField label="Email" name="email" defaultValue={brief.email} type="email" />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <AdminField label="Телефон" name="phone" defaultValue={brief.phone} />
              <AdminField label="Компанія" name="company_name" defaultValue={brief.company_name} />
            </div>
          </div>

          {/* 2. Продукт та Стратегія */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <h3 style={{ fontSize: '1rem', color: '#75b5fe', borderBottom: '1px solid #f0f0f0', paddingBottom: '5px' }}>2. Продукт та Стратегія</h3>
            <AdminField label="Опис проєкту" name="project_description" defaultValue={brief.project_description} isTextarea />
            <AdminField label="Ключові функції" name="key_features" defaultValue={brief.key_features} isTextarea />
            <AdminField label="KPI та метрики успіху" name="kpi_metrics" defaultValue={brief.kpi_metrics} isTextarea />
          </div>

          {/* 3. Технічні деталі */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <h3 style={{ fontSize: '1rem', color: '#75b5fe', borderBottom: '1px solid #f0f0f0', paddingBottom: '5px' }}>3. Технічні деталі</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <AdminField label="Хостинг" name="hosting_preferences" defaultValue={brief.hosting_preferences} />
              <AdminField label="Локалізація" name="localization_required" defaultValue={brief.localization_required} />
            </div>
            <AdminField label="Інтеграції / Стек" name="tech_stack_preferences" defaultValue={brief.tech_stack_preferences} />
          </div>

          {/* 4. Бюджет та Брендинг */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <h3 style={{ fontSize: '1rem', color: '#75b5fe', borderBottom: '1px solid #f0f0f0', paddingBottom: '5px' }}>4. Бюджет та Брендинг</h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <AdminField label="Бюджет" name="budget_range" defaultValue={brief.budget_range} />
              <AdminField label="Терміни" name="timeline" defaultValue={brief.timeline} />
            </div>
            <AdminField label="Брендинг / Гайдлайни" name="branding_assets" defaultValue={brief.branding_assets} isTextarea />
          </div>

          {/* 5. Додатково */}
          <div style={{ display: 'grid', gap: '20px' }}>
            <h3 style={{ fontSize: '1rem', color: '#75b5fe', borderBottom: '1px solid #f0f0f0', paddingBottom: '5px' }}>5. Додатково</h3>
            <AdminField label="Нотатки та посилання на ТЗ" name="additional_info" defaultValue={brief.additional_info} isTextarea />
          </div>

          <div style={{ marginTop: '20px', display: 'flex', gap: '15px', borderTop: '1px solid #eee', paddingTop: '30px' }}>
            <button type="submit" style={{ 
              background: '#75b5fe', 
              color: 'white', 
              padding: '14px 28px', 
              border: 'none', 
              borderRadius: '8px', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              transition: 'opacity 0.2s'
            }}>
              Зберегти зміни
            </button>
            <Link href="/admin/dashboard" style={{ 
              padding: '14px 28px', 
              color: '#666', 
              textDecoration: 'none', 
              border: '1px solid #ddd', 
              borderRadius: '8px' 
            }}>
              Скасувати
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

function AdminField({ label, name, defaultValue, type = "text", isTextarea = false }: any) {
  const styles = {
    label: { display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#666', marginBottom: '8px' },
    input: { 
      width: '100%', 
      padding: '12px', 
      border: '1px solid #ddd', 
      borderRadius: '8px', 
      fontSize: '1rem', 
      fontFamily: 'inherit',
      background: '#fcfcfc',
      boxSizing: 'border-box' as const
    }
  };

  return (
    <div>
      <label style={styles.label}>{label}</label>
      {isTextarea ? (
        <textarea name={name} defaultValue={defaultValue} style={{ ...styles.input, minHeight: '100px', resize: 'vertical' }} />
      ) : (
        <input name={name} type={type} defaultValue={defaultValue} style={styles.input} />
      )}
    </div>
  );
}