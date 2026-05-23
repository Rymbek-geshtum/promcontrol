import { useState } from "react";
import { useStore } from "../../lib/store";
import { ArrowLeft, Pencil, Trash2, Search, CheckCircle2, XCircle, Clock, X, Building2, Users, Phone, Mail } from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const COMPANIES = [
  { name: 'ТОО "Компания 1"', count: 349, contact: "Кайрат Абильдин", phone: "+7 700 123 45 78", email: "info@company1.com" },
  { name: 'ТОО "Компания 2"', count: 500, contact: "Мурат Гудини",    phone: "+7 700 198 56 23", email: "info@company2.com" },
  { name: 'ТОО "Компания 3"', count: 700, contact: "Антон Иглесиас",  phone: "+7 700 198 56 23", email: "info@company3.com" },
  { name: 'ТОО "Компания 4"', count: 250, contact: "Леонард Давинчев",phone: "+7 700 198 56 23", email: "info@company4.com" },
];

const POSITIONS = [
  "Машинист электровоза", "Помощник машиниста", "Инженер ОТиПБ", "Слесарь-ремонтник",
  "Электромонтёр", "Начальник смены", "Оператор ПУ", "Инженер-технолог",
  "Бухгалтер", "HR-специалист", "Юрист", "ИТ-специалист",
];
const DEPTS = ["Производство", "ОТиПБ", "Бухгалтерия", "HR", "Логистика", "ИТ", "Юридический", "Технический"];
const COURSES = [
  "Безопасность и охрана труда", "Электробезопасность", "Промышленная безопасность",
  "Пожарно-технический минимум", "Охрана труда (вводный)", "Первая помощь",
];

function genEmployees(companyIdx: number) {
  const names = [
    "Асанов Марат Бекович","Дюсенов Ерлан Сейткалиевич","Жаксыбеков Нурлан Маратович",
    "Мухамедова Айгерим Асановна","Байжанова Гульнур Сериковна","Досов Ерболат Кайратович",
    "Нурланова Зарина Маратовна","Касымов Бейбут Нурланович","Алтынбекова Меруерт Алибековна",
    "Исмаилов Тимур Русланович","Бекова Айнур Алибековна","Турганбаев Санжар Маратович",
    "Абдрахманов Серик Ержанович","Ахметова Камила Нуровна","Беков Алмас Дулатович",
    "Галиева Динара Рустемовна","Есенов Нурбек Маратович","Жакупов Марат Болатович",
  ];
  const results: ("passed"|"failed"|"pending")[] = ["passed","passed","failed","passed","failed","pending","passed","failed","passed","passed","failed","pending","passed","passed","failed","pending","passed","passed"];
  const count = [8, 12, 10, 6][companyIdx] ?? 8;
  return Array.from({ length: count }, (_, i) => ({
    id: String(i),
    name: names[i % names.length],
    position: POSITIONS[(i * 3 + companyIdx * 2) % POSITIONS.length],
    dept: DEPTS[(i + companyIdx) % DEPTS.length],
    course: COURSES[(i * 2 + companyIdx) % COURSES.length],
    result: results[i % results.length],
    date: `${(10 + i).toString().padStart(2, "0")}.05.2026`,
  }));
}

const COMPANY_EMPLOYEES: Record<number, ReturnType<typeof genEmployees>> = {
  0: genEmployees(0), 1: genEmployees(1), 2: genEmployees(2), 3: genEmployees(3),
};

const RESULT_CONFIG = {
  passed:  { color: "#10B981", bg: "#ECFDF5", icon: CheckCircle2, ru: "Сдал",     kz: "Тапсырды" },
  failed:  { color: "#EF4444", bg: "#FEF2F2", icon: XCircle,      ru: "Не сдал",  kz: "Тапсырмады" },
  pending: { color: "#F59E0B", bg: "#FFFBEB", icon: Clock,        ru: "Ожидание", kz: "Күту" },
};

// ─── MODALS ───────────────────────────────────────────────────────────────────

