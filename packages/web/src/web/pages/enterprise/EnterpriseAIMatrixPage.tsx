import { useState } from "react";
import { useStore } from "../../lib/store";
import { Brain, Zap, AlertTriangle, CheckCircle, Clock, BarChart2, Users, BookOpen, TrendingUp, RefreshCw, ChevronDown, ChevronUp } from "lucide-react";

const POSITIONS_RU = [
  { id: 1, title: "Инженер по охране труда", employees: 12, compliant: 10, risk: "low" },
  { id: 2, title: "Начальник цеха", employees: 5, compliant: 3, risk: "medium" },
  { id: 3, title: "Электрик", employees: 18, compliant: 14, risk: "low" },
  { id: 4, title: "Монтажник", employees: 8, compliant: 3, risk: "high" },
  { id: 5, title: "Директор", employees: 2, compliant: 2, risk: "low" },
  { id: 6, title: "Сварщик", employees: 14, compliant: 7, risk: "high" },
];
const POSITIONS_KZ = [
  { id: 1, title: "Еңбекті қорғау инженері", employees: 12, compliant: 10, risk: "low" },
  { id: 2, title: "Цех бастығы", employees: 5, compliant: 3, risk: "medium" },
  { id: 3, title: "Электрик", employees: 18, compliant: 14, risk: "low" },
  { id: 4, title: "Монтажшы", employees: 8, compliant: 3, risk: "high" },
  { id: 5, title: "Директор", employees: 2, compliant: 2, risk: "low" },
  { id: 6, title: "Дәнекерші", employees: 14, compliant: 7, risk: "high" },
];

const RECOMMENDATIONS_RU = [
  { id: 1, priority: "high", text: "Монтажникам (5 чел.) необходимо пройти курс «Промышленная безопасность» до 30.06.2026", courses: ["Промышленная безопасность"], deadline: "30.06.2026" },
  { id: 2, priority: "high", text: "Сварщикам (7 чел.) истекает удостоверение по электробезопасности", courses: ["Электробезопасность IV группа"], deadline: "15.06.2026" },
  { id: 3, priority: "medium", text: "Начальникам цеха (2 чел.) требуется обновление знаний по ОТ", courses: ["Охрана труда для руководителей"], deadline: "31.07.2026" },
  { id: 4, priority: "low", text: "Инженерам (2 чел.) рекомендован дополнительный курс по расследованию инцидентов", courses: ["Расследование аварий и инцидентов"], deadline: "31.08.2026" },
];
const RECOMMENDATIONS_KZ = [
  { id: 1, priority: "high", text: "Монтажшыларға (5 адам) «Өнеркәсіптік қауіпсіздік» курсын 30.06.2026 дейін өту қажет", courses: ["Өнеркәсіптік қауіпсіздік"], deadline: "30.06.2026" },
  { id: 2, priority: "high", text: "Дәнекершілерде (7 адам) электр қауіпсіздігі куәлігінің мерзімі аяқталуда", courses: ["IV топ электр қауіпсіздігі"], deadline: "15.06.2026" },
  { id: 3, priority: "medium", text: "Цех бастықтарына (2 адам) ЕҚ бойынша білімді жаңарту қажет", courses: ["Басшыларға арналған еңбекті қорғау"], deadline: "31.07.2026" },
  { id: 4, priority: "low", text: "Инженерлерге (2 адам) оқиғаларды тергеу бойынша қосымша курс ұсынылады", courses: ["Авариялар мен оқиғаларды тергеу"], deadline: "31.08.2026" },
];

