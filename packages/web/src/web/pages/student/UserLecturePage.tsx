import { useState, useEffect, useRef } from "react";
import { useStore } from "../../lib/store";
import { useLocation } from "wouter";
import { ChevronLeft, ChevronRight, BookOpen, CheckCircle, PlayCircle, HelpCircle } from "lucide-react";

const YOUTUBE_ID = "MJeYhC90Q2I";

// ── Proctoring overlay ────────────────────────────────────────────────────────
function ProctoringOverlay({ onSuccess, lang }: { onSuccess: () => void; lang: string }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [code] = useState(() => String(Math.floor(1000 + Math.random() * 9000)));
  const [inputs, setInputs] = useState(["", "", "", ""]);
  const [error, setError] = useState(false);
  const refs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  const handleInput = (idx: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...inputs];
    next[idx] = val;
    setInputs(next);
    setError(false);
    if (val && idx < 3) refs[idx + 1].current?.focus();
    if (next.every(v => v !== "")) {
      if (next.join("") === code) {
        setTimeout(onSuccess, 200);
      } else {
        setError(true);
        setTimeout(() => { setInputs(["", "", "", ""]); setError(false); refs[0].current?.focus(); }, 800);
      }
    }
  };

  const handleKey = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !inputs[idx] && idx > 0) refs[idx - 1].current?.focus();
  };

  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 30,
      display: "flex", alignItems: "center", justifyContent: "center",
      background: "rgba(0,0,0,0.65)", backdropFilter: "blur(4px)",
    }}>
      <div style={{
        background: "#9AA0AB", borderRadius: 24, padding: "32px 40px",
        minWidth: 300, textAlign: "center", boxShadow: "0 8px 40px rgba(0,0,0,0.4)",
      }}>
        <p style={{ color: "#fff", fontSize: 15, marginBottom: 20, fontWeight: 400 }}>
          {t("Введите цифры на экране", "Экрандағы цифрларды енгізіңіз")}
        </p>
        <div style={{ fontSize: 80, fontWeight: 700, color: "#fff", letterSpacing: 8, lineHeight: 1, marginBottom: 28 }}>
          {code}
        </div>
        <div style={{ display: "flex", gap: 12, justifyContent: "center" }}>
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
                width: 58, height: 68, borderRadius: 14,
                border: `2px solid ${error ? "#f87171" : inputs.findIndex(x => x === "") === i ? "#29A8E0" : "rgba(255,255,255,0.4)"}`,
                background: "#fff", fontSize: 28, fontWeight: 700,
                textAlign: "center", color: "#0D2240", outline: "none",
              }}
            />
          ))}
        </div>
        {error && (
          <p style={{ color: "#f87171", fontSize: 13, marginTop: 12 }}>
            {t("Неверно, попробуйте снова", "Қате, қайталап көріңіз")}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Video player with periodic proctoring ─────────────────────────────────────
function VideoPlayer({ lang }: { lang: string }) {
  const [started, setStarted] = useState(false);
  const [showProctor, setShowProctor] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    if (started) {
      // Show first overlay immediately on start
      setShowProctor(true);
      // Then every 10 seconds
      timerRef.current = setInterval(() => setShowProctor(true), 10_000);
    }
    return () => clearInterval(timerRef.current);
  }, [started]);

  const handleSuccess = () => setShowProctor(false);

  return (
    <div style={{ background: "#1A1A1A", borderRadius: 12, overflow: "hidden", marginBottom: 24, position: "relative" }}>
      <div style={{ position: "relative", paddingTop: "56.25%" }}>
        {started ? (
          <>
            <iframe
              src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1`}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            {showProctor && <ProctoringOverlay onSuccess={handleSuccess} lang={lang} />}
          </>
        ) : (
          <div
            onClick={() => setStarted(true)}
            style={{
              position: "absolute", inset: 0, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center",
              background: "#111",
            }}
          >
            <img
              src={`https://img.youtube.com/vi/${YOUTUBE_ID}/hqdefault.jpg`}
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.5 }}
              alt=""
            />
            <div style={{ position: "relative", zIndex: 2, textAlign: "center" }}>
              <div style={{
                width: 72, height: 72, borderRadius: "50%",
                background: "#00B5CC", display: "flex", alignItems: "center", justifyContent: "center",
                margin: "0 auto 12px", boxShadow: "0 4px 20px rgba(0,181,204,0.5)",
              }}>
                <PlayCircle size={36} color="#fff" />
              </div>
              <p style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>
                {lang === "ru" ? "Нажмите для просмотра" : "Қарау үшін басыңыз"}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const MODULES_RU = [
  {
    id: 1, title: "Введение в охрану труда",
    lessons: [
      { id: 1, title: "Основные понятия и определения", type: "lecture", done: true, duration: "15 мин" },
      { id: 2, title: "Нормативно-правовая база", type: "lecture", done: true, duration: "20 мин" },
      { id: 3, title: "Промежуточный тест", type: "test", done: false, duration: "10 мин" },
    ],
  },
  {
    id: 2, title: "Требования безопасности",
    lessons: [
      { id: 4, title: "Организация рабочего места", type: "lecture", done: false, duration: "18 мин" },
      { id: 5, title: "Средства индивидуальной защиты", type: "video", done: false, duration: "12 мин" },
    ],
  },
  {
    id: 3, title: "Практические навыки",
    lessons: [
      { id: 6, title: "Оказание первой помощи", type: "video", done: false, duration: "25 мин" },
      { id: 7, title: "Итоговое тестирование", type: "test", done: false, duration: "30 мин" },
    ],
  },
];

const LECTURE_CONTENT_RU = `
<h2 style="font-size:20px;font-weight:700;color:#1A1A1A;margin:0 0 16px 0">Основные понятия и определения</h2>
<p style="margin:0 0 16px 0;color:#374151;line-height:1.8">Охрана труда — система сохранения жизни и здоровья работников в процессе трудовой деятельности, включающая в себя правовые, социально-экономические, организационно-технические, санитарно-гигиенические и иные мероприятия.</p>
<h3 style="font-size:16px;font-weight:600;color:#1A1A1A;margin:0 0 12px 0">Ключевые понятия:</h3>
<ul style="margin:0 0 16px 0;padding-left:20px;color:#374151;line-height:1.8">
<li style="margin-bottom:8px"><strong>Производственная травма</strong> — травма, полученная работником при исполнении трудовых обязанностей.</li>
<li style="margin-bottom:8px"><strong>Профессиональное заболевание</strong> — хроническое или острое заболевание, возникшее в результате воздействия вредных производственных факторов.</li>
<li style="margin-bottom:8px"><strong>Опасный производственный фактор</strong> — фактор, воздействие которого может привести к травме работника.</li>
<li style="margin-bottom:8px"><strong>Вредный производственный фактор</strong> — фактор, воздействие которого может привести к заболеванию работника.</li>
</ul>
<h3 style="font-size:16px;font-weight:600;color:#1A1A1A;margin:0 0 12px 0">Основные принципы охраны труда:</h3>
<p style="margin:0;color:#374151;line-height:1.8">Приоритет жизни и здоровья работника перед результатами производственной деятельности предприятия, государственное управление охраной труда, государственный надзор и контроль за соблюдением законодательства об охране труда.</p>
`;

// Quiz questions matching Figma
const QUIZ_QUESTIONS_RU = [
  {
    id: 1,
    text: "Что является основной целью промышленной безопасности?",
    options: [
      "Предотвращение аварий и защита жизни и здоровья работников",
      "Повышение прибыли предприятия",
      "Увеличение производительности труда",
      "Снижение затрат на оборудование",
    ],
    correct: 0,
  },
  {
    id: 2,
    text: "Кто допускается к работе на опасных производственных объектах?",
    options: [
      "Любой сотрудник по распоряжению руководителя",
      "Только сотрудники со стажем более 5 лет",
      "Лица, прошедшие обучение и инструктаж по безопасности",
      "Только инженерно-технический персонал",
    ],
    correct: 2,
  },
  {
    id: 3,
    text: "Какой документ регулирует требования промышленной безопасности в Казахстане?",
    options: [
      "Трудовой кодекс РК",
      "Закон о промышленной безопасности на опасных производственных объектах",
      "Закон об охране окружающей среды",
      "Гражданский кодекс РК",
    ],
    correct: 1,
  },
  {
    id: 4,
    text: "С какой периодичностью проводится периодическая проверка знаний по безопасности труда?",
    options: [
      "Раз в 6 месяцев",
      "Ежегодно",
      "Раз в 3 года",
      "Раз в 5 лет",
    ],
    correct: 1,
  },
];

export default function UserLecturePage() {
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const modules = MODULES_RU;

  const [activeLesson, setActiveLesson] = useState({ moduleId: 1, lessonId: 1 });
  const [completedIds, setCompletedIds] = useState<number[]>([1, 2]);
  const [expanded, setExpanded] = useState<number[]>([1, 2, 3]);

  // Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const currentModule = modules.find(m => m.id === activeLesson.moduleId)!;
  const currentLesson = currentModule?.lessons.find(l => l.id === activeLesson.lessonId)!;
  const allLessons = modules.flatMap(m => m.lessons.map(l => ({ ...l, moduleId: m.id })));
  const currentIdx = allLessons.findIndex(l => l.id === activeLesson.lessonId);
  const totalDone = completedIds.length;
  const total = allLessons.length;

  const goNext = () => {
    if (!completedIds.includes(activeLesson.lessonId)) {
      setCompletedIds(prev => [...prev, activeLesson.lessonId]);
    }
    if (currentIdx < allLessons.length - 1) {
      const next = allLessons[currentIdx + 1];
      setActiveLesson({ moduleId: next.moduleId, lessonId: next.id });
      setAnswers({});
      setSubmitted(false);
    }
  };

  // Colors
  const BLUE = "#00B5CC";
  const sidebarW = 300;

  return (
    <div style={{
      display: "flex", height: "100vh", background: "#F5F7FA",
      fontFamily: "'Inter', system-ui, sans-serif",
    }}>
      {/* Sidebar */}
      <div style={{
        width: sidebarW, flexShrink: 0, background: "white",
        borderRight: "1px solid #E8ECF0", display: "flex", flexDirection: "column", overflow: "hidden",
      }}>
        <div style={{ padding: "16px", borderBottom: "1px solid #E8ECF0" }}>
          <button
            onClick={() => navigate("/student/courses")}
            style={{
              display: "flex", alignItems: "center", gap: "6px",
              color: "#6B7280", background: "none", border: "none", cursor: "pointer",
              fontSize: "13px", marginBottom: "12px", padding: 0,
            }}
          >
            <ChevronLeft size={15} />
            {t("Назад к курсам", "Курстарға оралу")}
          </button>
          <div style={{ fontSize: "13px", fontWeight: 600, color: "#1A1A1A", lineHeight: 1.4, marginBottom: "10px" }}>
            {t("Эксплуатация оборудования под давлением", "Қысым астындағы жабдықты пайдалану")}
          </div>
          <div style={{ height: 5, background: "#E8ECF0", borderRadius: 3 }}>
            <div style={{ height: "100%", background: BLUE, width: `${(totalDone / total) * 100}%`, borderRadius: 3 }} />
          </div>
          <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "5px" }}>
            {totalDone}/{total} {t("уроков пройдено", "сабақ өтілді")}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: "auto" }}>
          {modules.map(mod => (
            <div key={mod.id}>
              <div
                onClick={() => setExpanded(prev => prev.includes(mod.id) ? prev.filter(id => id !== mod.id) : [...prev, mod.id])}
                style={{ padding: "10px 16px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between" }}
              >
                <div style={{ fontSize: "12px", fontWeight: 600, color: "#374151" }}>
                  {t("Модуль", "Модуль")} {mod.id}. {mod.title}
                </div>
                <ChevronRight size={13} color="#9CA3AF"
                  style={{ transform: expanded.includes(mod.id) ? "rotate(90deg)" : "none", transition: "transform 0.2s", flexShrink: 0 }} />
              </div>
              {expanded.includes(mod.id) && mod.lessons.map(lesson => {
                const isActive = lesson.id === activeLesson.lessonId;
                const isDone = completedIds.includes(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    onClick={() => { setActiveLesson({ moduleId: mod.id, lessonId: lesson.id }); setAnswers({}); setSubmitted(false); }}
                    style={{
                      padding: "8px 16px 8px 28px", cursor: "pointer",
                      display: "flex", alignItems: "center", gap: "10px",
                      background: isActive ? "#EFF9FC" : "transparent",
                      borderLeft: isActive ? `3px solid ${BLUE}` : "3px solid transparent",
                    }}
                  >
                    <div style={{ flexShrink: 0 }}>
                      {isDone ? <CheckCircle size={15} color="#10B981" />
                        : lesson.type === "lecture" ? <BookOpen size={15} color="#9CA3AF" />
                          : lesson.type === "video" ? <PlayCircle size={15} color="#9CA3AF" />
                            : <HelpCircle size={15} color="#9CA3AF" />}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "12px", color: isActive ? BLUE : "#374151", fontWeight: isActive ? 600 : 400, lineHeight: 1.3 }}>
                        {lesson.title}
                      </div>
                      <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: "1px" }}>{lesson.duration}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {/* Top bar — blue progress bar */}
        <div style={{ height: 6, background: `linear-gradient(to right, ${BLUE} ${(totalDone / total) * 100}%, #E8ECF0 0%)` }} />

        {/* Header */}
        <div style={{
          padding: "14px 32px", background: "white", borderBottom: "1px solid #E8ECF0",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div>
            <div style={{ fontSize: "11px", color: "#9CA3AF", marginBottom: "2px" }}>
              {t("Тема:", "Тақырып:")}
            </div>
            <div style={{ fontSize: "17px", fontWeight: 700, color: "#1A1A1A" }}>
              {t("Эксплуатация оборудования под давлением", "Қысым астындағы жабдықты пайдалану")}
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            {currentIdx > 0 && (
              <button
                onClick={() => {
                  const prev = allLessons[currentIdx - 1];
                  setActiveLesson({ moduleId: prev.moduleId, lessonId: prev.id });
                  setAnswers({}); setSubmitted(false);
                }}
                style={{ padding: "8px 16px", background: "white", border: "1px solid #E8ECF0", borderRadius: "8px", cursor: "pointer", fontSize: "13px", display: "flex", alignItems: "center", gap: "5px", color: "#374151" }}
              >
                <ChevronLeft size={14} />{t("Назад", "Артқа")}
              </button>
            )}
            <button
              onClick={goNext}
              style={{
                padding: "8px 20px",
                background: completedIds.includes(activeLesson.lessonId) ? "#10B981" : BLUE,
                color: "white", border: "none", borderRadius: "8px", cursor: "pointer",
                fontSize: "13px", fontWeight: 600, display: "flex", alignItems: "center", gap: "5px",
              }}
            >
              {completedIds.includes(activeLesson.lessonId)
                ? <><CheckCircle size={14} />{t("Пройдено", "Өтілді")}</>
                : currentIdx === allLessons.length - 1
                  ? t("Завершить", "Аяқтау")
                  : <>{t("Далее", "Келесі")}<ChevronRight size={14} /></>}
            </button>
          </div>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "32px 48px" }}>
          {currentLesson?.type === "test" ? (
            <QuizSection
              questions={QUIZ_QUESTIONS_RU}
              answers={answers}
              setAnswers={setAnswers}
              submitted={submitted}
              setSubmitted={setSubmitted}
              onFinish={goNext}
              lang={lang}
            />
          ) : currentLesson?.type === "video" ? (
            <div style={{ maxWidth: 800, margin: "0 auto" }}>
              <VideoPlayer lang={lang} />
              <h2 style={{ fontSize: "20px", fontWeight: 700, marginBottom: "10px", color: "#1A1A1A" }}>{currentLesson.title}</h2>
              <p style={{ color: "#6B7280", lineHeight: 1.7 }}>{t("Видеоматериал по данной теме.", "Осы тақырып бойынша бейнематериал.")}</p>
            </div>
          ) : (
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
              <div style={{ background: "white", borderRadius: "12px", padding: "36px 40px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #E8ECF0" }}>
                <div
                  style={{ fontSize: "15px", lineHeight: 1.8, color: "#374151" }}
                  dangerouslySetInnerHTML={{ __html: LECTURE_CONTENT_RU }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Quiz Component ────────────────────────────────────────────────────────────
interface QuizProps {
  questions: { id: number; text: string; options: string[]; correct: number }[];
  answers: Record<number, number>;
  setAnswers: React.Dispatch<React.SetStateAction<Record<number, number>>>;
  submitted: boolean;
  setSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
  onFinish: () => void;
  lang: string;
}

function QuizSection({ questions, answers, setAnswers, submitted, setSubmitted, onFinish, lang }: QuizProps) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const BLUE = "#00B5CC";

  const score = submitted
    ? questions.filter(q => answers[q.id] === q.correct).length
    : 0;

  const allAnswered = questions.every(q => answers[q.id] !== undefined);

  return (
    <div style={{ maxWidth: 780, margin: "0 auto" }}>
      {/* Instruction box */}
      <div style={{
        background: "white", borderRadius: "10px", padding: "20px 24px",
        border: "1px solid #E8ECF0", marginBottom: "28px",
      }}>
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#1A1A1A", marginBottom: "8px" }}>
          {t("Инструкция", "Нұсқаулық")}
        </div>
        <div style={{ fontSize: "13px", color: "#374151", lineHeight: 1.7 }}>
          {t(
            "Для перехода к следующему модулю пройдите промежуточное тестирование\nВключите камеру и не отвлекайтесь. Идет контроль системой прокторинга.",
            "Келесі модульге өту үшін аралық тестілеуден өтіңіз\nКамераны қосыңыз және алаңдамаңыз. Проктеринг жүйесімен бақылау жүргізілуде."
          ).split("\n").map((line, i) => <div key={i}>{line}</div>)}
        </div>
      </div>

      {/* Questions */}
      {questions.map((q, qi) => {
        const selected = answers[q.id];
        return (
          <div key={q.id} style={{
            background: "white", borderRadius: "10px", padding: "20px 24px",
            border: "1px solid #E8ECF0", marginBottom: "20px",
          }}>
            <div style={{ fontSize: "13px", fontWeight: 600, color: "#374151", marginBottom: "10px" }}>
              {t("Вопрос", "Сұрақ")} {qi + 1}
            </div>
            <div style={{ fontSize: "15px", fontWeight: 500, color: "#1A1A1A", marginBottom: "16px", lineHeight: 1.5 }}>
              {q.text}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {q.options.map((opt, oi) => {
                const isSelected = selected === oi;
                const isCorrect = submitted && oi === q.correct;
                const isWrong = submitted && isSelected && oi !== q.correct;

                let bg = "#F8FAFC";
                let border = "1.5px solid #E8ECF0";
                let color = "#374151";
                let labelBg = "transparent";
                let labelColor = "transparent";
                let labelText = "";

                if (isCorrect) {
                  bg = "#F0FDF4"; border = "1.5px solid #10B981"; color = "#065F46";
                  labelBg = "#10B981"; labelColor = "white"; labelText = t("Правильный ответ", "Дұрыс жауап");
                } else if (isWrong) {
                  bg = "#FEF2F2"; border = "1.5px solid #EF4444"; color = "#991B1B";
                  labelBg = "#EF4444"; labelColor = "white"; labelText = t("Не правильный ответ", "Қате жауап");
                } else if (isSelected) {
                  bg = "#EFF9FC"; border = `1.5px solid ${BLUE}`; color = "#1A1A1A";
                }

                return (
                  <div
                    key={oi}
                    onClick={() => !submitted && setAnswers(prev => ({ ...prev, [q.id]: oi }))}
                    style={{
                      background: bg, border, borderRadius: "8px",
                      padding: "12px 14px", cursor: submitted ? "default" : "pointer",
                      position: "relative", transition: "all 0.15s",
                    }}
                  >
                    {submitted && (isCorrect || isWrong) && (
                      <div style={{
                        position: "absolute", top: -1, right: -1,
                        background: labelBg, color: labelColor,
                        fontSize: "10px", fontWeight: 600,
                        padding: "3px 8px", borderRadius: "0 7px 0 7px",
                      }}>
                        {labelText}
                      </div>
                    )}
                    <div style={{ fontSize: "13px", color, lineHeight: 1.4 }}>
                      {oi + 1}. {opt}
                    </div>
                    {/* Student count bar */}
                    {submitted && (
                      <div style={{ marginTop: "8px" }}>
                        <div style={{ height: 4, background: isCorrect ? "#10B981" : isWrong ? "#EF4444" : "#E5E7EB", borderRadius: 2, opacity: 0.4 }} />
                        <div style={{ fontSize: "10px", color: "#9CA3AF", marginTop: "3px" }}>
                          {isSelected ? t("Вы выбрали", "Сіз таңдадыңыз") : t("Не выбрано", "Таңдалмаған")}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Submit / Result */}
      {!submitted ? (
        <button
          onClick={() => setSubmitted(true)}
          disabled={!allAnswered}
          style={{
            padding: "12px 32px", background: allAnswered ? BLUE : "#E5E7EB",
            color: allAnswered ? "white" : "#9CA3AF",
            border: "none", borderRadius: "8px", cursor: allAnswered ? "pointer" : "not-allowed",
            fontSize: "15px", fontWeight: 600, marginBottom: "32px",
          }}
        >
          {t("Отправить ответы", "Жауаптарды жіберу")}
        </button>
      ) : (
        <div style={{
          background: "white", borderRadius: "10px", padding: "24px",
          border: "1px solid #E8ECF0", marginBottom: "32px", textAlign: "center",
        }}>
          <div style={{ fontSize: "28px", fontWeight: 700, color: score >= 3 ? "#10B981" : "#EF4444", marginBottom: "8px" }}>
            {score}/{questions.length}
          </div>
          <div style={{ fontSize: "15px", color: "#374151", marginBottom: "20px" }}>
            {score >= 3
              ? t("Тест пройден успешно!", "Тест сәтті өтілді!")
              : t("Попробуйте ещё раз", "Қайтадан көріңіз")}
          </div>
          <button
            onClick={onFinish}
            style={{
              padding: "10px 28px", background: score >= 3 ? "#10B981" : BLUE,
              color: "white", border: "none", borderRadius: "8px",
              fontSize: "14px", fontWeight: 600, cursor: "pointer",
            }}
          >
            {score >= 3 ? t("Продолжить", "Жалғастыру") : t("Следующий урок", "Келесі сабақ")}
          </button>
        </div>
      )}
    </div>
  );
}

 
