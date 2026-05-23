import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "../../lib/store";
import { AUDIT_LOG, BRANCH_STATS } from "../../lib/mockData";

export default function ReportsPage() {
  const user = useStore((s) => s.user);
  const lang = useStore((s) => s.lang);
  const [, navigate] = useLocation();
  const [exporting, setExporting] = useState<string | null>(null);
  const [exported, setExported] = useState<string[]>([]);

  if (!user) { navigate("/"); return null; }

  function handleExport(type: string) {
    setExporting(type);
    setTimeout(() => {
      setExporting(null);
      setExported((prev) => [...prev, type]);
    }, 2000);
  }

  const reports = [
    {
      id: "mes-compliance",
      title: lang === "ru" ? "Отчёт соответствия МЧС" : "ТЖМ сәйкестік есебі",
      desc: lang === "ru"
        ? "Обязательный квартальный отчёт о соответствии требованиям МЧС"
        : "ТЖМ талаптарына сәйкестік бойынша міндетті тоқсандық есеп",
      format: "XLSX",
      period: "Q1 2025",
      icon: "🏛️",
    },
    {
      id: "cert-registry",
      title: lang === "ru" ? "Экспорт реестра удостоверений" : "Куәліктер тізілімін экспорттау",
      desc: lang === "ru"
        ? "Полный реестр всех выданных удостоверений с QR-кодами верификации"
        : "QR верификация кодтарымен барлық берілген куәліктердің толық тізілімі",
      format: "CSV",
      period: lang === "ru" ? "За всё время" : "Барлық уақыт",
      icon: "📜",
    },
    {
      id: "training-completion",
      title: lang === "ru" ? "Отчёт о завершении обучения" : "Оқуды аяқтау есебі",
      desc: lang === "ru"
        ? "Показатели прохождения обучения сотрудниками по филиалам и курсам"
        : "Филиалдар мен курстар бойынша қызметкерлердің оқуды аяқтау көрсеткіштері",
      format: "XLSX",
      period: "YTD 2025",
      icon: "✅",
    },
    {
      id: "overdue-training",
      title: lang === "ru" ? "Отчёт о просроченных обучениях" : "Мерзімі өткен оқулар есебі",
      desc: lang === "ru"
        ? "Сотрудники с просроченными обязательными требованиями по охране труда"
        : "Міндетті еңбек қорғау оқуының мерзімі өткен қызметкерлер",
      format: "PDF",
      period: lang === "ru" ? "Текущий" : "Ағымдағы",
      icon: "⚠️",
    },
    {
      id: "audit-log",
      title: lang === "ru" ? "Журнал аудита системы" : "Жүйе аудит журналы",
      desc: lang === "ru"
        ? "Полный журнал системных событий, входов и подписаний документов"
        : "Жүйелік оқиғалардың, кіру жазбаларының және құжатқа қол қоюлардың толық журналы",
      format: "CSV",
      period: lang === "ru" ? "Последние 30 дней" : "Соңғы 30 күн",
      icon: "🔍",
    },
  ];

  const tableHeaders = lang === "ru"
    ? ["Филиал", "Требуется", "Соответствуют", "Показатель", "Статус МЧС"]
    : ["Филиал", "Талап етіледі", "Сәйкес келеді", "Көрсеткіш", "ТЖМ мәртебесі"];

  const mesStatusLabel = (rate: number) => {
    if (rate >= 80) return lang === "ru" ? "СООТВЕТСТВУЕТ" : "СӘЙКЕС";
    return lang === "ru" ? "НЕ СООТВЕТСТВУЕТ" : "СӘЙКЕС ЕМЕС";
  };

  return (
    <div style={{ padding: "2rem", background: "#F5F7FA", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ marginBottom: "2rem" }}>
        <h1 style={{ fontSize: "1.75rem", fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
          {lang === "ru" ? "Отчёты и экспорт" : "Есептер және экспорт"}
        </h1>
        <p style={{ color: "#6B7280", marginTop: "0.25rem", fontSize: "0.875rem" }}>
          {lang === "ru"
            ? "Формирование и выгрузка отчётов для регуляторных требований"
            : "Нормативтік талаптар үшін есептерді дайындау және жүктеу"}
        </p>
      </div>

      {/* Report Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
        {reports.map((report) => {
          const isDone = exported.includes(report.id);
          const isExporting = exporting === report.id;
          return (
            <div
              key={report.id}
              style={{
                background: "white",
                border: `1px solid ${isDone ? "#22C55E44" : "#E8ECF0"}`,
                borderRadius: "12px",
                padding: "1.5rem",
                boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.5rem" }}>
                    <span style={{ fontSize: "1.25rem" }}>{report.icon}</span>
                    <h3 style={{ color: "#1A1A1A", margin: 0, fontSize: "1rem", fontWeight: 600 }}>{report.title}</h3>
                  </div>
                  <p style={{ color: "#6B7280", fontSize: "0.8rem", margin: "0 0 1rem 0", lineHeight: 1.5 }}>
                    {report.desc}
                  </p>
                  <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1rem" }}>
                    <span style={{ background: "#F3F4F6", color: "#374151", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.75rem" }}>
                      {report.format}
                    </span>
                    <span style={{ background: "#F3F4F6", color: "#374151", padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.75rem" }}>
                      {report.period}
                    </span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => !isDone && !isExporting && handleExport(report.id)}
                disabled={isExporting}
                style={{
                  width: "100%",
                  background: isDone ? "#F0FDF4" : isExporting ? "#F3F4F6" : "#00B5CC",
                  border: isDone ? "1px solid #22C55E44" : isExporting ? "1px solid #E8ECF0" : "none",
                  color: isDone ? "#22C55E" : isExporting ? "#9CA3AF" : "white",
                  padding: "0.625rem",
                  borderRadius: "8px",
                  cursor: isDone || isExporting ? "default" : "pointer",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  transition: "opacity 0.15s",
                }}
              >
                {isDone
                  ? (lang === "ru" ? "✓ Загружено" : "✓ Жүктелді")
                  : isExporting
                    ? (lang === "ru" ? "Формируется..." : "Дайындалуда...")
                    : `${lang === "ru" ? "Экспорт" : "Экспорт"} ${report.format}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* Branch Summary Table */}
      <div style={{
        background: "white",
        border: "1px solid #E8ECF0",
        borderRadius: "12px",
        overflow: "hidden",
        marginBottom: "2rem",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <div style={{
          padding: "1.25rem 1.5rem",
          borderBottom: "1px solid #E8ECF0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "#1A1A1A", margin: 0 }}>
            {lang === "ru" ? "Сводка по соответствию МЧС" : "ТЖМ сәйкестігі бойынша жиынтық"}
          </h2>
          <span style={{
            background: "#E0F7FA", color: "#00B5CC",
            padding: "0.2rem 0.625rem", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 600,
          }}>
            Q1 2025
          </span>
        </div>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              {tableHeaders.map((h) => (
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
            {BRANCH_STATS.map((b, i) => {
              const rate = Math.round((b.compliant / b.employees) * 100);
              const mesColor = rate >= 80 ? "#22C55E" : "#EF4444";
              return (
                <tr key={b.name} style={{ borderTop: i > 0 ? "1px solid #F3F4F6" : "none" }}>
                  <td style={{ padding: "0.875rem 1rem", color: "#1A1A1A", fontWeight: 500 }}>{b.name}</td>
                  <td style={{ padding: "0.875rem 1rem", color: "#6B7280" }}>{b.employees}</td>
                  <td style={{ padding: "0.875rem 1rem", color: "#6B7280" }}>{b.compliant}</td>
                  <td style={{ padding: "0.875rem 1rem", color: rate >= 80 ? "#22C55E" : "#EF4444", fontWeight: 600 }}>{rate}%</td>
                  <td style={{ padding: "0.875rem 1rem" }}>
                    <span style={{
                      background: mesColor + "18",
                      color: mesColor,
                      padding: "0.2rem 0.625rem",
                      borderRadius: "999px",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                    }}>
                      {mesStatusLabel(rate)}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Audit Log */}
      <div style={{
        background: "white",
        border: "1px solid #E8ECF0",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
      }}>
        <div style={{ padding: "1.25rem 1.5rem", borderBottom: "1px solid #E8ECF0" }}>
          <h2 style={{ fontSize: "1rem", fontWeight: 600, color: "#1A1A1A", margin: 0 }}>
            {lang === "ru" ? "Журнал аудита" : "Аудит журналы"}
          </h2>
        </div>
        <div style={{ maxHeight: "320px", overflowY: "auto" }}>
          {AUDIT_LOG.map((entry, i) => (
            <div
              key={i}
              style={{
                padding: "0.875rem 1.5rem",
                borderTop: i > 0 ? "1px solid #F3F4F6" : "none",
                display: "flex",
                alignItems: "flex-start",
                gap: "1rem",
              }}
            >
              <div style={{
                fontFamily: "monospace",
                fontSize: "0.75rem",
                color: "#9CA3AF",
                whiteSpace: "nowrap",
                paddingTop: "1px",
              }}>
                {entry.timestamp}
              </div>
              <div style={{ flex: 1 }}>
                <span style={{
                  background:
                    entry.type === "auth" ? "#EFF6FF"
                    : entry.type === "sign" ? "#E0F7FA"
                    : "#F0FDF4",
                  color:
                    entry.type === "auth" ? "#3B82F6"
                    : entry.type === "sign" ? "#00B5CC"
                    : "#22C55E",
                  padding: "0.15rem 0.4rem",
                  borderRadius: "3px",
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  marginRight: "0.5rem",
                  textTransform: "uppercase",
                }}>
                  {entry.type}
                </span>
                <span style={{ color: "#374151", fontSize: "0.875rem" }}>{entry.action}</span>
              </div>
              <div style={{ color: "#9CA3AF", fontSize: "0.8rem", whiteSpace: "nowrap" }}>{entry.user}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
