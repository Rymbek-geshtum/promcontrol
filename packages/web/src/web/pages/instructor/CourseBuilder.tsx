import { useState } from 'react';
import { useStore } from '../../lib/store';
import { Upload, Video, FileText, Zap, Trash2, GripVertical, Save, ChevronDown } from 'lucide-react';

const MODULE_TYPES = [
  { type: 'document', icon: FileText, labelRu: 'Документ / PDF', labelKz: 'Құжат / PDF' },
  { type: 'video', icon: Video, labelRu: 'Видеолекция', labelKz: 'Бейне дәріс' },
  { type: 'interactive', icon: Zap, labelRu: 'Интерактивный сценарий', labelKz: 'Интерактивті сценарий' },
];

const TYPE_COLORS: Record<string, string> = {
  document: '#3B82F6',
  video: '#7C3AED',
  interactive: '#F59E0B',
};

export default function CourseBuilder() {
  const { lang } = useStore();
  const [modules, setModules] = useState([
    { id: 1, type: 'document', title: lang === 'ru' ? 'Введение в курс' : 'Курсқа кіріспе', duration: 45 },
    { id: 2, type: 'video', title: lang === 'ru' ? 'Основные понятия' : 'Негізгі ұғымдар', duration: 60 },
  ]);
  const [saved, setSaved] = useState(false);
  const [courseTitle, setCourseTitle] = useState('');
  const [courseModule, setCourseModule] = useState<'general' | 'special'>('general');

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const addModule = (type: string) => {
    setModules(m => [...m, { id: Date.now(), type, title: t('Новый модуль', 'Жаңа модуль'), duration: 45 }]);
  };
  const removeModule = (id: number) => setModules(m => m.filter(mod => mod.id !== id));
  const totalH = modules.reduce((a, m) => a + m.duration, 0) / 60;

  const btn: React.CSSProperties = {
    display: 'flex', alignItems: 'center', gap: 6,
    padding: '9px 18px', borderRadius: 8, border: '1px solid #E5E7EB',
    cursor: 'pointer', fontSize: 13, fontWeight: 500, color: '#1A1A1A', background: 'white',
  };
  const primaryBtn: React.CSSProperties = { ...btn, background: '#00B5CC', color: 'white', border: 'none' };
  const card: React.CSSProperties = {
    background: 'white', borderRadius: 12, padding: '20px 24px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: 16,
  };
  const label: React.CSSProperties = { display: 'block', fontSize: 12, color: '#6B7280', fontWeight: 500, marginBottom: 6 };
  const input: React.CSSProperties = {
    width: '100%', boxSizing: 'border-box',
    border: '1px solid #E5E7EB', borderRadius: 8, padding: '9px 12px',
    fontSize: 13, color: '#1A1A1A', outline: 'none', background: 'white',
  };
  const sectionTitle: React.CSSProperties = { fontSize: 14, fontWeight: 600, color: '#1A1A1A', margin: '0 0 16px 0' };

  return (
    <div style={{ padding: 24, background: '#F5F7FA', minHeight: '100vh', fontFamily: 'Inter, sans-serif', maxWidth: 800 }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: '#1A1A1A', margin: 0 }}>
          {t('Конструктор курса', 'Курс құрастырушы')}
        </h1>
        <p style={{ fontSize: 13, color: '#6B7280', marginTop: 4, marginBottom: 0 }}>
          {t('Создание учебного курса', 'Оқу курсын жасау')}
        </p>
      </div>

      {/* Course meta */}
      <div style={card}>
        <h2 style={sectionTitle}>{t('Параметры курса', 'Курс параметрлері')}</h2>
        <div style={{ marginBottom: 14 }}>
          <label style={label}>{t('Название курса', 'Курс атауы')}</label>
          <input
            value={courseTitle}
            onChange={e => setCourseTitle(e.target.value)}
            placeholder={t('Например: Правила безопасности на ж/д транспорте', 'Мысалы: Теміржол қауіпсіздік ережелері')}
            style={input}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <div>
            <label style={label}>{t('Тип модуля', 'Модуль түрі')}</label>
            <div style={{ position: 'relative' }}>
              <select
                value={courseModule}
                onChange={e => setCourseModule(e.target.value as 'general' | 'special')}
                style={{ ...input, appearance: 'none', paddingRight: 32, cursor: 'pointer' }}
              >
                <option value="general">{t('Общий (Закон о ГЗ)', 'Жалпы (АҚ Заңы)')}</option>
                <option value="special">{t('Специальный (отраслевой)', 'Арнайы (салалық)')}</option>
              </select>
              <ChevronDown size={14} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF', pointerEvents: 'none' }} />
            </div>
          </div>
          <div>
            <label style={label}>{t('Мин. часов (акад.)', 'Мин. сағат (акад.)')}</label>
            <input type="number" defaultValue={40} style={input} />
          </div>
        </div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'flex-start', gap: 8, background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 8, padding: '10px 14px', fontSize: 12, color: '#92400E' }}>
          ⚠️ {t('Согласно Приказу МЧС РК № 332, минимум 40 академических часов обязателен', 'ТЖМ ҚР № 332 бұйрығына сәйкес, кемінде 40 академиялық сағат міндетті')}
        </div>
      </div>

      {/* Modules */}
      <div style={card}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <h2 style={{ ...sectionTitle, margin: 0 }}>
            {t('Модули курса', 'Курс модульдері')}
          </h2>
          <span style={{ fontSize: 12, color: '#6B7280', background: '#F5F7FA', padding: '4px 10px', borderRadius: 6, border: '1px solid #E5E7EB' }}>
            {totalH.toFixed(1)}h / 40h
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 14 }}>
          {modules.map((mod, i) => {
            const typeInfo = MODULE_TYPES.find(t => t.type === mod.type) || MODULE_TYPES[0];
            const Icon = typeInfo.icon;
            const color = TYPE_COLORS[mod.type] || '#6B7280';
            return (
              <div key={mod.id} style={{ display: 'flex', alignItems: 'center', gap: 10, background: '#F9FAFB', border: '1px solid #E5E7EB', borderRadius: 8, padding: '10px 12px' }}>
                <GripVertical size={14} style={{ color: '#D1D5DB', cursor: 'grab', flexShrink: 0 }} />
                <span style={{ fontSize: 12, color: '#9CA3AF', width: 20, flexShrink: 0 }}>{i + 1}</span>
                <Icon size={14} style={{ color, flexShrink: 0 }} />
                <input
                  value={mod.title}
                  onChange={e => setModules(ms => ms.map(m => m.id === mod.id ? { ...m, title: e.target.value } : m))}
                  style={{ flex: 1, border: 'none', background: 'transparent', fontSize: 13, color: '#1A1A1A', outline: 'none' }}
                />
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  <input
                    type="number"
                    value={mod.duration}
                    onChange={e => setModules(ms => ms.map(m => m.id === mod.id ? { ...m, duration: +e.target.value } : m))}
                    style={{ width: 52, border: '1px solid #E5E7EB', borderRadius: 6, padding: '4px 6px', fontSize: 12, color: '#6B7280', textAlign: 'center', outline: 'none', background: 'white' }}
                  />
                  <span style={{ fontSize: 12, color: '#9CA3AF' }}>{t('мин', 'мин')}</span>
                </div>
                <button onClick={() => removeModule(mod.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4, color: '#D1D5DB', display: 'flex', alignItems: 'center' }}>
                  <Trash2 size={13} />
                </button>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {MODULE_TYPES.map(t => {
            const Icon = t.icon;
            const color = TYPE_COLORS[t.type];
            return (
              <button
                key={t.type}
                onClick={() => addModule(t.type)}
                style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '7px 14px', background: 'white', border: '1px solid #E5E7EB', borderRadius: 8, cursor: 'pointer', fontSize: 12, color: '#6B7280', fontWeight: 500 }}
              >
                <Icon size={12} style={{ color }} />
                {lang === 'ru' ? t.labelRu : t.labelKz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Upload area */}
      <div style={{ ...card, border: '2px dashed #E5E7EB', textAlign: 'center', padding: '32px 24px', cursor: 'default' }}>
        <Upload size={22} style={{ color: '#D1D5DB', margin: '0 auto 10px' }} />
        <p style={{ fontSize: 13, color: '#6B7280', margin: '0 0 4px' }}>{t('Перетащите файлы сюда', 'Файлдарды осюда сүйреп тастаңыз')}</p>
        <p style={{ fontSize: 12, color: '#9CA3AF', margin: '0 0 12px' }}>PDF, DOCX, MP4, PPTX — {t('до 500 МБ', '500 МБ дейін')}</p>
        <button style={{ ...btn, margin: '0 auto' }}>
          {t('Выбрать файлы', 'Файлдарды таңдау')}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          onClick={() => { setSaved(true); setTimeout(() => setSaved(false), 2000); }}
          style={primaryBtn}
        >
          <Save size={15} />
          {saved ? t('✓ Сохранено', '✓ Сақталды') : t('Сохранить курс', 'Курсты сақтау')}
        </button>
        <button style={btn}>
          {t('Предпросмотр', 'Алдын ала қарау')}
        </button>
      </div>
    </div>
  );
}
