import { useStore } from "../../lib/store";

const UPCOMING = [
  { title: "Электр қауіпсіздігі — 3 деңгей", date: "15.06.2026", students: 24, type: "course" },
  { title: "Өнеркәсіптік қауіпсіздік вебинары", date: "18.06.2026", students: 40, type: "webinar" },
  { title: "Еңбекті қорғау — тест", date: "20.06.2026", students: 18, type: "exam" },
];

const UPCOMING_RU = [
  { title: "Электробезопасность — 3 группа", date: "15.06.2026", students: 24, type: "course" },
  { title: "Вебинар: Промышленная безопасность", date: "18.06.2026", students: 40, type: "webinar" },
  { title: "Охрана труда — тестирование", date: "20.06.2026", students: 18, type: "exam" },
];

const STATS_RU = [
  { label: "Активных курсов", value: "6" },
  { label: "Студентов всего", value: "148" },
  { label: "Вебинаров в месяц", value: "4" },
  { label: "Средний балл", value: "87%" },
];
const STATS_KZ = [
  { label: "Белсенді курстар", value: "6" },
  { label: "Барлық студенттер", value: "148" },
  { label: "Айдағы вебинарлар", value: "4" },
  { label: "Орташа балл", value: "87%" },
];

const TYPE_COLORS: Record<string, { bg: string; color: string; label: string; labelKz: string }> = {
  course: { bg: "#EEF9F5", color: "#10B981", label: "Курс", labelKz: "Курс" },
  webinar: { bg: "#EEF6FF", color: "#3B82F6", label: "Вебинар", labelKz: "Вебинар" },
  exam: { bg: "#FFF7ED", color: "#F59E0B", label: "Тест", labelKz: "Тест" },
};

export default function TeacherDashboard() {
  const lang = useStore((s) => s.lang);
  const user = useStore((s) => s.user);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const stats = lang === "ru" ? STATS_RU : STATS_KZ;
  const upcoming = lang === "ru" ? UPCOMING_RU : UPCOMING;

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    greeting: { fontSize: "22px", fontWeight: 700, color: "#1A1A1A", marginBottom: "4px" },
    sub: { fontSize: "14px", color: "#6B7280", marginBottom: "28px" },
    statsRow: { display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "16px", marginBottom: "28px" },
    statCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
    statVal: { fontSize: "28px", fontWeight: 700, color: "#00B5CC" },
    statLabel: { fontSize: "12px", color: "#6B7280", marginTop: "4px" },
    section: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
    sectionTitle: { fontSize: "16px", fontWeight: 600, color: "#1A1A1A", marginBottom: "16px" },
    item: { display: "flex", alignItems: "center", gap: "12px", padding: "12px 0", borderBottom: "1px solid #F3F4F6" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600 },
    itemTitle: { fontSize: "14px", fontWeight: 500, color: "#1A1A1A", flex: 1 },
    itemDate: { fontSize: "12px", color: "#6B7280" },
    itemStudents: { fontSize: "12px", color: "#6B7280" },
  };

  return (
    <div style={s.page}>
      <div style={s.greeting}>
        {t("Добро пожаловать", "Қош келдіңіз")}, {user?.name?.split(" ")[0] || t("Преподаватель", "Оқытушы")}!
      </div>
      <div style={s.sub}>{t("Панель преподавателя — обзор активности", "Оқытушы тақтасы — белсенділік шолу")}</div>

      <div style={s.statsRow}>
        {stats.map((st, i) => (
          <div key={i} style={s.statCard}>
            <div style={s.statVal}>{st.value}</div>
            <div style={s.statLabel}>{st.label}</div>
          </div>
        ))}
      </div>

      <div style={s.section}>
        <div style={s.sectionTitle}>{t("Предстоящие занятия", "Жоспарланған сабақтар")}</div>
        {upcoming.map((item, i) => {
          const tc = TYPE_COLORS[item.type];
          return (
            <div key={i} style={{ ...s.item, borderBottom: i < upcoming.length - 1 ? "1px solid #F3F4F6" : "none" }}>
              <span style={{ ...s.badge, background: tc.bg, color: tc.color }}>
                {lang === "ru" ? tc.label : tc.labelKz}
              </span>
              <span style={s.itemTitle}>{item.title}</span>
              <span style={s.itemStudents}>{item.students} {t("студентов", "студент")}</span>
              <span style={s.itemDate}>{item.date}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
