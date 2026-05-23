import { useLocation } from "wouter";
import { useStore } from "../../lib/store";
import { BRANCH_STATS } from "../../lib/mockData";
import { Users, Award, AlertTriangle, CheckCircle } from "lucide-react";

export default function AdminDashboard() {
  const user = useStore((s) => s.user);
  const { lang } = useStore();
  const [, navigate] = useLocation();

  if (!user) { navigate("/"); return null; }

  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const totalEmployees = BRANCH_STATS.reduce((a, b) => a + b.employees, 0);
  const totalCompliant = BRANCH_STATS.reduce((a, b) => a + b.compliant, 0);
  const overallRate = Math.round((totalCompliant / totalEmployees) * 100);
  const totalCerts = BRANCH_STATS.reduce((a, b) => a + b.certIssued, 0);
  const totalOverdue = BRANCH_STATS.reduce((a, b) => a + b.overdue, 0);

  const kpis = [
    { label: t("Всего сотрудников", "Барлық қызметкерлер"), value: totalEmployees, sub: t("по всем филиалам", "барлық филиалдар"), icon: Users, color: "#00B5CC" },
    { label: t("Общее соответствие", "Жалпы сәйкестік"), value: `${overallRate}%`, sub: `${totalCompliant} ${t("соответствуют", "сәйкес")}`, icon: CheckCircle, color: "#10B981" },
    { label: t("Выдано удостоверений", "Берілген куәліктер"), value: totalCerts, sub: t("в этом году", "биыл"), icon: Award, color: "#3B82F6" },
    { label: t("Просроченных", "Мерзімі өткен"), value: totalOverdue, sub: t("требуют действий", "іс-қимыл қажет"), icon: AlertTriangle, color: totalOverdue > 0 ? "#EF4444" : "#10B981" },
  ];

  const actions = [
    { label: t("Управление пользователями", "Пайдаланушыларды басқару"), desc: t("Добавить, редактировать, деактивировать", "Қосу, өңдеу, өшіру"), path: "/admin/users" },
    { label: t("Реестр удостоверений", "Куәліктер тізілімі"), desc: t("Просмотр и проверка всех удостоверений", "Барлық куәліктерді қарау"), path: "/admin/registry" },
    { label: t("Экспорт отчётов", "Есептерді экспорттау"), desc: t("Отчёты и журналы аудита", "Есептер және аудит журналдары"), path: "/admin/reports" },
  ];

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" },
    kpiGrid: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" },
    kpiCard: { background: "white", borderRadius: "12px", padding: "20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #E8ECF0" },
    sectionCard: { background: "white", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #E8ECF0", overflow: "hidden", marginBottom: "24px" },
    sectionHeader: { padding: "16px 20px", borderBottom: "1px solid #E8ECF0", fontSize: "15px", fontWeight: 700, color: "#1A1A1A" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600, textAlign: "left" as const, background: "#F9FAFB", borderBottom: "1px solid #E8ECF0" },
    td: { padding: "12px 16px", fontSize: "13px", color: "#1A1A1A", borderBottom: "1px solid #F3F4F6" },
  };

  return (
    <div style={s.page}>
      <div style={{ marginBottom: "24px" }}>
        <h1 style={{ fontSize: "20px", fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
          {t("Панель администратора", "Әкімші панелі")}
        </h1>
        <p style={{ color: "#6B7280", marginTop: "4px", fontSize: "13px" }}>
          {t("Общий обзор соответствия по сети — КТЖ БЖ Обучение", "Желі бойынша сәйкестік шолуы — КТЖ БҚ Оқыту")}
        </p>
      </div>

      {/* KPIs */}
      <div style={s.kpiGrid}>
        {kpis.map((k, i) => {
          const Icon = k.icon;
          return (
            <div key={i} style={s.kpiCard}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "12px" }}>
                <div style={{ fontSize: "12px", color: "#6B7280", fontWeight: 500 }}>{k.label}</div>
                <div style={{ width: 34, height: 34, borderRadius: "8px", background: k.color + "15", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={17} color={k.color} />
                </div>
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, color: "#1A1A1A", marginBottom: "4px" }}>{k.value}</div>
              <div style={{ fontSize: "12px", color: "#9CA3AF" }}>{k.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Branch Table */}
      <div style={s.sectionCard}>
        <div style={s.sectionHeader}>{t("Соответствие по филиалам", "Филиалдар бойынша сәйкестік")}</div>
        <table style={{ width: "100%", borderCollapse: "collapse" as const }}>
          <thead>
            <tr>
              {[t("Филиал","Филиал"), t("Сотрудники","Қызметкерлер"), t("Соответствуют","Сәйкес"), t("Показатель","Көрсеткіш"), t("Удостоверения","Куәліктер"), t("Просрочено","Мерзімі өтті"), t("Статус","Мәртебе")].map(h => (
                <th key={h} style={s.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BRANCH_STATS.map((branch, i) => {
              const rate = Math.round((branch.compliant / branch.employees) * 100);
              const statusKey = rate >= 90 ? { label: t("Отлично","Үздік"), color: "#10B981" }
                : rate >= 75 ? { label: t("Хорошо","Жақсы"), color: "#3B82F6" }
                : rate >= 60 ? { label: t("Внимание","Назар"), color: "#F59E0B" }
                : { label: t("Критично","Шектен тыс"), color: "#EF4444" };
              return (
                <tr key={i}>
                  <td style={s.td}><span style={{ fontWeight: 600 }}>{branch.name}</span></td>
                  <td style={s.td}>{branch.employees}</td>
                  <td style={s.td}>{branch.compliant}</td>
                  <td style={s.td}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <div style={{ width: 60, height: 5, background: "#E8ECF0", borderRadius: 3 }}>
                        <div style={{ width: `${rate}%`, height: "100%", background: statusKey.color, borderRadius: 3 }} />
                      </div>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: statusKey.color }}>{rate}%</span>
                    </div>
                  </td>
                  <td style={s.td}>{branch.certIssued}</td>
                  <td style={{ ...s.td, color: branch.overdue > 0 ? "#EF4444" : "#10B981", fontWeight: branch.overdue > 0 ? 600 : 400 }}>{branch.overdue}</td>
                  <td style={s.td}>
                    <span style={{ padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600, background: statusKey.color + "18", color: statusKey.color }}>
                      {statusKey.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Quick Actions */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
        {actions.map((a) => (
          <button
            key={a.path}
            onClick={() => navigate(a.path)}
            style={{
              background: "white", border: "1px solid #E8ECF0", borderRadius: "12px",
              padding: "20px", textAlign: "left", cursor: "pointer",
              boxShadow: "0 1px 4px rgba(0,0,0,0.06)", transition: "box-shadow 0.2s",
            }}
            onMouseEnter={e => (e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)")}
            onMouseLeave={e => (e.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)")}
          >
            <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A1A", marginBottom: "6px" }}>{a.label}</div>
            <div style={{ fontSize: "12px", color: "#6B7280" }}>{a.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
