import { useState } from 'react';
import { useLocation } from 'wouter';
import { useStore } from '../../lib/store';
import { PROTOCOLS } from '../../lib/mockData';

export default function PDEKDashboard() {
  const { lang, user } = useStore();
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState<'all' | 'pending' | 'signed'>('all');

  const filtered = PROTOCOLS.filter(p => {
    if (filter === 'pending') return p.signatures.some((s: any) => !s.signed);
    if (filter === 'signed') return p.signatures.every((s: any) => s.signed);
    return true;
  });

  const myPending = PROTOCOLS.filter(p =>
    p.signatures.some((s: any) => s.name.includes(user?.name.split(' ')[0] || '') && !s.signed)
  ).length;

  const allSignedCount = PROTOCOLS.filter(p => p.signatures.every((s: any) => s.signed)).length;

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const s: Record<string, React.CSSProperties> = {
    page:       { padding: '24px', background: '#F5F7FA', minHeight: '100vh', fontFamily: 'Inter, sans-serif' },
    title:      { fontSize: '22px', fontWeight: 700, color: '#1A1A1A', marginBottom: '4px' },
    sub:        { fontSize: '13px', color: '#6B7280', marginBottom: '24px' },
    statsGrid:  { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' },
    statCard:   { background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
    statVal:    { fontSize: '26px', fontWeight: 700, color: '#1A1A1A', marginBottom: '4px' },
    statLbl:    { fontSize: '12px', color: '#6B7280' },
    filterBar:  { display: 'flex', gap: '4px', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '4px', width: 'fit-content', marginBottom: '16px' },
    filterBtn:  { padding: '6px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 500, background: 'transparent', color: '#6B7280' },
    filterBtnA: { padding: '6px 16px', borderRadius: '6px', border: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: 600, background: '#00B5CC', color: 'white' },
    card:       { background: 'white', borderRadius: '12px', padding: '18px', marginBottom: '10px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', cursor: 'pointer', border: '1px solid #F3F4F6', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' },
    cardNum:    { fontSize: '11px', color: '#00B5CC', fontFamily: 'monospace', fontWeight: 600 },
    cardDate:   { fontSize: '11px', color: '#9CA3AF', marginLeft: '6px' },
    cardName:   { fontSize: '14px', fontWeight: 600, color: '#1A1A1A', marginTop: '4px' },
    cardMeta:   { fontSize: '12px', color: '#6B7280', marginTop: '2px' },
    badgeGreen: { fontSize: '11px', padding: '2px 10px', borderRadius: '20px', background: '#ECFDF5', color: '#10B981', fontWeight: 600 },
    badgeRed:   { fontSize: '11px', padding: '2px 10px', borderRadius: '20px', background: '#FEF2F2', color: '#EF4444', fontWeight: 600 },
    badgeYellow:{ fontSize: '11px', padding: '2px 10px', borderRadius: '20px', background: '#FFFBEB', color: '#F59E0B', fontWeight: 600 },
    score:      { fontSize: '20px', fontWeight: 700, marginTop: '6px' },
    empty:      { textAlign: 'center' as const, padding: '60px 20px', color: '#9CA3AF', fontSize: '14px' },
  };

  return (
    <div style={s.page}>
      <div style={s.title}>🛡️ {t('Панель члена ПДЭК', 'ТДЭК мүшесінің панелі')}</div>
      <div style={s.sub}>{t('Проверка результатов и визирование протоколов', 'Нәтижелерді тексеру және хаттамаларды визалау')}</div>

      {/* Stats */}
      <div style={s.statsGrid}>
        <div style={s.statCard}>
          <div style={{ ...s.statVal, color: '#3B82F6' }}>{PROTOCOLS.length}</div>
          <div style={s.statLbl}>{t('Всего протоколов', 'Барлық хаттамалар')}</div>
        </div>
        <div style={s.statCard}>
          <div style={{ ...s.statVal, color: '#F59E0B' }}>{myPending}</div>
          <div style={s.statLbl}>{t('Ожидают моей подписи', 'Менің қолымды күтеді')}</div>
        </div>
        <div style={s.statCard}>
          <div style={{ ...s.statVal, color: '#10B981' }}>{allSignedCount}</div>
          <div style={s.statLbl}>{t('Полностью подписано', 'Толығымен қол қойылды')}</div>
        </div>
      </div>

      {/* Filter */}
      <div style={s.filterBar}>
        {(['all', 'pending', 'signed'] as const).map(f => (
          <button key={f} style={filter === f ? s.filterBtnA : s.filterBtn} onClick={() => setFilter(f)}>
            {f === 'all' ? t('Все', 'Барлығы')
             : f === 'pending' ? t('Ожидают', 'Күтуде')
             : t('Подписаны', 'Қол қойылды')}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 && <div style={s.empty}>{t('Протоколы не найдены', 'Хаттамалар табылмады')}</div>}
      {filtered.map(p => {
        const allSigned = p.signatures.every((s: any) => s.signed);
        const pendingCount = p.signatures.filter((s: any) => !s.signed).length;
        return (
          <div key={p.id} style={s.card} onClick={() => navigate(`/pdek/protocol/${p.id}`)}>
            <div style={{ flex: 1 }}>
              <div>
                <span style={s.cardNum}>#{p.number}</span>
                <span style={s.cardDate}>• {p.date}</span>
                <span style={{ marginLeft: '8px' }}>
                  {p.status === 'pass'
                    ? <span style={s.badgeGreen}>{t('Сдал', 'Тапсырды')}</span>
                    : <span style={s.badgeRed}>{t('Не сдал', 'Тапсырмады')}</span>}
                </span>
              </div>
              <div style={s.cardName}>{p.student}</div>
              <div style={s.cardMeta}>{p.course}</div>
              <div style={s.cardMeta}>{p.branch} • {p.title}</div>
              <div style={{ ...s.score, color: p.status === 'pass' ? '#10B981' : '#EF4444' }}>{p.score}%</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px', flexShrink: 0 }}>
              {allSigned
                ? <span style={s.badgeGreen}>✓ {t('Подписан', 'Қол қойылды')}</span>
                : <span style={s.badgeYellow}>⏳ {pendingCount} {t('подписи', 'қол')}</span>}
              <span style={{ color: '#9CA3AF', fontSize: '18px' }}>›</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