const MATRIX_RU = [
  { course: "Охрана труда (базовый)", positions: ["Инженер по ОТ", "Начальник цеха", "Сварщик", "Монтажник", "Директор"], period: "1 год", mandatory: true },
  { course: "Промышленная безопасность", positions: ["Монтажник", "Сварщик", "Инженер по ОТ"], period: "3 года", mandatory: true },
  { course: "Электробезопасность III–IV группа", positions: ["Электрик", "Монтажник"], period: "1 год", mandatory: true },
  { course: "Расследование аварий", positions: ["Инженер по ОТ", "Начальник цеха"], period: "2 года", mandatory: false },
];
const MATRIX_KZ = [
  { course: "Еңбекті қорғау (негізгі)", positions: ["ЕҚ инженері", "Цех бастығы", "Дәнекерші", "Монтажшы", "Директор"], period: "1 жыл", mandatory: true },
  { course: "Өнеркәсіптік қауіпсіздік", positions: ["Монтажшы", "Дәнекерші", "ЕҚ инженері"], period: "3 жыл", mandatory: true },
  { course: "III–IV топ электр қауіпсіздігі", positions: ["Электрик", "Монтажшы"], period: "1 жыл", mandatory: true },
  { course: "Авариялар мен оқиғаларды тергеу", positions: ["ЕҚ инженері", "Цех бастығы"], period: "2 жыл", mandatory: false },
];

const RISK_MAP: Record<string, { color: string; bg: string; ru: string; kz: string }> = {
  low: { color: "#10B981", bg: "#EEF9F5", ru: "Низкий", kz: "Төмен" },
  medium: { color: "#F59E0B", bg: "#FFF7ED", ru: "Средний", kz: "Орташа" },
  high: { color: "#EF4444", bg: "#FEF2F2", ru: "Высокий", kz: "Жоғары" },
};

const PRIORITY_MAP: Record<string, { color: string; bg: string; ru: string; kz: string }> = {
  high: { color: "#EF4444", bg: "#FEF2F2", ru: "Критично", kz: "Маңызды" },
  medium: { color: "#F59E0B", bg: "#FFF7ED", ru: "Средний", kz: "Орташа" },
  low: { color: "#3B82F6", bg: "#EFF6FF", ru: "Низкий", kz: "Төмен" },
};

