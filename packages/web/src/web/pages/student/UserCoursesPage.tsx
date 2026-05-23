import { useState } from "react";
import { useStore } from "../../lib/store";
import { useLocation } from "wouter";
import { Search, Clock, BookOpen, Play, CheckCircle, BarChart2 } from "lucide-react";

const COURSES_RU = [
  { id: 1, title: "Эксплуатация оборудования под давлением", modules: 5, duration: "2h 30m", progress: 75, image: "", status: "in_progress" },
  { id: 2, title: "Введение в охрану труда и промышленную безопасность", modules: 4, duration: "1h 45m", progress: 100, image: "", status: "completed" },
  { id: 3, title: "Общие требования безопасности на производстве", modules: 6, duration: "3h 00m", progress: 30, image: "", status: "in_progress" },
  { id: 4, title: "Ответственность должностных лиц за нарушение требований ОТ", modules: 3, duration: "1h 20m", progress: 0, image: "", status: "planned" },
  { id: 5, title: "Расследование аварий и инцидентов", modules: 5, duration: "2h 10m", progress: 0, image: "", status: "planned" },
  { id: 6, title: "Безопасная эксплуатация подъёмных сооружений", modules: 7, duration: "3h 30m", progress: 60, image: "", status: "in_progress" },
];
const COURSES_KZ = [
  { id: 1, title: "Қысым астындағы жабдықты пайдалану", modules: 5, duration: "2h 30m", progress: 75, image: "", status: "in_progress" },
  { id: 2, title: "Еңбекті қорғауға кіріспе", modules: 4, duration: "1h 45m", progress: 100, image: "", status: "completed" },
  { id: 3, title: "Өндірістегі жалпы қауіпсіздік талаптары", modules: 6, duration: "3h 00m", progress: 30, image: "", status: "in_progress" },
  { id: 4, title: "Лауазымды тұлғалардың ЕҚ талаптарын бұзғаны үшін жауапкершілігі", modules: 3, duration: "1h 20m", progress: 0, image: "", status: "planned" },
  { id: 5, title: "Авариялар мен оқиғаларды тергеу", modules: 5, duration: "2h 10m", progress: 0, image: "", status: "planned" },
  { id: 6, title: "Көтергіш құрылыстарды қауіпсіз пайдалану", modules: 7, duration: "3h 30m", progress: 60, image: "", status: "in_progress" },
];

const STATUS_CONFIG: Record<string, { label_ru: string; label_kz: string; bg: string; color: string }> = {
  in_progress: { label_ru: "В процессе", label_kz: "Үдерісте", bg: "#EFF6FF", color: "#3B82F6" },
  completed: { label_ru: "Завершён", label_kz: "Аяқталған", bg: "#EEF9F5", color: "#10B981" },
  planned: { label_ru: "Запланирован", label_kz: "Жоспарланған", bg: "#F9FAFB", color: "#9CA3AF" },
};

const TABS_RU = ["Все", "В процессе", "Завершённые", "Запланированные"];
const TABS_KZ = ["Барлығы", "Үдерісте", "Аяқталған", "Жоспарланған"];
const TAB_FILTERS = ["all", "in_progress", "completed", "planned"];

