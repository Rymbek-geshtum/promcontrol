import { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, X, Plus, Calendar, Clock, BookOpen, Video, FileText, AlertCircle } from 'lucide-react';
import { useStore } from '../../lib/store';

// ---- Types ----
type EventType = 'course' | 'webinar' | 'exam' | 'deadline';
type ViewMode = 'month' | 'week';

interface CalEvent {
  id: string;
  title: string;
  type: EventType;
  date: string; // YYYY-MM-DD
  time?: string;
  duration?: string;
  description?: string;
}

// ---- Mock data: events spanning 12 months from today ----
function generateMockEvents(): CalEvent[] {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();

  const events: CalEvent[] = [
    // Current month
    { id: '1', title: 'Охрана труда — старт', type: 'course', date: fmt(year, month, 3), time: '09:00', duration: '5 дней', description: 'Начало курса по охране труда' },
    { id: '2', title: 'Вебинар: ПБ на производстве', type: 'webinar', date: fmt(year, month, 7), time: '14:00', duration: '2 ч', description: 'Онлайн-вебинар по пожарной безопасности' },
    { id: '3', title: 'Экзамен по ОТ', type: 'exam', date: fmt(year, month, 14), time: '10:00', duration: '1.5 ч' },
    { id: '4', title: 'Сдача отчётности', type: 'deadline', date: fmt(year, month, 20) },
    { id: '5', title: 'Электробезопасность — старт', type: 'course', date: fmt(year, month, 22), time: '09:00', duration: '7 дней' },
    { id: '6', title: 'Вебинар: Экологические нормы', type: 'webinar', date: fmt(year, month, 25), time: '15:00', duration: '1.5 ч' },

    // +1 month
    { id: '7', title: 'Промышленная безопасность', type: 'course', date: fmt(year, month + 1, 2), time: '09:00', duration: '10 дней' },
    { id: '8', title: 'Тест: Электробезопасность', type: 'exam', date: fmt(year, month + 1, 5), time: '11:00', duration: '1 ч' },
    { id: '9', title: 'Дедлайн: Протоколы комиссии', type: 'deadline', date: fmt(year, month + 1, 10) },
    { id: '10', title: 'Вебинар: Управление рисками', type: 'webinar', date: fmt(year, month + 1, 15), time: '14:00', duration: '2 ч' },
    { id: '11', title: 'Медицинский осмотр', type: 'deadline', date: fmt(year, month + 1, 25) },
    { id: '12', title: 'Курс: Первая помощь', type: 'course', date: fmt(year, month + 1, 28), time: '09:00', duration: '3 дня' },

    // +2 months
    { id: '13', title: 'Экзамен: Пром. безопасность', type: 'exam', date: fmt(year, month + 2, 3), time: '10:00', duration: '2 ч' },
    { id: '14', title: 'Вебинар: Кризисное управление', type: 'webinar', date: fmt(year, month + 2, 8), time: '16:00', duration: '1.5 ч' },
    { id: '15', title: 'ОТ для руководителей', type: 'course', date: fmt(year, month + 2, 12), time: '09:00', duration: '5 дней' },
    { id: '16', title: 'Дедлайн: Удостоверения', type: 'deadline', date: fmt(year, month + 2, 18) },
    { id: '17', title: 'Тест: Первая помощь', type: 'exam', date: fmt(year, month + 2, 22), time: '11:00', duration: '1 ч' },

    // +3 months
    { id: '18', title: 'Курс: Промышленная экология', type: 'course', date: fmt(year, month + 3, 1), time: '09:00', duration: '8 дней' },
    { id: '19', title: 'Вебинар: Новые НПА', type: 'webinar', date: fmt(year, month + 3, 9), time: '14:00', duration: '2 ч' },
    { id: '20', title: 'Экзамен: ОТ руководители', type: 'exam', date: fmt(year, month + 3, 17), time: '10:00', duration: '1.5 ч' },
    { id: '21', title: 'Сдача отчётности Q2', type: 'deadline', date: fmt(year, month + 3, 30) },

    // +4 months
    { id: '22', title: 'Курс: Безопасность на ЖД', type: 'course', date: fmt(year, month + 4, 5), time: '09:00', duration: '10 дней' },
    { id: '23', title: 'Вебинар: Цифровая безопасность', type: 'webinar', date: fmt(year, month + 4, 12), time: '15:00', duration: '1 ч' },
    { id: '24', title: 'Дедлайн: Планы обучения', type: 'deadline', date: fmt(year, month + 4, 20) },
    { id: '25', title: 'Тест: ЖД безопасность', type: 'exam', date: fmt(year, month + 4, 28), time: '10:00', duration: '2 ч' },

    // +5 months
    { id: '26', title: 'Охрана труда (повторный)', type: 'course', date: fmt(year, month + 5, 3), time: '09:00', duration: '5 дней' },
    { id: '27', title: 'Вебинар: Антикоррупция', type: 'webinar', date: fmt(year, month + 5, 10), time: '14:00', duration: '1.5 ч' },
    { id: '28', title: 'Экзамен: ЦБ', type: 'exam', date: fmt(year, month + 5, 18), time: '11:00', duration: '1 ч' },
    { id: '29', title: 'Годовой отчёт — дедлайн', type: 'deadline', date: fmt(year, month + 5, 28) },

    // +6 months
    { id: '30', title: 'Курс: Корпоративная этика', type: 'course', date: fmt(year, month + 6, 2), time: '09:00', duration: '4 дня' },
    { id: '31', title: 'Вебинар: ESG-стандарты', type: 'webinar', date: fmt(year, month + 6, 14), time: '16:00', duration: '2 ч' },
    { id: '32', title: 'Плановая аттестация', type: 'exam', date: fmt(year, month + 6, 22), time: '09:00', duration: '4 ч' },

    // +7-11 months
    { id: '33', title: 'Электробезопасность (II гр.)', type: 'course', date: fmt(year, month + 7, 6), time: '09:00', duration: '7 дней' },
    { id: '34', title: 'Вебинар: Изменения в ТК', type: 'webinar', date: fmt(year, month + 8, 11), time: '14:00', duration: '1.5 ч' },
    { id: '35', title: 'Экзамен: II гр. электробезопасность', type: 'exam', date: fmt(year, month + 8, 20), time: '10:00', duration: '2 ч' },
    { id: '36', title: 'Сдача отчётности Q3', type: 'deadline', date: fmt(year, month + 9, 30) },
    { id: '37', title: 'Курс: Управление проектами', type: 'course', date: fmt(year, month + 10, 3), time: '09:00', duration: '14 дней' },
    { id: '38', title: 'Итоговая аттестация года', type: 'exam', date: fmt(year, month + 11, 15), time: '09:00', duration: '4 ч' },
    { id: '39', title: 'Годовой план обучения', type: 'deadline', date: fmt(year, month + 11, 25) },
  ];

  return events;
}

