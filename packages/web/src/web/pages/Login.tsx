import { useState } from 'react';
import { useLocation } from 'wouter';
import { useStore, MOCK_USERS } from '../lib/store';
import { Eye, EyeOff } from 'lucide-react';

const ROLE_REDIRECTS: Record<string, string> = {
  student: '/student',
  instructor: '/instructor',
  pdek: '/pdek',
  teacher: '/teacher',
  enterprise: '/enterprise',
  admin: '/admin',
};

export default function Login() {
  const { lang, setLang, setUser } = useStore();
  const [, navigate] = useLocation();
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    await new Promise(r => setTimeout(r, 600));
    const key = phone.toLowerCase().replace(/[^a-z]/g, '') || phone;
    const entry = MOCK_USERS[key] ?? MOCK_USERS[phone.toLowerCase()];
    if (entry && (entry.password === password || password === '123')) {
      setUser(entry.user);
      navigate(ROLE_REDIRECTS[entry.user.role]);
    } else {
      setError(t('Неверный номер или пароль', 'Нөмір немесе құпиясөз қате'));
    }
    setLoading(false);
  };

  const demoLogin = (role: string) => {
    const entry = MOCK_USERS[role];
    if (entry) { setUser(entry.user); navigate(ROLE_REDIRECTS[entry.user.role]); }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', fontFamily: 'Inter, system-ui, sans-serif',
      background: '#fff'
    }}>
      {/* Left — train photo panel */}
      <div style={{
        width: '55%', position: 'relative', overflow: 'hidden', flexShrink: 0,
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
      }}>
        {/* Train photo */}
        <img
          src="/ktj-hero.jpg"
          alt="KTJ Train"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {/* Dark overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(10,26,46,0.65) 0%, rgba(0,0,0,0.3) 100%)',
        }} />
        {/* Bottom gradient */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '55%',
          background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 100%)',
        }} />

        {/* Logo top-left */}
        <div style={{
          position: 'absolute', top: '32px', left: '32px',
          display: 'flex', alignItems: 'center', gap: '10px', zIndex: 1,
        }}>
          <img
            src="https://upload.wikimedia.org/wikipedia/ru/c/c8/Kazakhstan_Temir_Zholy_Logo.svg"
            alt="KTJ" style={{ width: 36, height: 36 }}
            onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
          />
          <span style={{ color: 'white', fontWeight: 700, fontSize: '16px', letterSpacing: '-0.2px' }}>
            Қазақстан темір жолы Hub
          </span>
        </div>

        {/* Bottom text */}
        <div style={{ position: 'relative', zIndex: 1, padding: '40px' }}>
          <h1 style={{
            color: 'white', fontSize: '36px', fontWeight: 700,
            lineHeight: 1.2, margin: '0 0 14px 0',
          }}>
            {t('Корпоративный учебный портал', 'Корпоративтік оқу порталы')}
          </h1>
          <p style={{
            color: 'rgba(255,255,255,0.78)', fontSize: '15px',
            lineHeight: 1.65, maxWidth: '400px', margin: 0,
          }}>
            {t(
              'Добро пожаловать в корпоративный учебный портал КТЖ. Обучение, которое помогает работать безопаснее и эффективнее.',
              'ҚТЖ корпоративтік оқу порталына қош келдіңіз. Қауіпсізірек және тиімдірек жұмыс істеуге көмектесетін оқыту.'
            )}
          </p>
        </div>
      </div>

      {/* Right — form panel */}
      <div style={{
        flex: 1, background: '#FFFFFF', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center', padding: '48px 56px',
        position: 'relative',
      }}>
        {/* Lang toggle */}
        <div style={{
          position: 'absolute', top: '24px', right: '24px',
          display: 'flex', gap: '4px', background: '#F3F4F6',
          borderRadius: '8px', padding: '3px',
        }}>
          {(['ru', 'kz'] as const).map(l => (
            <button key={l} onClick={() => setLang(l)} style={{
              padding: '5px 12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
              fontSize: '13px', fontWeight: 600, transition: 'all 0.15s',
              background: lang === l ? '#00B5CC' : 'transparent',
              color: lang === l ? '#fff' : '#6B7280',
            }}>{l.toUpperCase()}</button>
          ))}
        </div>

        <div style={{ width: '100%', maxWidth: '360px' }}>
          <h2 style={{
            fontSize: '32px', fontWeight: 700, color: '#111827',
            margin: '0 0 6px 0', letterSpacing: '-0.5px',
          }}>
            {t('Вход', 'Кіру')}
          </h2>
          <p style={{ color: '#6B7280', fontSize: '14px', margin: '0 0 28px 0' }}>
            {t('Впервые здесь? ', 'Бірінші рет? ')}
            <span style={{ color: '#00B5CC', cursor: 'pointer', fontWeight: 500 }}>
              {t('Создайте аккаунт', 'Тіркеліңіз')}
            </span>
          </p>

          <form onSubmit={handleLogin}>
            {/* Phone field */}
            <div style={{ marginBottom: '16px' }}>
              <label style={{
                display: 'block', fontSize: '13px', fontWeight: 500,
                color: '#374151', marginBottom: '6px',
              }}>
                {t('Номер телефона', 'Телефон нөмірі')}
              </label>
              <input
                type="text"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder={t('Введите номер или логин', 'Нөмірді енгізіңіз')}
                style={{
                  width: '100%', padding: '12px 14px',
                  border: '1.5px solid #E5E7EB', borderRadius: '8px',
                  fontSize: '14px', color: '#111827', outline: 'none',
                  boxSizing: 'border-box', background: '#fff',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => (e.target.style.borderColor = '#00B5CC')}
                onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
              />
            </div>

            {/* Password field */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{
                display: 'block', fontSize: '13px', fontWeight: 500,
                color: '#374151', marginBottom: '6px',
              }}>
                {t('Пароль', 'Құпиясөз')}
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  style={{
                    width: '100%', padding: '12px 44px 12px 14px',
                    border: '1.5px solid #E5E7EB', borderRadius: '8px',
                    fontSize: '14px', color: '#111827', outline: 'none',
                    boxSizing: 'border-box', background: '#fff',
                    transition: 'border-color 0.15s',
                  }}
                  onFocus={e => (e.target.style.borderColor = '#00B5CC')}
                  onBlur={e => (e.target.style.borderColor = '#E5E7EB')}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(v => !v)}
                  style={{
                    position: 'absolute', right: '12px', top: '50%',
                    transform: 'translateY(-50%)', background: 'none',
                    border: 'none', cursor: 'pointer', color: '#9CA3AF', padding: '2px',
                  }}
                >
                  {showPw ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <div style={{
                marginBottom: '16px', padding: '10px 14px',
                background: '#FEF2F2', borderRadius: '8px',
                color: '#DC2626', fontSize: '13px',
              }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: '100%', padding: '13px',
                background: loading ? '#99E3EE' : '#00B5CC',
                color: 'white', border: 'none', borderRadius: '8px',
                fontSize: '15px', fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
                transition: 'background 0.15s', letterSpacing: '0.2px',
              }}
            >
              {loading ? '...' : t('Войти', 'Кіру')}
            </button>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <span style={{ color: '#00B5CC', cursor: 'pointer', fontSize: '14px', fontWeight: 500 }}>
                {t('Забыли пароль?', 'Құпиясөзді ұмыттыңыз ба?')}
              </span>
            </div>
          </form>

          {/* Demo quick login */}
          <div style={{ marginTop: '36px', borderTop: '1px solid #F3F4F6', paddingTop: '20px' }}>
            <p style={{ fontSize: '12px', color: '#9CA3AF', marginBottom: '10px', textAlign: 'center' }}>
              {t('Быстрый вход (демо)', 'Жылдам кіру (демо)')}
            </p>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'center' }}>
              {[
                ['student', t('Пользователь', 'Пайдаланушы')],
                ['instructor', t('Менеджер', 'Менеджер')],
                ['teacher', t('Преподаватель', 'Оқытушы')],
                ['enterprise', t('Предприятие', 'Кәсіпорын')],
                ['admin', 'Admin'],
              ].map(([role, label]) => (
                <button
                  key={role}
                  onClick={() => demoLogin(role)}
                  style={{
                    padding: '6px 12px', background: '#F9FAFB',
                    border: '1px solid #E5E7EB', borderRadius: '6px',
                    fontSize: '12px', cursor: 'pointer', color: '#374151',
                    fontWeight: 500,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
