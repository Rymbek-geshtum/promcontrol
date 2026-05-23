import { useState, useEffect, useRef } from 'react';
import { useParams, useLocation } from 'wouter';
import { useStore } from '../../lib/store';
import { COURSES } from '../../lib/mockData';
import { Clock, PlayCircle, FileText, Zap, CheckCircle, ChevronLeft, Lock } from 'lucide-react';

// ─── Video player with proctoring ────────────────────────────────────────────
const YOUTUBE_ID = 'MJeYhC90Q2I';

function VideoPlayer({ lang }: { lang: string }) {
  const [unlocked, setUnlocked] = useState(false);
  const [started, setStarted] = useState(false);

  return (
    <div className="bg-[#0A1628] border border-[#1A3050] rounded-xl overflow-hidden mb-6">
      <div className="relative" style={{ paddingTop: '56.25%' /* 16:9 */ }}>
        {started ? (
          <>
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            {!unlocked && <ProctoringOverlay onSuccess={() => setUnlocked(true)} />}
          </>
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-[#050D1A] cursor-pointer group"
            onClick={() => setStarted(true)}
          >
            <img
              src={`https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
              className="absolute inset-0 w-full h-full object-cover opacity-40"
              alt=""
            />
            <div className="relative z-10 text-center">
              <div className="w-20 h-20 rounded-full bg-[#E8A020] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform shadow-lg">
                <PlayCircle size={40} className="text-[#050D1A]" />
              </div>
              <p className="text-white font-semibold text-sm">{lang === 'ru' ? 'Нажмите для просмотра' : 'Қарау үшін басыңыз'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Proctoring overlay ──────────────────────────────────────────────────────
function ProctoringOverlay({ onSuccess }: { onSuccess: () => void }) {
  const { lang } = useStore();
  const [code] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [inputs, setInputs] = useState(['', '', '', '']);
  const [error, setError] = useState(false);
  const refs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  const handleInput = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...inputs];
    next[idx] = val;
    setInputs(next);
    setError(false);
    if (val && idx < 3) refs[idx + 1].current?.focus();
    if (next.every(v => v !== '') && next.join('') === code) {
      setTimeout(onSuccess, 300);
    } else if (next.every(v => v !== '') && next.join('') !== code) {
      setError(true);
      setTimeout(() => { setInputs(['', '', '', '']); setError(false); refs[0].current?.focus(); }, 800);
    }
  };

  const handleKey = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !inputs[idx] && idx > 0) {
      refs[idx - 1].current?.focus();
    }
  };

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div style={{ background: '#9AA0AB', borderRadius: 24, padding: '32px 36px', minWidth: 300, textAlign: 'center' }}>
        <p style={{ color: '#fff', fontSize: 16, marginBottom: 20, fontWeight: 400 }}>
          {lang === 'ru' ? 'Введите цифру на экране' : 'Экрандағы цифрды енгізіңіз'}
        </p>
        <div style={{ fontSize: 80, fontWeight: 700, color: '#fff', letterSpacing: 8, lineHeight: 1, marginBottom: 28 }}>
          {code}
        </div>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          {inputs.map((v, i) => (
            <input
              key={i}
              ref={refs[i]}
              value={v}
              maxLength={1}
              onChange={e => handleInput(i, e.target.value)}
              onKeyDown={e => handleKey(i, e)}
              autoFocus={i === 0}
              style={{
                width: 58, height: 68, borderRadius: 14, border: `2px solid ${error ? '#f87171' : i === inputs.findIndex(x => x === '') ? '#29A8E0' : '#ffffff55'}`,
                background: '#fff', fontSize: 28, fontWeight: 700, textAlign: 'center', color: '#0D2240',
                outline: 'none', transition: 'border-color 0.2s',
              }}
            />
          ))}
        </div>
        {error && <p style={{ color: '#f87171', fontSize: 13, marginTop: 12 }}>
          {lang === 'ru' ? 'Неверно, попробуйте снова' : 'Қате, қайталап көріңіз'}
        </p>}
      </div>
    </div>
  );
}

export default function CourseView() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const course = COURSES.find(c => c.id === id) || COURSES[0];
  const [activeModule, setActiveModule] = useState(0);
  const [sessionSeconds, setSessionSeconds] = useState(0);
  const [isTracking, setIsTracking] = useState(true);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (isTracking) {
      timerRef.current = setInterval(() => setSessionSeconds(s => s + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [isTracking]);

  const fmt = (s: number) => `${Math.floor(s / 3600).toString().padStart(2, '0')}:${Math.floor((s % 3600) / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const totalLogged = course.hoursLogged + sessionSeconds / 3600;
  const pct = Math.min((totalLogged / 40) * 100, 100);
  const canExam = totalLogged >= 40;

  const typeIcon = (type: string) => {
    if (type === 'video') return <PlayCircle size={14} className="text-blue-400" />;
    if (type === 'interactive') return <Zap size={14} className="text-[#E8A020]" />;
    return <FileText size={14} className="text-[#8AAEC8]" />;
  };

  return (
    <div className="flex h-full">
      {/* Left: Module List */}
      <div className="w-72 flex-shrink-0 bg-[#0A1628] border-r border-[#1A3050] flex flex-col">
        <div className="p-4 border-b border-[#1A3050]">
          <button onClick={() => navigate('/student')} className="flex items-center gap-1 text-xs text-[#4A7FA5] hover:text-white mb-3 transition">
            <ChevronLeft size={14} />{lang === 'ru' ? 'Назад' : 'Артқа'}
          </button>
          <h2 className="text-sm font-semibold text-white leading-tight">{lang === 'ru' ? course.title : course.titleKz}</h2>

          {/* Time Tracker */}
          <div className="mt-4 bg-[#050D1A] rounded-lg p-3 border border-[#1A3050]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] text-[#4A7FA5] font-medium uppercase tracking-wider">
                <Clock size={10} className="inline mr-1" />{lang === 'ru' ? 'Учебное время' : 'Оқу уақыты'}
              </span>
              <button
                onClick={() => setIsTracking(t => !t)}
                className={`text-[10px] px-2 py-0.5 rounded font-medium ${isTracking ? 'bg-green-400/20 text-green-400' : 'bg-[#1A3050] text-[#4A7FA5]'}`}
              >
                {isTracking ? '● REC' : '⏸ ПАУЗА'}
              </button>
            </div>
            <p className="text-lg font-mono font-bold text-[#E8A020]">{fmt(sessionSeconds)}</p>
            <p className="text-[10px] text-[#4A7FA5] mt-1">{lang === 'ru' ? 'сессия' : 'сессия'}</p>

            <div className="mt-2">
              <div className="flex justify-between text-[10px] mb-1">
                <span className="text-[#8AAEC8]">{lang === 'ru' ? 'Всего' : 'Барлығы'}: {totalLogged.toFixed(1)}h</span>
                <span className={canExam ? 'text-green-400' : 'text-[#E8A020]'}>{lang === 'ru' ? 'Мин.' : 'Мин.'}: 40h</span>
              </div>
              <div className="h-2 bg-[#1A3050] rounded-full overflow-hidden">
                <div className={`h-full rounded-full transition-all ${canExam ? 'bg-green-400' : 'bg-[#E8A020]'}`} style={{ width: `${pct}%` }} />
              </div>
            </div>

            {canExam ? (
              <button
                onClick={() => navigate(`/student/exam/${course.id}`)}
                className="mt-3 w-full bg-green-400 text-[#050D1A] font-bold text-xs py-2 rounded-lg hover:bg-green-300 transition"
              >
                ✓ {lang === 'ru' ? 'Перейти к экзамену' : 'Емтиханға өту'}
              </button>
            ) : (
              <div className="mt-2 flex items-center gap-1 text-[10px] text-[#4A7FA5]">
                <Lock size={10} />
                {lang === 'ru' ? `Осталось ${(40 - totalLogged).toFixed(1)}h до экзамена` : `Емтиханға ${(40 - totalLogged).toFixed(1)}h қалды`}
              </div>
            )}
          </div>
        </div>

        {/* Modules */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1">
          {course.modules.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setActiveModule(idx)}
              className={`w-full flex items-start gap-3 p-3 rounded-lg text-left transition ${activeModule === idx ? 'bg-[#1A3050] border border-[#E8A020]/40' : 'hover:bg-[#0D1F3C]'}`}
            >
              <div className="flex-shrink-0 mt-0.5">
                {mod.completed ? <CheckCircle size={14} className="text-green-400" /> : typeIcon(mod.type)}
              </div>
              <div>
                <p className={`text-xs font-medium ${activeModule === idx ? 'text-white' : 'text-[#8AAEC8]'}`}>{mod.title}</p>
                <p className="text-[10px] text-[#4A7FA5] mt-0.5">{mod.duration} {lang === 'ru' ? 'мин' : 'мин'}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right: Content Viewer */}
      <div className="flex-1 p-8">
        {(() => {
          const mod = course.modules[activeModule];
          return (
            <>
              <div className="flex items-center gap-3 mb-6">
                {typeIcon(mod.type)}
                <h2 className="text-lg font-semibold text-white">{mod.title}</h2>
                {mod.completed && <span className="text-xs bg-green-400/20 text-green-400 px-2 py-0.5 rounded-full">{lang === 'ru' ? 'Изучено' : 'Оқылды'}</span>}
              </div>

              {mod.type === 'video' && (
                <VideoPlayer lang={lang} />
              )}

              {mod.type === 'document' && (
                <div className="bg-[#0A1628] border border-[#1A3050] rounded-xl p-8 mb-6 prose-sm">
                  <div className="flex items-center gap-2 mb-4 pb-4 border-b border-[#1A3050]">
                    <FileText size={18} className="text-[#E8A020]" />
                    <span className="text-sm text-[#8AAEC8]">{lang === 'ru' ? 'Учебный материал' : 'Оқу материалы'} • PDF</span>
                  </div>
                  <div className="space-y-4 text-sm text-[#8AAEC8] leading-relaxed">
                    <p className="text-white font-medium text-base">{mod.title}</p>
                    <p>{lang === 'ru'
                      ? 'Настоящие правила устанавливают требования безопасности на объектах железнодорожного транспорта Республики Казахстан в соответствии с Законом Республики Казахстан «О гражданской защите» и Приказом МЧС РК № 332.'
                      : 'Осы ережелер Қазақстан Республикасының «Азаматтық қорғау туралы» Заңы мен ТЖМ ҚР № 332 бұйрығына сәйкес Қазақстан Республикасының теміржол көлігі объектілеріндегі қауіпсіздік талаптарын белгілейді.'
                    }</p>
                    <div className="bg-[#050D1A] border border-[#1A3050] rounded-lg p-4">
                      <p className="text-[#E8A020] font-medium text-xs mb-2">§ {lang === 'ru' ? 'Основные определения' : 'Негізгі анықтамалар'}</p>
                      <ul className="space-y-2 text-xs">
                        <li>• {lang === 'ru' ? 'Промышленная безопасность — состояние защищённости' : 'Өнеркәсіптік қауіпсіздік — қорғалғандық жай-күйі'}</li>
                        <li>• {lang === 'ru' ? 'ЧС — чрезвычайная ситуация на объекте' : 'ТЖ — объектідегі төтенше жағдай'}</li>
                        <li>• {lang === 'ru' ? 'ПЛА — план ликвидации аварии' : 'ЖЖЖ — жазатайым жағдайды жою жоспары'}</li>
                        <li>• {lang === 'ru' ? 'ПДЭК — постоянно действующая экзаменационная комиссия' : 'ТДЭК — тұрақты жұмыс істейтін емтихан комиссиясы'}</li>
                      </ul>
                    </div>
                    <p>{lang === 'ru'
                      ? 'Работники организаций железнодорожного транспорта обязаны проходить обучение и проверку знаний в области промышленной безопасности не реже одного раза в три года.'
                      : 'Теміржол көлігі ұйымдарының қызметкерлері өнеркәсіптік қауіпсіздік саласындағы білімдерін үш жылда кемінде бір рет оқытып, тексеруден өтуге міндетті.'
                    }</p>
                  </div>
                </div>
              )}

              {mod.type === 'interactive' && (
                <div className="bg-[#0A1628] border border-[#1A3050] rounded-xl p-8 mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Zap size={18} className="text-[#E8A020]" />
                    <span className="text-[#E8A020] font-medium">{lang === 'ru' ? 'Интерактивный сценарий: ПЛА' : 'Интерактивті сценарий: ЖЖЖ'}</span>
                  </div>
                  <div className="bg-[#050D1A] rounded-xl border border-[#E8A020]/30 p-6 text-center">
                    <div className="text-4xl mb-3">🚨</div>
                    <h3 className="text-white font-semibold mb-2">{lang === 'ru' ? 'Сценарий: Задымление в тоннеле' : 'Сценарий: Туннельдегі түтін'}</h3>
                    <p className="text-[#4A7FA5] text-sm mb-4">{lang === 'ru' ? 'Выберите правильную последовательность действий при обнаружении задымления.' : 'Түтінді анықтаған кезде дұрыс іс-қимыл ретін таңдаңыз.'}</p>
                    <div className="grid grid-cols-2 gap-3 text-left mb-4">
                      {[
                        { step: lang === 'ru' ? '1. Остановить состав' : '1. Поездты тоқтату', correct: true },
                        { step: lang === 'ru' ? '2. Продолжить движение' : '2. Қозғалысты жалғастыру', correct: false },
                        { step: lang === 'ru' ? '3. Сообщить диспетчеру' : '3. Диспетчерге хабарлау', correct: true },
                        { step: lang === 'ru' ? '4. Ждать указаний' : '4. Нұсқаулық күту', correct: false },
                      ].map((item, i) => (
                        <button key={i} className="flex items-center gap-2 p-3 rounded-lg border border-[#1A3050] hover:border-[#E8A020]/40 text-xs text-[#8AAEC8] text-left transition">
                          <span>{item.step}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-[10px] text-[#4A7FA5]">{lang === 'ru' ? 'Интерактивные ПЛА-сценарии доступны после загрузки материалов преподавателем' : 'Интерактивті ЖЖЖ сценарийлері оқытушы материалдарды жүктегеннен кейін қол жетімді'}</p>
                  </div>
                </div>
              )}

              <button
                onClick={() => {
                  if (activeModule < course.modules.length - 1) setActiveModule(i => i + 1);
                }}
                className="bg-[#E8A020] text-[#050D1A] font-bold px-6 py-3 rounded-lg text-sm hover:bg-[#F0B030] transition"
              >
                {activeModule < course.modules.length - 1
                  ? (lang === 'ru' ? 'Следующий модуль →' : 'Келесі модуль →')
                  : (lang === 'ru' ? 'Завершить раздел ✓' : 'Бөлімді аяқтау ✓')}
              </button>
            </>
          );
        })()}
      </div>
    </div>
  );
}