function CreateModal({ lang, onClose }: { lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [form, setForm] = useState({ name: "", contact: "", phone: "", email: "" });
  const field: React.CSSProperties = { width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" };
  const label: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 4, display: "block" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 440, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{t("Создать предприятие", "Кәсіпорын жасау")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { key: "name",    ru: "Наименование",      kz: "Атауы" },
            { key: "contact", ru: "Контактное лицо",   kz: "Байланыс тұлғасы" },
            { key: "phone",   ru: "Телефон",           kz: "Телефон" },
            { key: "email",   ru: "E-mail",            kz: "E-mail" },
          ].map(f => (
            <div key={f.key}>
              <label style={label}>{t(f.ru, f.kz)}</label>
              <input style={field} value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>{t("Отмена", "Бас тарту")}</button>
          <button onClick={onClose} style={{ padding: "9px 20px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t("Создать", "Жасау")}</button>
        </div>
      </div>
    </div>
  );
}

function EditModal({ company, lang, onClose }: { company: typeof COMPANIES[0]; lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [form, setForm] = useState({ name: company.name, contact: company.contact, phone: company.phone, email: company.email });
  const field: React.CSSProperties = { width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" };
  const label: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 4, display: "block" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 440, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{t("Редактировать предприятие", "Кәсіпорынды өзгерту")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            { key: "name",    ru: "Наименование",      kz: "Атауы" },
            { key: "contact", ru: "Контактное лицо",   kz: "Байланыс тұлғасы" },
            { key: "phone",   ru: "Телефон",           kz: "Телефон" },
            { key: "email",   ru: "E-mail",            kz: "E-mail" },
          ].map(f => (
            <div key={f.key}>
              <label style={label}>{t(f.ru, f.kz)}</label>
              <input style={field} value={(form as any)[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>{t("Отмена", "Бас тарту")}</button>
          <button onClick={onClose} style={{ padding: "9px 20px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t("Сохранить", "Сақтау")}</button>
        </div>
      </div>
    </div>
  );
}

function DeleteModal({ company, lang, onClose }: { company: typeof COMPANIES[0]; lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 400, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#EF4444" }}>{t("Удалить предприятие", "Кәсіпорынды жою")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <p style={{ margin: "0 0 20px", fontSize: 14, color: "#374151", lineHeight: 1.6 }}>
          {t(`Вы уверены, что хотите удалить "${company.name}"? Это действие необратимо.`,
             `"${company.name}" кәсіпорынын жойғыңыз келетініне сенімдісіз бе? Бұл әрекетті болдырмауға болмайды.`)}
        </p>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>{t("Отмена", "Бас тарту")}</button>
          <button onClick={onClose} style={{ padding: "9px 20px", background: "#EF4444", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t("Удалить", "Жою")}</button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN ─────────────────────────────────────────────────────────────────────

export default function CompaniesPage() {
  const lang = useStore((s) => s.lang);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [modal, setModal] = useState<"create" | "edit" | "delete" | null>(null);
  const [search, setSearch] = useState("");
  const [empSearch, setEmpSearch] = useState("");
  const [resultFilter, setResultFilter] = useState<"all" | "passed" | "failed" | "pending">("all");

  const btn: React.CSSProperties = { display: "flex", alignItems: "center", gap: 6, padding: "9px 18px", borderRadius: 8, border: "1px solid #E5E7EB", cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#1A1A1A", background: "white" };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "12px 16px", fontSize: 12, color: "#6B7280", fontWeight: 600, textAlign: "left" };
  const td: React.CSSProperties = { padding: "12px 16px", fontSize: 13, color: "#1A1A1A" };

  const toggleSelect = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(selected);
    s.has(i) ? s.delete(i) : s.add(i);
    setSelected(s);
  };

  // ── DETAIL VIEW ──
  if (openIdx !== null) {
    const company = COMPANIES[openIdx];
    const employees = COMPANY_EMPLOYEES[openIdx] || [];
    const filtered = employees.filter(emp => {
      const matchFilter = resultFilter === "all" || emp.result === resultFilter;
      const matchSearch = emp.name.toLowerCase().includes(empSearch.toLowerCase()) ||
        emp.position.toLowerCase().includes(empSearch.toLowerCase()) ||
        emp.dept.toLowerCase().includes(empSearch.toLowerCase());
      return matchFilter && matchSearch;
    });
    const passedCount = employees.filter(e => e.result === "passed").length;
    const failedCount = employees.filter(e => e.result === "failed").length;
    const pendingCount = employees.filter(e => e.result === "pending").length;

    return (
      <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
        <button onClick={() => { setOpenIdx(null); setEmpSearch(""); setResultFilter("all"); }}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 14, marginBottom: 20, padding: 0 }}>
          <ArrowLeft size={16} />{t("Назад к предприятиям", "Кәсіпорындарға оралу")}
        </button>

        {/* Company info card */}
        <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div style={{ width: 48, height: 48, background: "#E0F7FA", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Building2 size={22} color="#00B5CC" />
              </div>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>{company.name}</h2>
                <div style={{ marginTop: 4, display: "flex", gap: 16, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
                    <Users size={13} />{company.contact}
                  </span>
                  <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
                    <Phone size={13} />{company.phone}
                  </span>
                  <span style={{ fontSize: 13, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
                    <Mail size={13} />{company.email}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div style={{ display: "flex", gap: 12, marginTop: 16, flexWrap: "wrap" }}>
            {[
              { label: t("Сотрудников", "Қызметкер"),  value: employees.length, color: "#1A1A1A", bg: "#F5F7FA" },
              { label: t("Сдали",       "Тапсырды"),   value: passedCount,      color: "#10B981", bg: "#ECFDF5" },
              { label: t("Не сдали",    "Тапсырмады"), value: failedCount,      color: "#EF4444", bg: "#FEF2F2" },
              { label: t("Ожидание",    "Күту"),       value: pendingCount,     color: "#F59E0B", bg: "#FFFBEB" },
            ].map(stat => (
              <div key={stat.label} style={{ background: stat.bg, borderRadius: 8, padding: "10px 16px", minWidth: 90, textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 4, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: 3 }}>
            {(["all","passed","failed","pending"] as const).map(f => {
              const labels = { all: t("Все","Барлығы"), passed: t("Сдали","Тапсырды"), failed: t("Не сдали","Тапсырмады"), pending: t("Ожидание","Күту") };
              const colors = { all: "#1A1A1A", passed: "#10B981", failed: "#EF4444", pending: "#F59E0B" };
              return (
                <button key={f} onClick={() => setResultFilter(f)}
                  style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, background: resultFilter === f ? "#F5F7FA" : "transparent", color: resultFilter === f ? colors[f] : "#6B7280" }}>
                  {labels[f]}
                </button>
              );
            })}
          </div>
          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
            <input value={empSearch} onChange={e => setEmpSearch(e.target.value)} placeholder={t("Поиск...", "Іздеу...")}
              style={{ paddingLeft: 30, padding: "8px 12px 8px 30px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 200, background: "white" }} />
          </div>
        </div>

        {/* Employees table */}
        <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                <th style={{ ...th, width: 40 }}>№</th>
                <th style={th}>{t("ФИО", "Аты-жөні")}</th>
                <th style={th}>{t("Должность", "Лауазым")}</th>
                <th style={th}>{t("Подразделение", "Бөлім")}</th>
                <th style={th}>{t("Курс", "Курс")}</th>
                <th style={{ ...th, width: 100 }}>{t("Дата", "Күні")}</th>
                <th style={{ ...th, width: 140 }}>{t("Статус", "Мәртебе")}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((emp, idx) => {
                const rc = RESULT_CONFIG[emp.result];
                const Icon = rc.icon;
                return (
                  <tr key={emp.id} style={{ borderBottom: "1px solid #F3F4F6" }}>
                    <td style={{ ...td, color: "#9CA3AF" }}>{idx + 1}</td>
                    <td style={{ ...td, fontWeight: 500 }}>{emp.name}</td>
                    <td style={{ ...td, color: "#374151" }}>{emp.position}</td>
                    <td style={{ ...td, color: "#6B7280" }}>{emp.dept}</td>
                    <td style={{ ...td, color: "#6B7280", fontSize: 12 }}>{emp.course}</td>
                    <td style={{ ...td, color: "#9CA3AF", fontSize: 12 }}>{emp.date}</td>
                    <td style={td}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: rc.bg, color: rc.color }}>
                        <Icon size={12} />{lang === "ru" ? rc.ru : rc.kz}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr><td colSpan={7} style={{ padding: "2rem", textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>{t("Нет сотрудников", "Қызметкерлер жоқ")}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // ── LIST VIEW ──
  const firstSelected = selected.size > 0 ? [...selected][0] : null;
  const filteredCompanies = COMPANIES.filter(c => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>{t("Предприятия", "Кәсіпорындар")}</h1>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <button style={primaryBtn} onClick={() => setModal("create")}>{t("Создать", "Жасау")}</button>
        <button style={btn} onClick={() => firstSelected !== null && setModal("edit")} disabled={selected.size !== 1}>
          <Pencil size={15} />{t("Редактировать", "Өзгерту")}
        </button>
        <button style={{ ...btn, color: selected.size === 0 ? "#9CA3AF" : "#EF4444" }}
          onClick={() => firstSelected !== null && setModal("delete")} disabled={selected.size === 0}>
          <Trash2 size={15} color={selected.size === 0 ? "#9CA3AF" : "#EF4444"} />{t("Удалить", "Жою")}
        </button>
        <div style={{ flex: 1 }} />
        <div style={{ position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder={t("Поиск...", "Іздеу...")}
            style={{ paddingLeft: 32, padding: "9px 14px 9px 32px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 220, background: "white" }} />
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
              <th style={{ ...th, width: 44 }}>
                <input type="checkbox"
                  checked={filteredCompanies.length > 0 && filteredCompanies.every((_, i) => selected.has(i))}
                  onClick={e => e.stopPropagation()}
                  onChange={e => {
                    if (e.target.checked) setSelected(new Set(filteredCompanies.map((_, i) => i)));
                    else setSelected(new Set());
                  }} />
              </th>
              <th style={{ ...th, flex: 2 } as React.CSSProperties}>{t("Предприятие", "Кәсіпорын")}</th>
              <th style={{ ...th, width: 120 }}>{t("Численность", "Саны")}</th>
              <th style={{ ...th, flex: 2 } as React.CSSProperties}>{t("Контактное лицо", "Байланыс тұлғасы")}</th>
              <th style={{ ...th, flex: 1.5 } as React.CSSProperties}>{t("Телефон", "Телефон")}</th>
              <th style={{ ...th, flex: 2 } as React.CSSProperties}>E-mail</th>
            </tr>
          </thead>
          <tbody>
            {filteredCompanies.map((row, i) => (
              <tr key={i}
                style={{ borderBottom: "1px solid #F3F4F6", background: selected.has(i) ? "#F0FBFD" : "white", cursor: "pointer" }}
                onClick={() => setOpenIdx(i)}>
                <td style={td} onClick={e => e.stopPropagation()}>
                  <input type="checkbox" checked={selected.has(i)} onChange={() => {}} onClick={e => toggleSelect(i, e)} style={{ cursor: "pointer" }} />
                </td>
                <td style={{ ...td, fontWeight: 500 }}>{row.name}</td>
                <td style={td}>{row.count}</td>
                <td style={{ ...td, color: "#6B7280" }}>{row.contact}</td>
                <td style={{ ...td, color: "#6B7280" }}>{row.phone}</td>
                <td style={{ ...td, color: "#6B7280" }}>{row.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal === "create" && <CreateModal lang={lang} onClose={() => setModal(null)} />}
      {modal === "edit" && firstSelected !== null && <EditModal company={COMPANIES[firstSelected]} lang={lang} onClose={() => setModal(null)} />}
      {modal === "delete" && firstSelected !== null && <DeleteModal company={COMPANIES[firstSelected]} lang={lang} onClose={() => setModal(null)} />}
    </div>
  );
}
