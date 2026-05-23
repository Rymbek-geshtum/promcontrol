import { useState } from "react";
import { useLocation } from "wouter";
import { useStore } from "../../lib/store";
import { CERTIFICATES } from "../../lib/mockData";

function generateQR(seed: string, size = 5): boolean[][] {
  const grid: boolean[][] = [];
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) & 0xffffffff;
  }
  for (let r = 0; r < size; r++) {
    grid[r] = [];
    for (let c = 0; c < size; c++) {
      grid[r][c] = Boolean((hash >> ((r * size + c) % 32)) & 1);
    }
  }
  grid[0][0] = grid[0][1] = grid[1][0] = true;
  grid[0][size - 1] = grid[0][size - 2] = grid[1][size - 1] = true;
  grid[size - 1][0] = grid[size - 1][1] = grid[size - 2][0] = true;
  return grid;
}

function QRIcon({ value, px = 32 }: { value: string; px?: number }) {
  const grid = generateQR(value);
  const cell = px / grid.length;
  return (
    <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`}>
      {grid.flatMap((row, r) =>
        row.map((on, c) =>
          on ? (
            <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="#00B5CC" />
          ) : null
        )
      )}
    </svg>
  );
}

export default function RegistryPage() {
  const user = useStore((s) => s.user);
  const lang = useStore((s) => s.lang);
  const [, navigate] = useLocation();
  const [search, setSearch] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [selected, setSelected] = useState<typeof CERTIFICATES[0] | null>(null);

  if (!user) { navigate("/"); return null; }

  const filtered = CERTIFICATES.filter((c) => {
    const matchSearch =
      c.recipientName.toLowerCase().includes(search.toLowerCase()) ||
      c.number.toLowerCase().includes(search.toLowerCase()) ||
      c.course.toLowerCase().includes(search.toLowerCase());
    const matchType = filterType === "all" || c.type === filterType;
    return matchSearch && matchType;
  });

  const types = Array.from(new Set(CERTIFICATES.map((c) => c.type)));

  const statusColor = (s: string) =>
    s === "active" ? "#22C55E" : s === "expired" ? "#EF4444" : "#F59E0B";

  const statusLabel = (s: string) => {
    if (s === "active") return lang === "ru" ? "Активен" : "Белсенді";
    if (s === "expired") return lang === "ru" ? "Истёк" : "Мерзімі өтті";
    return s;
  };

  const tableHeaders = lang === "ru"
    ? ["QR", "Удостоверение №", "Получатель", "Курс", "Тип", "Балл", "Выдано", "Истекает", "Статус"]
    : ["QR", "Куәлік №", "Алушы", "Курс", "Түрі", "Ұпай", "Берілді", "Мерзімі", "Мәртебе"];

  const modalFields = (cert: typeof CERTIFICATES[0]) => [
    { label: lang === "ru" ? "Получатель" : "Алушы", value: cert.recipientName },
    { label: lang === "ru" ? "Курс" : "Курс", value: cert.course },
    { label: lang === "ru" ? "Тип" : "Түрі", value: cert.type },
    { label: lang === "ru" ? "Балл" : "Ұпай", value: `${cert.score}%` },
    { label: lang === "ru" ? "Выдано" : "Берілді", value: cert.issueDate },
    { label: lang === "ru" ? "Истекает" : "Мерзімі", value: cert.expiryDate },
    { label: lang === "ru" ? "Подписано" : "Қол қойған", value: cert.signedBy },
    { label: lang === "ru" ? "Статус" : "Мәртебе", value: statusLabel(cert.status) },
  ];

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
            {lang === "ru" ? "Реестр удостоверений" : "Куәліктер тізілімі"}
          </h1>
          <p style={{ color: "#6B7280", marginTop: "0.25rem", fontSize: "0.875rem" }}>
            {lang === "ru" ? `Найдено: ${filtered.length}` : `Табылды: ${filtered.length}`}
          </p>
        </div>
        <button style={{
          background: "white",
          border: "1px solid #E8ECF0",
          color: "#1A1A1A",
          padding: "0.5rem 1rem",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "0.875rem",
          fontWeight: 500,
        }}>
          ↓ {lang === "ru" ? "Экспорт CSV" : "CSV экспорт"}
        </button>
      </div>

      {/* Detail Modal */}
      {selected && (
        <div
          style={{
            position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 100,
            display: "flex", alignItems: "center", justifyContent: "center",
          }}
          onClick={() => setSelected(null)}
        >
          <div
            style={{
              background: "white",
              border: "1px solid #E8ECF0",
              borderRadius: "16px",
              padding: "2rem",
              width: "440px",
              boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1.5rem" }}>
              <div>
                <h3 style={{ color: "#1A1A1A", margin: 0, marginBottom: "0.25rem", fontSize: "1.1rem", fontWeight: 700 }}>
                  {lang === "ru" ? "Детали удостоверения" : "Куәлік мәліметтері"}
                </h3>
                <div style={{ color: "#9CA3AF", fontSize: "0.75rem", fontFamily: "monospace" }}>{selected.number}</div>
              </div>
              <QRIcon value={selected.number} px={64} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              {modalFields(selected).map((f) => (
                <div
                  key={f.label}
                  style={{
                    background: "#F9FAFB",
                    border: "1px solid #E8ECF0",
                    borderRadius: "8px",
                    padding: "0.75rem",
                  }}
                >
                  <div style={{ fontSize: "0.7rem", color: "#9CA3AF", marginBottom: "0.25rem", textTransform: "uppercase", letterSpacing: "0.04em" }}>
                    {f.label}
                  </div>
                  <div style={{
                    color: (f.label === (lang === "ru" ? "Статус" : "Мәртебе"))
                      ? statusColor(selected.status)
                      : "#1A1A1A",
                    fontSize: "0.875rem",
                    fontWeight: 500,
                  }}>
                    {f.value}
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem" }}>
              <button style={{
                flex: 1, background: "#00B5CC", border: "none", color: "white",
                padding: "0.625rem", borderRadius: "8px", cursor: "pointer", fontWeight: 600, fontSize: "0.875rem",
              }}>
                {lang === "ru" ? "Скачать PDF" : "PDF жүктеу"}
              </button>
              <button
                onClick={() => setSelected(null)}
                style={{
                  flex: 1, background: "white", border: "1px solid #E8ECF0", color: "#374151",
                  padding: "0.625rem", borderRadius: "8px", cursor: "pointer", fontSize: "0.875rem",
                }}
              >
                {lang === "ru" ? "Закрыть" : "Жабу"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Filters */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem" }}>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={lang === "ru" ? "Поиск по имени, номеру, курсу..." : "Аты, нөмір, курс бойынша іздеу..."}
          style={{ ...inputStyle, flex: 1 }}
        />
        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          style={{ ...inputStyle, cursor: "pointer" }}
        >
          <option value="all">{lang === "ru" ? "Все типы" : "Барлық түрлер"}</option>
          {types.map((t) => <option key={t} value={t}>{t}</option>)}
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
              {tableHeaders.map((h) => (
                <th
                  key={h}
                  style={{
                    padding: "0.75rem 0.875rem",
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
            {filtered.map((cert, i) => (
              <tr
                key={cert.id}
                style={{ borderTop: i > 0 ? "1px solid #F3F4F6" : "none", cursor: "pointer" }}
                onClick={() => setSelected(cert)}
                onMouseEnter={(e) => (e.currentTarget.style.background = "#F5F7FA")}
                onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
              >
                <td style={{ padding: "0.75rem 0.875rem" }}><QRIcon value={cert.number} px={28} /></td>
                <td style={{ padding: "0.75rem 0.875rem", color: "#00B5CC", fontFamily: "monospace", fontSize: "0.8rem", fontWeight: 600 }}>
                  {cert.number}
                </td>
                <td style={{ padding: "0.75rem 0.875rem", color: "#1A1A1A", fontSize: "0.875rem" }}>{cert.recipientName}</td>
                <td style={{ padding: "0.75rem 0.875rem", color: "#6B7280", fontSize: "0.8rem" }}>{cert.course}</td>
                <td style={{ padding: "0.75rem 0.875rem" }}>
                  <span style={{
                    background: "#F3F4F6", color: "#374151",
                    padding: "0.2rem 0.5rem", borderRadius: "4px", fontSize: "0.75rem",
                  }}>
                    {cert.type}
                  </span>
                </td>
                <td style={{
                  padding: "0.75rem 0.875rem",
                  color: cert.score >= 80 ? "#22C55E" : "#F59E0B",
                  fontWeight: 600, fontSize: "0.875rem",
                }}>
                  {cert.score}%
                </td>
                <td style={{ padding: "0.75rem 0.875rem", color: "#6B7280", fontSize: "0.8rem" }}>{cert.issueDate}</td>
                <td style={{ padding: "0.75rem 0.875rem", color: "#6B7280", fontSize: "0.8rem" }}>{cert.expiryDate}</td>
                <td style={{ padding: "0.75rem 0.875rem" }}>
                  <span style={{
                    background: statusColor(cert.status) + "18",
                    color: statusColor(cert.status),
                    padding: "0.2rem 0.5rem", borderRadius: "999px", fontSize: "0.75rem", fontWeight: 600,
                  }}>
                    {statusLabel(cert.status)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filtered.length === 0 && (
          <div style={{ padding: "3rem", textAlign: "center", color: "#9CA3AF" }}>
            {lang === "ru" ? "Удостоверения не найдены" : "Куәліктер табылмады"}
          </div>
        )}
      </div>
    </div>
  );
}
