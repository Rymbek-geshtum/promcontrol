import { useState } from "react";
import { useStore } from "../../lib/store";
import { X, UserPlus } from "lucide-react";

const EMPLOYEES_RU = [
  { name: "Иванов Игорь Николаевич", position: "Инженер по ОТ", department: "Производство", status: "trained", expire: "12.06.2027" },
  { name: "Жаканов Лукпан Мухтарович", position: "Начальник цеха", department: "Производство", status: "pending", expire: "—" },
  { name: "Хамзин Кайрат Муратович", position: "Электрик", department: "Техслужба", status: "trained", expire: "20.03.2027" },
  { name: "Маметов Кайрат Дюсенович", position: "Монтажник", department: "Техслужба", status: "overdue", expire: "01.01.2026" },
  { name: "Абаев Абай Абаевич", position: "Директор", department: "Управление", status: "trained", expire: "15.09.2027" },
  { name: "Курбатов Тимур Дмитриевич", position: "Сварщик", department: "Производство", status: "pending", expire: "—" },
];
const EMPLOYEES_KZ = [
  { name: "Иванов Игорь Николаевич", position: "ЕБ бойынша инженер", department: "Өндіріс", status: "trained", expire: "12.06.2027" },
  { name: "Жаканов Лукпан Мухтарович", position: "Цех бастығы", department: "Өндіріс", status: "pending", expire: "—" },
  { name: "Хамзин Кайрат Муратович", position: "Электрик", department: "Техникалық қызмет", status: "trained", expire: "20.03.2027" },
  { name: "Маметов Кайрат Дюсенович", position: "Монтажшы", department: "Техникалық қызмет", status: "overdue", expire: "01.01.2026" },
  { name: "Абаев Абай Абаевич", position: "Директор", department: "Басқару", status: "trained", expire: "15.09.2027" },
  { name: "Курбатов Тимур Дмитриевич", position: "Дәнекерші", department: "Өндіріс", status: "pending", expire: "—" },
];

const STATUS_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  trained: { bg: "#EEF9F5", color: "#10B981", ru: "Обучен", kz: "Оқытылған" },
  pending: { bg: "#FFF7ED", color: "#F59E0B", ru: "Не обучен", kz: "Оқытылмаған" },
  overdue: { bg: "#FEF2F2", color: "#EF4444", ru: "Просрочено", kz: "Мерзімі өтті" },
};

type Employee = { name: string; position: string; department: string; status: string; expire: string };

