import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "../../lib/store";
import { BookOpen, Clock, CheckSquare, Brain, SlidersHorizontal, ArrowLeft, Play } from "lucide-react";

type TabId = "published" | "review" | "rejected" | "tests" | "ai";

const COURSE_IMAGE = "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=200&fit=crop";

const COURSES_DATA = [
  { id: 1, titleRu: "Эксплуатация оборудования под давлением", titleKz: "Қысыммен жабдықты пайдалану", modules: 5, duration: "2ч 30м", image: COURSE_IMAGE, format: "online" as const },
  { id: 2, titleRu: "Охрана труда и промышленная безопасность", titleKz: "Еңбекті қорғау және өнеркәсіптік қауіпсіздік", modules: 8, duration: "4ч 00м", image: COURSE_IMAGE, format: "offline" as const },
  { id: 3, titleRu: "Пожарно-технический минимум", titleKz: "Өрт-техникалық минимум", modules: 4, duration: "1ч 45м", image: COURSE_IMAGE, format: "offline" as const },
  { id: 4, titleRu: "Электробезопасность для персонала", titleKz: "Персонал үшін электр қауіпсіздігі", modules: 6, duration: "3ч 00м", image: COURSE_IMAGE, format: "online" as const },
  { id: 5, titleRu: "Безопасная эксплуатация подъемных сооружений", titleKz: "Көтергіш құрылыстарды қауіпсіз пайдалану", modules: 7, duration: "3ч 30м", image: COURSE_IMAGE, format: "offline" as const },
  { id: 6, titleRu: "Основы гражданской защиты", titleKz: "Азаматтық қорғаудың негіздері", modules: 5, duration: "2ч 00м", image: COURSE_IMAGE, format: "online" as const },
  { id: 7, titleRu: "Промышленная безопасность в нефтегазовой отрасли", titleKz: "Мұнай-газ саласындағы өнеркәсіптік қауіпсіздік", modules: 9, duration: "5ч 00м", image: COURSE_IMAGE, format: "offline" as const },
  { id: 8, titleRu: "Расследование аварий и инцидентов", titleKz: "Апаттар мен оқиғаларды тергеу", modules: 6, duration: "2ч 45м", image: COURSE_IMAGE, format: "online" as const },
  { id: 9, titleRu: "Экологическая безопасность на производстве", titleKz: "Өндірістегі экологиялық қауіпсіздік", modules: 4, duration: "1ч 30м", image: COURSE_IMAGE, format: "offline" as const },
];

const FILTER_DIRECTIONS = [
  { k: "БиОТ", v: 15 }, { k: "ПТМ", v: 18 }, { k: "ПБ", v: 7 }, { k: "ЭБ", v: 9 }
];

const TEST_COURSES_RU = [
  "Введение в охрану труда и промышленную безопасность",
  "Организация системы промышленной безопасности",
  "Ответственность должностных лиц",
  "Расследование аварий и инцидентов",
];
const TEST_COURSES_KZ = [
  "Еңбек қорғауға кіріспе",
  "Өнеркәсіптік қауіпсіздік жүйесін ұйымдастыру",
  "Лауазымды тұлғалардың жауапкершілігі",
  "Апаттар мен оқиғаларды тергеу",
];

interface Question { text: string; answers: string[]; correct: number; }

const MODULES_DATA = [
  { num: 1, titleRu: "Введение", titleKz: "Кіріспе", done: true, mins: 10 },
  { num: 2, titleRu: "Безопасная эксплуатация без нарушений", titleKz: "Бұзушылықсыз қауіпсіз пайдалану", done: false, mins: 10 },
  { num: 3, titleRu: "Контроль состояния оборудования", titleKz: "Жабдық күйін бақылау", done: false, mins: 10 },
  { num: 4, titleRu: "Предотвращение аварийных ситуаций", titleKz: "Авариялық жағдайларды болдырмау", done: false, mins: 30 },
  { num: 5, titleRu: "Снижение рисков и простоев", titleKz: "Тәуекелдер мен тоқтаулар", done: false, mins: 30 },
  { num: 6, titleRu: "Тест", titleKz: "Тест", done: false, mins: 15 },
];

