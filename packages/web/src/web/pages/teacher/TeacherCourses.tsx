import { useState } from "react";
import { useStore } from "../../lib/store";
import { useLocation } from "wouter";

const COURSES_RU = [
  { title: "Электробезопасность — 3 группа", students: 24, status: "active", updated: "10.06.2026", progress: 72, format: "online" },
  { title: "Безопасность и охрана труда", students: 36, status: "active", updated: "08.06.2026", progress: 45, format: "offline" },
  { title: "Промышленная безопасность", students: 18, status: "draft", updated: "01.06.2026", progress: 0, format: "offline" },
  { title: "Пожарная безопасность", students: 0, status: "draft", updated: "28.05.2026", progress: 0, format: "online" },
  { title: "Электробезопасность — 1 группа", students: 30, status: "completed", updated: "15.04.2026", progress: 100, format: "online" },
];
const COURSES_KZ = [
  { title: "Электр қауіпсіздігі — 3 топ", students: 24, status: "active", updated: "10.06.2026", progress: 72, format: "online" },
  { title: "Еңбек қауіпсіздігі", students: 36, status: "active", updated: "08.06.2026", progress: 45, format: "offline" },
  { title: "Өнеркәсіптік қауіпсіздік", students: 18, status: "draft", updated: "01.06.2026", progress: 0, format: "offline" },
  { title: "Өрт қауіпсіздігі", students: 0, status: "draft", updated: "28.05.2026", progress: 0, format: "online" },
  { title: "Электр қауіпсіздігі — 1 топ", students: 30, status: "completed", updated: "15.04.2026", progress: 100, format: "online" },
];

const STATUS_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  active:    { bg: "#EEF9F5", color: "#10B981", ru: "Активный", kz: "Белсенді" },
  draft:     { bg: "#F3F4F6", color: "#6B7280", ru: "Черновик", kz: "Жоба" },
  completed: { bg: "#EEF6FF", color: "#3B82F6", ru: "Завершён", kz: "Аяқталды" },
};

export default function TeacherCourses() {
  const lang = useStore((s) => s.lang);
  const [, navigate] = useLocation();
  const [filter, setFilter] = useState("all");
  const [formatFilter, setFormatFilter] = useState<"all" | "online" | "offline">("all");
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const courses = lang === "ru" ? COURSES_RU : COURSES_KZ;
  const filters = [
    { id: "all", label: t("Все", "Барлығы") },
    { id: "active", label: t("Активные", "Белсенділер") },
    { id: "draft", label: t("Черновики", "Жобалар") },
    { id: "completed", label: t("Завершённые", "Аяқталғандар") },
  ];
  const filtered = courses
    .filter(c => filter === "all" || c.status === filter)
    .filter(c => formatFilter === "all" || c.format === formatFilter);

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    topBar: { display: "flex", gap: "12px", marginBottom: "20px", alignItems: "center" },
    filterBtn: (active: boolean): React.CSSProperties => ({
      padding: "8px 18px", borderRadius: "20px", fontSize: "13px", fontWeight: 500,
      cursor: "pointer", border: "none",
      background: active ? "#00B5CC" : "white",
      color: active ? "white" : "#374151",
      boxShadow: active ? "none" : "0 1px 3px rgba(0,0,0,0.08)",
    }),
    createBtn: {
      marginLeft: "auto", padding: "10px 22px", background: "#00B5CC",
      color: "white", border: "none", borderRadius: "8px",
      cursor: "pointer", fontSize: "14px", fontWeight: 600,
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "16px" },
    card: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
    cardTitle: { fontSize: "15px", fontWeight: 600, color: "#1A1A1A", marginBottom: "10px" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600, display: "inline-block", marginBottom: "12px" },
    meta: { fontSize: "12px", color: "#6B7280", display: "flex", justifyContent: "space-between", marginBottom: "12px" },
    progressBar: { height: "6px", background: "#E5E7EB", borderRadius: "99px", overflow: "hidden" },
    progressFill: (pct: number): React.CSSProperties => ({ width: `${pct}%`, height: "100%", background: "#00B5CC", borderRadius: "99px" }),
    editBtn: {
      marginTop: "14px", padding: "8px 18px", background: "white",
      border: "1px solid #E5E7EB", borderRadius: "8px",
      cursor: "pointer", fontSize: "13px", color: "#374151",
    },
  };

  return (
    <div style={s.page}>
      {/* Format tabs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        {(["all", "online", "offline"] as const).map(fmt => {
          const labels: Record<string, string> = { all: t("Все форматы", "Барлық форматтар"), online: t("Онлайн", "Онлайн"), offline: t("Офлайн", "Офлайн") };
          const active = formatFilter === fmt;
          return (
            <button key={fmt} onClick={() => setFormatFilter(fmt)} style={{
              padding: "7px 18px", borderRadius: "20px", fontSize: "13px", fontWeight: 500,
              cursor: "pointer", border: "none",
              background: active ? "#1A1A1A" : "white",
              color: active ? "white" : "#374151",
              boxShadow: active ? "none" : "0 1px 3px rgba(0,0,0,0.08)",
            }}>{labels[fmt]}</button>
          );
        })}
      </div>

      <div style={s.topBar}>
        {filters.map(f => (
          <button key={f.id} style={s.filterBtn(filter === f.id)} onClick={() => setFilter(f.id)}>{f.label}</button>
        ))}
        <button style={s.createBtn} onClick={() => navigate('/instructor/course/new')}>{t("+ Создать курс", "+ Курс жасау")}</button>
      </div>

      <div style={s.grid}>
        {filtered.map((c, i) => {
          const st = STATUS_MAP[c.status];
          return (
            <div key={i} style={s.card}>
              <div style={s.cardTitle}>{c.title}</div>
              <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                {lang === "ru" ? st.ru : st.kz}
              </span>
              <div style={s.meta}>
                <span>{c.students} {t("студентов", "студент")}</span>
                <span>{t("Обновлён", "Жаңартылды")}: {c.updated}</span>
              </div>
              {c.status !== "draft" && (
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#6B7280", marginBottom: "4px" }}>
                    <span>{t("Прогресс", "Үдеріс")}</span>
                    <span>{c.progress}%</span>
                  </div>
                  <div style={s.progressBar}>
                    <div style={s.progressFill(c.progress)} />
                  </div>
                </div>
              )}
              <div style={{ display: "flex", gap: "8px", marginTop: "14px" }}>
                <button style={{ padding: "8px 18px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "13px", color: "#374151" }}>{t("Редактировать", "Өзгерту")}</button>
                {c.format === "offline" && (
                  <button onClick={() => navigate('/teacher/gradebook')} style={{ padding: "8px 18px", background: "#00B5CC", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px", color: "white", fontWeight: 600 }}>{t("Открыть журнал", "Журналды ашу")}</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
