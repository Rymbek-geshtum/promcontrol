import { useState } from "react";
import { useStore } from "../../lib/store";
import { EMPLOYEES } from "../../lib/mockData";
import { ArrowLeft, Search, RefreshCw, CheckCircle2, XCircle, Clock, Brain, X } from "lucide-react";

// Mock weak topics per person (deterministic by name hash)
const ALL_TOPICS_ENT = [
  { ru: "Комиссия ПДЭК", kz: "ТДЭК комиссиясы" },
  { ru: "Нормативы и пороги", kz: "Нормативтер мен шектер" },
  { ru: "Нормативные акты", kz: "Нормативтік актілер" },
  { ru: "Пожарная безопасность", kz: "Өрт қауіпсіздігі" },
  { ru: "Средства защиты (СИЗ)", kz: "Қорғану құралдары (ЖҚҚ)" },
  { ru: "Электронные документы", kz: "Электрондық құжаттар" },
  { ru: "Аварийные ситуации", kz: "Авариялық жағдайлар" },
  { ru: "Охрана труда", kz: "Еңбекті қорғау" },
];
function getWeakTopicsEnt(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
  const count = 2 + (Math.abs(hash) % 3);
  const shuffled = [...ALL_TOPICS_ENT].sort((a, b) => {
    const ha = (hash * a.ru.charCodeAt(0)) & 0xffffffff;
    const hb = (hash * b.ru.charCodeAt(0)) & 0xffffffff;
    return ha - hb;
  });
  return shuffled.slice(0, count).map((t, i) => ({
    ...t,
    score: 30 + ((Math.abs(hash) + i * 17) % 40),
  }));
}

const LISTS_RU = [
  { name: "Список на обучение — июнь 2026", count: 24, status: "active", created: "01.06.2026", course: "Электробезопасность" },
  { name: "Список на обучение — май 2026", count: 18, status: "completed", created: "01.05.2026", course: "Охрана труда" },
  { name: "Список на обучение — апрель 2026", count: 30, status: "completed", created: "01.04.2026", course: "Промышленная безопасность" },
  { name: "Новый список — июль 2026", count: 0, status: "draft", created: "10.06.2026", course: "—" },
];
const LISTS_KZ = [
  { name: "Оқыту тізімі — маусым 2026", count: 24, status: "active", created: "01.06.2026", course: "Электр қауіпсіздігі" },
  { name: "Оқыту тізімі — мамыр 2026", count: 18, status: "completed", created: "01.05.2026", course: "Еңбек қауіпсіздігі" },
  { name: "Оқыту тізімі — сәуір 2026", count: 30, status: "completed", created: "01.04.2026", course: "Өнеркәсіптік қауіпсіздік" },
  { name: "Жаңа тізім — шілде 2026", count: 0, status: "draft", created: "10.06.2026", course: "—" },
];

const COURSES_RU = ["Электробезопасность", "Охрана труда", "Промышленная безопасность", "Пожарная безопасность", "Первая помощь"];
const COURSES_KZ = ["Электр қауіпсіздігі", "Еңбек қауіпсіздігі", "Өнеркәсіптік қауіпсіздік", "Өрт қауіпсіздігі", "Алғашқы көмек"];

const STATUS_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  active:    { bg: "#EEF9F5", color: "#10B981", ru: "Активный",  kz: "Белсенді" },
  completed: { bg: "#EEF6FF", color: "#3B82F6", ru: "Завершён",  kz: "Аяқталды" },
  draft:     { bg: "#F3F4F6", color: "#6B7280", ru: "Черновик",  kz: "Жоба" },
};

const RESULT_CONFIG = {
  passed:  { color: "#10B981", bg: "#ECFDF5", icon: CheckCircle2, ru: "Сдал",     kz: "Тапсырды" },
  failed:  { color: "#EF4444", bg: "#FEF2F2", icon: XCircle,      ru: "Не сдал",  kz: "Тапсырмады" },
  pending: { color: "#F59E0B", bg: "#FFFBEB", icon: Clock,        ru: "Ожидание", kz: "Күту" },
};

