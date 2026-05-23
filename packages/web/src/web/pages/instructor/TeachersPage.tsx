import { useState } from "react";
import { useStore } from "../../lib/store";

const INITIAL_TEACHERS = [
  { id: 1, name: "Маираев Николай Михайлович", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", phone: "+7 700 123 45 78", email: "mairaev@ktj.kz", status: "active" },
  { id: 2, name: "Иванов Игорь Николаевич", directionRu: "Безопасность и охрана труда, Промышленная безопасность", directionKz: "Қауіпсіздік және еңбекті қорғау, Өнеркәсіптік қауіпсіздік", phone: "+7 700 198 56 23", email: "ivanov@ktj.kz", status: "active" },
  { id: 3, name: "Алалькин Николай Григорьевич", directionRu: "Промышленная безопасность", directionKz: "Өнеркәсіптік қауіпсіздік", phone: "+7 701 234 56 78", email: "alalkin@ktj.kz", status: "active" },
  { id: 4, name: "Курбатов Тимур Дмитриевич", directionRu: "Электробезопасность", directionKz: "Электр қауіпсіздігі", phone: "+7 702 345 67 89", email: "kurbatov@ktj.kz", status: "active" },
  { id: 5, name: "Жаканов Лукпан Мухтарович", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", phone: "+7 705 456 78 90", email: "zhakanov@ktj.kz", status: "inactive" },
  { id: 6, name: "Хамзин Кайрат Муратович", directionRu: "Промышленная безопасность", directionKz: "Өнеркәсіптік қауіпсіздік", phone: "+7 707 567 89 01", email: "hamzin@ktj.kz", status: "active" },
  { id: 7, name: "Жамин Кирилл Михайлович", directionRu: "Электробезопасность", directionKz: "Электр қауіпсіздігі", phone: "+7 708 678 90 12", email: "zhamin@ktj.kz", status: "active" },
  { id: 8, name: "Маметов Кайрат Дюсенович", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", phone: "+7 771 789 01 23", email: "mametov@ktj.kz", status: "active" },
];

type Teacher = typeof INITIAL_TEACHERS[0];

const EMPTY_FORM = { name: "", directionRu: "", directionKz: "", phone: "", email: "", status: "active" };

export default function TeachersPage() {
  const lang = useStore((s) => s.lang);
  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [selected, setSelected] = useState<number | null>(null);
  const [modal, setModal] = useState<"add" | "edit" | null>(null);
  const [form, setForm] = useState(EMPTY_FORM);

  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const openAdd = () => {
    setForm(EMPTY_FORM);
    setModal("add");
  };

  const openEdit = () => {
    if (selected === null) return;
    const row = teachers.find(r => r.id === selected);
    if (!row) return;
    setForm({ name: row.name, directionRu: row.directionRu, directionKz: row.directionKz, phone: row.phone, email: row.email, status: row.status });
    setModal("edit");
  };

  const handleDelete = () => {
    if (selected === null) return;
    setTeachers(ts => ts.filter(r => r.id !== selected));
    setSelected(null);
  };

  const handleSave = () => {
    if (!form.name.trim()) return;
    if (modal === "add") {
      setTeachers(ts => [...ts, { ...form, id: Date.now() }]);
    } else if (modal === "edit" && selected !== null) {
      setTeachers(ts => ts.map(r => r.id === selected ? { ...r, ...form } : r));
    }
    setModal(null);
    setSelected(null);
  };

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    topBar: { display: "flex", gap: "12px", marginBottom: "24px" },
    btn: {
      padding: "10px 24px", background: "white", border: "1px solid #E5E7EB",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500, color: "#1A1A1A",
    },
    btnPrimary: {
      padding: "10px 24px", background: "#00B5CC", color: "white",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600,
    },
    btnDanger: {
      padding: "10px 24px", background: "white", border: "1px solid #EF4444",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500, color: "#EF4444",
    },
    btnDisabled: {
      padding: "10px 24px", background: "#F3F4F6", border: "1px solid #E5E7EB",
      borderRadius: "8px", cursor: "not-allowed", fontSize: "14px", fontWeight: 500, color: "#9CA3AF",
    },
    table: {
      background: "white", borderRadius: "12px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden",
    },
    thead: { display: "flex", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600 },
    tr: { display: "flex", borderBottom: "1px solid #E5E7EB", alignItems: "center" },
    td: { padding: "12px 16px", fontSize: "13px", color: "#1A1A1A" },
    overlay: {
      position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.35)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    },
    modalBox: {
      background: "white", borderRadius: "16px", padding: "28px",
      width: "480px", maxWidth: "95vw", boxShadow: "0 8px 32px rgba(0,0,0,0.12)",
    },
    modalTitle: { fontSize: "18px", fontWeight: 700, marginBottom: "20px", color: "#1A1A1A" },
    label: { display: "block", fontSize: "12px", color: "#6B7280", fontWeight: 600, marginBottom: "6px" },
    input: { width: "100%", padding: "10px 14px", border: "1px solid #E5E7EB", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" as const, marginBottom: "14px" },
    select: { width: "100%", padding: "10px 14px", border: "1px solid #E5E7EB", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" as const, marginBottom: "14px", background: "white" },
    modalBtns: { display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "4px" },
    cancelBtn: { padding: "10px 22px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px" },
    saveBtn: { padding: "10px 22px", background: "#00B5CC", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600 },
  };

  const statusLabel = (st: string) =>
    st === "active" ? t("Активный", "Белсенді") : t("Неактивный", "Белсенді емес");
  const statusColor = (st: string) => st === "active" ? "#10B981" : "#6B7280";

  return (
    <div style={s.page}>
      <div style={s.topBar}>
        <button style={s.btnPrimary} onClick={openAdd}>{t("+ Добавить", "+ Қосу")}</button>
        <button style={selected !== null ? s.btn : s.btnDisabled} onClick={openEdit} disabled={selected === null}>
          {t("Редактировать", "Өзгерту")}
        </button>
        <button style={selected !== null ? s.btnDanger : s.btnDisabled} onClick={handleDelete} disabled={selected === null}>
          {t("Удалить", "Жою")}
        </button>
      </div>

      <div style={s.table}>
        <div style={s.thead}>
          <div style={{ ...s.th, width: 32 }}></div>
          <div style={{ ...s.th, flex: 2 }}>{t("ФИО преподавателя", "Оқытушының аты-жөні")}</div>
          <div style={{ ...s.th, flex: 2 }}>{t("Направление", "Бағыт")}</div>
          <div style={{ ...s.th, flex: 1.5 }}>{t("Телефон", "Телефон")}</div>
          <div style={{ ...s.th, flex: 2 }}>Email</div>
          <div style={{ ...s.th, width: 130 }}>{t("Статус", "Мәртебе")}</div>
        </div>
        {teachers.map((row) => (
          <div
            key={row.id}
            style={{ ...s.tr, background: selected === row.id ? "#F0FBFD" : "white" }}
            onClick={() => setSelected(row.id === selected ? null : row.id)}
          >
            <div style={{ ...s.td, width: 32 }}>
              <input type="radio" checked={selected === row.id} onChange={() => {}} style={{ cursor: "pointer" }} />
            </div>
            <div style={{ ...s.td, flex: 2, fontWeight: selected === row.id ? 600 : 400 }}>{row.name}</div>
            <div style={{ ...s.td, flex: 2, color: "#6B7280", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {lang === "ru" ? row.directionRu : row.directionKz}
            </div>
            <div style={{ ...s.td, flex: 1.5, color: "#6B7280" }}>{row.phone}</div>
            <div style={{ ...s.td, flex: 2, color: "#00B5CC" }}>{row.email}</div>
            <div style={{ ...s.td, width: 130 }}>
              <span style={{ color: statusColor(row.status), fontWeight: 500 }}>{statusLabel(row.status)}</span>
            </div>
          </div>
        ))}
      </div>

      {modal && (
        <div style={s.overlay} onClick={() => setModal(null)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={s.modalTitle}>
              {modal === "add" ? t("Добавить преподавателя", "Оқытушы қосу") : t("Редактировать преподавателя", "Оқытушыны өзгерту")}
            </div>

            <label style={s.label}>{t("ФИО", "Аты-жөні")}</label>
            <input style={s.input} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              placeholder={t("Фамилия Имя Отчество", "Тегі Аты Әкесінің аты")} />

            <label style={s.label}>{t("Направление (RU)", "Бағыт (RU)")}</label>
            <input style={s.input} value={form.directionRu} onChange={e => setForm(f => ({ ...f, directionRu: e.target.value }))}
              placeholder="Безопасность и охрана труда" />

            <label style={s.label}>{t("Направление (KZ)", "Бағыт (KZ)")}</label>
            <input style={s.input} value={form.directionKz} onChange={e => setForm(f => ({ ...f, directionKz: e.target.value }))}
              placeholder="Қауіпсіздік және еңбекті қорғау" />

            <label style={s.label}>{t("Телефон", "Телефон")}</label>
            <input style={s.input} value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              placeholder="+7 700 000 00 00" />

            <label style={s.label}>Email</label>
            <input style={s.input} value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              placeholder="example@ktj.kz" />

            <label style={s.label}>{t("Статус", "Мәртебе")}</label>
            <select style={s.select} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
              <option value="active">{t("Активный", "Белсенді")}</option>
              <option value="inactive">{t("Неактивный", "Белсенді емес")}</option>
            </select>

            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setModal(null)}>{t("Отмена", "Бас тарту")}</button>
              <button style={s.saveBtn} onClick={handleSave}>{t("Сохранить", "Сақтау")}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
