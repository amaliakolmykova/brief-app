'use client';

import { useEffect, useState } from 'react';
import { submitBrief } from './actions';

export default function DetailedBrief() {
  const [activeSection, setActiveSection] = useState('contacts');

  const sections = [
    { id: 'contacts', title: '1. Контакти' },
    { id: 'business', title: '2. Компанія та ЦА' },
    { id: 'project-details', title: '3. Деталі продукту' },
    { id: 'strategy', title: '4. Стратегія та KPI' },
    { id: 'technical', title: '5. Технічні вимоги' },
    { id: 'budget-time', title: '6. Бюджет та терміни' },
    { id: 'branding', title: '7. Брендинг та дизайн' },
    { id: 'extra', title: '8. Додатково' },
  ];

  useEffect(() => {
    const observerOptions = {
      rootMargin: '-20% 0px -75% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="layout">
      <style>{`
        html { scroll-behavior: smooth; }
        .layout { 
          display: flex; 
          max-width: 1200px; 
          margin: 0 auto; 
          gap: 60px; 
          padding: 60px 20px; 
          font-family: system-ui, -apple-system, sans-serif; 
        }
        
        .toc { 
          width: 240px; 
          position: sticky; 
          top: 100px; 
          height: fit-content; 
          border-right: 1px solid #eee; 
          padding-right: 20px; 
        }
        .toc h3 { font-size: 0.75rem; text-transform: uppercase; color: #aaa; margin-bottom: 1.5rem; letter-spacing: 1.2px; }
        .toc ul { list-style: none; padding: 0; }
        .toc li { margin-bottom: 0.8rem; }
        .toc a { 
          text-decoration: none; 
          color: #666; 
          font-size: 0.95rem; 
          transition: all 0.2s ease; 
          display: block;
          padding: 4px 0;
        }
        .toc a.active { 
          color: #75b5fe; 
          font-weight: 700; 
          transform: translateX(8px); 
        }

        form { flex: 1; display: grid; gap: 5rem; padding-bottom: 20vh; }
        section { 
          scroll-margin-top: 120px; 
          min-height: 25vh; 
        }
        section h2 { 
          font-size: 1.8rem; 
          font-weight: 800; 
          color: #111;
          margin-bottom: 2rem; 
          display: flex;
          align-items: center;
          gap: 15px;
        }
        section h2::before {
          content: '';
          width: 4px;
          height: 28px;
          background: #75b5fe;
          display: inline-block;
          border-radius: 2px;
        }
        
        .field { margin-bottom: 1.8rem; }
        label { display: block; font-weight: 600; margin-bottom: 0.6rem; color: #333; font-size: 0.95rem; }
        input, textarea, select { 
          width: 100%; 
          padding: 14px 16px; 
          border: 1px solid #ddd; 
          border-radius: 10px; 
          font-size: 1rem; 
          transition: all 0.2s;
          background: #f9f9f9;
        }
        input:focus, textarea:focus { 
          background: #fff;
          border-color: #75b5fe; 
          box-shadow: 0 0 0 4px rgba(117, 181, 254, 0.1);
          outline: none; 
        }
        textarea { resize: vertical; min-height: 120px; }
        
        .required-star { color: #ff4d4f; margin-left: 3px; }
        
        .btn-submit { 
          background: #75b5fe; 
          color: white; 
          padding: 1.2rem 2.5rem; 
          border: none; 
          border-radius: 12px; 
          font-size: 1.1rem; 
          cursor: pointer; 
          font-weight: 700; 
          width: 100%;
          box-shadow: 0 10px 20px -5px rgba(117, 181, 254, 0.4);
          transition: transform 0.2s, box-shadow 0.2s;
          margin-top: 2rem;
        }
        .btn-submit:hover { 
          transform: translateY(-2px); 
          box-shadow: 0 15px 25px -5px rgba(117, 181, 254, 0.5);
        }

        @media (max-width: 900px) {
          .layout { flex-direction: column; gap: 20px; }
          .toc { display: none; }
          form { gap: 3rem; }
        }
      `}</style>

      <nav className="toc">
        <h3>Розділи брифу</h3>
        <ul>
          {sections.map(s => (
            <li key={s.id}>
              <a href={`#${s.id}`} className={activeSection === s.id ? 'active' : ''}>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main style={{ flex: 1 }}>
        <header style={{ marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 900, marginBottom: '1rem' }}>Бриф на IT-розробку</h1>
          <p style={{ color: '#666', fontSize: '1.1rem', maxWidth: '600px', lineHeight: '1.6' }}>
            Ми допоможемо втілити вашу ідею. Заповніть форму для отримання попередньої оцінки.
          </p>
        </header>

        <form action={submitBrief}>
          <section id="contacts">
            <h2>1. Контактна інформація</h2>
            <div className="field">
              <label htmlFor="contact_name">Ваше ім'я <span className="required-star">*</span></label>
              <input id="contact_name" name="contact_name" type="text" placeholder="Іван Іванов" required />
            </div>
            <div className="field">
              <label htmlFor="email">Email для зв'язку <span className="required-star">*</span></label>
              <input id="email" name="email" type="email" placeholder="ivan@company.com" required />
            </div>
            <div className="field">
              <label htmlFor="phone">Телефон</label>
              <input id="phone" name="phone" type="tel" placeholder="+380..." />
            </div>
            <div className="field">
              <label htmlFor="company_name">Назва компанії</label>
              <input id="company_name" name="company_name" type="text" />
            </div>
          </section>

          <section id="business">
            <h2>2. Про компанію та ЦА</h2>
            <div className="field">
              <label htmlFor="business_niche">Чим займається ваш бізнес?</label>
              <textarea id="business_niche" name="business_niche" placeholder="Опишіть сферу діяльності" />
            </div>
            <div className="field">
              <label htmlFor="target_audience">Хто ваша цільова аудиторія?</label>
              <textarea id="target_audience" name="target_audience" placeholder="Хто буде користуватися продуктом?" />
            </div>
          </section>

          <section id="project-details">
            <h2>3. Деталі продукту</h2>
            <div className="field">
              <label htmlFor="project_description">Головна ідея проєкту <span className="required-star">*</span></label>
              <textarea id="project_description" name="project_description" placeholder="Яку проблему вирішує ваш продукт?" required />
            </div>
            <div className="field">
              <label htmlFor="key_features">Основний функціонал (MVP) <span className="required-star">*</span></label>
              <textarea id="key_features" name="key_features" placeholder="Наприклад: реєстрація, чат, оплати" required />
            </div>
            <div className="field">
              <label htmlFor="competitors">Конкуренти та приклади</label>
              <textarea id="competitors" name="competitors" placeholder="Посилання на продукти, що подобаються" />
            </div>
          </section>

          <section id="strategy">
            <h2>4. Стратегія та KPI</h2>
            <div className="field">
              <label htmlFor="kpi_metrics">Які ключові показники успіху ви плануєте відстежувати?</label>
              <textarea id="kpi_metrics" name="kpi_metrics" placeholder="Наприклад: конверсія, кількість замовлень" />
            </div>
          </section>

          <section id="technical">
            <h2>5. Технічні вимоги</h2>
            <div className="field">
              <label htmlFor="integrations">Інтеграції</label>
              <textarea id="integrations" name="integrations" placeholder="Платіжні системи, CRM, API" />
            </div>
            <div className="field">
              <label htmlFor="tech_stack">Технологічні вподобання</label>
              <input id="tech_stack" name="tech_stack_preferences" type="text" placeholder="Наприклад: React, Node.js" />
            </div>
            <div className="field">
              <label htmlFor="hosting_preferences">Де має хоститися проєкт?</label>
              <input id="hosting_preferences" name="hosting_preferences" type="text" placeholder="AWS, DigitalOcean, Cloudflare" />
            </div>
            <div className="field">
              <label htmlFor="localization">Чи потрібна багатомовність?</label>
              <select id="localization" name="localization_required">
                <option value="ukraine_only">Тільки українська</option>
                <option value="multi_lang">2+ мови</option>
                <option value="english_only">Тільки англійська</option>
              </select>
            </div>
          </section>

          <section id="budget-time">
            <h2>6. Бюджет та терміни</h2>
            <div className="field">
              <label htmlFor="budget">Орієнтовний бюджет ($)</label>
              <select id="budget" name="budget_range">
                <option value="not_defined">Оберіть варіант</option>
                <option value="under_5k">до 5,000</option>
                <option value="5k_15k">5,000 — 15,000</option>
                <option value="15k_50k">15,000 — 50,000</option>
                <option value="50k_plus">50,000+</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="timeline">Бажаний термін запуску</label>
              <input id="timeline" name="timeline" type="text" placeholder="Наприклад: 3 місяці" />
            </div>
          </section>

          <section id="branding">
            <h2>7. Брендинг та дизайн</h2>
            <div className="field">
              <label htmlFor="branding_assets">Чи є готовий брендбук?</label>
              <textarea id="branding_assets" name="branding_assets" placeholder="Посилання на Figma/Drive або опис вимог" />
            </div>
          </section>

          <section id="extra">
            <h2>8. Додатково</h2>
            <div className="field">
              <label htmlFor="additional_info">Додаткові матеріали (ТЗ, макети)</label>
              <textarea id="additional_info" name="additional_info" placeholder="Посилання на документацію" />
            </div>
            <div className="field">
              <label htmlFor="support">Потреба у підтримці</label>
              <select id="support" name="support_options">
                <option value="not_sure">Не визначено</option>
                <option value="technical">Технічна</option>
                <option value="full">Повний супровід</option>
              </select>
            </div>
            <button type="submit" className="btn-submit">
              Надіслати бриф на аналіз
            </button>
          </section>
        </form>
      </main>
    </div>
  );
}