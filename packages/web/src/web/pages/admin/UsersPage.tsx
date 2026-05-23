import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "../../lib/store";
import { EMPLOYEES } from "../../lib/mockData";

const ROLE_LABELS: Record<string, { ru: string; kz: string }> = {
  student: { ru: 'Слушатель', kz: 'Тыңдаушы' },
  instructor: { ru: 'Преподаватель', kz: 'Оқытушы' },
  pdek: { ru: 'Член ПДЭК', kz: 'ТДЭК мүшесі' },
  admin: { ru: 'Администратор', kz: 'Әкімші' },
};

const STATUS_LABELS: Record<string, { ru: string; kz: string }> = {
  active: { ru: 'Активен', kz: 'Белсенді' },
  inactive: { ru: 'Неактивен', kz: 'Белсенді емес' },
};

const COMPLIANCE_LABELS: Record<string, { ru: string; kz: string }> = {
  compliant: { ru: 'Соответствует', kz: 'Сәйкес келеді' },
  'non-compliant': { ru: 'Не соответствует', kz: 'Сәйкес келмейді' },
  pending: { ru: 'На рассмотрении', kz: 'Қарауда' },
};

export default function UsersPage() {
  const user = useStore((s) => s.user);
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showImport, setShowImport] = useState(false);
  const [importing, setImporting] = useState(false);
  const [importDone, setImportDone] = useState(false);

  if (!user) { navigate("/"); return null; }

  const filtered = EMPLOYEES.filter((e) => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) ||
      e.position?.toLowerCase().includes(search.toLowerCase()) ||
      e.branch.toLowerCase().includes(search.toLowerCase());
    const matchRole = filterRole === "all" || e.role === filterRole;
    const matchStatus = filterStatus === "all" || e.status === filterStatus;
    return matchSearch && matchRole && matchStatus;
  });

  function handleSapImport() {
    setShowImport(true);
    setImporting(true);
    setImportDone(false);
    setTimeout(() => { setImporting(false); setImportDone(true); }, 2500);
  }

  const statusColor = (s: string) =>
    s === "active" ? "#22C55E" : s === "inactive" ? "#EF4444" : "#F59E0B";
  const complianceColor = (c: string) =>
    c === "compliant" ? "#22C55E" : c === "non-compliant" ? "#EF4444" : "#F59E0B";

  const inputStyle: React.CSSProperties = {
    background: "white",
    border: "1px solid #E8ECF0",
    color: "#1A1A1A",
    padding: "0.5rem 0.875rem",
    borderRadius: "8px",
    fontSize: "0.875rem",
    outline: "none",
  };

  return (
    <div style={{ padding: "2rem", background: "#F5F7FA", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "2rem" }}>
        <div>
          <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
            {lang === "ru" ? "Управление пользователями" : "Пайдаланушыларды басқару"}
          </h1>
          <p style={{ color: "#6B7280", marginTop: "0.25rem", fontSize: "0.875rem" }}>
            {filtered.length} {lang === "ru" ? "из" : "/"} {EMPLOYEES.length} {lang === "ru" ? "сотрудников" : "қызметкер"}
          </p>
        </div>
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <button
            onClick={handleSapImport}
            style={{
              background: "white",
              border: "1px solid #E8ECF0",
              color: "#1A1A1A",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: "pointer",
              fontSize: "0.875rem",
              fontWeight: 500,
            }}
          >
            ↓ {lang === "ru" ? "Импорт из SAP" : "SAP-тан импорт"}
          </button>
          <button
            style={{
              background: "#00B5CC",
              border: "none",
              color: "white",
              padding: "0.5rem 1rem",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: 600,
              fontSize: "0.875rem",
            }}
          >
            + {lang === "ru" ? "Добавить сотрудника" : "Қызметкер қосу"}
          </button>
        </div>
      </div>

      {/* SAP Import Modal */}
      {showImport && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 100,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>
          <div style={{
            background: "white",
            border: "1px solid #E8ECF0",
            borderRadius: "16px",
            padding: "2rem",
            width: "420px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
          }}>
            <h3 style={{ color: "#1A1A1A", marginTop: 0, marginBottom: "1rem", fontSize: "1.1rem", fontWeight: 700 }}>
              {lang === "ru" ? "Интеграция SAP HR" : "SAP HR интеграциясы"}
            </h3>
            {importing ? (
              <>
                <div style={{ color: "#6B7280", marginBottom: "1rem", fontSize: "0.875rem" }}>
                  {lang === "ru" ? "Подключение к модулю SAP HR..." : "SAP HR модуліне қосылу..."}
                </div>
                <div style={{
                  background: "#F9FAFB", borderRadius: "8px", padding: "1rem",
                  fontFamily: "monospace", fontSize: "0.75rem", color: "#22C55E",
                  marginBottom: "1rem", border: "1px solid #E8ECF0",
                }}>
                  <div>&gt; {lang === "ru" ? "Аутентификация через SAP-шлюз..." : "SAP шлюзі арқылы аутентификация..."}</div>
                  <div style={{ marginTop: "0.5rem" }}>&gt; {lang === "ru" ? "Получение записей сотрудников..." : "Қызметкер жазбаларын алу..."}</div>
                  <div style={{ marginTop: "0.5rem", color: "#F59E0B" }}>&gt; {lang === "ru" ? "Обработка 247 записей..." : "247 жазба өңделуде..."}</div>
                </div>
                <div style={{ height: "4px", background: "#E8ECF0", borderRadius: "2px" }}>
                  <div style={{ width: "60%", height: "100%", background: "#00B5CC", borderRadius: "2px" }} />
                </div>
              </>
            ) : importDone ? (
              <>
                <div style={{ color: "#22C55E", fontSize: "1rem", fontWeight: 600, marginBottom: "0.75rem" }}>
                  ✓ {lang === "ru" ? "Импорт завершён" : "Импорт аяқталды"}
                </div>
                <div style={{
                  background: "#F9FAFB", borderRadius: "8px", padding: "1rem",
                  fontFamily: "monospace", fontSize: "0.75rem", color: "#6B7280",
                  marginBottom: "1.5rem", border: "1px solid #E8ECF0",
                }}>
                  <div style={{ color: "#22C55E" }}>&gt; {lang === "ru" ? "247 записей обработано" : "247 жазба өңделді"}</div>
                  <div style={{ marginTop: "0.25rem" }}>&gt; {lang === "ru" ? "3 новых сотрудника добавлено" : "3 жаңа қызметкер қосылды"}</div>
                  <div style={{ marginTop: "0.25rem" }}>&gt; {lang === "ru" ? "12 записей обновлено" : "12 жазба жаңартылды"}</div>
                  <div style={{ marginTop: "0.25rem" }}>&gt; {lang === "ru" ? "0 ошибок" : "0 қате"}</div>
                </div>
                <button
                  onClick={() => setShowImport(false)}
                  style={{
                    background: "#00B5CC", border: "none", color: "white",
                    padding: "0.625rem 1.5rem", borderRadius: "8px", cursor: "pointer", fontWeight: 600,
                  }}
                >
                  {lang === "ru" ? "Готово" : "Дайын"}
                </button>
              </>
            ) : null}
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={lang === "ru" ? "Поиск по имени, должности, филиалу..." : "Аты, лауазымы, филиал бойынша іздеу..."}
          style={{ ...inputStyle, flex: 1 }}
        />
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          <option value="all">{lang === "ru" ? "Все роли" : "Барлық рөлдер"}</option>
          <option value="student">{lang === "ru" ? "Слушатель" : "Тыңдаушы"}</option>
          <option value="instructor">{lang === "ru" ? "Преподаватель" : "Оқытушы"}</option>
          <option value="pdek">{lang === "ru" ? "Член ПДЭК" : "ТДЭК мүшесі"}</option>
          <option value="admin">{lang === "ru" ? "Администратор" : "Әкімші"}</option>
        </select>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          <option value="all">{lang === "ru" ? "Все статусы" : "Барлық мәртебелер"}</option>
          <option value="active">{lang === "ru" ? "Активен" : "Белсенді"}</option>
          <option value="inactive">{lang === "ru" ? "Неактивен" : "Белсенді емес"}</option>
        </select>
      </div>

      {/* Table */}
      <div style={{
        background: "white",
        border: "1px solid #E8ECF0",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              {[
                lang === "ru" ? "Сотрудник" : "Қызметкер",
                lang === "ru" ? "Должность" : "Лауазымы",
                lang === "ru" ? "Филиал" : "Филиал",
                lang === "ru" ? "Роль" : "Рөл",
                lang === "ru" ? "Статус" : "Мәртебе",
                lang === "ru" ? "Соответствие" : "Сәйкестік",
                lang === "ru" ? "Действия" : "Іс-қимылдар",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "0.75rem 1rem",
                    textAlign: "left",
                    fontSize: "0.7rem",
                    color: "#6B7280",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                    borderBottom: "1px solid #E8ECF0",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((emp, i) => (
              <tr
                key={emp.id}
                style={{ borderTop: i > 0 ? "1px solid #F3F4F6" : "none" }}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#FAFBFC")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
              >
                <td style={{ padding: "0.875rem 1rem" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
                    <div style={{
                      width: "32px", height: "32px", borderRadius: "50%",
                      background: "#E0F7FA",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: "0.75rem", color: "#00B5CC", fontWeight: 700, flexShrink: 0,
                    }}>
                      {emp.name.split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                    </div>
                    <div>
                      <div style={{ color: "#1A1A1A", fontWeight: 500, fontSize: "0.875rem" }}>{emp.name}</div>
                      <div style={{ color: "#9CA3AF", fontSize: "0.75rem" }}>ID: {emp.id}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: "0.875rem 1rem", color: "#6B7280", fontSize: "0.875rem" }}>
                  {emp.position || (emp as any).title || "—"}
                </td>
                <td style={{ padding: "0.875rem 1rem", color: "#6B7280", fontSize: "0.875rem" }}>{emp.branch}</td>
                <td style={{ padding: "0.875rem 1rem" }}>
                  <span style={{
                    background: "#F3F4F6", color: "#374151",
                    padding: "0.2rem 0.5rem", borderRadius: "4px",
                    fontSize: "0.75rem", fontWeight: 500,
                  }}>
                    {ROLE_LABELS[emp.role]?.[lang] ?? emp.role}
                  </span>
                </td>
                <td style={{ padding: "0.875rem 1rem" }}>
                  <span style={{
                    background: statusColor(emp.status) + "18",
                    color: statusColor(emp.status),
                    padding: "0.2rem 0.5rem", borderRadius: "999px",
                    fontSize: "0.75rem", fontWeight: 600,
                  }}>
                    {STATUS_LABELS[emp.status]?.[lang] ?? emp.status}
                  </span>
                </td>
                <td style={{ padding: "0.875rem 1rem" }}>
                  <span style={{
                    background: complianceColor(emp.compliance) + "18",
                    color: complianceColor(emp.compliance),
                    padding: "0.2rem 0.5rem", borderRadius: "999px",
                    fontSize: "0.75rem", fontWeight: 600,
                  }}>
                    {COMPLIANCE_LABELS[emp.compliance]?.[lang] ?? emp.compliance}
                  </span>
                </td>
                <td style={{ padding: "0.875rem 1rem" }}>
                  <div style={{ display: "flex", gap: "0.5rem" }}>
                    <button style={{
                      background: "white", border: "1px solid #E8ECF0", color: "#374151",
                      padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer", fontSize: "0.75rem",
                    }}>
                      {lang === "ru" ? "Изменить" : "Өзгерту"}
                    </button>
                    <button style={{
                      background: "white", border: "1px solid #FEE2E2", color: "#EF4444",
                      padding: "0.25rem 0.5rem", borderRadius: "4px", cursor: "pointer", fontSize: "0.75rem",
                    }}>
                      {lang === "ru" ? "Деактив." : "Өшіру"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: "3rem", textAlign: "center", color: "#9CA3AF" }}>
            {lang === "ru" ? "Сотрудники не найдены" : "Қызметкерлер табылмады"}
          </div>
        )}
      </div>
    </div>
  );
}