// Mock learners per list
const LEARNERS: Record<number, { id: string; name: string; dept: string; result: "passed" | "failed" | "pending" }[]> = {
  0: EMPLOYEES.slice(0, 12).map((e, i) => ({
    id: e.id, name: e.name, dept: e.branch,
    result: (["passed","failed","passed","pending","failed","passed","passed","failed","passed","pending","failed","passed"][i % 12] as "passed"|"failed"|"pending"),
  })),
  1: EMPLOYEES.slice(5, 18).map((e, i) => ({
    id: e.id, name: e.name, dept: e.branch,
    result: (["passed","passed","failed","passed","failed","pending","passed","failed","passed","passed","failed","pending","passed"][i % 13] as "passed"|"failed"|"pending"),
  })),
  2: EMPLOYEES.slice(10, 25).map((e, i) => ({
    id: e.id, name: e.name, dept: e.branch,
    result: (["passed","failed","passed","passed","failed","pending","passed","passed","failed","passed","failed","pending","passed","passed","failed"][i % 15] as "passed"|"failed"|"pending"),
  })),
  3: [],
};

function EntAiModal({ name, lang, onClose }: { name: string; lang: string; onClose: () => void }) {
  const topics = getWeakTopicsEnt(name);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 420, maxWidth: "90vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}
        onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Brain size={18} color="#7C3AED" />
              <span style={{ fontWeight: 700, fontSize: 15, color: "#1A1A1A" }}>{t("AI-анализ ошибок", "Қателерді AI-талдау")}</span>
            </div>
            <div style={{ fontSize: 13, color: "#6B7280" }}>{name}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "#9CA3AF" }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ background: "#F5F3FF", borderRadius: 10, padding: "12px 14px", marginBottom: 16, fontSize: 13, color: "#5B21B6", lineHeight: 1.5 }}>
          {t(
            `Сотрудник допустил ошибки в ${topics.length} разделах. Рекомендуется повторить материал и назначить пересдачу.`,
            `Қызметкер ${topics.length} бөлімде қате жіберді. Материалды қайталап, қайта тапсыру тағайындау ұсынылады.`
          )}
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>
          {t("Слабые разделы", "Әлсіз бөлімдер")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {topics.map((topic, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#1A1A1A", marginBottom: 3 }}>
                  {lang === "ru" ? topic.ru : topic.kz}
                </div>
                <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${topic.score}%`, background: topic.score < 50 ? "#EF4444" : "#F59E0B", borderRadius: 3 }} />
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: topic.score < 50 ? "#EF4444" : "#F59E0B", minWidth: 36, textAlign: "right" }}>
                {topic.score}%
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
          <button onClick={onClose}
            style={{ padding: "8px 20px", background: "#7C3AED", color: "white", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
            {t("Закрыть", "Жабу")}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EnterpriseListsPage() {
  const lang = useStore((s) => s.lang);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const courses = lang === "ru" ? COURSES_RU : COURSES_KZ;

  // List state
  const [lists, setLists] = useState(lang === "ru" ? LISTS_RU : LISTS_KZ);
  const [checked, setChecked] = useState<Set<number>>(new Set());

  // Detail view
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [resultFilter, setResultFilter] = useState<"all"|"passed"|"failed"|"pending">("all");
  const [detailSearch, setDetailSearch] = useState("");
  const [selectedLearners, setSelectedLearners] = useState<Set<string>>(new Set());
  const [retakeCreated, setRetakeCreated] = useState(false);
  const [aiModal, setAiModal] = useState<{ name: string } | null>(null);

  // Create modal
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCourse, setNewCourse] = useState("");
  const [selectedEmps, setSelectedEmps] = useState<string[]>([]);
  const [empSearch, setEmpSearch] = useState("");
  const [creating, setCreating] = useState(false);

  const filteredEmps = EMPLOYEES.filter((e) =>
    e.name.toLowerCase().includes(empSearch.toLowerCase()) ||
    e.branch.toLowerCase().includes(empSearch.toLowerCase())
  ).slice(0, 20);

  function toggleEmp(id: string) {
    setSelectedEmps(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  }

  function handleCreate() {
    if (!newName.trim() || !newCourse) return;
    setCreating(true);
    setTimeout(() => {
      const today = new Date();
      const dateStr = `${String(today.getDate()).padStart(2,"0")}.${String(today.getMonth()+1).padStart(2,"0")}.${today.getFullYear()}`;
      setLists(prev => [{ name: newName, count: selectedEmps.length, status: "draft", created: dateStr, course: newCourse }, ...prev]);
      setCreating(false);
      setShowCreate(false);
      setNewName(""); setNewCourse(""); setSelectedEmps([]); setEmpSearch("");
    }, 800);
  }

  const toggleCheck = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(checked);
    s.has(i) ? s.delete(i) : s.add(i);
    setChecked(s);
  };

  const openList = (i: number) => {
    setOpenIdx(i);
    setResultFilter("all");
    setDetailSearch("");
    setSelectedLearners(new Set());
    setRetakeCreated(false);
  };

  const closeList = () => setOpenIdx(null);

  const learners = openIdx !== null ? (LEARNERS[openIdx] || []) : [];
  const filteredLearners = learners.filter(l => {
    const matchFilter = resultFilter === "all" || l.result === resultFilter;
    const matchSearch = l.name.toLowerCase().includes(detailSearch.toLowerCase()) ||
                        l.dept.toLowerCase().includes(detailSearch.toLowerCase());
    return matchFilter && matchSearch;
  });
  const failedCount = learners.filter(l => l.result === "failed").length;
  const passedCount = learners.filter(l => l.result === "passed").length;

  const toggleLearner = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(selectedLearners);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelectedLearners(s);
  };

  const selectAllFailed = () => {
    setSelectedLearners(new Set(learners.filter(l => l.result === "failed").map(l => l.id)));
    setResultFilter("failed");
  };

  const createRetakeList = () => {
    setRetakeCreated(true);
    setTimeout(() => setRetakeCreated(false), 3000);
    setSelectedLearners(new Set());
  };

  const btn: React.CSSProperties = { padding: "10px 22px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500, color: "#1A1A1A" };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600, textAlign: "left" };
  const td: React.CSSProperties = { padding: "12px 16px", fontSize: "13px", color: "#1A1A1A" };
  const inputStyle: React.CSSProperties = { width: "100%", boxSizing: "border-box" as const, border: "1px solid #E8ECF0", borderRadius: "8px", padding: "9px 12px", fontSize: "14px", color: "#1A1A1A", background: "white", outline: "none" };
  const label: React.CSSProperties = { display: "block", fontSize: "13px", color: "#374151", fontWeight: 500, marginBottom: "6px" };

  // ── CREATE MODAL ──
  const CreateModal = showCreate ? (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={() => setShowCreate(false)}
    >
      <div
        style={{ background: "white", borderRadius: 16, padding: "2rem", width: 520, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 8px 32px rgba(0,0,0,0.12)", border: "1px solid #E8ECF0" }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
          <h3 style={{ margin: 0, fontSize: "1.1rem", fontWeight: 700, color: "#1A1A1A" }}>{t("Создать список", "Тізім жасау")}</h3>
          <button onClick={() => setShowCreate(false)} style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, color: "#9CA3AF" }}>×</button>
        </div>

        <div style={{ marginBottom: "1rem" }}>
          <label style={label}>{t("Название списка", "Тізім атауы")} *</label>
          <input style={inputStyle} value={newName} onChange={e => setNewName(e.target.value)} placeholder={t("Например: Список на обучение — июль 2026", "Мысалы: Оқыту тізімі — шілде 2026")} />
        </div>

        <div style={{ marginBottom: "1.25rem" }}>
          <label style={label}>{t("Курс", "Курс")} *</label>
          <select style={{ ...inputStyle, cursor: "pointer" }} value={newCourse} onChange={e => setNewCourse(e.target.value)}>
            <option value="">{t("Выберите курс", "Курс таңдаңыз")}</option>
            {courses.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>

        <div style={{ marginBottom: "1.25rem" }}>
          <label style={label}>
            {t("Сотрудники", "Қызметкерлер")}{" "}
            <span style={{ color: "#00B5CC", fontWeight: 600 }}>({selectedEmps.length} {t("выбрано", "таңдалды")})</span>
          </label>
          <input style={{ ...inputStyle, marginBottom: 8 }} value={empSearch} onChange={e => setEmpSearch(e.target.value)} placeholder={t("Поиск сотрудников...", "Қызметкерлерді іздеу...")} />
          <div style={{ border: "1px solid #E8ECF0", borderRadius: 8, maxHeight: 200, overflowY: "auto" }}>
            {filteredEmps.length === 0 ? (
              <div style={{ padding: "1rem", color: "#9CA3AF", fontSize: 13, textAlign: "center" }}>{t("Не найдено", "Табылмады")}</div>
            ) : filteredEmps.map(emp => {
              const isEmpChecked = selectedEmps.includes(emp.id);
              return (
                <div
                  key={emp.id}
                  onClick={() => toggleEmp(emp.id)}
                  style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderBottom: "1px solid #F3F4F6", cursor: "pointer", background: isEmpChecked ? "#E0F7FA" : "white" }}
                >
                  <input type="checkbox" checked={isEmpChecked} onChange={() => {}} onClick={e => e.stopPropagation()} style={{ cursor: "pointer" }} />
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: "#E0F7FA", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#00B5CC", fontWeight: 700, flexShrink: 0 }}>
                    {emp.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                  </div>
                  <div>
                    <div style={{ fontSize: 13, color: "#1A1A1A", fontWeight: 500 }}>{emp.name}</div>
                    <div style={{ fontSize: 11, color: "#9CA3AF" }}>{emp.branch}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            onClick={handleCreate}
            disabled={!newName.trim() || !newCourse || creating}
            style={{ flex: 1, background: !newName.trim() || !newCourse ? "#E8ECF0" : "#00B5CC", color: !newName.trim() || !newCourse ? "#9CA3AF" : "white", border: "none", borderRadius: 8, padding: "0.625rem", fontWeight: 600, fontSize: "0.875rem", cursor: !newName.trim() || !newCourse ? "default" : "pointer" }}
          >
            {creating ? t("Создаётся...", "Жасалуда...") : t("Создать", "Жасау")}
          </button>
          <button
            onClick={() => setShowCreate(false)}
            style={{ flex: 1, background: "white", border: "1px solid #E8ECF0", color: "#374151", borderRadius: 8, padding: "0.625rem", fontSize: "0.875rem", cursor: "pointer" }}
          >
            {t("Отмена", "Болдырмау")}
          </button>
        </div>
      </div>
    </div>
  ) : null;

  // ── DETAIL VIEW ──
  if (openIdx !== null) {
    const list = lists[openIdx];
    const st = STATUS_MAP[list.status];
    return (
      <div style={{ padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
        {CreateModal}

        <button
          onClick={closeList}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 14, marginBottom: 20, padding: 0 }}
        >
          <ArrowLeft size={16} />
          {t("Назад к спискам", "Тізімдерге оралу")}
        </button>

        {/* Header card */}
        <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #E8ECF0" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>{list.name}</h2>
              <div style={{ marginTop: 4, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{list.course}</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>•</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{t("Создан:", "Жасалды:")} {list.created}</span>
              </div>
            </div>
            <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: st.bg, color: st.color }}>
              {lang === "ru" ? st.ru : st.kz}
            </span>
          </div>

          {/* Stats */}
          {learners.length > 0 && (
            <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
              {[
                { label: t("Всего","Барлығы"), value: learners.length, color: "#1A1A1A", bg: "#F5F7FA" },
                { label: t("Сдали","Тапсырды"), value: passedCount, color: "#10B981", bg: "#ECFDF5" },
                { label: t("Не сдали","Тапсырмады"), value: failedCount, color: "#EF4444", bg: "#FEF2F2" },
                { label: t("Ожидание","Күту"), value: learners.filter(l => l.result === "pending").length, color: "#F59E0B", bg: "#FFFBEB" },
              ].map(s => (
                <div key={s.label} style={{ background: s.bg, borderRadius: 8, padding: "10px 16px", minWidth: 90, textAlign: "center" }}>
                  <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.value}</div>
                  <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{s.label}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Retake banner */}
        {retakeCreated && (
          <div style={{ background: "#ECFDF5", border: "1px solid #10B981", borderRadius: 10, padding: "12px 16px", marginBottom: 16, color: "#065F46", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
            <CheckCircle2 size={16} color="#10B981" />
            {t("Список для пересдачи успешно создан!", "Қайта тапсыруға арналған тізім сәтті жасалды!")}
          </div>
        )}

        {learners.length === 0 ? (
          <div style={{ background: "white", borderRadius: 12, padding: "3rem", textAlign: "center", color: "#9CA3AF", fontSize: 14, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
            {t("В этом списке пока нет обучающихся", "Бұл тізімде әзірше оқушылар жоқ")}
          </div>
        ) : (
          <>
            {/* Toolbar */}
            <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ display: "flex", gap: 4, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: 3 }}>
                {(["all","passed","failed","pending"] as const).map(f => {
                  const labels = { all: t("Все","Барлығы"), passed: t("Сдали","Тапсырды"), failed: t("Не сдали","Тапсырмады"), pending: t("Ожидание","Күту") };
                  const colors = { all: "#1A1A1A", passed: "#10B981", failed: "#EF4444", pending: "#F59E0B" };
                  return (
                    <button
                      key={f}
                      onClick={() => setResultFilter(f)}
                      style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, background: resultFilter === f ? "#F5F7FA" : "transparent", color: resultFilter === f ? colors[f] : "#6B7280", boxShadow: resultFilter === f ? "0 1px 3px rgba(0,0,0,0.08)" : "none" }}
                    >
                      {labels[f]}
                    </button>
                  );
                })}
              </div>

              <div style={{ position: "relative" }}>
                <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
                <input
                  value={detailSearch} onChange={e => setDetailSearch(e.target.value)}
                  placeholder={t("Поиск...", "Іздеу...")}
                  style={{ paddingLeft: 30, padding: "8px 12px 8px 30px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 200, background: "white" }}
                />
              </div>

              <div style={{ flex: 1 }} />

              {failedCount > 0 && (
                <button
                  onClick={selectAllFailed}
                  style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", borderRadius: 8, border: "1px solid #FCA5A5", cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#EF4444", background: "white" }}
                >
                  <XCircle size={14} />
                  {t(`Выбрать не сдавших (${failedCount})`, `Тапсырмағандарды таңдау (${failedCount})`)}
                </button>
              )}

              {selectedLearners.size > 0 && (
                <button
                  onClick={createRetakeList}
                  style={{ display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", borderRadius: 8, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, color: "white", background: "#F59E0B" }}
                >
                  <RefreshCw size={14} />
                  {t(`Создать список пересдачи (${selectedLearners.size})`, `Қайта тапсыру тізімін жасау (${selectedLearners.size})`)}
                </button>
              )}
            </div>

            {/* Learners table */}
            <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden", border: "1px solid #E8ECF0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                    <th style={{ ...th, width: 44 }}>
                      <input
                        type="checkbox"
                        checked={filteredLearners.length > 0 && filteredLearners.every(l => selectedLearners.has(l.id))}
                        onChange={e => {
                          if (e.target.checked) setSelectedLearners(new Set(filteredLearners.map(l => l.id)));
                          else setSelectedLearners(new Set());
                        }}
                      />
                    </th>
                    <th style={{ ...th, width: 40 }}>№</th>
                    <th style={th}>{t("ФИО", "Аты-жөні")}</th>
                    <th style={th}>{t("Подразделение", "Бөлім")}</th>
                    <th style={{ ...th, width: 140 }}>{t("Результат", "Нәтиже")}</th>
                    <th style={{ ...th, width: 120 }}>{t("AI-анализ", "AI-талдау")}</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLearners.map((l, idx) => {
                    const rc = RESULT_CONFIG[l.result];
                    const Icon = rc.icon;
                    const isSel = selectedLearners.has(l.id);
                    return (
                      <tr key={l.id} style={{ borderBottom: "1px solid #E5E7EB", background: isSel ? "#FFF8F0" : "white" }}>
                        <td style={td}>
                          <input
                            type="checkbox"
                            checked={isSel}
                            onChange={() => {}}
                            onClick={e => toggleLearner(l.id, e)}
                            style={{ cursor: "pointer" }}
                          />
                        </td>
                        <td style={{ ...td, color: "#9CA3AF" }}>{idx + 1}</td>
                        <td style={{ ...td, fontWeight: 500 }}>{l.name}</td>
                        <td style={{ ...td, color: "#6B7280" }}>{l.dept}</td>
                        <td style={td}>
                          <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: rc.bg, color: rc.color }}>
                            <Icon size={12} />
                            {lang === "ru" ? rc.ru : rc.kz}
                          </span>
                        </td>
                        <td style={td}>
                          {l.result === "failed" && (
                            <button
                              onClick={e => { e.stopPropagation(); setAiModal({ name: l.name }); }}
                              style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 8, border: "1px solid #C4B5FD", background: "#F5F3FF", color: "#7C3AED", fontSize: 12, fontWeight: 500, cursor: "pointer" }}
                            >
                              <Brain size={12} />
                              {t("Анализ", "Талдау")}
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLearners.length === 0 && (
                    <tr>
                      <td colSpan={6} style={{ padding: "2rem", textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>
                        {t("Нет обучающихся", "Оқушылар жоқ")}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          {/* AI Modal */}
          {aiModal && (
            <EntAiModal name={aiModal.name} lang={lang} onClose={() => setAiModal(null)} />
          )}
          </>
        )}
      </div>
    );
  }

  // ── LIST VIEW ──
  return (
    <div style={{ padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {CreateModal}

      <div style={{ display: "flex", gap: 10, marginBottom: 24, alignItems: "center", flexWrap: "wrap" }}>
        <button style={primaryBtn} onClick={() => setShowCreate(true)}>{t("+ Создать список", "+ Тізім жасау")}</button>
        <button style={btn}>{t("Редактировать", "Өзгерту")}</button>
        <button style={btn}>{t("Удалить", "Жою")}</button>
        <button style={btn}>{t("Экспорт", "Экспорт")}</button>
      </div>

      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden", border: "1px solid #E8ECF0" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
              <th style={{ ...th, width: 44 }}><input type="checkbox" /></th>
              <th style={{ ...th, flex: 3 } as React.CSSProperties}>{t("Название списка", "Тізім атауы")}</th>
              <th style={th}>{t("Курс", "Курс")}</th>
              <th style={{ ...th, width: 120 }}>{t("Сотрудники", "Қызметкерлер")}</th>
              <th style={{ ...th, width: 130 }}>{t("Создан", "Жасалды")}</th>
              <th style={{ ...th, width: 130 }}>{t("Статус", "Мәртебе")}</th>
              <th style={{ ...th, width: 110 }}></th>
            </tr>
          </thead>
          <tbody>
            {lists.map((row, i) => {
              const st = STATUS_MAP[row.status];
              const isChecked = checked.has(i);
              return (
                <tr
                  key={i}
                  style={{ borderBottom: "1px solid #E5E7EB", background: isChecked ? "#F0FBFD" : "white", cursor: "pointer" }}
                  onClick={() => openList(i)}
                >
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      onClick={e => toggleCheck(i, e)}
                      style={{ cursor: "pointer" }}
                    />
                  </td>
                  <td style={{ ...td, fontWeight: 500 }}>{row.name}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.course}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.count}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.created}</td>
                  <td style={td}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: st.bg, color: st.color }}>
                      {lang === "ru" ? st.ru : st.kz}
                    </span>
                  </td>
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => openList(i)}
                      style={{ padding: "5px 12px", background: "white", border: "1px solid #E5E7EB", borderRadius: 6, cursor: "pointer", fontSize: 12, color: "#00B5CC", fontWeight: 500 }}
                    >
                      {t("Открыть", "Ашу")}
                    </button>
                  </td>
                </tr>
              );
            })}
            {lists.length === 0 && (
              <tr>
                <td colSpan={7} style={{ padding: "3rem", textAlign: "center", color: "#9CA3AF", fontSize: 14 }}>
                  {t("Списки не найдены", "Тізімдер табылмады")}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
