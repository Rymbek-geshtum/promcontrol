import { useState } from 'react';
import { useStore } from '../../lib/store';

const INITIAL_QUESTIONS = [
  { id: 1, text_ru: 'Что такое ПДЭК?', text_kz: 'ТДЭК дегеніміз не?', type: 'single', course: 'Безопасность на ж/д', options_ru: ['Постоянно действующая экзаменационная комиссия', 'Протокол для документации', 'Перечень допускных экзаменов кадров', 'Положение о дисциплине и экзаменах кадров'], correct: 0 },
  { id: 2, text_ru: 'Минимальный порог прохождения экзамена (% правильных ответов):', text_kz: 'Емтиханды тапсырудың минималды шегі (дұрыс жауаптар %):',  type: 'single', course: 'Пожарная безопасность', options_ru: ['50%', '60%', '70%', '80%'], correct: 2 },
  { id: 3, text_ru: 'Какой нормативный акт регулирует подготовку работников ГО?', text_kz: 'АҚ қызметкерлерін дайындауды қандай нормативтік акт реттейді?', type: 'single', course: 'Гражданская оборона', options_ru: ['Приказ МЧС № 332', 'Закон о ГО РК', 'ГОСТ Р 22.0.007', 'Постановление Правительства № 110'], correct: 0 },
  { id: 4, text_ru: 'Минимальное количество академических часов для общего модуля:', text_kz: 'Жалпы модуль үшін ең аз академиялық сағат саны:', type: 'single', course: 'Безопасность на ж/д', options_ru: ['20 часов', '30 часов', '40 часов', '50 часов'], correct: 2 },
  { id: 5, text_ru: 'Кто подписывает протокол ПДЭК?', text_kz: 'ТДЭК хаттамасына кім қол қояды?', type: 'single', course: 'Гражданская оборона', options_ru: ['Только председатель', 'Председатель и секретарь', 'Все члены комиссии', 'Руководитель организации'], correct: 2 },
  { id: 6, text_ru: 'Срок действия удостоверения о прохождении ПДЭК:', text_kz: 'ТДЭК куәлігінің жарамдылық мерзімі:', type: 'single', course: 'Пожарная безопасность', options_ru: ['1 год', '2 года', '3 года', '5 лет'], correct: 2 },
];

const COURSES_LIST = ['Все курсы', 'Безопасность на ж/д', 'Пожарная безопасность', 'Гражданская оборона'];
const EMPTY_Q = { text_ru: '', text_kz: '', course: 'Безопасность на ж/д', options_ru: ['', '', '', ''], correct: 0 };

