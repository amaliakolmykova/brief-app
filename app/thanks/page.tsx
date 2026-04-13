'use client';

import Link from 'next/link';

export default function ThanksPage() {
  return (
    <div className="layout">
      <style>{`
        .layout { 
          display: flex; 
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 80vh; 
          max-width: 1200px; 
          margin: 0 auto; 
          padding: 40px 20px; 
          font-family: system-ui, -apple-system, sans-serif; 
          text-align: center;
        }
        
        .card {
          background: #fff;
          padding: 3rem;
          border-radius: 20px;
          border: 1px solid #eee;
          max-width: 500px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
        }

        .icon-check {
          width: 80px;
          height: 80px;
          background: #e6f4ea;
          color: #00c853;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          font-size: 2.5rem;
          margin: 0 auto 2rem;
        }

        h1 { 
          font-size: 2.5rem; 
          font-weight: 900; 
          color: #111;
          margin-bottom: 1rem; 
        }

        p { 
          color: #666; 
          font-size: 1.1rem; 
          line-height: 1.6; 
          margin-bottom: 2.5rem;
        }

        .btn-home { 
          display: inline-block;
          background: #0070f3; 
          color: white; 
          padding: 1rem 2rem; 
          border-radius: 12px; 
          font-size: 1rem; 
          text-decoration: none;
          font-weight: 700; 
          transition: transform 0.2s, box-shadow 0.2s;
        }

        .btn-home:hover { 
          transform: translateY(-2px); 
          box-shadow: 0 10px 20px rgba(0,112,243,0.3);
        }
      `}</style>

      <div className="card">
        <div className="icon-check">✓</div>
        <h1>Дякуємо!</h1>
        <p>
          Ваш бриф успішно отримано. Ми проаналізуємо деталі вашого проєкту 
          та зв'яжемося з вами для обговорення наступних кроків.
        </p>
        <Link href="/" className="btn-home">
          Повернутися на головну
        </Link>
      </div>
    </div>
  );
}