export default function EnterpriseAIMatrixPage() {
  const { lang } = useStore();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const positions = lang === "ru" ? POSITIONS_RU : POSITIONS_KZ;
  const recommendations = lang === "ru" ? RECOMMENDATIONS_RU : RECOMMENDATIONS_KZ;
  const matrix = lang === "ru" ? MATRIX_RU : MATRIX_KZ;

  const [activeTab, setActiveTab] = useState<"overview" | "matrix" | "recommendations">("overview");
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [expandedRec, setExpandedRec] = useState<number[]>([]);

  const runAnalysis = async () => {
    setAnalyzing(true);
    await new Promise(r => setTimeout(r, 2000));
    setAnalyzing(false);
    setAnalyzed(true);
    setActiveTab("overview");
  };

  const totalEmployees = positions.reduce((a, b) => a + b.employees, 0);
  const totalCompliant = positions.reduce((a, b) => a + b.compliant, 0);
  const complianceRate = Math.round((totalCompliant / totalEmployees) * 100);

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" },
    tabRow: { display: "flex", gap: "8px", marginBottom: "28px" },
    tab: { padding: "9px 22px", borderRadius: "8px", border: "1px solid #E5E7EB", cursor: "pointer", fontSize: "14px", fontWeight: 500, background: "white", color: "#6B7280" },
    tabActive: { padding: "9px 22px", borderRadius: "8px", border: "1px solid transparent", cursor: "pointer", fontSize: "14px", fontWeight: 600, background: "#00B5CC", color: "white" },
    card: { background: "white", borderRadius: "12px", padding: "24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: "20px" },
    statsGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "24px" },
    statCard: { background: "white", borderRadius: "12px", padding: "20px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
    table: { width: "100%", borderCollapse: "collapse" as const, background: "white", borderRadius: "12px", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600, textAlign: "left" as const, borderBottom: "1px solid #E5E7EB", background: "#F9FAFB" },
    td: { padding: "14px 16px", fontSize: "13px", color: "#1A1A1A", borderBottom: "1px solid #F3F4F6" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600, display: "inline-block" },
  };

  return (
    <div style={s.page}>
      {/* AI Hero Banner */}
      <div style={{
        background: "linear-gradient(135deg, #0D2137 0%, #00B5CC 100%)",
        borderRadius: "16px", padding: "28px 32px", marginBottom: "24px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <Brain size={28} color="white" />
            <h2 style={{ margin: 0, fontSize: "22px", fontWeight: 700, color: "white" }}>
              {t("AI-матрица обучения по должностям", "Лауазымдар бойынша AI-оқыту матрицасы")}
            </h2>
          </div>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.8)", fontSize: "14px", maxWidth: "600px", lineHeight: 1.6 }}>
            {t(
              "Система автоматически формирует и обновляет матрицу обучения для каждой должности на основе нормативных требований, внутренних регламентов и фактических данных обучения сотрудников.",
              "Жүйе нормативтік талаптар, ішкі регламенттер мен қызметкерлердің нақты оқу деректері негізінде әрбір лауазым үшін оқыту матрицасын автоматты түрде қалыптастырады және жаңартады."
            )}
          </p>
        </div>
        <button
          onClick={runAnalysis}
          disabled={analyzing}
          style={{
            padding: "14px 28px", background: "white", color: "#00B5CC",
            border: "none", borderRadius: "10px", cursor: analyzing ? "not-allowed" : "pointer",
            fontSize: "15px", fontWeight: 700, display: "flex", alignItems: "center", gap: "8px",
            flexShrink: 0, opacity: analyzing ? 0.8 : 1,
          }}
        >
          {analyzing ? (
            <><RefreshCw size={16} style={{ animation: "spin 1s linear infinite" }} />{t("Анализирую...", "Талдауда...")}</>
          ) : (
            <><Zap size={16} />{t("Запустить анализ", "Талдауды іске қосу")}</>
          )}
        </button>
      </div>

      {/* If not analyzed yet — show intro */}
      {!analyzed ? (
        <div style={s.card}>
          <h3 style={{ margin: "0 0 12px 0", fontSize: "18px", fontWeight: 700, color: "#1A1A1A" }}>
            {t("AI-анализ", "AI-талдау")}
          </h3>
          <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, marginBottom: "8px" }}>
            {t(
              "Система автоматически формирует и обновляет матрицу обучения для каждой должности на основе нормативных требований, внутренних регламентов и фактических данных обучения сотрудников.",
              "Жүйе нормативтік талаптар, ішкі регламенттер мен қызметкерлердің нақты оқу деректері негізінде әрбір лауазым үшін оқыту матрицасын автоматты түрде қалыптастырады және жаңартады."
            )}
          </p>
          <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7, marginBottom: "8px" }}>
            {t(
              "AI сопоставляет должность сотрудника с обязательными курсами и удостоверениями, отслеживает сроки их действия и анализирует уровень подготовки по каждому направлению.",
              "AI қызметкердің лауазымын міндетті курстар мен куәліктермен салыстырады, олардың жарамдылық мерзімін қадағалайды және әрбір бағыт бойынша дайындық деңгейін талдайды."
            )}
          </p>
          <p style={{ color: "#6B7280", fontSize: "14px", lineHeight: 1.7 }}>
            {t(
              "На основе накопленных данных система выявляет пробелы в обучении, прогнозирует риски несоответствия требованиям и автоматически формирует рекомендации: какие курсы необходимо назначить, кому и в какие сроки.",
              "Жинақталған деректер негізінде жүйе оқытудағы олқылықтарды анықтайды, талаптарға сәйкес келмеу тәуекелдерін болжайды және ұсыныстарды автоматты түрде қалыптастырады: қандай курстарды, кімге және қандай мерзімде тағайындау керек."
            )}
          </p>
          <div style={{ marginTop: "24px" }}>
            <button
              onClick={runAnalysis}
              disabled={analyzing}
              style={{
                padding: "12px 32px", background: "#00B5CC", color: "white",
                border: "none", borderRadius: "8px", cursor: "pointer",
                fontSize: "15px", fontWeight: 700, display: "inline-flex", alignItems: "center", gap: "8px",
              }}
            >
              {analyzing ? t("Анализирую...", "Талдауда...") : t("ЗАПУСТИТЬ АНАЛИЗ", "ТАЛДАУДЫ ІСКЕ ҚОСУ")}
            </button>
          </div>
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div style={s.tabRow}>
            {[
              [t("Обзор", "Шолу"), "overview"],
              [t("Матрица обучения", "Оқыту матрицасы"), "matrix"],
              [t("Рекомендации", "Ұсыныстар"), "recommendations"],
            ].map(([label, tab]) => (
              <button key={tab} style={activeTab === tab ? s.tabActive : s.tab} onClick={() => setActiveTab(tab as any)}>
                {label}
              </button>
            ))}
          </div>

          {/* Overview */}
          {activeTab === "overview" && (
            <>
              {/* Stats */}
              <div style={s.statsGrid}>
                <div style={s.statCard}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <Users size={20} color="#00B5CC" />
                    <span style={{ fontSize: "13px", color: "#6B7280" }}>{t("Сотрудников всего", "Барлық қызметкер")}</span>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#1A1A1A" }}>{totalEmployees}</div>
                </div>
                <div style={s.statCard}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <CheckCircle size={20} color="#10B981" />
                    <span style={{ fontSize: "13px", color: "#6B7280" }}>{t("Соответствуют", "Сәйкес келеді")}</span>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#10B981" }}>{totalCompliant}</div>
                </div>
                <div style={s.statCard}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <AlertTriangle size={20} color="#EF4444" />
                    <span style={{ fontSize: "13px", color: "#6B7280" }}>{t("Риски", "Тәуекелдер")}</span>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#EF4444" }}>{totalEmployees - totalCompliant}</div>
                </div>
                <div style={s.statCard}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                    <BarChart2 size={20} color="#3B82F6" />
                    <span style={{ fontSize: "13px", color: "#6B7280" }}>{t("Соответствие", "Сәйкестік")}</span>
                  </div>
                  <div style={{ fontSize: "28px", fontWeight: 700, color: "#3B82F6" }}>{complianceRate}%</div>
                </div>
              </div>

              {/* Positions table */}
              <table style={s.table}>
                <thead>
                  <tr>
                    <th style={s.th}>{t("Должность", "Лауазым")}</th>
                    <th style={s.th}>{t("Сотрудников", "Қызметкер")}</th>
                    <th style={s.th}>{t("Соответствуют", "Сәйкес")}</th>
                    <th style={s.th}>{t("Прогресс", "Прогресс")}</th>
                    <th style={s.th}>{t("Риск", "Тәуекел")}</th>
                  </tr>
                </thead>
                <tbody>
                  {positions.map(pos => {
                    const pct = Math.round((pos.compliant / pos.employees) * 100);
                    const risk = RISK_MAP[pos.risk];
                    return (
                      <tr key={pos.id}>
                        <td style={s.td}><strong>{pos.title}</strong></td>
                        <td style={s.td}>{pos.employees}</td>
                        <td style={s.td}>{pos.compliant}/{pos.employees}</td>
                        <td style={s.td}>
                          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div style={{ width: 80, height: 6, background: "#E5E7EB", borderRadius: 3 }}>
                              <div style={{ height: "100%", background: pct >= 80 ? "#10B981" : pct >= 60 ? "#F59E0B" : "#EF4444", width: `${pct}%`, borderRadius: 3 }} />
                            </div>
                            <span style={{ fontSize: "12px", color: "#6B7280" }}>{pct}%</span>
                          </div>
                        </td>
                        <td style={s.td}>
                          <span style={{ ...s.badge, background: risk.bg, color: risk.color }}>
                            {lang === "ru" ? risk.ru : risk.kz}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          )}

          {/* Matrix */}
          {activeTab === "matrix" && (
            <div style={s.card}>
              <h3 style={{ margin: "0 0 20px 0", fontSize: "18px", fontWeight: 700, color: "#1A1A1A" }}>
                {t("Матрица обязательного обучения", "Міндетті оқыту матрицасы")}
              </h3>
              <table style={{ ...s.table, boxShadow: "none" }}>
                <thead>
                  <tr>
                    <th style={s.th}>{t("Курс / Удостоверение", "Курс / Куәлік")}</th>
                    <th style={s.th}>{t("Применяется для должностей", "Лауазымдарға қолданылады")}</th>
                    <th style={s.th}>{t("Периодичность", "Кезеңділік")}</th>
                    <th style={s.th}>{t("Тип", "Түрі")}</th>
                  </tr>
                </thead>
                <tbody>
                  {matrix.map((row, i) => (
                    <tr key={i}>
                      <td style={s.td}><BookOpen size={14} color="#00B5CC" style={{ marginRight: 8, verticalAlign: "middle" }} /><strong>{row.course}</strong></td>
                      <td style={s.td}>
                        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                          {row.positions.map(p => (
                            <span key={p} style={{ padding: "2px 8px", background: "#F3F4F6", borderRadius: "6px", fontSize: "12px", color: "#374151" }}>{p}</span>
                          ))}
                        </div>
                      </td>
                      <td style={s.td}>{row.period}</td>
                      <td style={s.td}>
                        {row.mandatory
                          ? <span style={{ ...s.badge, background: "#FEF2F2", color: "#EF4444" }}>{t("Обязательно", "Міндетті")}</span>
                          : <span style={{ ...s.badge, background: "#EFF6FF", color: "#3B82F6" }}>{t("Рекомендовано", "Ұсынылады")}</span>
                        }
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Recommendations */}
          {activeTab === "recommendations" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                <TrendingUp size={20} color="#00B5CC" />
                <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 700, color: "#1A1A1A" }}>
                  {t("AI-рекомендации", "AI-ұсыныстар")}
                </h3>
              </div>
              {recommendations.map(rec => {
                const p = PRIORITY_MAP[rec.priority];
                const isExpanded = expandedRec.includes(rec.id);
                return (
                  <div key={rec.id} style={{ ...s.card, borderLeft: `4px solid ${p.color}`, marginBottom: "12px", cursor: "pointer" }}
                    onClick={() => setExpandedRec(prev => isExpanded ? prev.filter(id => id !== rec.id) : [...prev, rec.id])}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                          <span style={{ ...s.badge, background: p.bg, color: p.color }}>{lang === "ru" ? p.ru : p.kz}</span>
                          <span style={{ fontSize: "12px", color: "#9CA3AF" }}>
                            <Clock size={12} style={{ verticalAlign: "middle", marginRight: 4 }} />
                            {t("Дедлайн:", "Мерзімі:")} {rec.deadline}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: "14px", color: "#374151", lineHeight: 1.5 }}>{rec.text}</p>
                      </div>
                      {isExpanded ? <ChevronUp size={16} color="#9CA3AF" /> : <ChevronDown size={16} color="#9CA3AF" />}
                    </div>
                    {isExpanded && (
                      <div style={{ marginTop: "16px", paddingTop: "16px", borderTop: "1px solid #F3F4F6" }}>
                        <div style={{ marginBottom: "12px" }}>
                          <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 600, marginBottom: "6px" }}>
                            {t("Назначить курсы:", "Курстарды тағайындау:")}
                          </div>
                          {rec.courses.map(c => (
                            <div key={c} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                              <BookOpen size={14} color="#00B5CC" />
                              <span style={{ fontSize: "13px", color: "#1A1A1A" }}>{c}</span>
                            </div>
                          ))}
                        </div>
                        <div style={{ display: "flex", gap: "10px" }}>
                          <button style={{ padding: "8px 18px", background: "#00B5CC", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "13px", fontWeight: 600 }}>
                            {t("Назначить всем", "Барлығына тағайындау")}
                          </button>
                          <button style={{ padding: "8px 18px", background: "white", color: "#6B7280", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "13px" }}>
                            {t("Выбрать сотрудников", "Қызметкерлерді таңдау")}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
