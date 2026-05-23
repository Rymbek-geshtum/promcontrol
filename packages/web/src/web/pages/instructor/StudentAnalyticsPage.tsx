import { useState } from 'react';
import { useStore } from '../../lib/store';
import { EMPLOYEES } from '../../lib/mockData';

const STATUS_MAP = {
  certified:   { ru: 'Аттестован',   kz: 'Аттестатталған', color: '#10B981', bg: '#ECFDF5' },
  in_progress: { ru: 'В процессе',   kz: 'Үдерісте',        color: '#F59E0B', bg: '#FFFBEB' },
  expired:     { ru: 'Истёк срок',   kz: 'Мерзімі өтті',    color: '#EF4444', bg: '#FEF2F2' },
  not_started: { ru: 'Не начал',     kz: 'Басталмаған',     color: '#6B7280', bg: '#F3F4F6' },
};

const PROGRESS: Record<number, { course: string; score: number; progress: number; lastActive: string }[]> = {
  1: [{ course: 'Безопасность на ж/д', score: 87, progress: 100, lastActive: '12.05.2025' }],
  2: [{ course: 'Пожарная безопасность', score: 0, progress: 45, lastActive: '10.05.2025' }],
  3: [{ course: 'Безопасность на ж/д', score: 0, progress: 10, lastActive: '01.05.2025' }],
  4: [{ course: 'Гражданская оборона', score: 91, progress: 100, lastActive: '08.04.2025' }],
  5: [{ course: 'Пожарная безопасность', score: 78, progress: 100, lastActive: '15.03.2025' }],
};