export default function QuestionBankPage() {
  const { lang } = useStore();
  const [questions, setQuestions] = useState(INITIAL_QUESTIONS);
  const [search, setSearch] = useState('');
  const [filterCourse, setFilterCourse] = useState('Все курсы');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newQ, setNewQ] = useState({ ...EMPTY_Q });

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const filtered = questions.filter(q => {
    const matchSearch = q.text_ru.toLowerCase().includes(search.toLowerCase()) ||
      q.text_kz.toLowerCase().includes(search.toLowerCase());
    const matchCourse = filterCourse === 'Все курсы' || q.course === filterCourse;
    return matchSearch && matchCourse;
  });

  const deleteQ = (id: number) => {
    setQuestions(qs => qs.filter(q => q.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const addQuestion = () => {
    if (!newQ.text_ru.trim()) return;
    setQuestions(qs => [...qs, { ...newQ, id: Date.now(), type: 'single' }]);
    setNewQ({ ...EMPTY_Q });
    setShowAddModal(false);
  };

  const s: Record<string, React.CSSProperties> = {
    page:       { padding: '24px', background: '#F5F7FA', minHeight: '100vh', fontFamily: 'Inter, sans-serif' },
    header:     { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' },
    title:      { fontSize: '22px', fontWeight: 700, color: '#1A1A1A', marginBottom: '2px' },
    sub:        { fontSize: '13px', color: '#6B7280' },
    addBtn:     { padding: '10px 22px', background: '#00B5CC', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
    filterRow:  { display: 'flex', gap: '12px', marginBottom: '16px' },
    searchWrap: { flex: 1, position: 'relative' as const },
    searchInput:{ width: '100%', padding: '10px 14px 10px 38px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '13px', outline: 'none', boxSizing: 'border-box' as const, background: 'white' },
    searchIcon: { position: 'absolute' as const, left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', fontSize: '14px', pointerEvents: 'none' as const },
    select:     { padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '13px', outline: 'none', background: 'white', cursor: 'pointer', color: '#1A1A1A' },
    qCard:      { background: 'white', borderRadius: '12px', padding: '20px', marginBottom: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', border: '1px solid #F3F4F6' },
    qCardHover: { borderColor: '#00B5CC' },
    qHeader:    { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px', marginBottom: '12px' },
    qMeta:      { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' },
    numBadge:   { fontSize: '11px', color: '#9CA3AF', background: '#F3F4F6', padding: '2px 8px', borderRadius: '4px' },
    courseBadge:{ fontSize: '11px', color: '#00B5CC', background: '#EFF9FB', padding: '2px 8px', borderRadius: '4px', fontWeight: 600 },
    qText:      { fontSize: '14px', fontWeight: 500, color: '#1A1A1A' },
    optsGrid:   { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginTop: '12px' },
    optItem:    { display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', padding: '8px 12px', borderRadius: '8px', border: '1px solid #E5E7EB', color: '#6B7280', background: '#FAFAFA' },
    optCorrect: { background: '#ECFDF5', border: '1px solid #6EE7B7', color: '#059669' },
    iconBtns:   { display: 'flex', gap: '4px', flexShrink: 0 },
    iconBtn:    { width: '30px', height: '30px', borderRadius: '6px', border: '1px solid #E5E7EB', background: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px' },
    empty:      { textAlign: 'center' as const, padding: '60px 20px', color: '#9CA3AF', fontSize: '14px' },
    overlay:    { position: 'fixed' as const, inset: 0, background: 'rgba(0,0,0,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
    modal:      { background: 'white', borderRadius: '16px', padding: '28px', width: '520px', maxWidth: '95vw', boxShadow: '0 8px 32px rgba(0,0,0,0.12)', maxHeight: '90vh', overflowY: 'auto' as const },
    modalTitle: { fontSize: '18px', fontWeight: 700, marginBottom: '20px', color: '#1A1A1A' },
    label:      { display: 'block', fontSize: '12px', color: '#6B7280', fontWeight: 600, marginBottom: '6px' },
    input:      { width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' as const, marginBottom: '14px' },
    selectFull: { width: '100%', padding: '10px 14px', border: '1px solid #E5E7EB', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' as const, marginBottom: '14px', background: 'white' },
    modalBtns:  { display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '8px' },
    cancelBtn:  { padding: '10px 22px', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', cursor: 'pointer', fontSize: '14px' },
    saveBtn:    { padding: '10px 22px', background: '#00B5CC', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
    radioRow:   { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' },
    radio:      { width: '16px', height: '16px', cursor: 'pointer', accentColor: '#10B981' },
  };

  return (
    <div style={s.page}>
      <div style={s.header}>
        <div>
          <div style={s.title}>{t('Банк вопросов', 'Сұрақтар банкі')}</div>
          <div style={s.sub}>{t(`${questions.length} вопросов в базе`, `Базада ${questions.length} сұрақ`)}</div>
        </div>
        <button style={s.addBtn} onClick={() => setShowAddModal(true)}>
          {t('+ Добавить вопрос', '+ Сұрақ қосу')}
        </button>
      </div>

      {/* Filters */}
      <div style={s.filterRow}>
        <div style={s.searchWrap}>
          <span style={s.searchIcon}>🔍</span>
          <input
            style={s.searchInput}
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t('Поиск по вопросам...', 'Сұрақтар бойынша іздеу...')}
          />
        </div>
        <select style={s.select} value={filterCourse} onChange={e => setFilterCourse(e.target.value)}>
          {COURSES_LIST.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Questions list */}
      <div>
        {filtered.map((q, i) => (
          <div key={q.id} style={s.qCard}>
            <div style={s.qHeader}>
              <div style={{ flex: 1 }}>
                <div style={s.qMeta}>
                  <span style={s.numBadge}>#{i + 1}</span>
                  <span style={s.courseBadge}>{q.course}</span>
                </div>
                <div style={s.qText}>{lang === 'ru' ? q.text_ru : q.text_kz}</div>
                <div style={s.optsGrid}>
                  {q.options_ru.map((opt, oi) => (
                    <div key={oi} style={{ ...s.optItem, ...(oi === q.correct ? s.optCorrect : {}) }}>
                      {oi === q.correct && <span>✓</span>}
                      <span>{opt}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div style={s.iconBtns}>
                <button
                  style={{ ...s.iconBtn, color: editingId === q.id ? '#00B5CC' : '#6B7280' }}
                  onClick={() => setEditingId(editingId === q.id ? null : q.id)}
                  title={t('Редактировать', 'Өзгерту')}
                >✏️</button>
                <button
                  style={{ ...s.iconBtn, color: '#EF4444' }}
                  onClick={() => deleteQ(q.id)}
                  title={t('Удалить', 'Жою')}
                >🗑️</button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={s.empty}>{t('Вопросы не найдены', 'Сұрақтар табылмады')}</div>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div style={s.overlay} onClick={() => setShowAddModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalTitle}>{t('Новый вопрос', 'Жаңа сұрақ')}</div>

            <label style={s.label}>{t('Вопрос (RU)', 'Сұрақ (RU)')}</label>
            <input style={s.input} value={newQ.text_ru}
              onChange={e => setNewQ(q => ({ ...q, text_ru: e.target.value }))}
              placeholder="Вопрос на русском..." />

            <label style={s.label}>{t('Вопрос (KZ)', 'Сұрақ (KZ)')}</label>
            <input style={s.input} value={newQ.text_kz}
              onChange={e => setNewQ(q => ({ ...q, text_kz: e.target.value }))}
              placeholder="Қазақша сұрақ..." />

            <label style={s.label}>{t('Курс', 'Курс')}</label>
            <select style={s.selectFull} value={newQ.course}
              onChange={e => setNewQ(q => ({ ...q, course: e.target.value }))}>
              {COURSES_LIST.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <label style={s.label}>{t('Варианты ответов (отметьте правильный)', 'Жауап нұсқалары (дұрысын белгілеңіз)')}</label>
            {newQ.options_ru.map((opt, oi) => (
              <div key={oi} style={s.radioRow}>
                <input type="radio" style={s.radio} checked={newQ.correct === oi}
                  onChange={() => setNewQ(q => ({ ...q, correct: oi }))} />
                <input
                  style={{ ...s.input, marginBottom: 0, flex: 1 }}
                  value={opt}
                  placeholder={`${t('Вариант', 'Нұсқа')} ${oi + 1}`}
                  onChange={e => setNewQ(q => {
                    const o = [...q.options_ru];
                    o[oi] = e.target.value;
                    return { ...q, options_ru: o };
                  })}
                />
              </div>
            ))}

            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setShowAddModal(false)}>{t('Отмена', 'Бас тарту')}</button>
              <button style={s.saveBtn} onClick={addQuestion}>{t('Добавить', 'Қосу')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