function fmt(year: number, month: number, day: number): string {
  const d = new Date(year, month, day);
  return d.toISOString().slice(0, 10);
}

// ---- Color/Icon helpers ----
const EVENT_STYLES: Record<EventType, { bg: string; text: string; border: string; dot: string }> = {
  course:   { bg: 'bg-blue-50',   text: 'text-blue-700',   border: 'border-blue-200',  dot: 'bg-blue-500' },
  webinar:  { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', dot: 'bg-purple-500' },
  exam:     { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200', dot: 'bg-orange-500' },
  deadline: { bg: 'bg-red-50',    text: 'text-red-700',    border: 'border-red-200',   dot: 'bg-red-500' },
};

const EVENT_LABELS: Record<EventType, string> = {
  course: 'Курс', webinar: 'Вебинар', exam: 'Экзамен/Тест', deadline: 'Дедлайн',
};

function EventIcon({ type, size = 14 }: { type: EventType; size?: number }) {
  const cls = `w-${size === 14 ? 3.5 : 4} h-${size === 14 ? 3.5 : 4}`;
  switch (type) {
    case 'course': return <BookOpen className={cls} />;
    case 'webinar': return <Video className={cls} />;
    case 'exam': return <FileText className={cls} />;
    case 'deadline': return <AlertCircle className={cls} />;
  }
}

// ---- Days of week ----
const DAYS_RU = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
const MONTHS_RU = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];

// ---- New event form state ----
interface NewEventForm {
  title: string;
  type: EventType;
  date: string;
  time: string;
  duration: string;
  description: string;
}

const DEFAULT_FORM: NewEventForm = {
  title: '', type: 'course', date: '', time: '', duration: '', description: '',
};

// ---- Main Component ----
export default function CalendarPage() {
  const { lang } = useStore();
  const [view, setView] = useState<ViewMode>('month');
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState<NewEventForm>(DEFAULT_FORM);
  const [events, setEvents] = useState<CalEvent[]>(generateMockEvents);

  const title = lang === 'kz' ? 'Күнтізбе' : 'Календарь';

  // Build calendar grid for current month
  const { days, firstDow } = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const totalDays = new Date(year, month + 1, 0).getDate();
    // Monday=0 ... Sunday=6
    let firstDow = new Date(year, month, 1).getDay();
    firstDow = firstDow === 0 ? 6 : firstDow - 1;
    return { days: totalDays, firstDow };
  }, [currentDate]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalEvent[]> = {};
    events.forEach(e => {
      if (!map[e.date]) map[e.date] = [];
      map[e.date].push(e);
    });
    return map;
  }, [events]);

  function dayKey(day: number) {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    return fmt(year, month, day);
  }

  function isToday(day: number) {
    const t = new Date();
    return t.getFullYear() === currentDate.getFullYear() &&
      t.getMonth() === currentDate.getMonth() &&
      t.getDate() === day;
  }

  function prevMonth() {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
    setSelectedDay(null);
  }
  function nextMonth() {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
    setSelectedDay(null);
  }
  function goToday() {
    setCurrentDate(new Date());
    setSelectedDay(null);
  }

  // Week view: get days of week containing currentDate
  const weekDays = useMemo(() => {
    const d = new Date(currentDate);
    const dow = d.getDay() === 0 ? 6 : d.getDay() - 1;
    d.setDate(d.getDate() - dow);
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(d);
      day.setDate(d.getDate() + i);
      return day;
    });
  }, [currentDate]);

  function prevWeek() { setCurrentDate(d => { const n = new Date(d); n.setDate(n.getDate() - 7); return n; }); }
  function nextWeek() { setCurrentDate(d => { const n = new Date(d); n.setDate(n.getDate() + 7); return n; }); }

  function openModal(date?: string) {
    setForm({ ...DEFAULT_FORM, date: date || '' });
    setShowModal(true);
  }

  function saveEvent() {
    if (!form.title.trim() || !form.date) return;
    const newEv: CalEvent = {
      id: Date.now().toString(),
      title: form.title,
      type: form.type,
      date: form.date,
      time: form.time || undefined,
      duration: form.duration || undefined,
      description: form.description || undefined,
    };
    setEvents(ev => [...ev, newEv]);
    setShowModal(false);
    setForm(DEFAULT_FORM);
  }

  const selectedEvents = selectedDay ? (eventsByDate[selectedDay] || []) : [];

  return (
    <div className="flex flex-col h-full min-h-0 bg-gray-50">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center gap-3">
          <Calendar className="w-6 h-6 text-blue-600" />
          <h1 className="text-xl font-bold text-gray-900">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {/* View toggle */}
          <div className="flex rounded-lg border border-gray-200 overflow-hidden">
            <button
              onClick={() => setView('month')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${view === 'month' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              {lang === 'kz' ? 'Ай' : 'Месяц'}
            </button>
            <button
              onClick={() => setView('week')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors ${view === 'week' ? 'bg-blue-600 text-white' : 'bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              {lang === 'kz' ? 'Апта' : 'Неделя'}
            </button>
          </div>
          <button
            onClick={goToday}
            className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            {lang === 'kz' ? 'Бүгін' : 'Сегодня'}
          </button>
          <button
            onClick={() => openModal()}
            className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            <Plus className="w-4 h-4" />
            {lang === 'kz' ? 'Жоспарлау' : 'Запланировать'}
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 px-6 py-2 bg-white border-b border-gray-100 flex-shrink-0">
        {(Object.entries(EVENT_LABELS) as [EventType, string][]).map(([type, label]) => (
          <div key={type} className="flex items-center gap-1.5">
            <span className={`w-2.5 h-2.5 rounded-full ${EVENT_STYLES[type].dot}`} />
            <span className="text-xs text-gray-600">{label}</span>
          </div>
        ))}
      </div>

      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Calendar area */}
        <div className="flex-1 flex flex-col min-h-0 overflow-auto p-4">
          {/* Month/Week navigator */}
          <div className="flex items-center justify-between mb-4">
            <button onClick={view === 'month' ? prevMonth : prevWeek} className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-600">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-base font-semibold text-gray-800">
              {view === 'month'
                ? `${MONTHS_RU[currentDate.getMonth()]} ${currentDate.getFullYear()}`
                : `${weekDays[0].getDate()} ${MONTHS_RU[weekDays[0].getMonth()]} — ${weekDays[6].getDate()} ${MONTHS_RU[weekDays[6].getMonth()]} ${weekDays[6].getFullYear()}`
              }
            </span>
            <button onClick={view === 'month' ? nextMonth : nextWeek} className="p-1.5 rounded-lg hover:bg-gray-200 text-gray-600">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {view === 'month' ? (
            <MonthGrid
              days={days}
              firstDow={firstDow}
              dayKey={dayKey}
              eventsByDate={eventsByDate}
              selectedDay={selectedDay}
              isToday={isToday}
              onSelectDay={(key) => setSelectedDay(s => s === key ? null : key)}
              onDblClick={(key) => openModal(key)}
            />
          ) : (
            <WeekGrid
              weekDays={weekDays}
              eventsByDate={eventsByDate}
              selectedDay={selectedDay}
              onSelectDay={(key) => setSelectedDay(s => s === key ? null : key)}
              onDblClick={(key) => openModal(key)}
            />
          )}
        </div>

        {/* Side panel */}
        {selectedDay && (
          <SidePanel
            date={selectedDay}
            events={selectedEvents}
            onClose={() => setSelectedDay(null)}
            onSchedule={() => openModal(selectedDay)}
            lang={lang}
          />
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <NewEventModal
          form={form}
          setForm={setForm}
          onSave={saveEvent}
          onClose={() => setShowModal(false)}
          lang={lang}
        />
      )}
    </div>
  );
}

// ---- Month Grid ----
function MonthGrid({ days, firstDow, dayKey, eventsByDate, selectedDay, isToday, onSelectDay, onDblClick }: {
  days: number; firstDow: number;
  dayKey: (d: number) => string;
  eventsByDate: Record<string, CalEvent[]>;
  selectedDay: string | null;
  isToday: (d: number) => boolean;
  onSelectDay: (k: string) => void;
  onDblClick: (k: string) => void;
}) {
  const cells = Array.from({ length: firstDow + days }, (_, i) => i < firstDow ? null : i - firstDow + 1);
  // Pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="flex-1">
      {/* Header row */}
      <div className="grid grid-cols-7 mb-1">
        {DAYS_RU.map(d => (
          <div key={d} className="text-center text-xs font-semibold text-gray-500 py-1">{d}</div>
        ))}
      </div>
      {/* Grid */}
      <div className="grid grid-cols-7 gap-0.5">
        {cells.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} className="h-24 bg-gray-50 rounded" />;
          const key = dayKey(day);
          const evts = eventsByDate[key] || [];
          const selected = selectedDay === key;
          const today = isToday(day);
          return (
            <div
              key={key}
              onClick={() => onSelectDay(key)}
              onDoubleClick={() => onDblClick(key)}
              className={`h-24 p-1 rounded border cursor-pointer transition-colors flex flex-col
                ${selected ? 'border-blue-400 bg-blue-50' : 'border-gray-100 bg-white hover:bg-gray-50'}
              `}
            >
              <span className={`text-xs font-semibold mb-0.5 w-6 h-6 flex items-center justify-center rounded-full
                ${today ? 'bg-blue-600 text-white' : 'text-gray-700'}
              `}>{day}</span>
              <div className="flex flex-col gap-0.5 overflow-hidden">
                {evts.slice(0, 3).map(ev => (
                  <div key={ev.id} className={`flex items-center gap-1 px-1 py-0.5 rounded text-xs truncate ${EVENT_STYLES[ev.type].bg} ${EVENT_STYLES[ev.type].text}`}>
                    <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${EVENT_STYLES[ev.type].dot}`} />
                    <span className="truncate leading-tight">{ev.title}</span>
                  </div>
                ))}
                {evts.length > 3 && (
                  <span className="text-xs text-gray-400 pl-1">+{evts.length - 3} ещё</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ---- Week Grid ----
function WeekGrid({ weekDays, eventsByDate, selectedDay, onSelectDay, onDblClick }: {
  weekDays: Date[];
  eventsByDate: Record<string, CalEvent[]>;
  selectedDay: string | null;
  onSelectDay: (k: string) => void;
  onDblClick: (k: string) => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  return (
    <div className="flex-1 grid grid-cols-7 gap-1">
      {weekDays.map(day => {
        const key = day.toISOString().slice(0, 10);
        const evts = eventsByDate[key] || [];
        const selected = selectedDay === key;
        const isT = key === today;
        return (
          <div
            key={key}
            onClick={() => onSelectDay(key)}
            onDoubleClick={() => onDblClick(key)}
            className={`rounded border p-2 cursor-pointer min-h-40 flex flex-col transition-colors
              ${selected ? 'border-blue-400 bg-blue-50' : 'border-gray-100 bg-white hover:bg-gray-50'}
            `}
          >
            <div className="flex flex-col items-center mb-2">
              <span className="text-xs text-gray-500">{DAYS_RU[weekDays.indexOf(day)]}</span>
              <span className={`text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
                ${isT ? 'bg-blue-600 text-white' : 'text-gray-800'}
              `}>{day.getDate()}</span>
            </div>
            <div className="flex flex-col gap-1 overflow-y-auto">
              {evts.map(ev => (
                <div key={ev.id} className={`px-1.5 py-1 rounded text-xs ${EVENT_STYLES[ev.type].bg} ${EVENT_STYLES[ev.type].text} border ${EVENT_STYLES[ev.type].border}`}>
                  {ev.time && <span className="font-medium">{ev.time} </span>}
                  <span>{ev.title}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ---- Side Panel ----
function SidePanel({ date, events, onClose, onSchedule, lang }: {
  date: string; events: CalEvent[];
  onClose: () => void;
  onSchedule: () => void;
  lang: string;
}) {
  const d = new Date(date + 'T12:00:00');
  const label = `${d.getDate()} ${MONTHS_RU[d.getMonth()]} ${d.getFullYear()}`;

  return (
    <div className="w-72 flex-shrink-0 bg-white border-l border-gray-200 flex flex-col overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
        <div>
          <div className="text-sm font-semibold text-gray-800">{label}</div>
          <div className="text-xs text-gray-500">{events.length} {lang === 'kz' ? 'оқиға' : 'событий'}</div>
        </div>
        <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-400">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2 py-8">
            <Calendar className="w-8 h-8 opacity-40" />
            <span className="text-sm">{lang === 'kz' ? 'Оқиғалар жоқ' : 'Нет событий'}</span>
          </div>
        ) : (
          events.map(ev => (
            <div key={ev.id} className={`rounded-lg p-3 border ${EVENT_STYLES[ev.type].bg} ${EVENT_STYLES[ev.type].border}`}>
              <div className="flex items-start gap-2">
                <span className={`mt-0.5 ${EVENT_STYLES[ev.type].text}`}>
                  <EventIcon type={ev.type} size={16} />
                </span>
                <div className="flex-1 min-w-0">
                  <div className={`text-sm font-semibold ${EVENT_STYLES[ev.type].text} leading-tight`}>{ev.title}</div>
                  <div className="text-xs text-gray-500 mt-0.5">{EVENT_LABELS[ev.type]}</div>
                  {ev.time && (
                    <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                      <Clock className="w-3 h-3" />
                      {ev.time}{ev.duration && ` · ${ev.duration}`}
                    </div>
                  )}
                  {ev.description && (
                    <div className="text-xs text-gray-500 mt-1">{ev.description}</div>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="p-3 border-t border-gray-100">
        <button
          onClick={onSchedule}
          className="w-full flex items-center justify-center gap-1.5 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
        >
          <Plus className="w-4 h-4" />
          {lang === 'kz' ? 'Жоспарлау' : 'Запланировать'}
        </button>
      </div>
    </div>
  );
}

// ---- New Event Modal ----
function NewEventModal({ form, setForm, onSave, onClose, lang }: {
  form: NewEventForm;
  setForm: React.Dispatch<React.SetStateAction<NewEventForm>>;
  onSave: () => void;
  onClose: () => void;
  lang: string;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="text-base font-bold text-gray-900">
            {lang === 'kz' ? 'Жаңа оқиға' : 'Новое событие'}
          </h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-400">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {lang === 'kz' ? 'Атауы' : 'Название'} *
            </label>
            <input
              type="text"
              value={form.title}
              onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder={lang === 'kz' ? 'Мысалы: Охрана труда' : 'Например: Охрана труда'}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {lang === 'kz' ? 'Түрі' : 'Тип'}
              </label>
              <select
                value={form.type}
                onChange={e => setForm(f => ({ ...f, type: e.target.value as EventType }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              >
                <option value="course">Курс</option>
                <option value="webinar">Вебинар</option>
                <option value="exam">Экзамен/Тест</option>
                <option value="deadline">Дедлайн</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {lang === 'kz' ? 'Күні' : 'Дата'} *
              </label>
              <input
                type="date"
                value={form.date}
                onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {lang === 'kz' ? 'Уақыты' : 'Время'}
              </label>
              <input
                type="time"
                value={form.time}
                onChange={e => setForm(f => ({ ...f, time: e.target.value }))}
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {lang === 'kz' ? 'Ұзақтығы' : 'Длительность'}
              </label>
              <input
                type="text"
                value={form.duration}
                onChange={e => setForm(f => ({ ...f, duration: e.target.value }))}
                placeholder="2 ч / 5 дней"
                className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {lang === 'kz' ? 'Сипаттамасы' : 'Описание'}
            </label>
            <textarea
              value={form.description}
              onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
              rows={2}
              className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
            />
          </div>
        </div>
        <div className="flex justify-end gap-2 px-6 py-4 border-t border-gray-100">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
            {lang === 'kz' ? 'Бас тарту' : 'Отмена'}
          </button>
          <button
            onClick={onSave}
            disabled={!form.title.trim() || !form.date}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {lang === 'kz' ? 'Сақтау' : 'Сохранить'}
          </button>
        </div>
      </div>
    </div>
  );
}