export default function EmployeesPage() {
  const lang = useStore((s) => s.lang);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [extraEmployees, setExtraEmployees] = useState<Employee[]>([]);
  const [form, setForm] = useState({ name: "", position: "", department: "", phone: "", email: "" });
  const [saved, setSaved] = useState(false);

  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const baseRows = lang === "ru" ? EMPLOYEES_RU : EMPLOYEES_KZ;
  const rows = [...baseRows, ...extraEmployees];
  const filtered = rows.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    setExtraEmployees(prev => [...prev, {
      name: form.name,
      position: form.position || t("Не указана", "Көрсетілмеген"),
      department: form.department || t("Не указан", "Көрсетілмеген"),
      status: "pending",
      expire: "—",
    }]);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setShowModal(false);
      setForm({ name: "", position: "", department: "", phone: "", email: "" });
    }, 800);
  };

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" },
    topBar: { display: "flex", gap: "12px", marginBottom: "24px", alignItems: "center" },
    search: {
      flex: 1, maxWidth: "320px", padding: "10px 14px",
      border: "1px solid #E5E7EB", borderRadius: "8px",
      fontSize: "14px", outline: "none", background: "white",
    },
    btn: {
      padding: "10px 22px", background: "white", border: "1px solid #E5E7EB",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500, color: "#1A1A1A",
    },
    inviteBtn: {
      padding: "10px 22px", background: "#00B5CC", color: "white",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600,
      marginLeft: "auto", display: "flex", alignItems: "center", gap: "6px",
    },
    table: { background: "white", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" },
    thead: { display: "flex", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600 },
    tr: { display: "flex", borderBottom: "1px solid #E5E7EB", cursor: "pointer", alignItems: "center" },
    td: { padding: "12px 16px", fontSize: "13px", color: "#1A1A1A" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600 },
    overlay: { position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" },
    modal: { background: "white", borderRadius: "16px", padding: "32px", width: "480px", boxShadow: "0 20px 60px rgba(0,0,0,0.15)" },
    label: { display: "block", fontSize: "13px", fontWeight: 500, color: "#374151", marginBottom: "5px" },
    input: { width: "100%", padding: "11px 14px", border: "1.5px solid #E5E7EB", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" as const, marginBottom: "14px" },
  };

  return (
    <div style={s.page}>
      <div style={s.topBar}>
        <input
          style={s.search}
          placeholder={t("Поиск сотрудника...", "Қызметкерді іздеу...")}
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <button style={s.btn}>{t("Импорт", "Импорт")}</button>
        <button style={s.btn}>{t("Экспорт", "Экспорт")}</button>
        <button style={s.inviteBtn} onClick={() => setShowModal(true)}>
          <UserPlus size={16} />
          {t("+ Добавить сотрудника", "+ Қызметкер қосу")}
        </button>
      </div>

      <div style={s.table}>
        <div style={s.thead}>
          <div style={{ ...s.th, width: 32 }}><input type="checkbox" style={{ cursor: "pointer" }} /></div>
          <div style={{ ...s.th, flex: 2 }}>{t("ФИО", "Аты-жөні")}</div>
          <div style={{ ...s.th, flex: 2 }}>{t("Должность", "Лауазымы")}</div>
          <div style={{ ...s.th, flex: 1.5 }}>{t("Отдел", "Бөлім")}</div>
          <div style={{ ...s.th, width: 130 }}>{t("Статус", "Мәртебе")}</div>
          <div style={{ ...s.th, flex: 1 }}>{t("Срок действия", "Жарамдылық мерзімі")}</div>
          <div style={{ ...s.th, width: 120 }}></div>
        </div>
        {filtered.map((row, i) => {
          const st = STATUS_MAP[row.status];
          return (
            <div
              key={i}
              style={{ ...s.tr, background: selected === i ? "#F0FBFD" : "white", cursor: "default" }}
            >
              <div style={{ ...s.td, width: 32 }} onClick={e => { e.stopPropagation(); setSelected(i === selected ? null : i); }}>
                <input type="checkbox" checked={selected === i} onChange={() => {}} style={{ cursor: "pointer" }} />
              </div>
              <div style={{ ...s.td, flex: 2 }}>{row.name}</div>
              <div style={{ ...s.td, flex: 2, color: "#6B7280" }}>{row.position}</div>
              <div style={{ ...s.td, flex: 1.5, color: "#6B7280" }}>{row.department}</div>
              <div style={{ ...s.td, width: 130 }}>
                <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                  {lang === "ru" ? st.ru : st.kz}
                </span>
              </div>
              <div style={{ ...s.td, flex: 1, color: row.status === "overdue" ? "#EF4444" : "#6B7280" }}>{row.expire}</div>
              <div style={{ ...s.td, width: 120 }}>
                <button
                  style={{ padding: "5px 12px", background: "white", border: "1px solid #E5E7EB", borderRadius: "6px", cursor: "pointer", fontSize: "12px" }}
                  onClick={e => e.stopPropagation()}
                >
                  {t("Записать", "Жазу")}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add employee modal */}
      {showModal && (
        <div style={s.overlay} onClick={() => setShowModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "24px" }}>
              <h3 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#1A1A1A" }}>
                {t("Добавить сотрудника", "Қызметкер қосу")}
              </h3>
              <button onClick={() => setShowModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAdd}>
              <label style={s.label}>{t("ФИО*", "АТӘ*")}</label>
              <input
                style={s.input}
                placeholder={t("Введите ФИО", "АТӘ енгізіңіз")}
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
                onFocus={e => (e.target.style.borderColor = "#00B5CC")}
                onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
              />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
                <div>
                  <label style={s.label}>{t("Должность", "Лауазымы")}</label>
                  <input
                    style={{ ...s.input, marginBottom: 0 }}
                    placeholder={t("Должность", "Лауазымы")}
                    value={form.position}
                    onChange={e => setForm({ ...form, position: e.target.value })}
                    onFocus={e => (e.target.style.borderColor = "#00B5CC")}
                    onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>
                <div>
                  <label style={s.label}>{t("Отдел", "Бөлім")}</label>
                  <input
                    style={{ ...s.input, marginBottom: 0 }}
                    placeholder={t("Подразделение", "Бөлімше")}
                    value={form.department}
                    onChange={e => setForm({ ...form, department: e.target.value })}
                    onFocus={e => (e.target.style.borderColor = "#00B5CC")}
                    onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
                  />
                </div>
              </div>
              <div style={{ marginTop: "14px" }}>
                <label style={s.label}>{t("Телефон", "Телефон")}</label>
                <input
                  style={s.input}
                  placeholder="+7"
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                  onFocus={e => (e.target.style.borderColor = "#00B5CC")}
                  onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
                />
                <label style={s.label}>Email</label>
                <input
                  style={s.input}
                  placeholder="email@company.kz"
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  onFocus={e => (e.target.style.borderColor = "#00B5CC")}
                  onBlur={e => (e.target.style.borderColor = "#E5E7EB")}
                />
              </div>
              <div style={{ display: "flex", gap: "12px", marginTop: "8px" }}>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  style={{ flex: 1, padding: "11px", background: "white", color: "#374151", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px" }}
                >
                  {t("Отмена", "Бас тарту")}
                </button>
                <button
                  type="submit"
                  style={{ flex: 1, padding: "11px", background: saved ? "#10B981" : "#00B5CC", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600 }}
                >
                  {saved ? t("Добавлен!", "Қосылды!") : t("Добавить", "Қосу")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