function CourseDetailPage({ course, lang, onBack }: { course: typeof COURSES_DATA[0]; lang: string; onBack: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [activeModule, setActiveModule] = useState(0);
  const [active, setActive] = useState(true);

  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {/* Back */}
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#6B7280", marginBottom: 20 }}>
        <ArrowLeft size={14} /> {t("Назад", "Артқа")}
      </button>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 24, alignItems: "start" }}>
        {/* Left */}
        <div>
          {/* Video */}
          <div style={{ background: "#1A1A1A", borderRadius: 12, overflow: "hidden", marginBottom: 20, position: "relative" }}>
            <img src={course.image} alt="" style={{ width: "100%", height: 280, objectFit: "cover", opacity: 0.7 }} />
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <button style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.9)", border: "none", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Play size={22} color="#1A1A1A" fill="#1A1A1A" />
              </button>
            </div>
            {/* Progress bar */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "rgba(0,0,0,0.4)", padding: "8px 16px", display: "flex", alignItems: "center", gap: 12 }}>
              <Play size={16} color="white" />
              <div style={{ flex: 1, height: 4, background: "rgba(255,255,255,0.3)", borderRadius: 2 }}>
                <div style={{ width: "20%", height: "100%", background: "white", borderRadius: 2 }} />
              </div>
              <span style={{ color: "white", fontSize: 12 }}>00:00/10:00</span>
            </div>
          </div>

          {/* Title & meta */}
          <h1 style={{ fontSize: 22, fontWeight: 700, color: "#1A1A1A", margin: "0 0 8px 0" }}>
            {t(course.titleRu, course.titleKz)}
          </h1>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: "#00B5CC", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 10, fontWeight: 700 }}>АМ</div>
            <span style={{ fontSize: 13, color: "#6B7280" }}>Алик Муратов</span>
          </div>
          <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}><BookOpen size={13} /> {course.modules} {t("Модулей", "Модульдер")}</span>
            <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}><Clock size={13} /> {course.duration}</span>
          </div>

          {/* Description */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", margin: "0 0 10px 0" }}>{t("Описание", "Сипаттама")}</h2>
            <p style={{ fontSize: 13, color: "#4B5563", lineHeight: 1.7, margin: 0 }}>
              {t(
                `Курс «${course.titleRu}» направлен на формирование знаний и практических навыков безопасной работы. Участники изучат требования нормативных документов, правила эксплуатации, технического обслуживания и контроля состояния оборудования. Особое внимание уделяется предотвращению аварий, снижению рисков и соблюдению требований промышленной безопасности.`,
                `«${course.titleKz}» курсы қауіпсіз жұмыс істеу бойынша білім мен практикалық дағдыларды қалыптастыруға бағытталған.`
              )}
            </p>
          </div>

          {/* Topics */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: 16 }}>
            <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", margin: "0 0 12px 0" }}>{t("Темы курса", "Курс тақырыптары")}</h2>
            {[
              t("Безопасная эксплуатация без нарушений", "Бұзушылықсыз қауіпсіз пайдалану"),
              t("Контроль состояния оборудования", "Жабдық күйін бақылау"),
              t("Предотвращение аварийных ситуаций", "Авариялық жағдайларды болдырмау"),
              t("Снижение рисков и простоев", "Тәуекелдер мен тоқтауларды азайту"),
            ].map((topic, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < 3 ? "1px solid #F3F4F6" : "none" }}>
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <span style={{ color: "white", fontSize: 11 }}>✓</span>
                </div>
                <span style={{ fontSize: 13, color: "#1A1A1A" }}>{topic}</span>
              </div>
            ))}
          </div>

          {/* Similar courses */}
          <h2 style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", margin: "0 0 12px 0" }}>{t("Похожие курсы", "Ұқсас курстар")}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {COURSES_DATA.slice(0, 3).map(c => (
              <div key={c.id} style={{ background: "white", borderRadius: 10, overflow: "hidden", border: "1px solid #E5E7EB", cursor: "pointer" }}>
                <img src={c.image} alt="" style={{ width: "100%", height: 100, objectFit: "cover" }} onError={e => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x100/E5E7EB/6B7280?text=Course"; }} />
                <div style={{ padding: "10px 12px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#1A1A1A", marginBottom: 6, lineHeight: 1.4 }}>{t(c.titleRu, c.titleKz)}</div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <span style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 3 }}><BookOpen size={11} />{c.modules} {t("Модулей", "Модульдер")}</span>
                    <span style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 3 }}><Clock size={11} />{c.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div style={{ position: "sticky", top: 24 }}>
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: 16 }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A", marginBottom: 4 }}>{t(course.titleRu, course.titleKz)}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
              <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#00B5CC", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 9, fontWeight: 700 }}>АМ</div>
              <span style={{ fontSize: 12, color: "#6B7280" }}>Алик Муратов</span>
            </div>
            {/* Progress */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <span style={{ fontSize: 12, color: "#00B5CC", fontWeight: 600 }}>1/5 {t("Модуль", "Модуль")}</span>
              <span style={{ fontSize: 12, color: "#6B7280" }}>20%</span>
            </div>
            <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, marginBottom: 12 }}>
              <div style={{ width: "20%", height: "100%", background: "#00B5CC", borderRadius: 3 }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <span style={{ fontSize: 12, color: "#6B7280" }}>{course.modules} {t("Модулей", "Модульдер")}</span>
              <span style={{ fontSize: 12, color: "#6B7280" }}>1/5 Done</span>
            </div>

            {/* Module list */}
            {MODULES_DATA.map((m, i) => (
              <div key={i} onClick={() => setActiveModule(i)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 8, cursor: "pointer", marginBottom: 2, background: activeModule === i ? "#E8F9FC" : "transparent" }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: m.done ? "#10B981" : "#E5E7EB", color: m.done ? "white" : "#6B7280", fontSize: 11, fontWeight: 700 }}>
                  {m.done ? "✓" : m.num}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 12, color: "#1A1A1A", lineHeight: 1.3 }}>{t(m.titleRu, m.titleKz)}</div>
                </div>
                <span style={{ fontSize: 11, color: "#9CA3AF", flexShrink: 0 }}>{m.mins}:00</span>
              </div>
            ))}

            {/* Toggle */}
            <div style={{ marginTop: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, color: "#1A1A1A" }}>{t("Деактивировать курс", "Курсты өшіру")}</span>
              <button
                onClick={() => setActive(v => !v)}
                style={{ width: 44, height: 24, borderRadius: 12, border: "none", cursor: "pointer", background: active ? "#00B5CC" : "#E5E7EB", position: "relative", transition: "background 0.2s", padding: 0 }}
              >
                <div style={{ width: 18, height: 18, borderRadius: "50%", background: "white", position: "absolute", top: 3, left: active ? 23 : 3, transition: "left 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CoursesPage() {
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<TabId>("published");
  const [selectedCourse, setSelectedCourse] = useState("");
  const [questions, setQuestions] = useState<Question[]>([{ text: "", answers: ["", "", "", ""], correct: 0 }]);
  const [aiCourse, setAiCourse] = useState("");
  const [aiGroup, setAiGroup] = useState("");
  const [aiPeriod, setAiPeriod] = useState("");
  const [aiStatus, setAiStatus] = useState("");
  const [aiGenerated, setAiGenerated] = useState(false);
  const [checkedCourses, setCheckedCourses] = useState<Set<number>>(new Set());
  const [openCourse, setOpenCourse] = useState<typeof COURSES_DATA[0] | null>(null);
  const [formatFilter, setFormatFilter] = useState<"all" | "online" | "offline">("all");

  const TABS: { id: TabId; labelRu: string; labelKz: string; icon: any }[] = [
    { id: "published", labelRu: "Опубликованные", labelKz: "Жарияланған", icon: BookOpen },
    { id: "review", labelRu: "На согласовании", labelKz: "Келісімде", icon: Clock },
    { id: "rejected", labelRu: "Отклонённые", labelKz: "Қабылданбаған", icon: null },
    { id: "tests", labelRu: "Составить тесты", labelKz: "Тест жасау", icon: CheckSquare },
    { id: "ai", labelRu: "AI-анализ", labelKz: "AI-талдау", icon: Brain },
  ];

  const btn: React.CSSProperties = { display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: "8px", border: "1px solid #E5E7EB", cursor: "pointer", fontSize: "13px", fontWeight: 500, color: "#1A1A1A", background: "white" };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const sel: React.CSSProperties = { padding: "10px 14px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 14, color: "#1A1A1A", outline: "none", background: "white", width: "100%" };
  const inp: React.CSSProperties = { ...sel };

  const addQuestion = () => setQuestions(q => [...q, { text: "", answers: ["", "", "", ""], correct: 0 }]);

  const toggleCourse = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(checkedCourses);
    s.has(id) ? s.delete(id) : s.add(id);
    setCheckedCourses(s);
  };

  if (openCourse) {
    return <CourseDetailPage course={openCourse} lang={lang} onBack={() => setOpenCourse(null)} />;
  }

  return (
    <div style={{ padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
          {lang === 'ru' ? 'Курсы' : 'Курстар'}
        </h1>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, flexWrap: "wrap" }}>
        {TABS.map(t => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: "flex", alignItems: "center", gap: 6,
              padding: "9px 18px", borderRadius: "8px", border: active ? "none" : "1px solid #E5E7EB",
              cursor: "pointer", fontSize: "13px", fontWeight: 500,
              background: active ? "#00B5CC" : "white", color: active ? "white" : "#1A1A1A",
            }}>
              {Icon && <Icon size={14} />}
              {lang === 'ru' ? t.labelRu : t.labelKz}
            </button>
          );
        })}
      </div>

      {/* Course grid tabs */}
      {(tab === "published" || tab === "review" || tab === "rejected") && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 24 }}>
          {/* Grid */}
          <div>
            {/* Format filter chips */}
            <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
              {(["all", "online", "offline"] as const).map(fmt => {
                const labels: Record<string, string> = { all: lang === 'ru' ? "Все форматы" : "Барлық форматтар", online: "Онлайн", offline: lang === 'ru' ? "Офлайн" : "Офлайн" };
                const active = formatFilter === fmt;
                return (
                  <button key={fmt} onClick={() => setFormatFilter(fmt)} style={{
                    padding: "6px 16px", borderRadius: "20px", fontSize: "13px", fontWeight: 500,
                    cursor: "pointer", border: "none",
                    background: active ? "#1A1A1A" : "white",
                    color: active ? "white" : "#374151",
                    boxShadow: active ? "none" : "0 1px 3px rgba(0,0,0,0.08)",
                  }}>{labels[fmt]}</button>
                );
              })}
            </div>
            <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
              <button style={primaryBtn} onClick={() => navigate('/instructor/course/new')}>{lang === 'ru' ? 'Создать курс' : 'Курс жасау'}</button>
              <button
                style={{ ...btn, opacity: checkedCourses.size === 1 ? 1 : 0.5, cursor: checkedCourses.size === 1 ? "pointer" : "not-allowed" }}
              >{lang === 'ru' ? 'Редактировать' : 'Өңдеу'}</button>
              <button
                style={{ ...btn, color: "#EF4444", opacity: checkedCourses.size > 0 ? 1 : 0.5, cursor: checkedCourses.size > 0 ? "pointer" : "not-allowed" }}
              >{lang === 'ru' ? 'Удалить' : 'Жою'}</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
              {COURSES_DATA.filter(c => formatFilter === "all" || c.format === formatFilter).map(c => {
                const isChecked = checkedCourses.has(c.id);
                return (
                  <div key={c.id}
                    onClick={() => setOpenCourse(c)}
                    style={{ background: "white", borderRadius: 12, overflow: "hidden", boxShadow: isChecked ? "0 0 0 2px #00B5CC" : "0 1px 4px rgba(0,0,0,0.06)", border: isChecked ? "2px solid #00B5CC" : "1px solid #E5E7EB", cursor: "pointer", transition: "box-shadow 0.15s", position: "relative" }}
                    onMouseEnter={e => { if (!isChecked) (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.12)"; }}
                    onMouseLeave={e => { if (!isChecked) (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)"; }}
                  >
                    {/* Checkbox */}
                    <div style={{ position: "absolute", top: 8, left: 8, zIndex: 2 }} onClick={e => toggleCourse(c.id, e)}>
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        style={{ cursor: "pointer", width: 16, height: 16, accentColor: "#00B5CC" }}
                      />
                    </div>
                    <img src={c.image} alt={lang === 'ru' ? c.titleRu : c.titleKz}
                      style={{ width: "100%", height: 140, objectFit: "cover" }}
                      onError={e => { (e.target as HTMLImageElement).src = "https://via.placeholder.com/400x140/E5E7EB/6B7280?text=Course"; }} />
                    <div style={{ padding: "12px 14px" }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A", marginBottom: 8, lineHeight: 1.4 }}>
                        {lang === 'ru' ? c.titleRu : c.titleKz}
                      </div>
                      <div style={{ display: "flex", gap: 12, marginBottom: c.format === "offline" ? 10 : 0 }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#6B7280" }}>
                          <BookOpen size={12} /> {c.modules} {lang === 'ru' ? 'Модулей' : 'Модульдер'}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 11, color: "#6B7280" }}>
                          <Clock size={12} /> {c.duration}
                        </span>
                      </div>
                      {c.format === "offline" && (
                        <button
                          onClick={e => { e.stopPropagation(); navigate('/instructor/gradebook'); }}
                          style={{ width: "100%", padding: "7px 0", background: "#00B5CC", border: "none", borderRadius: 6, color: "white", fontSize: 12, fontWeight: 600, cursor: "pointer" }}
                        >{lang === 'ru' ? 'Журнал' : 'Журнал'}</button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Filter panel */}
          <div>
            <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>
                <SlidersHorizontal size={16} color="#00B5CC" />
                {lang === 'ru' ? 'Фильтры' : 'Сүзгілер'}
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 10 }}>
                {lang === 'ru' ? 'Направление' : 'Бағыт'}
              </div>
              {FILTER_DIRECTIONS.map(f => (
                <div key={f.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid #F3F4F6" }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
                    <input type="checkbox" style={{ cursor: "pointer" }} />
                    <span style={{ fontSize: 13, color: "#1A1A1A" }}>{f.k}</span>
                  </label>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>{f.v}</span>
                </div>
              ))}
              <div style={{ marginTop: 16, fontSize: 12, fontWeight: 600, color: "#6B7280", marginBottom: 10 }}>
                {lang === 'ru' ? 'Формат' : 'Формат'}
              </div>
              {[{ k: "Онлайн", v: "Онлайн" }, { k: "Офлайн", v: "Офлайн" }, { k: "Вебинар", v: "Вебинар" }].map(f => (
                <label key={f.k} style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 0", cursor: "pointer" }}>
                  <input type="checkbox" style={{ cursor: "pointer" }} />
                  <span style={{ fontSize: 13, color: "#1A1A1A" }}>{f.k}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Test builder tab */}
      {tab === "tests" && (
        <div style={{ display: "grid", gridTemplateColumns: "320px 1fr", gap: 24 }}>
          {/* Sidebar */}
          <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", height: "fit-content" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A", marginBottom: 16 }}>
              {lang === 'ru' ? 'Выберите курс' : 'Курсты таңдаңыз'}
            </div>
            {(lang === 'ru' ? TEST_COURSES_RU : TEST_COURSES_KZ).map((c, i) => (
              <div key={i} onClick={() => setSelectedCourse(c)}
                style={{ padding: "10px 12px", borderRadius: 8, cursor: "pointer", fontSize: 13, marginBottom: 4, lineHeight: 1.4,
                  background: selectedCourse === c ? "#E8F9FC" : "transparent",
                  color: selectedCourse === c ? "#00B5CC" : "#1A1A1A",
                  fontWeight: selectedCourse === c ? 600 : 400,
                  border: selectedCourse === c ? "1px solid #00B5CC" : "1px solid transparent",
                }}>
                {c}
              </div>
            ))}
          </div>

          {/* Questions */}
          <div>
            {questions.map((q, qi) => (
              <div key={qi} style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: 16 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#6B7280", marginBottom: 10 }}>
                  {lang === 'ru' ? `Вопрос ${qi + 1}` : `Сұрақ ${qi + 1}`}
                </div>
                <input
                  value={q.text}
                  onChange={e => setQuestions(qs => qs.map((x, ii) => ii === qi ? { ...x, text: e.target.value } : x))}
                  placeholder={lang === 'ru' ? 'Введите текст вопроса...' : 'Сұрақ мәтінін енгізіңіз...'}
                  style={{ ...inp, marginBottom: 14 }}
                />
                <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 8, fontWeight: 600 }}>
                  {lang === 'ru' ? 'Варианты ответов' : 'Жауап нұсқалары'}
                </div>
                {q.answers.map((a, ai) => (
                  <div key={ai} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <input type="radio" name={`q${qi}`} checked={q.correct === ai}
                      onChange={() => setQuestions(qs => qs.map((x, ii) => ii === qi ? { ...x, correct: ai } : x))}
                      style={{ cursor: "pointer" }} />
                    <input
                      value={a}
                      onChange={e => setQuestions(qs => qs.map((x, ii) => ii === qi ? { ...x, answers: x.answers.map((aa, aii) => aii === ai ? e.target.value : aa) } : x))}
                      placeholder={`${lang === 'ru' ? 'Вариант' : 'Нұсқа'} ${String.fromCharCode(65 + ai)}`}
                      style={{ ...inp, flex: 1 }}
                    />
                    {q.correct === ai && <span style={{ fontSize: 11, color: "#10B981", fontWeight: 600 }}>✓</span>}
                  </div>
                ))}
              </div>
            ))}
            <div style={{ display: "flex", gap: 10 }}>
              <button style={btn} onClick={addQuestion}>
                {lang === 'ru' ? 'Добавить вопрос' : 'Сұрақ қосу'}
              </button>
              <button style={primaryBtn}>
                {lang === 'ru' ? 'Сохранить тест' : 'Тестті сақтау'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI Analysis tab */}
      {tab === "ai" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          <div style={{ background: "white", borderRadius: 12, padding: 28, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <Brain size={22} color="#00B5CC" />
              <span style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>
                {lang === 'ru' ? 'AI-анализ обучения' : 'Оқытудың AI-талдауы'}
              </span>
            </div>
            <p style={{ fontSize: 13, color: "#6B7280", lineHeight: 1.6, marginBottom: 24, margin: "0 0 24px" }}>
              {lang === 'ru'
                ? 'Система анализирует прогресс слушателей, выявляет слабые места и предлагает персонализированные рекомендации на основе данных.'
                : 'Жүйе тыңдаушылардың ілгерілеуін талдайды, әлсіз жерлерді анықтайды және деректер негізінде жекелендірілген ұсыныстар ұсынады.'}
            </p>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#6B7280", marginBottom: 6, display: "block", fontWeight: 600 }}>
                {lang === 'ru' ? 'Выберите курс' : 'Курсты таңдаңыз'}
              </label>
              <select value={aiCourse} onChange={e => setAiCourse(e.target.value)} style={sel}>
                <option value="">{lang === 'ru' ? '— Выберите —' : '— Таңдаңыз —'}</option>
                {(lang === 'ru' ? TEST_COURSES_RU : TEST_COURSES_KZ).map((c, i) => <option key={i} value={c}>{c}</option>)}
              </select>
            </div>
            <div style={{ marginBottom: 14 }}>
              <label style={{ fontSize: 12, color: "#6B7280", marginBottom: 6, display: "block", fontWeight: 600 }}>
                {lang === 'ru' ? 'Группа/Предприятие' : 'Топ/Кәсіпорын'}
              </label>
              <select value={aiGroup} onChange={e => setAiGroup(e.target.value)} style={sel}>
                <option value="">{lang === 'ru' ? '— Все группы —' : '— Барлық топтар —'}</option>
                <option>{lang === 'ru' ? 'ТОО "КТЖ Экспресс"' : '«ҚТЖ Экспресс» ЖШС'}</option>
                <option>{lang === 'ru' ? 'Алматинский филиал' : 'Алматы филиалы'}</option>
                <option>{lang === 'ru' ? 'Астанинский филиал' : 'Астана филиалы'}</option>
              </select>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
              <div>
                <label style={{ fontSize: 12, color: "#6B7280", marginBottom: 6, display: "block", fontWeight: 600 }}>
                  {lang === 'ru' ? 'Период' : 'Кезең'}
                </label>
                <select value={aiPeriod} onChange={e => setAiPeriod(e.target.value)} style={sel}>
                  <option value="">{lang === 'ru' ? '— Период —' : '— Кезең —'}</option>
                  <option>{lang === 'ru' ? 'Последний месяц' : 'Соңғы ай'}</option>
                  <option>{lang === 'ru' ? 'Квартал' : 'Тоқсан'}</option>
                  <option>{lang === 'ru' ? 'Год' : 'Жыл'}</option>
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12, color: "#6B7280", marginBottom: 6, display: "block", fontWeight: 600 }}>
                  {lang === 'ru' ? 'Статус' : 'Мәртебе'}
                </label>
                <select value={aiStatus} onChange={e => setAiStatus(e.target.value)} style={sel}>
                  <option value="">{lang === 'ru' ? '— Все —' : '— Барлығы —'}</option>
                  <option>{lang === 'ru' ? 'В процессе' : 'Үдерісте'}</option>
                  <option>{lang === 'ru' ? 'Завершён' : 'Аяқталды'}</option>
                  <option>{lang === 'ru' ? 'Не начат' : 'Басталмаған'}</option>
                </select>
              </div>
            </div>
            <button style={{ ...primaryBtn, width: "100%", justifyContent: "center", padding: "12px" }}
              onClick={() => setAiGenerated(true)}>
              <Brain size={16} />{lang === 'ru' ? 'Сформировать анализ' : 'Талдау қалыптастыру'}
            </button>
          </div>

          {/* AI Results */}
          {aiGenerated && (
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { titleRu: "Общий прогресс", titleKz: "Жалпы ілгерілеу", pct: 68, color: "#00B5CC" },
                { titleRu: "Успеваемость", titleKz: "Үлгерім", pct: 84, color: "#10B981" },
                { titleRu: "Риск отсева", titleKz: "Оқудан шығу тәуекелі", pct: 15, color: "#EF4444" },
              ].map((item, i) => (
                <div key={i} style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{lang === 'ru' ? item.titleRu : item.titleKz}</span>
                    <span style={{ fontSize: 20, fontWeight: 700, color: item.color }}>{item.pct}%</span>
                  </div>
                  <div style={{ height: 8, background: "#E5E7EB", borderRadius: 4, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${item.pct}%`, background: item.color, borderRadius: 4, transition: "width 0.5s" }} />
                  </div>
                </div>
              ))}
              <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A", marginBottom: 12 }}>
                  {lang === 'ru' ? 'Рекомендации AI' : 'AI ұсыныстары'}
                </div>
                {[
                  { ru: "Увеличить количество интерактивных модулей в темах по электробезопасности", kz: "Электр қауіпсіздігі тақырыптарындағы интерактивті модульдер санын арттыру" },
                  { ru: "Рекомендуется повторное прохождение разделов 3 и 4 для 15% слушателей", kz: "15% тыңдаушыларға 3 және 4 бөлімдерді қайта өтуді ұсыну" },
                  { ru: "Провести дополнительный вебинар по практическим навыкам", kz: "Практикалық дағдылар бойынша қосымша вебинар өткізу" },
                ].map((r, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < 2 ? "1px solid #F3F4F6" : "none" }}>
                    <span style={{ color: "#00B5CC", fontWeight: 700, flexShrink: 0 }}>→</span>
                    <span style={{ fontSize: 13, color: "#1A1A1A", lineHeight: 1.5 }}>{lang === 'ru' ? r.ru : r.kz}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {!aiGenerated && (
            <div style={{ background: "white", borderRadius: 12, padding: 40, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#9CA3AF" }}>
              <Brain size={48} color="#E5E7EB" style={{ marginBottom: 16 }} />
              <div style={{ fontSize: 14, textAlign: "center" }}>
                {lang === 'ru' ? 'Настройте параметры и нажмите "Сформировать анализ"' : 'Параметрлерді теңшеп, «Талдау қалыптастыру» батырмасын басыңыз'}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