export default function UserCoursesPage() {
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const courses = lang === "ru" ? COURSES_RU : COURSES_KZ;
  const tabs = lang === "ru" ? TABS_RU : TABS_KZ;

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState(0);

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchTab = activeTab === 0 || c.status === TAB_FILTERS[activeTab];
    return matchSearch && matchTab;
  });

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" },
    topBar: { display: "flex", gap: "12px", marginBottom: "24px", alignItems: "center" },
    tabRow: { display: "flex", gap: "8px", marginBottom: "24px" },
    tab: {
      padding: "9px 20px", borderRadius: "8px", border: "1px solid #E5E7EB",
      cursor: "pointer", fontSize: "14px", fontWeight: 500, background: "white", color: "#6B7280",
    },
    tabActive: {
      padding: "9px 20px", borderRadius: "8px", border: "1px solid #00B5CC",
      cursor: "pointer", fontSize: "14px", fontWeight: 500, background: "#00B5CC", color: "white",
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" },
    card: {
      background: "white", borderRadius: "12px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden",
      cursor: "pointer", transition: "box-shadow 0.2s",
    },
    imgBox: {
      height: "160px", background: "linear-gradient(135deg, #1c4060 0%, #2a7f9e 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
    },
    cardBody: { padding: "16px" },
    title: { fontSize: "14px", fontWeight: 600, color: "#1A1A1A", lineHeight: 1.4, marginBottom: "10px" },
    meta: { display: "flex", gap: "14px", alignItems: "center", marginBottom: "12px" },
    metaItem: { display: "flex", gap: "5px", alignItems: "center", fontSize: "12px", color: "#6B7280" },
    progressBar: {
      height: "4px", background: "#E5E7EB", borderRadius: "2px", marginBottom: "8px",
    },
    progressFill: (pct: number): React.CSSProperties => ({
      height: "100%", borderRadius: "2px",
      width: `${pct}%`,
      background: pct === 100 ? "#10B981" : "#00B5CC",
    }),
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600 },
    startBtn: {
      width: "100%", padding: "10px", background: "#00B5CC", color: "white",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px",
      fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
      marginTop: "12px",
    },
    startBtnGray: {
      width: "100%", padding: "10px", background: "#F3F4F6", color: "#6B7280",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px",
      fontWeight: 500, marginTop: "12px",
    },
  };

  return (
    <div style={s.page}>
      {/* Search */}
      <div style={s.topBar}>
        <div style={{ position: "relative", flex: 1, maxWidth: "400px" }}>
          <Search size={16} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
          <input
            style={{
              width: "100%", padding: "10px 14px 10px 36px", border: "1px solid #E5E7EB",
              borderRadius: "8px", fontSize: "14px", outline: "none", background: "white",
              boxSizing: "border-box",
            }}
            placeholder={t("Поиск курсов...", "Курстарды іздеу...")}
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <div style={s.tabRow}>
        {tabs.map((tab, i) => (
          <button key={i} style={activeTab === i ? s.tabActive : s.tab} onClick={() => setActiveTab(i)}>
            {tab}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div style={{ textAlign: "center", padding: "60px 0", color: "#9CA3AF" }}>
          {t("Курсы не найдены", "Курстар табылмады")}
        </div>
      ) : (
        <div style={s.grid}>
          {filtered.map(course => {
            const st = STATUS_CONFIG[course.status];
            return (
              <div
                key={course.id}
                style={s.card}
                onClick={() => navigate(`/student/lecture/${course.id}`)}
                onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)")}
                onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)")}
              >
                <div style={s.imgBox}>
                  <BookOpen size={40} color="rgba(255,255,255,0.4)" />
                </div>
                <div style={s.cardBody}>
                  <div style={{ marginBottom: "8px" }}>
                    <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                      {lang === "ru" ? st.label_ru : st.label_kz}
                    </span>
                  </div>
                  <div style={s.title}>{course.title}</div>
                  <div style={s.meta}>
                    <div style={s.metaItem}><BookOpen size={12} />{course.modules} {t("Модулей", "Модуль")}</div>
                    <div style={s.metaItem}><Clock size={12} />{course.duration}</div>
                  </div>
                  {course.progress > 0 && (
                    <>
                      <div style={s.progressBar}>
                        <div style={s.progressFill(course.progress)} />
                      </div>
                      <div style={{ fontSize: "12px", color: "#6B7280", textAlign: "right" }}>
                        {course.progress}%
                      </div>
                    </>
                  )}
                  {course.status === "completed" ? (
                    <button
                      style={{ ...s.startBtn, background: "#10B981" }}
                      onClick={e => { e.stopPropagation(); navigate(`/student/lecture/${course.id}`); }}
                    >
                      <CheckCircle size={14} />
                      {t("Просмотреть", "Қарау")}
                    </button>
                  ) : course.status === "in_progress" ? (
                    <button
                      style={s.startBtn}
                      onClick={e => { e.stopPropagation(); navigate(`/student/lecture/${course.id}`); }}
                    >
                      <Play size={14} />
                      {t("Продолжить", "Жалғастыру")}
                    </button>
                  ) : (
                    <button
                      style={s.startBtnGray}
                      onClick={e => { e.stopPropagation(); navigate(`/student/lecture/${course.id}`); }}
                    >
                      {t("Начать", "Бастау")}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