export default function StudentAnalyticsPage() {
  const { lang } = useStore();
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const certified   = EMPLOYEES.filter(e => e.status === 'certified').length;
  const inProgress  = EMPLOYEES.filter(e => e.status === 'in_progress').length;
  const expired     = EMPLOYEES.filter(e => e.status === 'expired').length;
  const notStarted  = EMPLOYEES.filter(e => e.status === 'not_started').length;
  const passRate    = Math.round((certified / EMPLOYEES.length) * 100);

  const filtered = EMPLOYEES.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      (e.title || '').toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === 'all' || e.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const s: Record<string, React.CSSProperties> = {
    page:   { padding: '24px', background: '#F5F7FA', minHeight: '100vh', fontFamily: 'Inter, sans-serif' },
    title:  { fontSize: '22px', fontWeight: 700, color: '#1A1A1A', marginBottom: '4px' },
    sub:    { fontSize: '13px', color: '#6B7280', marginBottom: '24px' },
    statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '24px' },
    statCard: { background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
    statVal:  { fontSize: '26px', fontWeight: 700, color: '#1A1A1A', marginBottom: '4px' },
    statLbl:  { fontSize: '12px', color: '#6B7280' },
    progressCard: { background: 'white', borderRadius: '12px', padding: '20px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '20px' },
    progressBar:  { height: '8px', background: '#E5E7EB', borderRadius: '4px', overflow: 'hidden', marginBottom: '12px' },
    progressFill: { height: '100%', background: '#00B5CC', borderRadius: '4px', transition: 'width 0.4s ease' },
    legendRow:    { display: 'flex', gap: '20px', flexWrap: 'wrap' as const },
    legendItem:   { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#6B7280' },
    legendDot:    { width: '8px', height: '8px', borderRadius: '50%', flexShrink: 0 },
    filterRow:  { display: 'flex', gap: '12px', marginBottom: '16px' },
    searchWrap: { flex: 1, position: 'relative' as const },
    searchInput:{ width: '100%', padding: '10px 14px 10px 38px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' as const, background: 'white' },
    searchIcon: { position: 'absolute' as const, left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '14px', pointerEvents: 'none' as const },
    selectWrap: { position: 'relative' as const },
    select:     { padding: '10px 36px 10px 14px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '13px', outline: 'none', appearance: 'none' as const, background: 'white', cursor: 'pointer', color: '#1A1A1A' },
    table:      { background: 'white', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', overflow: 'hidden' },
    thead:      { display: 'flex', background: '#F9FAFB', borderBottom: '1px solid #E5E7EB' },
    th:         { padding: '12px 16px', fontSize: '12px', color: '#6B7280', fontWeight: 600 },
    tr:         { display: 'flex', borderBottom: '1px solid #F3F4F6', alignItems: 'center' },
    td:         { padding: '13px 16px', fontSize: '13px', color: '#1A1A1A' },
    badge:      { padding: '3px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 },
    avatar:     { width: '32px', height: '32px', borderRadius: '50%', background: '#00B5CC', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, flexShrink: 0 },
    miniBarWrap:{ height: '6px', width: '80px', background: '#E5E7EB', borderRadius: '3px', overflow: 'hidden' },
    miniBarFill:{ height: '100%', background: '#00B5CC', borderRadius: '3px' },
    empty:      { textAlign: 'center' as const, padding: '40px', color: '#9CA3AF', fontSize: '13px' },
  };

  return (
    <div style={s.page}>
      <div style={s.title}>{t('Аналитика слушателей', 'Тыңдаушылар аналитикасы')}</div>
      <div style={s.sub}>{t('Мониторинг прогресса и успеваемости', 'Прогресс пен үлгерімді бақылау')}</div>

      {/* Stats */}
      <div style={s.statsGrid}>
        {[
          { label: t('Всего слушателей', 'Барлық тыңдаушылар'), value: EMPLOYEES.length, accent: '#3B82F6' },
          { label: t('Аттестовано', 'Аттестатталған'), value: certified, accent: '#10B981' },
          { label: t('В процессе', 'Үдерісте'), value: inProgress, accent: '#F59E0B' },
          { label: t('Успеваемость', 'Үлгерім'), value: `${passRate}%`, accent: '#00B5CC' },
        ].map(stat => (
          <div key={stat.label} style={s.statCard}>
            <div style={{ ...s.statVal, color: stat.accent }}>{stat.value}</div>
            <div style={s.statLbl}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div style={s.progressCard}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <span style={{ fontSize: '13px', fontWeight: 600, color: '#1A1A1A' }}>
            {t('Общий прогресс аттестации', 'Жалпы аттестация прогресі')}
          </span>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#00B5CC' }}>{passRate}%</span>
        </div>
        <div style={s.progressBar}>
          <div style={{ ...s.progressFill, width: `${passRate}%` }} />
        </div>
        <div style={s.legendRow}>
          {[
            { label: t('Аттестован', 'Аттестатталған'), count: certified,  color: '#10B981' },
            { label: t('В процессе', 'Үдерісте'),       count: inProgress, color: '#F59E0B' },
            { label: t('Истёк срок', 'Мерзімі өтті'),   count: expired,    color: '#EF4444' },
            { label: t('Не начал',   'Басталмаған'),    count: notStarted, color: '#D1D5DB' },
          ].map(l => (
            <div key={l.label} style={s.legendItem}>
              <div style={{ ...s.legendDot, background: l.color }} />
              {l.label}: <strong style={{ color: '#1A1A1A' }}>{l.count}</strong>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div style={s.filterRow}>
        <div style={s.searchWrap}>
          <span style={s.searchIcon}>🔍</span>
          <input
            style={s.searchInput}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('Поиск по имени или должности...', 'Аты немесе лауазымы бойынша іздеу...')}
          />
        </div>
        <div style={s.selectWrap}>
          <select style={s.select} value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="all">{t('Все статусы', 'Барлық мәртебелер')}</option>
            <option value="certified">{t('Аттестован', 'Аттестатталған')}</option>
            <option value="in_progress">{t('В процессе', 'Үдерісте')}</option>
            <option value="expired">{t('Истёк срок', 'Мерзімі өтті')}</option>
            <option value="not_started">{t('Не начал', 'Басталмаған')}</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div style={s.table}>
        <div style={s.thead}>
          <div style={{ ...s.th, flex: 2 }}>{t('Слушатель', 'Тыңдаушы')}</div>
          <div style={{ ...s.th, flex: 2 }}>{t('Должность', 'Лауазымы')}</div>
          <div style={{ ...s.th, flex: 2 }}>{t('Курс', 'Курс')}</div>
          <div style={{ ...s.th, flex: 1.5 }}>{t('Прогресс', 'Прогресс')}</div>
          <div style={{ ...s.th, width: 120 }}>{t('Статус', 'Мәртебе')}</div>
          <div style={{ ...s.th, width: 80 }}>{t('Балл', 'Ұпай')}</div>
        </div>
        {filtered.map(emp => {
          const prog = PROGRESS[emp.id]?.[0];
          const st = STATUS_MAP[emp.status as keyof typeof STATUS_MAP] || STATUS_MAP.not_started;
          const initials = emp.name.split(' ').map((w: string) => w[0]).slice(0, 2).join('');
          return (
            <div key={emp.id} style={{ ...s.tr, background: 'white' }}>
              <div style={{ ...s.td, flex: 2, display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={s.avatar}>{initials}</div>
                <span style={{ fontWeight: 500 }}>{emp.name}</span>
              </div>
              <div style={{ ...s.td, flex: 2, color: '#6B7280', fontSize: '12px' }}>{emp.title || '—'}</div>
              <div style={{ ...s.td, flex: 2, color: '#6B7280', fontSize: '12px' }}>{prog?.course || '—'}</div>
              <div style={{ ...s.td, flex: 1.5 }}>
                {prog ? (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={s.miniBarWrap}>
                      <div style={{ ...s.miniBarFill, width: `${prog.progress}%` }} />
                    </div>
                    <span style={{ fontSize: '12px', color: '#6B7280' }}>{prog.progress}%</span>
                  </div>
                ) : <span style={{ color: '#D1D5DB' }}>—</span>}
              </div>
              <div style={{ ...s.td, width: 120 }}>
                <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                  {lang === 'ru' ? st.ru : st.kz}
                </span>
              </div>
              <div style={{ ...s.td, width: 80 }}>
                {prog?.score ? (
                  <span style={{ fontWeight: 700, color: prog.score >= 70 ? '#10B981' : '#EF4444', fontSize: '13px' }}>
                    {prog.score}%
                  </span>
                ) : <span style={{ color: '#D1D5DB' }}>—</span>}
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div style={s.empty}>{t('Сотрудники не найдены', 'Қызметкерлер табылмады')}</div>
        )}
      </div>
    </div>
  );
}
