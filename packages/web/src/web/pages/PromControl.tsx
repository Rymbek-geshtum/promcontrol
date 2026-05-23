import { useState, useMemo, CSSProperties } from "react";

// ─── Logo ─────────────────────────────────────────────────────────────────────
const Logo = ({ compact = false }: { compact?: boolean }) => (
  <img
    src="/promcontrol-logo.png"
    alt="PROMCONTROL"
    style={{ width: compact ? 120 : 260, display: "block" }}
  />
);

// ─── Mock Data ────────────────────────────────────────────────────────────────
const DEPARTMENTS = ["Руководство предприятия", "Автотранспортный участок", "Административно-хозяйственный отдел", "Геолого-разведочный отдел", "Завод обогащения руды", "Лаборатория"];
const POSITIONS = ["Генеральный директор", "Финансовый директор", "Директор по безопасности", "Специалист по кадрам", "Водитель", "Инженер", "Лаборант", "Геолог"];
const STATUSES = ["Работает", "В отпуске", "На больничном"];
const TB_COURSES = ["Вводный инструктаж", "Инструктаж на рабочем месте", "Пожарная безопасность", "Электробезопасность", "Первая помощь"];

const INIT_EMPLOYEES = [
  { id: 1, lastName: "Нурланов", firstName: "Талгат", middleName: "Сериков", tab: "123456797", dept: "Руководство предприятия", pos: "Генеральный директор", phone: "+7 701 111 0001", status: "Работает", hireDate: "2020-01-15" },
  { id: 2, lastName: "Захаров", firstName: "Олжас", middleName: "Петрович", tab: "123456805", dept: "Руководство предприятия", pos: "Финансовый директор", phone: "+7 701 111 0002", status: "Работает", hireDate: "2019-03-10" },
  { id: 3, lastName: "Садыков", firstName: "Берик", middleName: "Маратович", tab: "123456807", dept: "Руководство предприятия", pos: "Директор по безопасности", phone: "+7 701 111 0003", status: "Работает", hireDate: "2021-06-01" },
  { id: 4, lastName: "Ахметова", firstName: "Динара", middleName: "Ержановна", tab: "100000001", dept: "Административно-хозяйственный отдел", pos: "Специалист по кадрам", phone: "+7 702 222 0001", status: "Работает", hireDate: "2022-02-14" },
  { id: 5, lastName: "Петров", firstName: "Иван", middleName: "Сергеевич", tab: "200000001", dept: "Автотранспортный участок", pos: "Водитель", phone: "+7 705 333 0001", status: "Работает", hireDate: "2018-11-05" },
  { id: 6, lastName: "Козлов", firstName: "Алексей", middleName: "Владимирович", tab: "200000002", dept: "Завод обогащения руды", pos: "Инженер", phone: "+7 707 444 0001", status: "Работает", hireDate: "2017-07-20" },
];

const INIT_FIRED = [
  { id: 101, lastName: "Иванов", firstName: "Сергей", middleName: "Борисович", tab: "999000001", dept: "Лаборатория", pos: "Лаборант", fireDate: "2024-12-31" },
  { id: 102, lastName: "Сидорова", firstName: "Мария", middleName: "Ивановна", tab: "999000002", dept: "Геолого-разведочный отдел", pos: "Геолог", fireDate: "2025-03-15" },
];

const TB_EMP_DATA = INIT_EMPLOYEES.map((e, i) => ({
  ...e,
  courses: TB_COURSES.map((_, j) => ({
    lastDate: (i + j) % 3 === 0 ? "2023-05-10" : "2025-01-15",
    nextDate: (i + j) % 3 === 0 ? "2024-05-10" : "2026-01-15",
    expired: (i + j) % 3 === 0,
  })),
}));

const INIT_TB_LISTS = [
  { id: 1, name: "Группа ТБ Март 2025", type: "Безопасность и охрана труда для ответственных лиц", uc: "Центр подготовки", count: 5, status: "Отправлен" },
  { id: 2, name: "Группа Пожбез Апрель 2025", type: "Пожарная безопасность", uc: "Учебный центр НеоСейфти", count: 8, status: "Сформирован" },
  { id: 3, name: "Тест 05.04.26", type: "Безопасность и охрана труда для ответственных лиц", uc: "Центр подготовки", count: 3, status: "В обработке" },
];

const INIT_TB_UC = [
  { id: 1, name: "Центр подготовки", bin: "123456789012", address: "г. Алматы, ул. Абая 1", contact: "Иванов Иван Иванович", phone: "+7 727 111 1111", email: "info@cp.kz" },
  { id: 2, name: "Учебный центр НеоСейфти", bin: "987654321012", address: "г. Алматы, пр. Назарбаева 5", contact: "Петрова Анна Сергеевна", phone: "+7 727 222 2222", email: "info@neosafety.kz" },
];

const UC_GROUP_PROGRESS = {
  id: 1, name: "Тест 05.04.26", type: "Безопасность и охрана труда для ответственных лиц", dept: "Центр подготовки", count: 3, status: "В работе", period: "2026-04-05 — —",
  members: [
    { fio: "Нурланов Талгат", pos: "Генеральный директор", dept: "Руководство предприятия", tab: "123456797", type: "Безопасность и охрана труда", uc: "Центр подготовки", status: "Не сдал", protocol: "", doc: "", testDate: "" },
    { fio: "Захаров Олжас", pos: "Финансовый директор", dept: "Руководство предприятия", tab: "123456805", type: "Безопасность и охрана труда", uc: "Центр подготовки", status: "Не сдал", protocol: "", doc: "", testDate: "" },
    { fio: "Садыков Берик", pos: "Директор по безопасности", dept: "Руководство предприятия", tab: "123456807", type: "Безопасность и охрана труда", uc: "Центр подготовки", status: "Сдал", protocol: "12345", doc: "6789", testDate: "2026-04-05" },
  ],
};

// ─── Styles ────────────────────────────────────────────────────────────────────
const s: Record<string, CSSProperties> = {
  loginBg: { minHeight: "100vh", background: "#0099BB", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, fontFamily: "'Segoe UI', Arial, sans-serif" },
  loginCard: { background: "rgba(255,255,255,0.18)", borderRadius: 12, padding: "32px 40px", width: 320, display: "flex", flexDirection: "column", gap: 16, boxSizing: "border-box" },
  loginLabel: { color: "#fff", fontSize: 13, marginBottom: 4, display: "block" },
  loginInput: { width: "100%", padding: "9px 12px", borderRadius: 6, border: "none", background: "#fff", fontSize: 14, boxSizing: "border-box", outline: "none" },
  loginBtn: { background: "#007a97", color: "#fff", border: "none", borderRadius: 6, padding: "11px 0", fontSize: 15, fontWeight: 700, cursor: "pointer", width: "100%" },
  loginForgot: { color: "#e0f4fa", fontSize: 12, textAlign: "center", cursor: "pointer", textDecoration: "underline" },
  loginFooter: { color: "rgba(255,255,255,0.7)", fontSize: 11, textAlign: "center", marginTop: 8, lineHeight: 1.8 },
  page: { fontFamily: "'Segoe UI', Arial, sans-serif", minHeight: "100vh", background: "#f5f7fa" },
  topbar: { background: "#0099BB", height: 56, display: "flex", alignItems: "center", paddingRight: 24, position: "sticky", top: 0, zIndex: 100, boxSizing: "border-box" },
  topbarLogo: { width: 140, height: 56, background: "#007a97", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  topbarUser: { color: "#fff", fontSize: 14, display: "flex", alignItems: "center", gap: 8, cursor: "pointer", marginLeft: "auto" },
  mainLayout: { display: "flex", minHeight: "calc(100vh - 56px)" },
  sidebar: { width: 220, background: "#0099BB", padding: "16px 0", flexShrink: 0 },
  content: { flex: 1, padding: "24px 28px", background: "#f5f7fa", overflow: "auto" },
  sideSection: { padding: "8px 16px 4px", color: "rgba(255,255,255,0.6)", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1 },
  sideCheck: { display: "flex", alignItems: "center", gap: 8, padding: "4px 16px", color: "#fff", fontSize: 13, cursor: "pointer" },
  sideReveal: { color: "rgba(255,255,255,0.7)", fontSize: 12, padding: "2px 16px 8px 36px", cursor: "pointer", textDecoration: "underline" },
  sideDivider: { borderTop: "1px solid rgba(255,255,255,0.15)", margin: "8px 0" },
  toolbar: { display: "flex", alignItems: "center", gap: 8, marginBottom: 16, flexWrap: "wrap" },
  btnBlue: { background: "#0099BB", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" },
  btnRed: { background: "#e53935", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" },
  btnGray: { background: "#e0e0e0", color: "#333", border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" },
  btnGreen: { background: "#388e3c", color: "#fff", border: "none", borderRadius: 6, padding: "8px 14px", fontSize: 12, fontWeight: 600, cursor: "pointer" },
  searchWrap: { display: "flex", alignItems: "center", border: "1px solid #ddd", borderRadius: 6, background: "#fff", padding: "0 10px", minWidth: 220 },
  searchInput: { border: "none", outline: "none", fontSize: 13, padding: "7px 6px", background: "transparent", flex: 1 },
  tableWrap: { background: "#fff", borderRadius: 8, overflow: "auto", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: 13 },
  th: { background: "#f0f4f7", padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "#555", borderBottom: "1px solid #e0e0e0", whiteSpace: "nowrap" },
  thBlue: { background: "#e3f2fd", padding: "10px 12px", textAlign: "left", fontWeight: 600, color: "#1565c0", borderBottom: "1px solid #e0e0e0", whiteSpace: "nowrap", fontSize: 11 },
  td: { padding: "10px 12px", borderBottom: "1px solid #f0f0f0", color: "#333" },
  tdExpired: { padding: "10px 12px", borderBottom: "1px solid #f0f0f0", color: "#c62828", background: "#ffebee" },
  tdOk: { padding: "10px 12px", borderBottom: "1px solid #f0f0f0", color: "#2e7d32", background: "#e8f5e9" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" },
  modal: { background: "#fff", borderRadius: 10, width: 520, maxWidth: "95vw", maxHeight: "90vh", overflow: "auto", boxShadow: "0 8px 32px rgba(0,0,0,0.18)" },
  modalHeader: { background: "#0099BB", color: "#fff", padding: "14px 20px", fontWeight: 700, fontSize: 15, borderRadius: "10px 10px 0 0", display: "flex", alignItems: "center", gap: 8 },
  modalBody: { padding: "20px" },
  modalSection: { fontWeight: 700, fontSize: 11, color: "#0099BB", textTransform: "uppercase", letterSpacing: 1, marginTop: 16, marginBottom: 8, borderBottom: "1px solid #e0e0e0", paddingBottom: 4 },
  formRow: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 },
  formCol: { display: "flex", flexDirection: "column", gap: 4, marginBottom: 8 },
  formLabel: { fontSize: 12, color: "#666", fontWeight: 500 },
  formInput: { padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, outline: "none", width: "100%", boxSizing: "border-box" },
  formSelect: { padding: "8px 10px", border: "1px solid #ddd", borderRadius: 6, fontSize: 13, background: "#fff", width: "100%", boxSizing: "border-box" },
  modalFooter: { display: "flex", justifyContent: "flex-end", gap: 10, padding: "12px 20px", borderTop: "1px solid #eee" },
};

const badge = (color: "green" | "red" | "blue" | "orange" | "gray"): CSSProperties => ({
  display: "inline-block", padding: "2px 10px", borderRadius: 12, fontSize: 11, fontWeight: 600,
  background: color === "green" ? "#e8f5e9" : color === "red" ? "#ffebee" : color === "blue" ? "#e3f2fd" : color === "orange" ? "#fff3e0" : "#f5f5f5",
  color: color === "green" ? "#2e7d32" : color === "red" ? "#c62828" : color === "blue" ? "#1565c0" : color === "orange" ? "#e65100" : "#616161",
});

const tabStyle = (active: boolean): CSSProperties => ({
  padding: "10px 20px", cursor: "pointer", fontWeight: active ? 700 : 400,
  color: active ? "#0099BB" : "#666", borderBottom: active ? "2px solid #0099BB" : "2px solid transparent",
  marginBottom: -2, whiteSpace: "nowrap",
});

// ─── Small helpers ─────────────────────────────────────────────────────────────
const BtnIcon = ({ onClick, color, title, children }: any) => (
  <button onClick={onClick} title={title} style={{ background: color, color: "#fff", border: "none", borderRadius: 6, width: 36, height: 36, fontSize: 16, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
    {children}
  </button>
);
const SearchBox = ({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) => (
  <div style={s.searchWrap}>
    <input style={s.searchInput} placeholder={placeholder ?? "Поиск..."} value={value} onChange={e => onChange(e.target.value)} />
    <span style={{ color: "#aaa" }}>🔍</span>
  </div>
);
const DevStub = ({ text }: { text: string }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 400 }}>
    <div style={{ background: "#fff", borderRadius: 12, padding: "40px 60px", textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.08)" }}>
      <div style={{ width: 64, height: 64, borderRadius: "50%", background: "#e3f2fd", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <svg width={32} height={32} viewBox="0 0 24 24" fill="none"><path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" stroke="#0099BB" strokeWidth={1.5}/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" stroke="#0099BB" strokeWidth={1.5}/></svg>
      </div>
      <div style={{ color: "#0099BB", fontWeight: 700, fontSize: 12, letterSpacing: 2, marginBottom: 12 }}>PROMCONTROL</div>
      <div style={{ fontWeight: 700, fontSize: 18, color: "#333", marginBottom: 8 }}>Раздел в разработке</div>
      <div style={{ color: "#888", fontSize: 14 }}>{text} скоро появятся здесь.</div>
    </div>
  </div>
);

// ─── HR Module ─────────────────────────────────────────────────────────────────
const HRModule = () => {
  const [tab, setTab] = useState<"employees" | "fired">("employees");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [employees, setEmployees] = useState(INIT_EMPLOYEES);
  const [fired, setFired] = useState(INIT_FIRED);
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [fireDate, setFireDate] = useState("");

  const empty = { lastName: "", firstName: "", middleName: "", phone: "", dept: DEPARTMENTS[0], pos: POSITIONS[0], tab: "", status: STATUSES[0], hireDate: "" };
  const [form, setForm] = useState(empty);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return employees.filter(e => !q || `${e.lastName} ${e.firstName} ${e.middleName}`.toLowerCase().includes(q) || e.tab.includes(q));
  }, [employees, search]);

  const toggle = (id: number) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const openEdit = () => {
    const emp = employees.find(e => selected.includes(e.id));
    if (!emp) return;
    setForm({ lastName: emp.lastName, firstName: emp.firstName, middleName: emp.middleName, phone: emp.phone, dept: emp.dept, pos: emp.pos, tab: emp.tab, status: emp.status, hireDate: emp.hireDate });
    setShowEdit(true);
  };

  const doAdd = () => { setEmployees(p => [...p, { id: Date.now(), ...form }]); setShowAdd(false); setForm(empty); };
  const doEdit = () => { setEmployees(p => p.map(e => selected.includes(e.id) ? { ...e, ...form } : e)); setShowEdit(false); };
  const doDelete = () => {
    const toFire = employees.filter(e => selected.includes(e.id)).map(e => ({ ...e, fireDate: fireDate || new Date().toISOString().split("T")[0] }));
    setFired(p => [...p, ...toFire]);
    setEmployees(p => p.filter(e => !selected.includes(e.id)));
    setSelected([]); setFireDate(""); setShowDelete(false);
  };

  const EmpForm = ({ onSave, onCancel, label }: { onSave: () => void; onCancel: () => void; label: string }) => (
    <div style={s.overlay}>
      <div style={{ ...s.modal, width: 580 }}>
        <div style={s.modalHeader}>👤 {label === "Добавить" ? "ДОБАВИТЬ СОТРУДНИКА" : "РЕДАКТИРОВАТЬ СОТРУДНИКА"}</div>
        <div style={s.modalBody}>
          <div style={s.modalSection}>Данные</div>
          <div style={s.formRow}>
            <div style={s.formCol}><label style={s.formLabel}>Фамилия</label><input style={s.formInput} value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} /></div>
            <div style={s.formCol}><label style={s.formLabel}>Имя</label><input style={s.formInput} value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} /></div>
          </div>
          <div style={s.formRow}>
            <div style={s.formCol}><label style={s.formLabel}>Отчество</label><input style={s.formInput} value={form.middleName} onChange={e => setForm(f => ({ ...f, middleName: e.target.value }))} /></div>
            <div style={s.formCol}><label style={s.formLabel}>Сотовый телефон</label><input style={s.formInput} value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></div>
          </div>
          <div style={s.modalSection}>Должностные данные</div>
          <div style={s.formRow}>
            <div style={s.formCol}><label style={s.formLabel}>Подразделение</label>
              <select style={s.formSelect} value={form.dept} onChange={e => setForm(f => ({ ...f, dept: e.target.value }))}>
                {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div style={s.formCol}><label style={s.formLabel}>Должность</label>
              <select style={s.formSelect} value={form.pos} onChange={e => setForm(f => ({ ...f, pos: e.target.value }))}>
                {POSITIONS.map(p => <option key={p}>{p}</option>)}
              </select>
            </div>
          </div>
          <div style={s.formRow}>
            <div style={s.formCol}><label style={s.formLabel}>Табельный номер</label><input style={s.formInput} value={form.tab} onChange={e => setForm(f => ({ ...f, tab: e.target.value }))} /></div>
            <div style={s.formCol}><label style={s.formLabel}>Статус</label>
              <select style={s.formSelect} value={form.status} onChange={e => setForm(f => ({ ...f, status: e.target.value }))}>
                {STATUSES.map(st => <option key={st}>{st}</option>)}
              </select>
            </div>
          </div>
          <div style={s.formCol}><label style={s.formLabel}>Дата приема на работу</label><input type="date" style={s.formInput} value={form.hireDate} onChange={e => setForm(f => ({ ...f, hireDate: e.target.value }))} /></div>
        </div>
        <div style={s.modalFooter}>
          <button style={s.btnGray} onClick={onCancel}>Отменить</button>
          <button style={s.btnBlue} onClick={onSave}>{label}</button>
        </div>
      </div>
    </div>
  );

  return (
    <div style={s.mainLayout}>
      <div style={s.sidebar}>
        <div style={s.sideSection}>Сотрудники</div>
        <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> ИТР</label>
        <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> Рабочие</label>
        <div style={s.sideDivider} />
        <div style={s.sideSection}>Подразделения</div>
        {DEPARTMENTS.slice(0, 3).map(d => <label key={d} style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> {d}</label>)}
        <div style={s.sideReveal}>Раскрыть список</div>
      </div>
      <div style={s.content}>
        <div style={{ display: "flex", borderBottom: "2px solid #ddd", marginBottom: 20 }}>
          <div style={tabStyle(tab === "employees")} onClick={() => setTab("employees")}>Сотрудники</div>
          <div style={tabStyle(tab === "fired")} onClick={() => setTab("fired")}>Уволенные</div>
        </div>

        {tab === "employees" && <>
          <div style={s.toolbar}>
            <BtnIcon color="#0099BB" title="Добавить" onClick={() => { setForm(empty); setShowAdd(true); }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z" /></svg>
            </BtnIcon>
            <BtnIcon color={selected.length === 1 ? "#0099BB" : "#b0bec5"} title="Редактировать" onClick={openEdit}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>
            </BtnIcon>
            <BtnIcon color={selected.length > 0 ? "#e53935" : "#b0bec5"} title="Удалить" onClick={() => selected.length > 0 && setShowDelete(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" /></svg>
            </BtnIcon>
            <SearchBox value={search} onChange={setSearch} placeholder="Введите Фамилию Имя" />
            <button style={s.btnGray}>ЗАГРУЗИТЬ ФАЙЛ XLSX, XLS</button>
            <button style={s.btnGray}>СКАЧАТЬ ШАБЛОН СПИСКА</button>
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>ФИО</th>
                <th style={s.th}>Подразделение</th>
                <th style={s.th}>Должность</th>
                <th style={s.th}>Таб. номер</th>
                <th style={s.th}>Статус</th>
                <th style={s.th}>Сотовый</th>
                <th style={s.th}>Дата приема</th>
              </tr></thead>
              <tbody>
                {filtered.map(emp => (
                  <tr key={emp.id} style={{ background: selected.includes(emp.id) ? "#e3f2fd" : "transparent", cursor: "pointer" }} onClick={() => toggle(emp.id)}>
                    <td style={s.td}><input type="checkbox" checked={selected.includes(emp.id)} onChange={() => toggle(emp.id)} /></td>
                    <td style={s.td}>{emp.lastName} {emp.firstName} {emp.middleName}</td>
                    <td style={s.td}>{emp.dept}</td>
                    <td style={s.td}>{emp.pos}</td>
                    <td style={s.td}>{emp.tab}</td>
                    <td style={s.td}><span style={badge("green")}>{emp.status}</span></td>
                    <td style={s.td}>{emp.phone}</td>
                    <td style={s.td}>{emp.hireDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}

        {tab === "fired" && (
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}>ФИО</th>
                <th style={s.th}>Должность</th>
                <th style={s.th}>Таб. номер</th>
                <th style={s.th}>Подразделение</th>
                <th style={s.th}>Дата увольнения</th>
              </tr></thead>
              <tbody>
                {fired.map(e => (
                  <tr key={e.id}>
                    <td style={s.td}>{e.lastName} {e.firstName} {e.middleName}</td>
                    <td style={s.td}>{e.pos}</td>
                    <td style={s.td}>{e.tab}</td>
                    <td style={s.td}>{e.dept}</td>
                    <td style={s.td}>{e.fireDate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showAdd && <EmpForm onSave={doAdd} onCancel={() => setShowAdd(false)} label="Добавить" />}
      {showEdit && <EmpForm onSave={doEdit} onCancel={() => setShowEdit(false)} label="Сохранить" />}
      {showDelete && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 440 }}>
            <div style={s.modalHeader}>ВЫ ДЕЙСТВИТЕЛЬНО ХОТИТЕ УДАЛИТЬ?</div>
            <div style={{ ...s.modalBody, textAlign: "center" }}>
              <p style={{ color: "#555", marginBottom: 20 }}>Данные будут перемещены во вкладку <b>Уволенные</b>.</p>
              <div style={s.formCol}>
                <label style={s.formLabel}>Дата увольнения</label>
                <input type="date" style={s.formInput} value={fireDate} onChange={e => setFireDate(e.target.value)} />
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowDelete(false)}>Отменить</button>
              <button style={s.btnRed} onClick={doDelete}>Удалить</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── TB Module ─────────────────────────────────────────────────────────────────
type TbTab = "courses" | "specialty" | "lists" | "uc" | "workorders" | "otu";

const TBModule = () => {
  const [tab, setTab] = useState<TbTab>("courses");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [lists, setLists] = useState(INIT_TB_LISTS);
  const [ucData, setUcData] = useState(INIT_TB_UC);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const [showCreateUC, setShowCreateUC] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [groupCourse, setGroupCourse] = useState(TB_COURSES[0]);
  const [ucForm, setUcForm] = useState({ name: "", bin: "", address: "", contact: "", phone: "", email: "" });

  const toggle = (id: number) => setSelected(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return TB_EMP_DATA.filter(e => !q || `${e.lastName} ${e.firstName}`.toLowerCase().includes(q));
  }, [search]);

  const doCreateGroup = () => {
    setLists(p => [...p, { id: Date.now(), name: groupName || "Новая группа", type: groupCourse, uc: "Центр подготовки", count: selected.length, status: "В обработке" }]);
    setShowCreateGroup(false); setGroupName(""); setSelected([]); setTab("lists");
  };
  const doCreateUC = () => {
    setUcData(p => [...p, { id: Date.now(), ...ucForm }]);
    setUcForm({ name: "", bin: "", address: "", contact: "", phone: "", email: "" });
    setShowCreateUC(false);
  };

  const statusColor = (st: string) => st === "Отправлен" ? "blue" : st === "Сформирован" ? "green" : st === "В обработке" ? "orange" : "gray" as any;

  const TABS: { key: TbTab; label: string }[] = [
    { key: "courses", label: "Обязательные курсы обучения" },
    { key: "specialty", label: "Подготовка по специальностям" },
    { key: "lists", label: "Списки обучения" },
    { key: "uc", label: "Учебный центр" },
    { key: "workorders", label: "Наряды-Задания" },
    { key: "otu", label: "Контроль ОТУ" },
  ];

  return (
    <div style={s.mainLayout}>
      <div style={s.sidebar}>
        <div style={s.sideSection}>Сотрудники</div>
        <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> ИТР</label>
        <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> Рабочие</label>
        <div style={s.sideDivider} />
        <div style={s.sideSection}>Подразделения</div>
        <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> Выбрать все</label>
        {DEPARTMENTS.slice(0, 3).map(d => <label key={d} style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> {d}</label>)}
        <div style={s.sideReveal}>Раскрыть список</div>
        <div style={s.sideDivider} />
        {tab === "courses" && <>
          <div style={s.sideSection}>Курсы</div>
          {TB_COURSES.map(c => <label key={c} style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> {c}</label>)}
        </>}
        {tab === "specialty" && <>
          <div style={s.sideSection}>Специальности</div>
          <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> Безопасность и охрана труда</label>
          <label style={s.sideCheck}><input type="checkbox" style={{ marginRight: 6 }} /> Пожарная безопасность</label>
        </>}
      </div>

      <div style={s.content}>
        <div style={{ display: "flex", borderBottom: "2px solid #ddd", marginBottom: 20, flexWrap: "wrap" }}>
          {TABS.map(t => <div key={t.key} style={tabStyle(tab === t.key)} onClick={() => setTab(t.key)}>{t.label}</div>)}
        </div>

        {/* Обязательные курсы */}
        {tab === "courses" && <>
          <div style={s.toolbar}>
            <button style={s.btnBlue} onClick={() => selected.length > 0 && setShowCreateGroup(true)}>СОЗДАТЬ ГРУППУ ОБУЧЕНИЯ</button>
            <SearchBox value={search} onChange={setSearch} placeholder="Введите Фамилию Имя" />
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th} rowSpan={2}><input type="checkbox" /></th>
                  <th style={s.th} rowSpan={2}>ФИО</th>
                  <th style={s.th} rowSpan={2}>Таб. номер</th>
                  <th style={s.th} rowSpan={2}>Подразделение</th>
                  <th style={s.th} rowSpan={2}>Должность</th>
                  <th style={s.th} rowSpan={2}>Дата приема</th>
                  {TB_COURSES.map(c => <th key={c} style={{ ...s.th, background: "#e3f2fd", color: "#1565c0", textAlign: "center" }} colSpan={2}>{c}</th>)}
                </tr>
                <tr>
                  {TB_COURSES.map(c => [
                    <th key={c + "1"} style={s.thBlue}>Дата проверки</th>,
                    <th key={c + "2"} style={s.thBlue}>След. проверки</th>,
                  ])}
                </tr>
              </thead>
              <tbody>
                {filtered.map(emp => (
                  <tr key={emp.id} style={{ background: selected.includes(emp.id) ? "#e3f2fd" : "transparent", cursor: "pointer" }} onClick={() => toggle(emp.id)}>
                    <td style={s.td}><input type="checkbox" checked={selected.includes(emp.id)} onChange={() => toggle(emp.id)} /></td>
                    <td style={s.td}>{emp.lastName} {emp.firstName}</td>
                    <td style={s.td}>{emp.tab}</td>
                    <td style={s.td}>{emp.dept}</td>
                    <td style={s.td}>{emp.pos}</td>
                    <td style={s.td}>{emp.hireDate}</td>
                    {emp.courses.map((c, ci) => [
                      <td key={ci + "a"} style={c.expired ? s.tdExpired : s.tdOk}>{c.lastDate}</td>,
                      <td key={ci + "b"} style={c.expired ? s.tdExpired : s.tdOk}>{c.nextDate}</td>,
                    ])}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}

        {/* Подготовка по специальностям */}
        {tab === "specialty" && <>
          <div style={s.toolbar}>
            <SearchBox value={search} onChange={setSearch} placeholder="Введите Фамилию Имя" />
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>ФИО</th>
                <th style={s.th}>Таб. номер</th>
                <th style={s.th}>Подразделение</th>
                <th style={s.th}>Специальность</th>
                <th style={s.th}>Дата последней подготовки</th>
                <th style={s.th}>Следующая подготовка</th>
                <th style={s.th}>Статус</th>
              </tr></thead>
              <tbody>
                {filtered.map((emp, i) => (
                  <tr key={emp.id}>
                    <td style={s.td}><input type="checkbox" /></td>
                    <td style={s.td}>{emp.firstName} {emp.middleName}</td>
                    <td style={s.td}>{emp.tab}</td>
                    <td style={s.td}>{emp.dept}</td>
                    <td style={s.td}>Безопасность и охрана труда</td>
                    <td style={i % 2 === 0 ? s.tdExpired : s.tdOk}>{i % 2 === 0 ? "2023-05-10" : "2025-01-15"}</td>
                    <td style={i % 2 === 0 ? s.tdExpired : s.tdOk}>{i % 2 === 0 ? "2024-05-10" : "2026-01-15"}</td>
                    <td style={s.td}><span style={badge(i % 2 === 0 ? "red" : "green")}>{i % 2 === 0 ? "Просрочено" : "Актуально"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}

        {/* Списки обучения */}
        {tab === "lists" && <>
          <div style={s.toolbar}>
            <button style={s.btnGray}>АРХИВ</button>
            <button style={s.btnBlue}>ОТПРАВИТЬ</button>
            <button style={s.btnRed}>УДАЛИТЬ</button>
            <SearchBox value={search} onChange={setSearch} placeholder="Поиск группы..." />
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>Название гр.</th>
                <th style={s.th}>Тип обучения</th>
                <th style={s.th}>Учебный центр</th>
                <th style={s.th}>Кол-во человек</th>
                <th style={s.th}>Статус</th>
              </tr></thead>
              <tbody>
                {lists.map(g => (
                  <tr key={g.id} style={{ cursor: "pointer" }}>
                    <td style={s.td}><input type="checkbox" /></td>
                    <td style={s.td}>{g.name}</td>
                    <td style={s.td}>{g.type}</td>
                    <td style={s.td}>{g.uc}</td>
                    <td style={s.td}>{g.count}</td>
                    <td style={s.td}><span style={badge(statusColor(g.status))}>{g.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}

        {/* Учебный центр */}
        {tab === "workorders" && <WorkOrdersTab employees={INIT_EMPLOYEES} />}
        {tab === "otu" && <OTUTab />}

        {tab === "uc" && <>
          <div style={s.toolbar}>
            <button style={s.btnBlue} onClick={() => setShowCreateUC(true)}>СОЗДАТЬ УЧЕБНЫЕ ЦЕНТРЫ</button>
            <button style={s.btnGray}>РЕДАКТИРОВАТЬ</button>
            <button style={s.btnRed}>УДАЛИТЬ</button>
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>Название учебного центра</th>
                <th style={s.th}>БИН</th>
                <th style={s.th}>Адрес</th>
                <th style={s.th}>Контактное лицо</th>
                <th style={s.th}>Телефон</th>
                <th style={s.th}>Почта</th>
              </tr></thead>
              <tbody>
                {ucData.map(u => (
                  <tr key={u.id}>
                    <td style={s.td}><input type="checkbox" /></td>
                    <td style={s.td}>{u.name}</td>
                    <td style={s.td}>{u.bin}</td>
                    <td style={s.td}>{u.address}</td>
                    <td style={s.td}>{u.contact}</td>
                    <td style={s.td}>{u.phone}</td>
                    <td style={s.td}>{u.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}
      </div>

      {/* Modal: Создать группу */}
      {showCreateGroup && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 440 }}>
            <div style={s.modalHeader}>Создать группу обучения</div>
            <div style={s.modalBody}>
              <div style={s.formCol}><label style={s.formLabel}>Название группы</label><input style={s.formInput} value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="Введите название" /></div>
              <div style={{ ...s.formCol, marginTop: 12 }}><label style={s.formLabel}>Выбрать курс обучения</label>
                <select style={s.formSelect} value={groupCourse} onChange={e => setGroupCourse(e.target.value)}>
                  {TB_COURSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div style={{ marginTop: 12, color: "#666", fontSize: 13 }}>Количество сотрудников: <b>{selected.length}</b></div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowCreateGroup(false)}>Закрыть</button>
              <button style={s.btnBlue} onClick={doCreateGroup}>Создать</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Создать УЦ */}
      {showCreateUC && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 520 }}>
            <div style={s.modalHeader}>СОЗДАТЬ УЧЕБНЫЙ ЦЕНТР</div>
            <div style={s.modalBody}>
              <div style={s.modalSection}>Учебный центр</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Название</label><input style={s.formInput} value={ucForm.name} onChange={e => setUcForm(f => ({ ...f, name: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>БИН</label><input style={s.formInput} value={ucForm.bin} onChange={e => setUcForm(f => ({ ...f, bin: e.target.value }))} /></div>
              </div>
              <div style={s.formCol}><label style={s.formLabel}>Адрес</label><input style={s.formInput} value={ucForm.address} onChange={e => setUcForm(f => ({ ...f, address: e.target.value }))} /></div>
              <div style={s.modalSection}>Контактные данные</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Контактное лицо</label><input style={s.formInput} value={ucForm.contact} onChange={e => setUcForm(f => ({ ...f, contact: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>Телефон</label><input style={s.formInput} value={ucForm.phone} onChange={e => setUcForm(f => ({ ...f, phone: e.target.value }))} /></div>
              </div>
              <div style={s.formCol}><label style={s.formLabel}>Почта</label><input style={s.formInput} value={ucForm.email} onChange={e => setUcForm(f => ({ ...f, email: e.target.value }))} /></div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowCreateUC(false)}>Отменить</button>
              <button style={s.btnBlue} onClick={doCreateUC}>Создать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// ─── Work Orders: Types & Data ────────────────────────────────────────────────

type WOStatus = "Открыт" | "В работе" | "Закрыт" | "Отменён";
type WOType = "Наряд-задание" | "Наряд-допуск";

interface WOBrigadeMember {
  empId: number;
  fio: string;
  pos: string;
  tab: string;
  confirmed: boolean;
}

/** Список аттестаций сотрудника (mock) */
interface EmployeeAttestation {
  empId: number;
  fio: string;
  pos: string;
  dept: string;
  roles: ("issuer" | "workLeader" | "workProducer" | "supervisor")[]; // возможные роли
  attestations: { name: string; validUntil: string }[];
}

/** Запись справочника ОПО — определяет, требуется ли наряд-допуск */
interface OPOLocation {
  pattern: string;   // подстрока для поиска в поле location
  reason: string;    // объяснение почему опасно
}

/** Главная структура наряда */
interface WorkOrder {
  id: number;
  num: string;
  type: WOType;
  status: WOStatus;
  createdDate: string;
  startDate: string;
  endDate: string;
  location: string;
  description: string;
  issuer: string;
  workLeader: string;
  workProducer: string;
  supervisor?: string;
  brigade: WOBrigadeMember[];
  safetyMeasures: string;
  otuIds: number[];
  otuCustom: string;
  comment: string;
  // ── Логика связи ──────────────────────────────────────────────
  isHighRisk: boolean;           // определяется авто-анализом ОПО
  linkedPermitId?: number;       // НЗ → ID связанного НД
  parentOrderId?: number;        // НД → ID родительского НЗ
  highRiskReason?: string;       // причина (из справочника ОПО)
}

// ── Справочник ОПО-локаций ───────────────────────────────────────────────────
const OPO_LOCATIONS: OPOLocation[] = [
  { pattern: "буровая", reason: "Буровые работы — категория повышенной опасности (§ 153 ПБ РК)" },
  { pattern: "котельная", reason: "Зона сосудов под давлением (§ 74 ПБ РК)" },
  { pattern: "трансформатор", reason: "Электроустановки выше 1000В (ПУЭ)" },
  { pattern: "рп-", reason: "Распределительный пункт ВН (ПУЭ)" },
  { pattern: "газопровод", reason: "Трубопровод горючего газа (§ 220 ПБ РК)" },
  { pattern: "участок подачи газа", reason: "Зона взрывоопасная (§ 220 ПБ РК)" },
  { pattern: "площадка №7", reason: "Буровая площадка — работы повышенной опасности" },
  { pattern: "взрывоопасн", reason: "Взрывоопасная зона (§ 185 ПБ РК)" },
];

/** Проверить, является ли локация опасным производственным объектом */
const detectHighRisk = (location: string): { isHighRisk: boolean; reason: string } => {
  const loc = location.toLowerCase();
  for (const opo of OPO_LOCATIONS) {
    if (loc.includes(opo.pattern.toLowerCase())) {
      return { isHighRisk: true, reason: opo.reason };
    }
  }
  return { isHighRisk: false, reason: "" };
};

// ── Mock-аттестации штатного расписания ─────────────────────────────────────
const EMPLOYEE_ATTESTATIONS: EmployeeAttestation[] = [
  {
    empId: 1, fio: "Иванов И.И.", pos: "Специалист ТБ", dept: "ТБ",
    roles: ["issuer"],
    attestations: [
      { name: "ПромБез (ОПО)", validUntil: "2027-03-01" },
      { name: "Выдача нарядов-допусков", validUntil: "2027-03-01" },
    ],
  },
  {
    empId: 2, fio: "Садыков Берик Маратович", pos: "Директор по безопасности", dept: "Дирекция",
    roles: ["issuer", "workLeader"],
    attestations: [
      { name: "ПромБез (ОПО)", validUntil: "2026-12-15" },
      { name: "Выдача нарядов-допусков", validUntil: "2026-12-15" },
      { name: "Руководство работами ВП", validUntil: "2026-12-15" },
    ],
  },
  {
    empId: 3, fio: "Козлов Алексей Владимирович", pos: "Инженер", dept: "Тех. отдел",
    roles: ["workLeader", "workProducer"],
    attestations: [
      { name: "ПромБез (ОПО)", validUntil: "2027-01-20" },
      { name: "Производство работ ВП", validUntil: "2027-01-20" },
    ],
  },
  {
    empId: 4, fio: "Нурланов Талгат Сериков", pos: "Мастер буровых работ", dept: "Геол. отдел",
    roles: ["workLeader", "workProducer"],
    attestations: [
      { name: "ПромБез (Горные работы)", validUntil: "2026-09-10" },
      { name: "Буровые работы ВП", validUntil: "2026-09-10" },
    ],
  },
  {
    empId: 5, fio: "Захаров Олжас Петрович", pos: "Инженер-электрик", dept: "Энергетика",
    roles: ["supervisor"],
    attestations: [
      { name: "Электробезопасность (гр. V)", validUntil: "2027-02-28" },
      { name: "Наблюдение за работами ВП", validUntil: "2027-02-28" },
    ],
  },
];

/** Предложить ответственных на основе аттестаций */
const suggestResponsibles = () => ({
  issuers: EMPLOYEE_ATTESTATIONS.filter(e => e.roles.includes("issuer")),
  workLeaders: EMPLOYEE_ATTESTATIONS.filter(e => e.roles.includes("workLeader")),
  workProducers: EMPLOYEE_ATTESTATIONS.filter(e => e.roles.includes("workProducer")),
  supervisors: EMPLOYEE_ATTESTATIONS.filter(e => e.roles.includes("supervisor")),
});

// ── Начальные данные нарядов ─────────────────────────────────────────────────
let _nextWOId = 10;
const genWOId = () => ++_nextWOId;

const INIT_WORK_ORDERS: WorkOrder[] = [
  {
    id: 1, num: "НЗ-2026-001", type: "Наряд-задание", status: "В работе",
    createdDate: "2026-05-15", startDate: "2026-05-16", endDate: "2026-05-16",
    location: "Завод обогащения руды, цех №2",
    description: "Плановое техническое обслуживание крана мостового КМ-10. Проверка тросов, тормозной системы, концевых выключателей.",
    issuer: "Иванов И.И. (Специалист ТБ)",
    workLeader: "Садыков Берик Маратович",
    workProducer: "Козлов Алексей Владимирович",
    supervisor: "",
    brigade: [
      { empId: 5, fio: "Петров Иван Сергеевич", pos: "Водитель", tab: "200000001", confirmed: true },
      { empId: 6, fio: "Козлов Алексей Владимирович", pos: "Инженер", tab: "200000002", confirmed: false },
    ],
    safetyMeasures: "1. Отключить кран от сети и вывесить плакат «Не включать».\n2. Использовать СИЗ: каска, перчатки, страховочный пояс.\n3. Проверить состояние настилов и ограждений.",
    otuIds: [1], otuCustom: "", comment: "",
    isHighRisk: false,
  },
  {
    // НЗ для буровой — заблокирован, ждёт НД
    id: 2, num: "НЗ-2026-003", type: "Наряд-задание", status: "В работе",
    createdDate: "2026-05-18", startDate: "2026-05-19", endDate: "2026-05-21",
    location: "Геолого-разведочный отдел, буровая площадка №7",
    description: "Спуско-подъёмные операции на буровой установке БУ-3000. Замена долота.",
    issuer: "Садыков Берик Маратович (Директор по безопасности)",
    workLeader: "Нурланов Талгат Сериков",
    workProducer: "Петров Иван Сергеевич",
    supervisor: "Захаров Олжас Петрович",
    brigade: [
      { empId: 5, fio: "Петров Иван Сергеевич", pos: "Водитель", tab: "200000001", confirmed: true },
    ],
    safetyMeasures: "1. Оформить акт-допуск для подрядной организации.\n2. Проверить исправность буровой установки.\n3. СИЗ: каска, спецодежда, защитные очки, страховочная система.",
    otuIds: [4, 5], otuCustom: "Буровая установка БУ-3000", comment: "Работы повышенной опасности.",
    isHighRisk: true,
    highRiskReason: "Буровые работы — категория повышенной опасности (§ 153 ПБ РК)",
    linkedPermitId: 3, // → НД ниже
  },
  {
    // НД — связан с НЗ-2026-003
    id: 3, num: "НД-2026-015", type: "Наряд-допуск", status: "Открыт",
    createdDate: "2026-05-18", startDate: "2026-05-19", endDate: "2026-05-20",
    location: "Геолого-разведочный отдел, буровая площадка №7",
    description: "Работы на буровой установке БУ-3000 в зоне повышенной опасности. Спуско-подъёмные операции.",
    issuer: "Садыков Берик Маратович (Директор по безопасности)",
    workLeader: "Нурланов Талгат Сериков",
    workProducer: "Петров Иван Сергеевич",
    supervisor: "Захаров Олжас Петрович",
    brigade: [
      { empId: 5, fio: "Петров Иван Сергеевич", pos: "Водитель", tab: "200000001", confirmed: true },
    ],
    safetyMeasures: "1. Оформить акт-допуск для подрядной организации.\n2. Проверить исправность буровой установки.\n3. СИЗ: каска, спецодежда, защитные очки, страховочная система.",
    otuIds: [4, 5], otuCustom: "Буровая установка БУ-3000", comment: "Работы повышенной опасности. Обязателен ежедневный допуск.",
    isHighRisk: true,
    highRiskReason: "Буровые работы — категория повышенной опасности (§ 153 ПБ РК)",
    parentOrderId: 2, // ← родитель НЗ-2026-003
  },
  {
    id: 4, num: "НЗ-2026-002", type: "Наряд-задание", status: "Закрыт",
    createdDate: "2026-05-10", startDate: "2026-05-12", endDate: "2026-05-13",
    location: "Автотранспортный участок, бокс №3",
    description: "Техническое обслуживание автокрана XCMG QY25K5. Замена гидравлического масла.",
    issuer: "Иванов И.И. (Специалист ТБ)",
    workLeader: "Козлов Алексей Владимирович",
    workProducer: "Петров Иван Сергеевич",
    supervisor: "",
    brigade: [
      { empId: 5, fio: "Петров Иван Сергеевич", pos: "Водитель", tab: "200000001", confirmed: true },
      { empId: 6, fio: "Козлов Алексей Владимирович", pos: "Инженер", tab: "200000002", confirmed: true },
    ],
    safetyMeasures: "1. Установить автокран на ровную площадку.\n2. Использовать спецодежду и перчатки.\n3. Иметь под рукой огнетушитель.",
    otuIds: [1], otuCustom: "", comment: "Выполнено в срок.",
    isHighRisk: false,
  },
];

// ─── OTU Registry ──────────────────────────────────────────────────────────────

type OTUStatus = "Исправно" | "Требует ТО" | "На ремонте" | "Выведено из эксплуатации";

interface OTUDevice {
  id: number;
  invNum: string;
  name: string;
  category: string;
  model: string;
  serial: string;
  location: string;
  status: OTUStatus;
  lastInspection: string;
  nextInspection: string;
  registrationNum: string;
  responsible: string;
  notes: string;
  inspections: { date: string; type: string; result: string; inspector: string }[];
}

const OTU_CATEGORIES = [
  "Грузоподъёмные механизмы",
  "Сосуды под давлением",
  "Подъёмные сооружения",
  "Горнодобывающее оборудование",
  "Трубопроводы высокого давления",
  "Электроустановки выше 1000В",
  "Взрывоопасное оборудование",
];

const INIT_OTU: OTUDevice[] = [
  {
    id: 1, invNum: "ГМ-001", name: "Кран мостовой электрический", category: "Грузоподъёмные механизмы",
    model: "КМЭШ-10/28,5", serial: "КМ-2018-4521", location: "Завод обогащения руды, цех №2",
    status: "Исправно", lastInspection: "2026-02-10", nextInspection: "2026-08-10",
    registrationNum: "КПБ-2018-ГМ-0341", responsible: "Козлов Алексей Владимирович",
    notes: "Плановое ТО проведено в феврале 2026",
    inspections: [
      { date: "2026-02-10", type: "Плановое ТО", result: "Исправно", inspector: "Козлов А.В." },
      { date: "2025-08-05", type: "Плановое ТО", result: "Исправно", inspector: "Козлов А.В." },
    ],
  },
  {
    id: 2, invNum: "СД-003", name: "Котёл паровой", category: "Сосуды под давлением",
    model: "КВ-1.0/13", serial: "КВ-2015-0112", location: "Завод обогащения руды, котельная",
    status: "Требует ТО", lastInspection: "2025-11-20", nextInspection: "2026-05-20",
    registrationNum: "КПБ-2015-СД-0088", responsible: "Садыков Берик Маратович",
    notes: "Срок очередного освидетельствования истекает 20.05.2026",
    inspections: [
      { date: "2025-11-20", type: "Техническое освидетельствование", result: "Исправно", inspector: "Садыков Б.М." },
    ],
  },
  {
    id: 3, invNum: "ЭУ-007", name: "Трансформатор силовой ТМ-630", category: "Электроустановки выше 1000В",
    model: "ТМ-630/10", serial: "ТМ-2020-7734", location: "Геолого-разведочный отдел, РП-1",
    status: "На ремонте", lastInspection: "2026-04-01", nextInspection: "2026-10-01",
    registrationNum: "КПБ-2020-ЭУ-0217", responsible: "Захаров Олжас Петрович",
    notes: "Плановый капитальный ремонт с 01.05.2026",
    inspections: [
      { date: "2026-04-01", type: "Профилактика", result: "Выявлены неисправности, направлен в ремонт", inspector: "Захаров О.П." },
    ],
  },
  {
    id: 4, invNum: "ГД-012", name: "Буровая установка", category: "Горнодобывающее оборудование",
    model: "БУ-3000", serial: "БУ-2019-0456", location: "Геолого-разведочный отдел, площадка №7",
    status: "Исправно", lastInspection: "2026-03-15", nextInspection: "2026-09-15",
    registrationNum: "КПБ-2019-ГД-0503", responsible: "Нурланов Талгат Сериков",
    notes: "",
    inspections: [
      { date: "2026-03-15", type: "Плановое ТО", result: "Исправно", inspector: "Нурланов Т.С." },
    ],
  },
  {
    id: 5, invNum: "ТД-005", name: "Газопровод технологический", category: "Трубопроводы высокого давления",
    model: "ДУ-100, Ру-16", serial: "ТГ-2016-1122", location: "Завод обогащения руды, участок подачи газа",
    status: "Исправно", lastInspection: "2025-12-01", nextInspection: "2026-06-01",
    registrationNum: "КПБ-2016-ТД-0174", responsible: "Козлов Алексей Владимирович",
    notes: "",
    inspections: [
      { date: "2025-12-01", type: "Периодическое освидетельствование", result: "Исправно", inspector: "Козлов А.В." },
    ],
  },
];

// ─── Helper: Field label+value block ─────────────────────────────────────────
const Field = ({ label, value }: { label: string; value: string }) => (
  <div>
    <div style={{ fontSize: 11, color: "#888", marginBottom: 2 }}>{label}</div>
    <div style={{ fontSize: 14, fontWeight: 500 }}>{value || "—"}</div>
  </div>
);

// ─── WorkOrders Tab Component ─────────────────────────────────────────────────

type WOEmployee = typeof INIT_EMPLOYEES[number];

const woBadgeColor = (st: WOStatus): string => {
  if (st === "Открыт") return "#1565c0";
  if (st === "В работе") return "#e65100";
  if (st === "Закрыт") return "#2e7d32";
  return "#666";
};

const WorkOrdersTab = ({ employees }: { employees: WOEmployee[] }) => {
  const [orders, setOrders] = useState<WorkOrder[]>(INIT_WORK_ORDERS);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<WOStatus | "Все">("Все");
  const [filterType, setFilterType] = useState<WOType | "Все">("Все");
  const [detail, setDetail] = useState<WorkOrder | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [otuList] = useState<OTUDevice[]>(INIT_OTU);
  const [blockMsg, setBlockMsg] = useState<string | null>(null);

  const responsibles = useMemo(() => suggestResponsibles(), []);

  const EMPTY_FORM: Omit<WorkOrder, "id" | "num"> = {
    type: "Наряд-задание", status: "Открыт",
    createdDate: new Date().toISOString().slice(0, 10),
    startDate: "", endDate: "",
    location: "", description: "",
    issuer: "", workLeader: "", workProducer: "", supervisor: "",
    safetyMeasures: "", otuCustom: "", comment: "",
    brigade: [], otuIds: [],
    isHighRisk: false,
  };
  const [form, setForm] = useState<Omit<WorkOrder, "id" | "num">>({ ...EMPTY_FORM });
  const [brigadeSearch, setBrigadeSearch] = useState("");

  // Авто-анализ ОПО при изменении локации
  const opoCheck = useMemo(() => detectHighRisk(form.location), [form.location]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return orders.filter(o =>
      (filterStatus === "Все" || o.status === filterStatus) &&
      (filterType === "Все" || o.type === filterType) &&
      (!q || o.num.toLowerCase().includes(q) || o.location.toLowerCase().includes(q) || o.description.toLowerCase().includes(q))
    );
  }, [orders, search, filterStatus, filterType]);

  // Аналитика: сколько НЗ заблокировано из-за открытых НД
  const blockedOrders = useMemo(() =>
    orders.filter(o => o.type === "Наряд-задание" && o.isHighRisk && o.linkedPermitId &&
      orders.find(p => p.id === o.linkedPermitId && p.status !== "Закрыт")),
    [orders]);

  const nextNum = (type: WOType) => {
    const prefix = type === "Наряд-задание" ? "НЗ" : "НД";
    const year = new Date().getFullYear();
    const existing = orders.filter(o => o.type === type).length + 1;
    return `${prefix}-${year}-${String(existing).padStart(3, "0")}`;
  };

  const doCreate = () => {
    const riskCheck = detectHighRisk(form.location);
    const newId = Date.now();
    const newOrder: WorkOrder = {
      ...form, id: newId, num: nextNum(form.type),
      isHighRisk: riskCheck.isHighRisk,
      highRiskReason: riskCheck.reason,
    };

    if (form.type === "Наряд-задание" && riskCheck.isHighRisk) {
      // Авто-создаём НД как дочерний
      const permitId = newId + 1;
      const permit: WorkOrder = {
        ...form,
        id: permitId,
        num: nextNum("Наряд-допуск"),
        type: "Наряд-допуск",
        status: "Открыт",
        isHighRisk: true,
        highRiskReason: riskCheck.reason,
        parentOrderId: newId,
      };
      const orderWithLink: WorkOrder = { ...newOrder, linkedPermitId: permitId };
      setOrders(p => [orderWithLink, permit, ...p]);
    } else {
      setOrders(p => [newOrder, ...p]);
    }
    setShowCreate(false);
    setForm({ ...EMPTY_FORM });
    setBrigadeSearch("");
  };

  const toggleBrigade = (emp: WOEmployee) => {
    setForm(f => {
      const exists = f.brigade.find(b => b.empId === emp.id);
      if (exists) return { ...f, brigade: f.brigade.filter(b => b.empId !== emp.id) };
      return { ...f, brigade: [...f.brigade, { empId: emp.id, fio: `${emp.lastName} ${emp.firstName} ${emp.middleName}`, pos: emp.pos, tab: emp.tab, confirmed: false }] };
    });
  };

  const toggleOTU = (id: number) => {
    setForm(f => ({
      ...f,
      otuIds: f.otuIds.includes(id) ? f.otuIds.filter(x => x !== id) : [...f.otuIds, id],
    }));
  };

  const changeStatus = (order: WorkOrder, status: WOStatus) => {
    // Блокировка закрытия НЗ если НД не закрыт
    if (order.type === "Наряд-задание" && status === "Закрыт" && order.linkedPermitId) {
      const permit = orders.find(o => o.id === order.linkedPermitId);
      if (permit && permit.status !== "Закрыт") {
        setBlockMsg(`Наряд-задание нельзя закрыть. Связанный наряд-допуск ${permit.num} имеет статус «${permit.status}». Сначала завершите наряд-допуск.`);
        return;
      }
    }
    setOrders(p => p.map(o => o.id === order.id ? { ...o, status } : o));
    if (detail?.id === order.id) setDetail({ ...order, status });
  };

  const filteredEmps = employees.filter(e => {
    const q = brigadeSearch.toLowerCase();
    return !q || `${e.lastName} ${e.firstName} ${e.middleName}`.toLowerCase().includes(q);
  });

  // Найти связанный документ для отображения в деталях
  const getLinked = (order: WorkOrder) => {
    if (order.linkedPermitId) return orders.find(o => o.id === order.linkedPermitId);
    if (order.parentOrderId) return orders.find(o => o.id === order.parentOrderId);
    return null;
  };

  if (detail) {
    const linked = getLinked(detail);
    const isBlocked = detail.type === "Наряд-задание" && detail.isHighRisk && detail.linkedPermitId &&
      orders.find(o => o.id === detail.linkedPermitId)?.status !== "Закрыт";

    return (
      <div>
        <button style={{ ...s.btnGray, marginBottom: 16 }} onClick={() => setDetail(null)}>← Назад к списку</button>
        <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 24, maxWidth: 860 }}>

          {/* Заголовок */}
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
            <div style={{ fontSize: 18, fontWeight: 700 }}>{detail.num}</div>
            <span style={{ ...badge(detail.status === "Закрыт" ? "green" : detail.status === "В работе" ? "orange" : detail.status === "Открыт" ? "blue" : "gray"), fontSize: 13 }}>{detail.status}</span>
            <span style={{ color: "#666", fontSize: 13 }}>{detail.type}</span>
            {detail.isHighRisk && <span style={{ ...badge("red"), fontSize: 12 }}>⚠ ОПО</span>}
            {isBlocked && <span style={{ ...badge("red"), fontSize: 12, background: "#ffebee", color: "#b71c1c", border: "1px solid #ef9a9a" }}>🔒 ЗАБЛОКИРОВАН</span>}
          </div>

          {/* Блок блокировки */}
          {isBlocked && (
            <div style={{ background: "#fff3e0", border: "1px solid #ffb74d", borderRadius: 8, padding: "12px 16px", marginBottom: 16 }}>
              <div style={{ fontWeight: 700, color: "#e65100", marginBottom: 4 }}>⛔ Закрытие наряда заблокировано</div>
              <div style={{ fontSize: 13, color: "#5d4037" }}>
                Данный наряд-задание не может быть закрыт до завершения связанного наряда-допуска.
              </div>
              {linked && (
                <div style={{ marginTop: 8, display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ fontSize: 13 }}>Наряд-допуск:</span>
                  <button style={{ ...s.btnGray, padding: "2px 12px", fontSize: 13, color: "#1565c0", fontWeight: 600 }} onClick={() => setDetail(linked)}>
                    {linked.num} — {linked.status}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Связь НД→НЗ */}
          {detail.type === "Наряд-допуск" && linked && (
            <div style={{ background: "#e3f2fd", border: "1px solid #90caf9", borderRadius: 8, padding: "10px 16px", marginBottom: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#1565c0", marginBottom: 4 }}>Связан с нарядом-заданием</div>
              <button style={{ ...s.btnGray, padding: "2px 12px", fontSize: 13, color: "#1565c0", fontWeight: 600 }} onClick={() => setDetail(linked)}>
                {linked.num} — {linked.status}
              </button>
            </div>
          )}

          {/* Причина ОПО */}
          {detail.isHighRisk && detail.highRiskReason && (
            <div style={{ background: "#fce4ec", border: "1px solid #f48fb1", borderRadius: 8, padding: "10px 16px", marginBottom: 16 }}>
              <div style={{ fontWeight: 600, fontSize: 13, color: "#c62828", marginBottom: 2 }}>Объект повышенной опасности (ОПО)</div>
              <div style={{ fontSize: 13, color: "#4a0000" }}>{detail.highRiskReason}</div>
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            <Field label="Место проведения работ" value={detail.location} />
            <Field label="Дата выдачи" value={detail.createdDate} />
            <Field label="Начало работ" value={detail.startDate} />
            <Field label="Окончание работ" value={detail.endDate} />
            <Field label="Лицо, выдавшее наряд" value={detail.issuer} />
            <Field label="Ответственный руководитель работ" value={detail.workLeader} />
            <Field label="Производитель работ" value={detail.workProducer} />
            {detail.supervisor && <Field label="Наблюдающий" value={detail.supervisor} />}
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13, color: "#555" }}>Содержание и объём работ</div>
            <div style={{ background: "#f8f9fa", borderRadius: 6, padding: "8px 12px", fontSize: 14 }}>{detail.description}</div>
          </div>

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13, color: "#555" }}>Меры безопасности / Инструктаж</div>
            <div style={{ background: "#fff8e1", borderRadius: 6, padding: "8px 12px", fontSize: 14, whiteSpace: "pre-line" }}>{detail.safetyMeasures}</div>
          </div>

          {(detail.otuIds.length > 0 || detail.otuCustom) && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13, color: "#555" }}>Используемые ОТУ</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {detail.otuIds.map(id => {
                  const dev = INIT_OTU.find(o => o.id === id);
                  return dev ? <span key={id} style={badge("blue")}>{dev.invNum} — {dev.name}</span> : null;
                })}
                {detail.otuCustom && <span style={badge("gray")}>{detail.otuCustom}</span>}
              </div>
            </div>
          )}

          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 8, fontSize: 13, color: "#555" }}>Состав бригады</div>
            <table style={{ ...s.table, width: "100%" }}>
              <thead><tr>
                <th style={s.th}>ФИО</th>
                <th style={s.th}>Должность</th>
                <th style={s.th}>Таб. №</th>
                <th style={s.th}>Подтверждение</th>
              </tr></thead>
              <tbody>
                {detail.brigade.map(m => (
                  <tr key={m.empId}>
                    <td style={s.td}>{m.fio}</td>
                    <td style={s.td}>{m.pos}</td>
                    <td style={s.td}>{m.tab}</td>
                    <td style={s.td}>
                      <span style={badge(m.confirmed ? "green" : "orange")}>
                        {m.confirmed ? "✓ Подписал" : "⏳ Ожидает подписи"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: 8, fontSize: 12, color: "#888", background: "#e3f2fd", borderRadius: 6, padding: "6px 10px" }}>
              💡 Рабочие получают уведомление в мобильном приложении и подтверждают ознакомление цифровой подписью
            </div>
          </div>

          {detail.comment && (
            <div style={{ marginBottom: 14 }}>
              <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13, color: "#555" }}>Комментарий</div>
              <div style={{ background: "#f8f9fa", borderRadius: 6, padding: "8px 12px", fontSize: 14 }}>{detail.comment}</div>
            </div>
          )}

          <div style={{ display: "flex", gap: 10, marginTop: 20, flexWrap: "wrap" }}>
            {detail.status === "Открыт" && <button style={s.btnBlue} onClick={() => changeStatus(detail, "В работе")}>ВЗЯТЬ В РАБОТУ</button>}
            {detail.status === "В работе" && (
              <button
                style={{ ...s.btnBlue, background: isBlocked ? "#bdbdbd" : "#2e7d32", cursor: isBlocked ? "not-allowed" : "pointer" }}
                onClick={() => changeStatus(detail, "Закрыт")}
                title={isBlocked ? "Нельзя закрыть — есть открытый наряд-допуск" : ""}
              >
                {isBlocked ? "🔒 ЗАКРЫТИЕ ЗАБЛОКИРОВАНО" : "ЗАКРЫТЬ НАРЯД"}
              </button>
            )}
            {(detail.status === "Открыт" || detail.status === "В работе") && (
              <button style={s.btnRed} onClick={() => changeStatus(detail, "Отменён")}>ОТМЕНИТЬ</button>
            )}
          </div>

          {/* Предупреждение о блокировке */}
          {blockMsg && (
            <div style={{ marginTop: 12, background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 6, padding: "10px 14px", color: "#b71c1c", fontSize: 13 }}>
              ⛔ {blockMsg}
              <button style={{ marginLeft: 12, background: "none", border: "none", color: "#b71c1c", cursor: "pointer", fontWeight: 700 }} onClick={() => setBlockMsg(null)}>✕</button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ── Аналитика Dashboard ─────────────────────────────────────────────── */}
      {blockedOrders.length > 0 && (
        <div style={{ background: "#fff3e0", border: "1px solid #ffb74d", borderRadius: 8, padding: "12px 20px", marginBottom: 16, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ fontSize: 28, fontWeight: 700, color: "#e65100" }}>{blockedOrders.length}</div>
          <div>
            <div style={{ fontWeight: 700, color: "#bf360c" }}>Нарядов-заданий заблокировано</div>
            <div style={{ fontSize: 13, color: "#6d4c41" }}>Ожидают оформления / закрытия наряда-допуска: {blockedOrders.map(o => o.num).join(", ")}</div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
        {[
          { label: "Всего нарядов", value: orders.length, color: "#1565c0" },
          { label: "В работе", value: orders.filter(o => o.status === "В работе").length, color: "#e65100" },
          { label: "ОПО (высокий риск)", value: orders.filter(o => o.isHighRisk).length, color: "#c62828" },
          { label: "Ожидают НД", value: blockedOrders.length, color: blockedOrders.length > 0 ? "#c62828" : "#2e7d32" },
        ].map(stat => (
          <div key={stat.label} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: "10px 18px", minWidth: 130, textAlign: "center" }}>
            <div style={{ fontSize: 26, fontWeight: 700, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={s.toolbar}>
        <button style={s.btnBlue} onClick={() => setShowCreate(true)}>+ СОЗДАТЬ НАРЯД</button>
        <select style={{ ...s.formSelect, width: 160 }} value={filterType} onChange={e => setFilterType(e.target.value as any)}>
          <option value="Все">Все типы</option>
          <option>Наряд-задание</option>
          <option>Наряд-допуск</option>
        </select>
        <select style={{ ...s.formSelect, width: 160 }} value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)}>
          <option value="Все">Все статусы</option>
          <option>Открыт</option>
          <option>В работе</option>
          <option>Закрыт</option>
          <option>Отменён</option>
        </select>
        <SearchBox value={search} onChange={setSearch} placeholder="Поиск по номеру, месту..." />
      </div>

      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead><tr>
            <th style={s.th}>№ Наряда</th>
            <th style={s.th}>Тип</th>
            <th style={s.th}>Статус</th>
            <th style={s.th}>Место работ</th>
            <th style={s.th}>Выдан</th>
            <th style={s.th}>Период</th>
            <th style={s.th}>Связь</th>
            <th style={s.th}>Бригада</th>
            <th style={s.th}>Действия</th>
          </tr></thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={9} style={{ ...s.td, textAlign: "center", color: "#999" }}>Нарядов не найдено</td></tr>}
            {filtered.map(o => {
              const linked = getLinked(o);
              const isOrderBlocked = o.type === "Наряд-задание" && o.isHighRisk && o.linkedPermitId &&
                orders.find(p => p.id === o.linkedPermitId)?.status !== "Закрыт";
              return (
                <tr key={o.id} style={{ cursor: "pointer", background: isOrderBlocked ? "#fff8e1" : "transparent" }} onClick={() => setDetail(o)}>
                  <td style={{ ...s.td, fontWeight: 600, color: "#1565c0" }}>
                    {o.num}
                    {o.isHighRisk && <span style={{ ...badge("red"), marginLeft: 4, fontSize: 10 }}>ОПО</span>}
                  </td>
                  <td style={s.td}><span style={{ fontSize: 12 }}>{o.type}</span></td>
                  <td style={s.td}>
                    <span style={badge(o.status === "Закрыт" ? "green" : o.status === "В работе" ? "orange" : o.status === "Открыт" ? "blue" : "gray")}>{o.status}</span>
                    {isOrderBlocked && <span style={{ display: "block", fontSize: 10, color: "#e65100", marginTop: 2 }}>🔒 ждёт НД</span>}
                  </td>
                  <td style={{ ...s.td, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{o.location}</td>
                  <td style={s.td}>{o.createdDate}</td>
                  <td style={{ ...s.td, fontSize: 12 }}>{o.startDate} → {o.endDate}</td>
                  <td style={s.td}>
                    {linked ? (
                      <button style={{ background: "none", border: "1px solid #90caf9", borderRadius: 4, padding: "2px 8px", fontSize: 12, cursor: "pointer", color: "#1565c0" }}
                        onClick={e => { e.stopPropagation(); setDetail(linked); }}>
                        {linked.num}
                      </button>
                    ) : <span style={{ color: "#ccc", fontSize: 12 }}>—</span>}
                  </td>
                  <td style={s.td}>
                    <span style={badge("gray")}>{o.brigade.length} чел.</span>
                    {o.brigade.some(b => !b.confirmed) && <span style={{ ...badge("orange"), marginLeft: 4 }}>ждёт</span>}
                  </td>
                  <td style={s.td} onClick={e => e.stopPropagation()}>
                    <button style={{ ...s.btnGray, padding: "3px 10px", fontSize: 12 }} onClick={() => setDetail(o)}>Открыть</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Модал создания наряда */}
      {showCreate && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 740, maxHeight: "90vh", overflowY: "auto" }}>
            <div style={s.modalHeader}>СОЗДАТЬ НАРЯД</div>
            <div style={s.modalBody}>

              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Тип документа *</label>
                  <select style={s.formSelect} value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as WOType }))}>
                    <option>Наряд-задание</option>
                    <option>Наряд-допуск</option>
                  </select>
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Дата выдачи</label>
                  <input style={s.formInput} type="date" value={form.createdDate} onChange={e => setForm(f => ({ ...f, createdDate: e.target.value }))} />
                </div>
              </div>

              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Начало работ *</label>
                  <input style={s.formInput} type="date" value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Окончание работ *</label>
                  <input style={s.formInput} type="date" value={form.endDate} onChange={e => setForm(f => ({ ...f, endDate: e.target.value }))} />
                </div>
              </div>

              <div style={s.formCol}>
                <label style={s.formLabel}>Место проведения работ *</label>
                <input style={s.formInput} value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  placeholder="Напр.: Завод обогащения руды, цех №2" />
              </div>

              {/* Блок авто-анализа ОПО */}
              {form.location.length > 5 && (
                <div style={{
                  marginTop: 6, marginBottom: 6, padding: "8px 14px", borderRadius: 7, fontSize: 13,
                  background: opoCheck.isHighRisk ? "#fce4ec" : "#e8f5e9",
                  border: `1px solid ${opoCheck.isHighRisk ? "#f48fb1" : "#a5d6a7"}`,
                  color: opoCheck.isHighRisk ? "#b71c1c" : "#2e7d32",
                }}>
                  {opoCheck.isHighRisk ? (
                    <>
                      <strong>⚠ Обнаружен ОПО!</strong> {opoCheck.reason}
                      {form.type === "Наряд-задание" && (
                        <div style={{ marginTop: 4, fontWeight: 600 }}>
                          Система автоматически создаст связанный Наряд-допуск после сохранения.
                        </div>
                      )}
                    </>
                  ) : (
                    <>✓ Локация не определена как ОПО. Наряд-допуск не требуется.</>
                  )}
                </div>
              )}

              <div style={s.formCol}>
                <label style={s.formLabel}>Содержание и объём работ *</label>
                <textarea style={{ ...s.formInput, height: 72, resize: "vertical" as any }} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="Опишите работы подробно" />
              </div>

              {/* Ответственные лица с авто-предложениями */}
              <div style={{ ...s.modalSection, marginTop: 16 }}>
                Ответственные лица
                <span style={{ fontSize: 12, color: "#1565c0", marginLeft: 8 }}>— предложения из штатного расписания</span>
              </div>

              <div style={s.formCol}>
                <label style={s.formLabel}>Лицо, выдавшее наряд *</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  {responsibles.issuers.map(e => (
                    <button key={e.empId} type="button"
                      style={{ ...s.btnGray, padding: "2px 10px", fontSize: 12, border: form.issuer.includes(e.fio) ? "1.5px solid #1565c0" : "1px solid #ddd" }}
                      onClick={() => setForm(f => ({ ...f, issuer: `${e.fio} (${e.pos})` }))}>
                      {e.fio}
                      {e.attestations.length > 0 && <span style={{ ...badge("green"), marginLeft: 4, fontSize: 10 }}>✓ Аттест.</span>}
                    </button>
                  ))}
                </div>
                <input style={s.formInput} value={form.issuer} onChange={e => setForm(f => ({ ...f, issuer: e.target.value }))} placeholder="ФИО и должность" />
              </div>

              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Ответственный руководитель работ *</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                    {responsibles.workLeaders.map(e => (
                      <button key={e.empId} type="button"
                        style={{ ...s.btnGray, padding: "2px 10px", fontSize: 12, border: form.workLeader.includes(e.fio) ? "1.5px solid #1565c0" : "1px solid #ddd" }}
                        onClick={() => setForm(f => ({ ...f, workLeader: e.fio }))}>
                        {e.fio.split(" ")[0]}
                        {e.attestations.length > 0 && <span style={{ ...badge("green"), marginLeft: 4, fontSize: 10 }}>✓</span>}
                      </button>
                    ))}
                  </div>
                  <input style={s.formInput} value={form.workLeader} onChange={e => setForm(f => ({ ...f, workLeader: e.target.value }))} placeholder="ФИО" />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Производитель работ *</label>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                    {responsibles.workProducers.map(e => (
                      <button key={e.empId} type="button"
                        style={{ ...s.btnGray, padding: "2px 10px", fontSize: 12, border: form.workProducer.includes(e.fio) ? "1.5px solid #1565c0" : "1px solid #ddd" }}
                        onClick={() => setForm(f => ({ ...f, workProducer: e.fio }))}>
                        {e.fio.split(" ")[0]}
                        {e.attestations.length > 0 && <span style={{ ...badge("green"), marginLeft: 4, fontSize: 10 }}>✓</span>}
                      </button>
                    ))}
                  </div>
                  <input style={s.formInput} value={form.workProducer} onChange={e => setForm(f => ({ ...f, workProducer: e.target.value }))} placeholder="ФИО" />
                </div>
              </div>

              <div style={s.formCol}>
                <label style={s.formLabel}>Наблюдающий (если требуется)</label>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 4 }}>
                  {responsibles.supervisors.map(e => (
                    <button key={e.empId} type="button"
                      style={{ ...s.btnGray, padding: "2px 10px", fontSize: 12, border: form.supervisor?.includes(e.fio) ? "1.5px solid #1565c0" : "1px solid #ddd" }}
                      onClick={() => setForm(f => ({ ...f, supervisor: e.fio }))}>
                      {e.fio.split(" ")[0]}
                      {e.attestations.length > 0 && <span style={{ ...badge("green"), marginLeft: 4, fontSize: 10 }}>✓</span>}
                    </button>
                  ))}
                </div>
                <input style={s.formInput} value={form.supervisor || ""} onChange={e => setForm(f => ({ ...f, supervisor: e.target.value }))} placeholder="ФИО" />
              </div>

              {/* Бригада */}
              <div style={{ ...s.modalSection, marginTop: 16 }}>Состав бригады</div>
              <SearchBox value={brigadeSearch} onChange={setBrigadeSearch} placeholder="Поиск сотрудника..." />
              <div style={{ maxHeight: 160, overflowY: "auto", border: "1px solid #ddd", borderRadius: 6, marginTop: 8 }}>
                {filteredEmps.map(e => {
                  const selected = form.brigade.some(b => b.empId === e.id);
                  return (
                    <div key={e.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 12px", background: selected ? "#e3f2fd" : "transparent", cursor: "pointer" }} onClick={() => toggleBrigade(e)}>
                      <input type="checkbox" readOnly checked={selected} />
                      <span style={{ fontWeight: 500 }}>{e.lastName} {e.firstName} {e.middleName}</span>
                      <span style={{ color: "#666", fontSize: 13 }}>{e.pos}</span>
                      <span style={{ color: "#999", fontSize: 12, marginLeft: "auto" }}>{e.dept}</span>
                    </div>
                  );
                })}
              </div>
              {form.brigade.length > 0 && (
                <div style={{ marginTop: 6, fontSize: 13, color: "#1565c0" }}>Выбрано: {form.brigade.map(b => b.fio.split(" ")[0]).join(", ")}</div>
              )}
              <div style={{ marginTop: 6, fontSize: 12, color: "#888", background: "#e3f2fd", borderRadius: 6, padding: "5px 10px" }}>
                💡 После создания наряда рабочие получат уведомление в мобильном приложении для подписи
              </div>

              {/* Меры безопасности */}
              <div style={{ ...s.modalSection, marginTop: 16 }}>Меры безопасности / Инструктаж *</div>
              <textarea style={{ ...s.formInput, height: 90, resize: "vertical" as any }} value={form.safetyMeasures} onChange={e => setForm(f => ({ ...f, safetyMeasures: e.target.value }))} placeholder="Перечислите меры безопасности, требования к СИЗ, порядок допуска..." />

              {/* ОТУ */}
              <div style={{ ...s.modalSection, marginTop: 16 }}>Используемые ОТУ</div>
              <div style={{ maxHeight: 140, overflowY: "auto", border: "1px solid #ddd", borderRadius: 6, marginBottom: 8 }}>
                {INIT_OTU.map(dev => {
                  const sel = form.otuIds.includes(dev.id);
                  return (
                    <div key={dev.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "6px 12px", background: sel ? "#e8f5e9" : "transparent", cursor: "pointer" }} onClick={() => toggleOTU(dev.id)}>
                      <input type="checkbox" readOnly checked={sel} />
                      <span style={{ fontWeight: 500, fontSize: 13 }}>{dev.invNum}</span>
                      <span style={{ fontSize: 13 }}>{dev.name}</span>
                      <span style={badge(dev.status === "Исправно" ? "green" : dev.status === "На ремонте" ? "red" : "orange")}>{dev.status}</span>
                    </div>
                  );
                })}
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Иное ОТУ (не из реестра)</label>
                <input style={s.formInput} value={form.otuCustom} onChange={e => setForm(f => ({ ...f, otuCustom: e.target.value }))} placeholder="Введите название оборудования" />
              </div>

              <div style={{ ...s.formCol, marginTop: 12 }}>
                <label style={s.formLabel}>Комментарий</label>
                <textarea style={{ ...s.formInput, height: 56, resize: "vertical" as any }} value={form.comment} onChange={e => setForm(f => ({ ...f, comment: e.target.value }))} />
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => { setShowCreate(false); setForm({ ...EMPTY_FORM }); }}>Отменить</button>
              <button style={s.btnBlue} onClick={doCreate}>
                {opoCheck.isHighRisk && form.type === "Наряд-задание" ? "Создать НЗ + НД" : "Создать"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Предупреждение о блокировке (глобальное) */}
      {blockMsg && (
        <div style={{ marginTop: 12, background: "#ffebee", border: "1px solid #ef9a9a", borderRadius: 6, padding: "10px 14px", color: "#b71c1c", fontSize: 13 }}>
          ⛔ {blockMsg}
          <button style={{ marginLeft: 12, background: "none", border: "none", color: "#b71c1c", cursor: "pointer", fontWeight: 700 }} onClick={() => setBlockMsg(null)}>✕</button>
        </div>
      )}
    </div>
  );
};

// ─── OTU Tab Component ────────────────────────────────────────────────────────

const otuStatusColor = (st: OTUStatus) => {
  if (st === "Исправно") return "green";
  if (st === "Требует ТО") return "orange";
  if (st === "На ремонте") return "red";
  return "gray";
};

const OTUTab = () => {
  const [devices, setDevices] = useState<OTUDevice[]>(INIT_OTU);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("Все");
  const [filterStatus, setFilterStatus] = useState<OTUStatus | "Все">("Все");
  const [detail, setDetail] = useState<OTUDevice | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [showAddInspection, setShowAddInspection] = useState(false);
  const [inspForm, setInspForm] = useState({ date: "", type: "Плановое ТО", result: "", inspector: "" });

  const EMPTY_DEV: Omit<OTUDevice, "id" | "inspections"> = {
    invNum: "", name: "", category: OTU_CATEGORIES[0], model: "", serial: "",
    location: "", status: "Исправно", lastInspection: "", nextInspection: "",
    registrationNum: "", responsible: "", notes: "",
  };
  const [devForm, setDevForm] = useState({ ...EMPTY_DEV });

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return devices.filter(d =>
      (filterCat === "Все" || d.category === filterCat) &&
      (filterStatus === "Все" || d.status === filterStatus) &&
      (!q || d.name.toLowerCase().includes(q) || d.invNum.toLowerCase().includes(q) || d.location.toLowerCase().includes(q))
    );
  }, [devices, search, filterCat, filterStatus]);

  const doCreate = () => {
    setDevices(p => [...p, { ...devForm, id: Date.now(), inspections: [] }]);
    setDevForm({ ...EMPTY_DEV });
    setShowCreate(false);
  };

  const doAddInspection = () => {
    if (!detail) return;
    const updated = { ...detail, inspections: [{ ...inspForm }, ...detail.inspections], lastInspection: inspForm.date };
    setDevices(p => p.map(d => d.id === detail.id ? updated : d));
    setDetail(updated);
    setInspForm({ date: "", type: "Плановое ТО", result: "", inspector: "" });
    setShowAddInspection(false);
  };

  const total = devices.length;
  const needTO = devices.filter(d => d.status === "Требует ТО").length;
  const inRepair = devices.filter(d => d.status === "На ремонте").length;

  if (detail) return (
    <div>
      <button style={{ ...s.btnGray, marginBottom: 16 }} onClick={() => setDetail(null)}>← Назад к реестру</button>
      <div style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: 24, maxWidth: 860 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 700 }}>{detail.invNum} — {detail.name}</div>
          <span style={badge(otuStatusColor(detail.status) as any)}>{detail.status}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
          <Field label="Категория ОТУ" value={detail.category} />
          <Field label="Модель / Марка" value={detail.model} />
          <Field label="Заводской номер" value={detail.serial} />
          <Field label="Рег. номер КПБ МЧС РК" value={detail.registrationNum} />
          <Field label="Место установки / эксплуатации" value={detail.location} />
          <Field label="Ответственное лицо" value={detail.responsible} />
          <Field label="Последнее ТО / Проверка" value={detail.lastInspection} />
          <Field label="Следующее ТО / Проверка" value={detail.nextInspection} />
        </div>

        {detail.notes && (
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontWeight: 600, marginBottom: 4, fontSize: 13, color: "#555" }}>Примечания</div>
            <div style={{ background: "#fff8e1", borderRadius: 6, padding: "8px 12px", fontSize: 14 }}>{detail.notes}</div>
          </div>
        )}

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <div style={{ fontWeight: 600, fontSize: 14 }}>Журнал проверок и ТО</div>
          <button style={s.btnBlue} onClick={() => setShowAddInspection(true)}>+ ДОБАВИТЬ ЗАПИСЬ</button>
        </div>
        <table style={{ ...s.table, width: "100%" }}>
          <thead><tr>
            <th style={s.th}>Дата</th>
            <th style={s.th}>Вид проверки</th>
            <th style={s.th}>Результат</th>
            <th style={s.th}>Проверяющий</th>
          </tr></thead>
          <tbody>
            {detail.inspections.length === 0 && <tr><td colSpan={4} style={{ ...s.td, textAlign: "center", color: "#999" }}>Записей нет</td></tr>}
            {detail.inspections.map((ins, i) => (
              <tr key={i}>
                <td style={s.td}>{ins.date}</td>
                <td style={s.td}>{ins.type}</td>
                <td style={s.td}>{ins.result}</td>
                <td style={s.td}>{ins.inspector}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          {(["Исправно", "Требует ТО", "На ремонте", "Выведено из эксплуатации"] as OTUStatus[]).map(st => (
            <button key={st} style={detail.status === st ? s.btnBlue : s.btnGray}
              onClick={() => { const upd = { ...detail, status: st }; setDevices(p => p.map(d => d.id === detail.id ? upd : d)); setDetail(upd); }}>
              {st}
            </button>
          ))}
        </div>
      </div>

      {showAddInspection && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 460 }}>
            <div style={s.modalHeader}>Добавить запись в журнал</div>
            <div style={s.modalBody}>
              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Дата *</label>
                  <input style={s.formInput} type="date" value={inspForm.date} onChange={e => setInspForm(f => ({ ...f, date: e.target.value }))} />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Вид проверки *</label>
                  <select style={s.formSelect} value={inspForm.type} onChange={e => setInspForm(f => ({ ...f, type: e.target.value }))}>
                    <option>Плановое ТО</option>
                    <option>Техническое освидетельствование</option>
                    <option>Периодическое освидетельствование</option>
                    <option>Внеплановая проверка</option>
                    <option>Профилактика</option>
                    <option>Капитальный ремонт</option>
                  </select>
                </div>
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Результат *</label>
                <input style={s.formInput} value={inspForm.result} onChange={e => setInspForm(f => ({ ...f, result: e.target.value }))} placeholder="Результат проверки" />
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Проверяющий *</label>
                <input style={s.formInput} value={inspForm.inspector} onChange={e => setInspForm(f => ({ ...f, inspector: e.target.value }))} placeholder="ФИО" />
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowAddInspection(false)}>Отменить</button>
              <button style={s.btnBlue} onClick={doAddInspection}>Сохранить</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Всего ОТУ", value: total, color: "#1565c0" },
          { label: "Требует ТО", value: needTO, color: "#e65100" },
          { label: "На ремонте", value: inRepair, color: "#c62828" },
        ].map(stat => (
          <div key={stat.label} style={{ background: "#fff", border: "1px solid #ddd", borderRadius: 8, padding: "12px 20px", minWidth: 130, textAlign: "center" }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: "#666", marginTop: 2 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      <div style={s.toolbar}>
        <button style={s.btnBlue} onClick={() => setShowCreate(true)}>+ ДОБАВИТЬ ОТУ</button>
        <select style={{ ...s.formSelect, width: 220 }} value={filterCat} onChange={e => setFilterCat(e.target.value)}>
          <option value="Все">Все категории</option>
          {OTU_CATEGORIES.map(c => <option key={c}>{c}</option>)}
        </select>
        <select style={{ ...s.formSelect, width: 170 }} value={filterStatus} onChange={e => setFilterStatus(e.target.value as any)}>
          <option value="Все">Все статусы</option>
          <option>Исправно</option>
          <option>Требует ТО</option>
          <option>На ремонте</option>
          <option>Выведено из эксплуатации</option>
        </select>
        <SearchBox value={search} onChange={setSearch} placeholder="Поиск по наименованию, инв. №..." />
      </div>

      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead><tr>
            <th style={s.th}>Инв. №</th>
            <th style={s.th}>Наименование ОТУ</th>
            <th style={s.th}>Категория</th>
            <th style={s.th}>Место эксплуатации</th>
            <th style={s.th}>Статус</th>
            <th style={s.th}>Последнее ТО</th>
            <th style={s.th}>Следующее ТО</th>
            <th style={s.th}>Ответственный</th>
            <th style={s.th}>Рег. номер КПБ</th>
          </tr></thead>
          <tbody>
            {filtered.length === 0 && <tr><td colSpan={9} style={{ ...s.td, textAlign: "center", color: "#999" }}>Устройств не найдено</td></tr>}
            {filtered.map(dev => {
              const nextDate = new Date(dev.nextInspection);
              const today = new Date();
              const daysLeft = Math.ceil((nextDate.getTime() - today.getTime()) / 86400000);
              const urgent = daysLeft <= 30 && daysLeft > 0;
              const overdue = daysLeft <= 0;
              return (
                <tr key={dev.id} style={{ cursor: "pointer" }} onClick={() => setDetail(dev)}>
                  <td style={{ ...s.td, fontWeight: 600 }}>{dev.invNum}</td>
                  <td style={s.td}>{dev.name}</td>
                  <td style={{ ...s.td, fontSize: 12 }}>{dev.category}</td>
                  <td style={{ ...s.td, maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{dev.location}</td>
                  <td style={s.td}><span style={badge(otuStatusColor(dev.status) as any)}>{dev.status}</span></td>
                  <td style={s.td}>{dev.lastInspection || "—"}</td>
                  <td style={{ ...s.td, color: overdue ? "#c62828" : urgent ? "#e65100" : "inherit", fontWeight: (urgent || overdue) ? 600 : 400 }}>
                    {dev.nextInspection || "—"}
                    {urgent && <span style={{ ...badge("orange"), marginLeft: 4, fontSize: 11 }}>{daysLeft}д</span>}
                    {overdue && <span style={{ ...badge("red"), marginLeft: 4, fontSize: 11 }}>Просрочено</span>}
                  </td>
                  <td style={s.td}>{dev.responsible}</td>
                  <td style={{ ...s.td, fontSize: 12, color: "#666" }}>{dev.registrationNum || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {showCreate && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 680, maxHeight: "90vh", overflowY: "auto" }}>
            <div style={s.modalHeader}>ДОБАВИТЬ ОТУ В РЕЕСТР</div>
            <div style={s.modalBody}>
              <div style={{ ...s.modalSection }}>Идентификация</div>
              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Инвентарный номер *</label>
                  <input style={s.formInput} value={devForm.invNum} onChange={e => setDevForm(f => ({ ...f, invNum: e.target.value }))} placeholder="Напр.: ГМ-006" />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Категория ОТУ *</label>
                  <select style={s.formSelect} value={devForm.category} onChange={e => setDevForm(f => ({ ...f, category: e.target.value }))}>
                    {OTU_CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Наименование ОТУ *</label>
                <input style={s.formInput} value={devForm.name} onChange={e => setDevForm(f => ({ ...f, name: e.target.value }))} placeholder="Напр.: Кран мостовой электрический" />
              </div>
              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Модель / Марка</label>
                  <input style={s.formInput} value={devForm.model} onChange={e => setDevForm(f => ({ ...f, model: e.target.value }))} />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Заводской номер</label>
                  <input style={s.formInput} value={devForm.serial} onChange={e => setDevForm(f => ({ ...f, serial: e.target.value }))} />
                </div>
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Рег. номер КПБ МЧС РК</label>
                <input style={s.formInput} value={devForm.registrationNum} onChange={e => setDevForm(f => ({ ...f, registrationNum: e.target.value }))} placeholder="КПБ-ГГГГ-КТ-ХХХХ" />
              </div>
              <div style={{ ...s.modalSection, marginTop: 14 }}>Размещение и ответственность</div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Место установки / эксплуатации *</label>
                <input style={s.formInput} value={devForm.location} onChange={e => setDevForm(f => ({ ...f, location: e.target.value }))} placeholder="Напр.: Завод обогащения руды, цех №2" />
              </div>
              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Ответственное лицо *</label>
                  <input style={s.formInput} value={devForm.responsible} onChange={e => setDevForm(f => ({ ...f, responsible: e.target.value }))} placeholder="ФИО" />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Начальный статус</label>
                  <select style={s.formSelect} value={devForm.status} onChange={e => setDevForm(f => ({ ...f, status: e.target.value as OTUStatus }))}>
                    <option>Исправно</option>
                    <option>Требует ТО</option>
                    <option>На ремонте</option>
                    <option>Выведено из эксплуатации</option>
                  </select>
                </div>
              </div>
              <div style={{ ...s.modalSection, marginTop: 14 }}>Даты проверок</div>
              <div style={s.formRow}>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Последнее ТО</label>
                  <input style={s.formInput} type="date" value={devForm.lastInspection} onChange={e => setDevForm(f => ({ ...f, lastInspection: e.target.value }))} />
                </div>
                <div style={s.formCol}>
                  <label style={s.formLabel}>Следующее ТО</label>
                  <input style={s.formInput} type="date" value={devForm.nextInspection} onChange={e => setDevForm(f => ({ ...f, nextInspection: e.target.value }))} />
                </div>
              </div>
              <div style={s.formCol}>
                <label style={s.formLabel}>Примечания</label>
                <textarea style={{ ...s.formInput, height: 56 }} value={devForm.notes} onChange={e => setDevForm(f => ({ ...f, notes: e.target.value }))} />
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => { setShowCreate(false); setDevForm({ ...EMPTY_DEV }); }}>Отменить</button>
              <button style={s.btnBlue} onClick={doCreate}>Добавить</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};


// ─── Protocol Types ────────────────────────────────────────────────────────────
type ProtocolType = "БИОТ" | "ПромБез" | "ПТМ";

interface ProtocolRow {
  id: number;
  num: string;
  date: string;
  org: string;
  type: ProtocolType;
  chair: string;
  members: string[];
  participants: { fio: string; pos: string; org: string; dept: string; reason: string; result: string; education?: string; note?: string }[];
  orderNum: string;
  orderDate: string;
  signed: boolean;
}

const INIT_PROTOCOLS: ProtocolRow[] = [
  {
    id: 1, num: "156", date: "20.04.2026", org: "ТОО Promcontrol education", type: "БИОТ",
    chair: "Абаев Абай Абаевич", members: ["Кайратов Самат Махмудович"],
    participants: [
      { fio: "Кайсаров Талгат Анатович", pos: "Грузчик", org: "ТОО Суздаль-шахта", dept: "Цех 1", reason: "Периодическое", result: "Прошел проверку знаний", note: "" },
    ],
    orderNum: "395", orderDate: "20.04.2026", signed: true,
  },
  {
    id: 2, num: "267", date: "20.04.2026", org: "ТОО Promcontrol education", type: "ПромБез",
    chair: "Абаев Абай Абаевич", members: ["Кайратов Кайрат Кайратович", "Саматов Самат Саматович"],
    participants: [
      { fio: "Кайсаров Талгат Анатович", pos: "Грузчик", org: "ТОО Суздаль-шахта", dept: "", reason: "", result: "Сдал", education: "Средне-специальное" },
    ],
    orderNum: "254", orderDate: "20.04.2026", signed: true,
  },
  {
    id: 3, num: "159", date: "25.04.2026", org: "ТОО Prommcontrol education", type: "ПТМ",
    chair: "Абаев Абай Абаевич", members: ["Кайратов Кайрат Кайратович", "Саматов Самат Саматович"],
    participants: [
      { fio: "Кайсаров Талгат Анатович", pos: "Грузчик", org: "ТОО Суздаль-шахты", dept: "Цех 1", reason: "Переобучение", result: "Прошел" },
    ],
    orderNum: "254", orderDate: "20.04.2026", signed: true,
  },
];

// ─── Protocol Detail View ──────────────────────────────────────────────────────
const ProtocolDetail = ({ proto, onBack, onSave }: { proto: ProtocolRow; onBack: () => void; onSave: (p: ProtocolRow) => void }) => {
  const [p, setP] = useState<ProtocolRow>({ ...proto, participants: proto.participants.map(x => ({ ...x })) });
  const [members, setMembers] = useState<string[]>([...proto.members]);
  const [newMember, setNewMember] = useState("");
  const [showAddMember, setShowAddMember] = useState(false);

  const addMember = () => { if (newMember.trim()) { setMembers(m => [...m, newMember.trim()]); setNewMember(""); setShowAddMember(false); } };
  const addParticipant = () => setP(pr => ({ ...pr, participants: [...pr.participants, { fio: "", pos: "", org: "", dept: "", reason: "", result: "Не сдал", education: "", note: "" }] }));
  const updPart = (i: number, field: string, val: string) => setP(pr => ({ ...pr, participants: pr.participants.map((x, j) => j === i ? { ...x, [field]: val } : x) }));

  const isBiot = p.type === "БИОТ";
  const isPrombez = p.type === "ПромБез";
  const isPtm = p.type === "ПТМ";

  return (
    <div style={{ background: "#fff", borderRadius: 8, padding: "28px 32px", maxWidth: 900, margin: "0 auto", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", fontFamily: "Arial, sans-serif" }}>
      {/* Toolbar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 24 }}>
        <button style={s.btnGray} onClick={onBack}>‹ Назад</button>
        <button style={s.btnBlue} onClick={() => onSave({ ...p, members })}>Сохранить</button>
        <button style={{ ...s.btnBlue, background: "#1565c0" }}>Распечатать</button>
      </div>

      {/* Header */}
      {isBiot && (
        <>
          <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 4 }}>{p.org}</div>
          <div style={{ textAlign: "center", fontWeight: 700, fontSize: 14, textTransform: "uppercase", marginBottom: 4 }}>
            Протокол заседания экзаменационной комиссии по проверке знаний по безопасности и охране труда работников
          </div>
          <div style={{ textAlign: "center", fontSize: 13, marginBottom: 16 }}>
            № <input style={{ ...s.formInput, width: 60, display: "inline", padding: "2px 6px" }} value={p.num} onChange={e => setP(pr => ({ ...pr, num: e.target.value }))} />
            &nbsp;&nbsp;
            <input style={{ ...s.formInput, width: 110, display: "inline", padding: "2px 6px" }} value={p.date} onChange={e => setP(pr => ({ ...pr, date: e.target.value }))} />
          </div>
        </>
      )}
      {isPrombez && (
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 14, textTransform: "uppercase", marginBottom: 16 }}>
          Протокол № {p.num}, {p.org}<br />{p.date}
        </div>
      )}
      {isPtm && (
        <>
          <div style={{ textAlign: "center", fontWeight: 700, fontSize: 14, textTransform: "uppercase", marginBottom: 4 }}>
            Протокол заседания квалификационной комиссии по проверке знаний по пожарной безопасности в объеме пожарно-технического минимума
          </div>
          <div style={{ textAlign: "center", fontSize: 13, marginBottom: 16, display: "flex", justifyContent: "center", gap: 16 }}>
            <span>№<input style={{ ...s.formInput, width: 60, display: "inline", padding: "2px 6px" }} value={p.num} onChange={e => setP(pr => ({ ...pr, num: e.target.value }))} /></span>
            <span><input style={{ ...s.formInput, width: 220, display: "inline", padding: "2px 6px" }} value={p.org} onChange={e => setP(pr => ({ ...pr, org: e.target.value }))} /></span>
          </div>
        </>
      )}

      {/* Комиссия */}
      <div style={{ marginBottom: 12, fontSize: 13 }}>
        {isPtm && <div style={{ marginBottom: 6 }}>В соответствии с приказом (распоряжением) от <b>{p.orderDate}</b> г. № <b>{p.orderNum}</b> квалификационная комиссия в составе:</div>}
        {(isBiot || isPrombez) && <div style={{ fontWeight: 700, marginBottom: 8 }}>КОМИССИЯ В СОСТАВЕ:</div>}
        <div style={{ display: "flex", gap: 16, marginBottom: 4 }}>
          <span style={{ fontWeight: 700, minWidth: 160 }}>ПРЕДСЕДАТЕЛЬ</span>
          <input style={{ ...s.formInput, flex: 1 }} value={p.chair} onChange={e => setP(pr => ({ ...pr, chair: e.target.value }))} />
        </div>
        {members.map((m, i) => (
          <div key={i} style={{ display: "flex", gap: 16, marginBottom: 4 }}>
            <span style={{ fontWeight: 700, minWidth: 160 }}>ЧЛЕН КОМИССИИ</span>
            <input style={{ ...s.formInput, flex: 1 }} value={m} onChange={e => setMembers(prev => prev.map((x, j) => j === i ? e.target.value : x))} />
          </div>
        ))}
        {showAddMember
          ? <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
              <input style={{ ...s.formInput, flex: 1 }} placeholder="ФИО члена комиссии" value={newMember} onChange={e => setNewMember(e.target.value)} onKeyDown={e => e.key === "Enter" && addMember()} autoFocus />
              <button style={s.btnBlue} onClick={addMember}>Добавить</button>
              <button style={s.btnGray} onClick={() => setShowAddMember(false)}>✕</button>
            </div>
          : <button style={{ ...s.btnBlue, marginTop: 8, fontSize: 12 }} onClick={() => setShowAddMember(true)}>+ добавить члена комиссии</button>
        }
      </div>

      {/* Body text */}
      <div style={{ fontSize: 13, marginBottom: 12 }}>
        {isBiot && <>
          <div>На основании приказа от "{p.orderDate.split('.')[0]}" {['','января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'][parseInt(p.orderDate.split('.')[1])||0] || ''} {p.orderDate.split('.')[2]} года, № {p.orderNum} приняла экзамен и установила:</div>
          <div style={{ marginTop: 6 }}><b>Вид проверки знаний: периодический</b></div>
        </>}
        {isPrombez && <>
          <div>Провела проверку знаний в объеме требований промышленной безопасности установленных Законами и нормативными правовыми актами Республики Казахстан:</div>
          <div style={{ marginTop: 4 }}>Закон РК «О профессиональных союзах», Закон РК «Об обязательном страховании работника от несчастных случаев при исполнении им трудовых обязанностей», Закон РК «О гражданской защите»</div>
        </>}
        {isPtm && <div>приняла экзамен по пожарной безопасности в объеме пожарно-технического минимума и установила следующие результаты:</div>}
      </div>

      {/* Таблица участников */}
      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>№</th>
              <th style={s.th}>ФИО {isBiot ? "Фамилия, имя, отчество" : "обучающего"}</th>
              {isPrombez && <th style={s.th}>Должность</th>}
              {!isPrombez && <th style={s.th}>Должность</th>}
              {isBiot && <th style={s.th}>Наименование организации</th>}
              {isPtm && <th style={s.th}>Организация (цех, участок)</th>}
              {isPrombez && <th style={s.th}>Образование</th>}
              {isPtm && <th style={s.th}>Причина обучения</th>}
              <th style={s.th}>{isBiot ? "Отметка о проверке знаний" : isPrombez ? "Заключение комиссии" : "Отметка о проверке знаний"}</th>
              {isBiot && <th style={s.th}>Примечание</th>}
            </tr>
          </thead>
          <tbody>
            {p.participants.map((row, i) => (
              <tr key={i}>
                <td style={s.td}>{i + 1}</td>
                <td style={s.td}><input style={{ ...s.formInput, width: "100%", minWidth: 160 }} value={row.fio} onChange={e => updPart(i, "fio", e.target.value)} /></td>
                <td style={s.td}><input style={{ ...s.formInput, width: "100%", minWidth: 100 }} value={row.pos} onChange={e => updPart(i, "pos", e.target.value)} /></td>
                {(isBiot || isPtm) && <td style={s.td}><input style={{ ...s.formInput, width: "100%", minWidth: 120 }} value={row.org} onChange={e => updPart(i, "org", e.target.value)} /></td>}
                {isPrombez && <td style={s.td}><input style={{ ...s.formInput, width: "100%", minWidth: 120 }} value={row.education || ""} onChange={e => updPart(i, "education", e.target.value)} /></td>}
                {isPtm && <td style={s.td}><input style={{ ...s.formInput, minWidth: 100 }} value={row.reason} onChange={e => updPart(i, "reason", e.target.value)} /></td>}
                <td style={s.td}>
                  <select style={{ ...s.formSelect, width: "auto" }} value={row.result} onChange={e => updPart(i, "result", e.target.value)}>
                    {isBiot && <><option>Прошел проверку знаний</option><option>Не прошел проверку знаний</option></>}
                    {isPrombez && <><option>Сдал</option><option>Не сдал</option></>}
                    {isPtm && <><option>Прошел</option><option>Не прошел</option></>}
                  </select>
                </td>
                {isBiot && <td style={s.td}><input style={{ ...s.formInput, minWidth: 80 }} value={row.note || ""} onChange={e => updPart(i, "note", e.target.value)} /></td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button style={{ ...s.btnBlue, marginTop: 10, fontSize: 12 }} onClick={addParticipant}>+ добавить участника</button>

      {/* Подписи */}
      <div style={{ marginTop: 20, fontSize: 13 }}>
        <div style={{ display: "flex", gap: 16, marginBottom: 4 }}><span style={{ fontWeight: 700, minWidth: 160 }}>ПРЕДСЕДАТЕЛЬ</span><span>{p.chair}</span></div>
        {members.map((m, i) => <div key={i} style={{ display: "flex", gap: 16, marginBottom: 4 }}><span style={{ fontWeight: 700, minWidth: 160 }}>ЧЛЕН КОМИССИИ</span><span>{m}</span></div>)}
        <div style={{ marginTop: 8 }}><b>{p.date}</b></div>
      </div>

      {/* ЭЦП пометка */}
      <div style={{ marginTop: 20, padding: "12px 16px", background: "#f0f8ff", borderRadius: 8, fontSize: 11, color: "#555", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ display: "flex", gap: 8 }}>
          {[1,2,3,4,5,6].map(n => (
            <div key={n} style={{ width: 36, height: 36, background: "#ccc", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#666" }}>QR</div>
          ))}
        </div>
        <div>Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года N370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.</div>
      </div>
    </div>
  );
};

// ─── Protocols Tab ─────────────────────────────────────────────────────────────
const ProtocolsTab = ({ commissions }: { commissions: any[] }) => {
  const [protocols, setProtocols] = useState<ProtocolRow[]>(INIT_PROTOCOLS);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<ProtocolRow | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [filterType, setFilterType] = useState<string>("Все");
  const [createForm, setCreateForm] = useState<{ num: string; date: string; org: string; type: ProtocolType; chair: string; orderNum: string; orderDate: string }>({
    num: "", date: new Date().toLocaleDateString("ru-RU"), org: commissions[0]?.commName || "ТОО Promcontrol education", type: "БИОТ", chair: commissions[0]?.chairFio || "", orderNum: "", orderDate: new Date().toLocaleDateString("ru-RU"),
  });

  const filtered = protocols.filter(p => {
    const q = search.toLowerCase();
    const matchQ = !q || p.num.includes(q) || p.org.toLowerCase().includes(q) || p.chair.toLowerCase().includes(q) || p.type.toLowerCase().includes(q);
    const matchType = filterType === "Все" || p.type === filterType;
    return matchQ && matchType;
  });

  const doCreate = () => {
    if (!createForm.num) return;
    const newP: ProtocolRow = { id: Date.now(), ...createForm, members: [], participants: [], signed: false };
    setProtocols(prev => [newP, ...prev]);
    setShowCreate(false);
    setDetail(newP);
  };

  if (detail) return <ProtocolDetail proto={detail} onBack={() => setDetail(null)} onSave={updated => { setProtocols(prev => prev.map(p => p.id === updated.id ? updated : p)); setDetail(updated); }} />;

  const typeColors: Record<string, string> = { "БИОТ": "#1565c0", "ПромБез": "#e65100", "ПТМ": "#2e7d32" };

  return (
    <div>
      <div style={s.toolbar}>
        <button style={s.btnBlue} onClick={() => setShowCreate(true)}>+ СОЗДАТЬ ПРОТОКОЛ</button>
        <select style={{ ...s.formSelect, width: "auto" }} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option>Все</option>
          <option>БИОТ</option>
          <option>ПромБез</option>
          <option>ПТМ</option>
        </select>
        <SearchBox value={search} onChange={setSearch} placeholder="Поиск по №, организации..." />
      </div>
      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}><input type="checkbox" /></th>
              <th style={s.th}>№ протокола</th>
              <th style={s.th}>Дата</th>
              <th style={s.th}>Организация</th>
              <th style={s.th}>Тип</th>
              <th style={s.th}>Председатель</th>
              <th style={s.th}>Участников</th>
              <th style={s.th}>Статус</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={8} style={{ ...s.td, textAlign: "center", color: "#aaa", padding: 40 }}>Нет данных</td></tr>
              : filtered.map(p => (
                <tr key={p.id} style={{ cursor: "pointer" }} onClick={() => setDetail(p)}>
                  <td style={s.td} onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                  <td style={{ ...s.td, color: "#0099BB", fontWeight: 600 }}>№{p.num}</td>
                  <td style={s.td}>{p.date}</td>
                  <td style={s.td}>{p.org}</td>
                  <td style={s.td}>
                    <span style={{ ...badge("blue"), background: typeColors[p.type] + "22", color: typeColors[p.type] }}>{p.type}</span>
                  </td>
                  <td style={s.td}>{p.chair}</td>
                  <td style={s.td}>{p.participants.length}</td>
                  <td style={s.td}>
                    {p.signed
                      ? <span style={badge("green")}>Подписан ЭЦП ✓</span>
                      : <span style={badge("orange")}>Черновик</span>}
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Modal: Создать протокол */}
      {showCreate && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 500 }}>
            <div style={s.modalHeader}>
              <span style={{ cursor: "pointer", marginRight: 8 }} onClick={() => setShowCreate(false)}>‹</span>
              СОЗДАТЬ ПРОТОКОЛ
            </div>
            <div style={s.modalBody}>
              <div style={s.modalSection}>ВИД ПРОТОКОЛА</div>
              <select style={{ ...s.formSelect, marginBottom: 12 }} value={createForm.type} onChange={e => setCreateForm(f => ({ ...f, type: e.target.value as ProtocolType }))}>
                <option value="БИОТ">БИОТ — Безопасность и охрана труда</option>
                <option value="ПромБез">ПромБез — Промышленная безопасность</option>
                <option value="ПТМ">ПТМ — Пожарно-технический минимум</option>
              </select>
              <div style={s.modalSection}>РЕКВИЗИТЫ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>№ протокола</label><input style={s.formInput} value={createForm.num} onChange={e => setCreateForm(f => ({ ...f, num: e.target.value }))} placeholder="159" /></div>
                <div style={s.formCol}><label style={s.formLabel}>Дата</label><input style={s.formInput} value={createForm.date} onChange={e => setCreateForm(f => ({ ...f, date: e.target.value }))} /></div>
              </div>
              <div style={s.formCol}><label style={s.formLabel}>Организация (УЦ)</label>
                <input style={s.formInput} value={createForm.org} onChange={e => setCreateForm(f => ({ ...f, org: e.target.value }))} />
              </div>
              <div style={s.modalSection}>КОМИССИЯ</div>
              <div style={s.formCol}><label style={s.formLabel}>Председатель</label>
                {commissions.length > 0
                  ? <select style={s.formSelect} value={createForm.chair} onChange={e => setCreateForm(f => ({ ...f, chair: e.target.value }))}>
                      <option value="">— выбрать —</option>
                      {commissions.map(c => <option key={c.id} value={c.chairFio}>{c.chairFio} ({c.commName})</option>)}
                    </select>
                  : <input style={s.formInput} value={createForm.chair} onChange={e => setCreateForm(f => ({ ...f, chair: e.target.value }))} placeholder="ФИО председателя" />
                }
              </div>
              <div style={s.modalSection}>ОСНОВАНИЕ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Приказ №</label><input style={s.formInput} value={createForm.orderNum} onChange={e => setCreateForm(f => ({ ...f, orderNum: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>Дата приказа</label><input style={s.formInput} value={createForm.orderDate} onChange={e => setCreateForm(f => ({ ...f, orderDate: e.target.value }))} /></div>
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowCreate(false)}>Отменить</button>
              <button style={s.btnBlue} onClick={doCreate}>Создать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Certificate Types ─────────────────────────────────────────────────────────
type CertType = "ПТМ" | "БИОТ" | "Электробезопасность" | "ПромБез";

interface CertRow {
  id: number;
  num: string;
  fio: string;
  pos: string;
  org: string;
  uc: string;
  type: CertType;
  course: string;
  protocolNum: string;
  protocolDate: string;
  periodStart: string;
  validUntil: string;
  chair: string;
  signed: boolean;
  photoUrl?: string;
}

const INIT_CERTS: CertRow[] = [
  { id: 1, num: "2", fio: "Жабаев Абай Саматович", pos: "Электромонтажник", org: 'ТОО "РГП Индустрия"', uc: 'ТОО "Promcontrol"', type: "ПТМ", course: "Пожарно-технический минимум", protocolNum: "", protocolDate: "", periodStart: "", validUntil: "", chair: "ФИО", signed: false },
  { id: 2, num: "14", fio: "Жабаев Абай Саматович", pos: "Электромонтажник", org: 'ТОО "РГП Индустрия"', uc: 'ТОО "Promcontrol"', type: "БИОТ", course: "Безопасность и охрана труда", protocolNum: "158", protocolDate: "05.12.2026", periodStart: "", validUntil: "", chair: "ФИО", signed: false },
  { id: 3, num: "41", fio: "Жабаев Абай Саматович", pos: "Слесарь", org: 'ТОО "РВК Инд"', uc: 'ТОО "Promcontrol"', type: "ПромБез", course: "Промышленная безопасность 10 часов", protocolNum: "145", protocolDate: "18.06.2025", periodStart: "14.06.2025", validUntil: "18.06.2026", chair: "Лепехин М.Э.", signed: true },
  { id: 4, num: "167", fio: "Жабаев Абай Саматович", pos: "Слесарь", org: 'ТОО "Тест"', uc: 'ТОО "Promcontrol"', type: "Электробезопасность", course: "Электробезопасность", protocolNum: "56", protocolDate: "07.01.2026", periodStart: "07.01.2026", validUntil: "08.02.2027", chair: "Иванов Иван Иванович", signed: true },
];

const CERT_TYPE_COLORS: Record<string, string> = { "ПТМ": "#2e7d32", "БИОТ": "#1565c0", "Электробезопасность": "#e65100", "ПромБез": "#6a1b9a" };

const CERT_TITLES: Record<CertType, string> = {
  "ПТМ": "по проверке знаний в области пожарной безопасности в объеме пожарно-технического минимума",
  "БИОТ": "по проверке знаний правил, норм и инструкций по безопасности и охране труда",
  "Электробезопасность": "по проверке знаний в области электробезопасности",
  "ПромБез": "о проверке знаний по вопросам промышленной безопасности",
};

// ─── Certificate Detail View ───────────────────────────────────────────────────
const CertDetail = ({ cert, onBack, onSave }: { cert: CertRow; onBack: () => void; onSave: (c: CertRow) => void }) => {
  const [c, setC] = useState<CertRow>({ ...cert });
  const isElectro = c.type === "Электробезопасность";
  const isBiot = c.type === "БИОТ";

  return (
    <div style={{ maxWidth: 420, margin: "0 auto" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
        <button style={s.btnGray} onClick={onBack}>‹ Назад</button>
        <button style={s.btnBlue} onClick={() => onSave(c)}>Сохранить</button>
        <button style={{ ...s.btnBlue, background: "#1565c0" }}>Скачать PDF</button>
      </div>

      {/* Card */}
      <div style={{ background: "#fff", borderRadius: 12, boxShadow: "0 4px 20px rgba(0,0,0,0.12)", overflow: "hidden", fontFamily: "Arial, sans-serif" }}>
        {/* Header */}
        <div style={{ background: "#f8faff", borderBottom: "1px solid #e0e0e0", padding: "14px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <button style={{ background: "none", border: "none", fontSize: 18, cursor: "pointer", color: "#333" }} onClick={onBack}>←</button>
          <div style={{ fontWeight: 700, fontSize: 14, color: "#1a1a2e", textAlign: "center", textTransform: "uppercase" }}>УДОСТОВЕРЕНИЕ</div>
          <button style={{ background: "none", border: "none", cursor: "pointer", color: "#333" }}>⬇</button>
        </div>

        <div style={{ padding: "16px" }}>
          {/* Title */}
          <div style={{ textAlign: "center", fontSize: 12, color: "#333", marginBottom: 16, fontWeight: 500 }}>{CERT_TITLES[c.type]}</div>

          {/* Photo + Info */}
          <div style={{ display: "flex", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid #eee" }}>
            <div style={{ width: 72, height: 90, background: "#e0e0e0", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
              {c.photoUrl ? <img src={c.photoUrl} style={{ width: "100%", height: "100%", objectFit: "cover" }} /> : <span style={{ fontSize: 28 }}>👤</span>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>{c.fio || "—"}</div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>Должность</div>
              <div style={{ fontSize: 13, marginBottom: 4 }}>{c.pos}</div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>Место работы</div>
              <div style={{ fontSize: 13, marginBottom: 4 }}>{c.org}</div>
              <div style={{ fontSize: 12, color: "#888", marginBottom: 2 }}>Учебная организация/центр</div>
              <div style={{ fontSize: 13 }}>{c.uc}</div>
            </div>
          </div>

          {/* Course label */}
          {!isElectro && (
            <div style={{ marginBottom: 16 }}>
              <div style={{ fontSize: 12, color: "#555", marginBottom: 4 }}>{isBiot ? "Сдал(а) экзамен на знание:" : "Прослушал(а) курс:"}</div>
              <div style={{ fontWeight: 700, fontSize: 14, textTransform: "uppercase" }}>{c.course}</div>
            </div>
          )}
          {isElectro && (
            <div style={{ marginBottom: 16, fontSize: 13 }}>
              Допущен(а) к работе в электроустановках напряжением до 1000 В в качестве <b>электротехнического персонала</b>
            </div>
          )}

          {/* Fields */}
          <div style={{ fontSize: 13 }}>
            {[
              { label: "Удостоверение", value: "№" + c.num, key: "num" as keyof CertRow },
              { label: "Основание:", value: `Протокол № ${c.protocolNum}\nот ${c.protocolDate}`, isMulti: true },
              ...(c.periodStart ? [{ label: "Период курса:", value: c.periodStart }] : [{ label: "Дата выдачи:", value: c.protocolDate }]),
              { label: "Действителен до:", value: c.validUntil || "__.____.20__" },
            ].map((field, i) => (
              <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "8px 0", borderBottom: "1px solid #f5f5f5", gap: 12 }}>
                <span style={{ color: "#555", flexShrink: 0, width: 140 }}>{field.label}</span>
                <span style={{ fontWeight: 500, textAlign: "right", whiteSpace: "pre-line" }}>{field.value}</span>
              </div>
            ))}
            <div style={{ padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
              <div style={{ color: "#555", marginBottom: 4 }}>{isElectro ? "Председатель комиссии" : isBiot ? "Председатель экзаменационной комиссии" : "Председатель комиссии"}</div>
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontWeight: 500 }}>{c.chair || "ФИО"}</span>
                <span style={{ color: "#2e7d32", fontWeight: 600 }}>Подписано ЭЦП ✓</span>
              </div>
            </div>
            {isBiot && (
              <div style={{ padding: "8px 0", borderBottom: "1px solid #f5f5f5" }}>
                <div style={{ color: "#555", marginBottom: 4 }}>Член комиссии</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontWeight: 500 }}>ФИО</span>
                  <span style={{ color: "#2e7d32", fontWeight: 600 }}>Подписано ЭЦП ✓</span>
                </div>
              </div>
            )}
          </div>

          {/* QR */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6, marginTop: 16 }}>
            {[1,2,3,4,5].map(n => (
              <div key={n} style={{ height: 60, background: "#ddd", borderRadius: 4, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "#888" }}>QR</div>
            ))}
          </div>

          <div style={{ fontSize: 9, color: "#888", marginTop: 10, lineHeight: 1.5 }}>
            Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года N370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
          </div>
        </div>
      </div>

      {/* Edit form */}
      <div style={{ background: "#fff", borderRadius: 8, marginTop: 16, padding: 16 }}>
        <div style={s.modalSection}>Редактировать данные</div>
        <div style={s.formRow}>
          <div style={s.formCol}><label style={s.formLabel}>ФИО</label><input style={s.formInput} value={c.fio} onChange={e => setC(x => ({ ...x, fio: e.target.value }))} /></div>
          <div style={s.formCol}><label style={s.formLabel}>Должность</label><input style={s.formInput} value={c.pos} onChange={e => setC(x => ({ ...x, pos: e.target.value }))} /></div>
        </div>
        <div style={s.formRow}>
          <div style={s.formCol}><label style={s.formLabel}>Организация</label><input style={s.formInput} value={c.org} onChange={e => setC(x => ({ ...x, org: e.target.value }))} /></div>
          <div style={s.formCol}><label style={s.formLabel}>Учебный центр</label><input style={s.formInput} value={c.uc} onChange={e => setC(x => ({ ...x, uc: e.target.value }))} /></div>
        </div>
        <div style={s.formRow}>
          <div style={s.formCol}><label style={s.formLabel}>№ протокола</label><input style={s.formInput} value={c.protocolNum} onChange={e => setC(x => ({ ...x, protocolNum: e.target.value }))} /></div>
          <div style={s.formCol}><label style={s.formLabel}>Дата протокола</label><input style={s.formInput} value={c.protocolDate} onChange={e => setC(x => ({ ...x, protocolDate: e.target.value }))} /></div>
        </div>
        <div style={s.formRow}>
          <div style={s.formCol}><label style={s.formLabel}>Действителен до</label><input style={s.formInput} value={c.validUntil} onChange={e => setC(x => ({ ...x, validUntil: e.target.value }))} /></div>
          <div style={s.formCol}><label style={s.formLabel}>Председатель</label><input style={s.formInput} value={c.chair} onChange={e => setC(x => ({ ...x, chair: e.target.value }))} /></div>
        </div>
      </div>
    </div>
  );
};

// ─── Certificates Tab ──────────────────────────────────────────────────────────
const CertificatesTab = ({ commissions }: { commissions: any[] }) => {
  const [certs, setCerts] = useState<CertRow[]>(INIT_CERTS);
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<CertRow | null>(null);
  const [showCreate, setShowCreate] = useState(false);
  const [filterType, setFilterType] = useState<string>("Все");
  const [createForm, setCreateForm] = useState({ num: "", fio: "", pos: "", org: "", uc: "ТОО \"Promcontrol\"", type: "БИОТ" as CertType, course: "", protocolNum: "", protocolDate: "", periodStart: "", validUntil: "", chair: "" });

  const filtered = certs.filter(c => {
    const q = search.toLowerCase();
    const matchQ = !q || c.fio.toLowerCase().includes(q) || c.num.includes(q) || c.org.toLowerCase().includes(q);
    const matchType = filterType === "Все" || c.type === filterType;
    return matchQ && matchType;
  });

  const doCreate = () => {
    if (!createForm.fio || !createForm.num) return;
    const newC: CertRow = { id: Date.now(), ...createForm, signed: false };
    setCerts(prev => [newC, ...prev]);
    setShowCreate(false);
    setDetail(newC);
  };

  if (detail) return <CertDetail cert={detail} onBack={() => setDetail(null)} onSave={updated => { setCerts(prev => prev.map(c => c.id === updated.id ? updated : c)); setDetail(updated); }} />;

  return (
    <div>
      <div style={s.toolbar}>
        <button style={s.btnBlue} onClick={() => setShowCreate(true)}>+ ВЫДАТЬ УДОСТОВЕРЕНИЕ</button>
        <select style={{ ...s.formSelect, width: "auto" }} value={filterType} onChange={e => setFilterType(e.target.value)}>
          <option>Все</option>
          <option>БИОТ</option>
          <option>ПТМ</option>
          <option>ПромБез</option>
          <option>Электробезопасность</option>
        </select>
        <SearchBox value={search} onChange={setSearch} placeholder="Поиск по ФИО, №..." />
      </div>
      <div style={s.tableWrap}>
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}><input type="checkbox" /></th>
              <th style={s.th}>№</th>
              <th style={s.th}>ФИО</th>
              <th style={s.th}>Тип</th>
              <th style={s.th}>Курс</th>
              <th style={s.th}>Организация</th>
              <th style={s.th}>Протокол</th>
              <th style={s.th}>Действителен до</th>
              <th style={s.th}>Статус</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0
              ? <tr><td colSpan={9} style={{ ...s.td, textAlign: "center", color: "#aaa", padding: 40 }}>Нет данных</td></tr>
              : filtered.map(c => (
                <tr key={c.id} style={{ cursor: "pointer" }} onClick={() => setDetail(c)}>
                  <td style={s.td} onClick={e => e.stopPropagation()}><input type="checkbox" /></td>
                  <td style={{ ...s.td, color: "#0099BB", fontWeight: 600 }}>№{c.num}</td>
                  <td style={s.td}>{c.fio}</td>
                  <td style={s.td}><span style={{ ...badge("blue"), background: (CERT_TYPE_COLORS[c.type] || "#1565c0") + "22", color: CERT_TYPE_COLORS[c.type] || "#1565c0" }}>{c.type}</span></td>
                  <td style={s.td}>{c.course || "—"}</td>
                  <td style={s.td}>{c.org}</td>
                  <td style={s.td}>{c.protocolNum ? `№${c.protocolNum} от ${c.protocolDate}` : "—"}</td>
                  <td style={s.td}>{c.validUntil || "—"}</td>
                  <td style={s.td}>{c.signed ? <span style={badge("green")}>Подписан ЭЦП ✓</span> : <span style={badge("orange")}>Черновик</span>}</td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>

      {/* Modal: Создать удостоверение */}
      {showCreate && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 540 }}>
            <div style={s.modalHeader}>
              <span style={{ cursor: "pointer", marginRight: 8 }} onClick={() => setShowCreate(false)}>‹</span>
              ВЫДАТЬ УДОСТОВЕРЕНИЕ
            </div>
            <div style={s.modalBody}>
              <div style={s.modalSection}>ВИД УДОСТОВЕРЕНИЯ</div>
              <select style={{ ...s.formSelect, marginBottom: 12 }} value={createForm.type} onChange={e => setCreateForm(f => ({ ...f, type: e.target.value as CertType }))}>
                <option value="БИОТ">БИОТ — Безопасность и охрана труда</option>
                <option value="ПТМ">ПТМ — Пожарно-технический минимум</option>
                <option value="ПромБез">ПромБез — Промышленная безопасность</option>
                <option value="Электробезопасность">Электробезопасность</option>
              </select>
              <div style={s.modalSection}>ДАННЫЕ СОТРУДНИКА</div>
              <div style={s.formCol}><label style={s.formLabel}>ФИО</label><input style={s.formInput} value={createForm.fio} onChange={e => setCreateForm(f => ({ ...f, fio: e.target.value }))} placeholder="Фамилия Имя Отчество" /></div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Должность</label><input style={s.formInput} value={createForm.pos} onChange={e => setCreateForm(f => ({ ...f, pos: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>Место работы</label><input style={s.formInput} value={createForm.org} onChange={e => setCreateForm(f => ({ ...f, org: e.target.value }))} /></div>
              </div>
              <div style={s.modalSection}>ОБУЧЕНИЕ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Курс</label><input style={s.formInput} value={createForm.course} onChange={e => setCreateForm(f => ({ ...f, course: e.target.value }))} placeholder="Название курса" /></div>
                <div style={s.formCol}><label style={s.formLabel}>Учебный центр</label><input style={s.formInput} value={createForm.uc} onChange={e => setCreateForm(f => ({ ...f, uc: e.target.value }))} /></div>
              </div>
              <div style={s.modalSection}>ОСНОВАНИЕ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>№ протокола</label><input style={s.formInput} value={createForm.protocolNum} onChange={e => setCreateForm(f => ({ ...f, protocolNum: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>Дата протокола</label><input style={s.formInput} value={createForm.protocolDate} onChange={e => setCreateForm(f => ({ ...f, protocolDate: e.target.value }))} /></div>
              </div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Действителен до</label><input style={s.formInput} value={createForm.validUntil} onChange={e => setCreateForm(f => ({ ...f, validUntil: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>№ удостоверения</label><input style={s.formInput} value={createForm.num} onChange={e => setCreateForm(f => ({ ...f, num: e.target.value }))} /></div>
              </div>
              <div style={s.modalSection}>ПРЕДСЕДАТЕЛЬ КОМИССИИ</div>
              {commissions.length > 0
                ? <select style={s.formSelect} value={createForm.chair} onChange={e => setCreateForm(f => ({ ...f, chair: e.target.value }))}>
                    <option value="">— выбрать —</option>
                    {commissions.map(c => <option key={c.id} value={c.chairFio}>{c.chairFio}</option>)}
                  </select>
                : <input style={s.formInput} value={createForm.chair} onChange={e => setCreateForm(f => ({ ...f, chair: e.target.value }))} placeholder="ФИО" />
              }
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowCreate(false)}>Отменить</button>
              <button style={s.btnBlue} onClick={doCreate}>Создать</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── UC Module ─────────────────────────────────────────────────────────────────
type UcTab = "incoming" | "progress" | "done" | "commission" | "protocols" | "certificates";

const UCModule = () => {
  const [tab, setTab] = useState<UcTab>("incoming");
  const [search, setSearch] = useState("");
  const [detail, setDetail] = useState<any>(null);
  const [showAddComm, setShowAddComm] = useState(false);
  const [commissions, setCommissions] = useState<any[]>([]);
  const [commForm, setCommForm] = useState({ commName: "", type: TB_COURSES[0], chairPos: "", chairFio: "", memberPos: "", memberFio: "", order: "", date: "" });
  const [groupMembers, setGroupMembers] = useState(UC_GROUP_PROGRESS.members.map(m => ({ ...m })));

  const TABS: { key: UcTab; label: string }[] = [
    { key: "incoming", label: "Поступившие" },
    { key: "progress", label: "В прогрессе" },
    { key: "done", label: "Выполнено" },
    { key: "commission", label: "Комиссия" },
    { key: "protocols", label: "Протоколы" },
    { key: "certificates", label: "Удостоверения" },
  ];

  const EmptyTable = ({ cols }: { cols: string[] }) => (
    <div style={s.tableWrap}>
      <table style={s.table}>
        <thead><tr>{cols.map(c => <th key={c} style={s.th}>{c}</th>)}</tr></thead>
        <tbody><tr><td colSpan={cols.length} style={{ ...s.td, textAlign: "center", color: "#aaa", padding: 40 }}>Нет данных</td></tr></tbody>
      </table>
    </div>
  );

  return (
    <div style={s.mainLayout}>
      <div style={{ ...s.sidebar, width: 8, minWidth: 8 }}></div>
      <div style={s.content}>
        <div style={{ display: "flex", borderBottom: "2px solid #ddd", marginBottom: 20 }}>
          {TABS.map(t => <div key={t.key} style={tabStyle(tab === t.key)} onClick={() => { setTab(t.key); setDetail(null); }}>{t.label}</div>)}
        </div>

        {/* ПОСТУПИВШИЕ */}
        {tab === "incoming" && <>
          <div style={s.toolbar}>
            <button style={s.btnBlue}>В РАБОТУ</button>
            <button style={s.btnRed}>ОТМЕНИТЬ</button>
            <SearchBox value={search} onChange={setSearch} placeholder="Поиск..." />
          </div>
          <EmptyTable cols={["", "Название группы", "Тип обучения", "Учебный центр", "Количество, чел.", "Статус"]} />
        </>}

        {/* В ПРОГРЕССЕ — список */}
        {tab === "progress" && !detail && <>
          <div style={s.toolbar}>
            <button style={s.btnGreen}>ВЫПОЛНЕНО</button>
            <SearchBox value={search} onChange={setSearch} placeholder="Поиск..." />
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>Название группы</th>
                <th style={s.th}>Тип обучения</th>
                <th style={s.th}>Подразделения</th>
                <th style={s.th}>Количество, чел.</th>
                <th style={s.th}>Статус</th>
                <th style={s.th}>Период обучения</th>
              </tr></thead>
              <tbody>
                <tr style={{ cursor: "pointer" }} onClick={() => setDetail(UC_GROUP_PROGRESS)}>
                  <td style={s.td}><input type="checkbox" /></td>
                  <td style={{ ...s.td, color: "#0099BB", fontWeight: 600 }}>{UC_GROUP_PROGRESS.name}</td>
                  <td style={s.td}>{UC_GROUP_PROGRESS.type}</td>
                  <td style={s.td}>{UC_GROUP_PROGRESS.dept}</td>
                  <td style={s.td}>{UC_GROUP_PROGRESS.count}</td>
                  <td style={s.td}><span style={badge("blue")}>{UC_GROUP_PROGRESS.status}</span></td>
                  <td style={s.td}>{UC_GROUP_PROGRESS.period}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </>}

        {/* В ПРОГРЕССЕ — детали группы */}
        {tab === "progress" && detail && <>
          <div style={{ ...s.toolbar, marginBottom: 16 }}>
            <button style={s.btnGray} onClick={() => setDetail(null)}>‹ Назад</button>
            <button style={s.btnBlue}>Сохранить</button>
            <button style={s.btnGray}>Прикрепить документ</button>
            <button style={{ ...s.btnBlue, background: "#1565c0" }}>СФОРМИРОВАТЬ И ПОДПИСАТЬ ЭЦП</button>
          </div>
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 16, color: "#333" }}>"{detail.name}"</div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>ФИО</th>
                <th style={s.th}>Должность</th>
                <th style={s.th}>Подразделение</th>
                <th style={s.th}>Таб. номер</th>
                <th style={s.th}>Тип обучения</th>
                <th style={s.th}>Учебный центр</th>
                <th style={s.th}>Статус</th>
                <th style={s.th}>№ протокола</th>
                <th style={s.th}>№ документа</th>
                <th style={s.th}>Дата теста</th>
              </tr></thead>
              <tbody>
                {groupMembers.map((m, i) => (
                  <tr key={i} style={{ background: m.status === "Сдал" ? "#e8f5e9" : "#fff9f9" }}>
                    <td style={s.td}><input type="checkbox" /></td>
                    <td style={s.td}>{m.fio}</td>
                    <td style={s.td}>{m.pos}</td>
                    <td style={s.td}>{m.dept}</td>
                    <td style={s.td}>{m.tab}</td>
                    <td style={s.td}>{m.type}</td>
                    <td style={s.td}>{m.uc}</td>
                    <td style={s.td}>
                      <select style={{ ...s.formSelect, width: "auto", padding: "4px 8px" }} value={m.status}
                        onChange={e => setGroupMembers(prev => prev.map((x, j) => j === i ? { ...x, status: e.target.value } : x))}>
                        <option>Не сдал</option><option>Сдал</option>
                      </select>
                    </td>
                    <td style={s.td}><input style={{ ...s.formInput, width: 80, padding: "4px 6px" }} value={m.protocol} placeholder="№" onChange={e => setGroupMembers(prev => prev.map((x, j) => j === i ? { ...x, protocol: e.target.value } : x))} /></td>
                    <td style={s.td}><input style={{ ...s.formInput, width: 80, padding: "4px 6px" }} value={m.doc} placeholder="№" onChange={e => setGroupMembers(prev => prev.map((x, j) => j === i ? { ...x, doc: e.target.value } : x))} /></td>
                    <td style={s.td}><input type="date" style={{ ...s.formInput, width: 130, padding: "4px 6px" }} value={m.testDate} onChange={e => setGroupMembers(prev => prev.map((x, j) => j === i ? { ...x, testDate: e.target.value } : x))} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>}

        {/* ВЫПОЛНЕНО */}
        {tab === "done" && <>
          <div style={s.toolbar}><SearchBox value={search} onChange={setSearch} placeholder="Поиск..." /></div>
          <EmptyTable cols={["", "Название группы", "Тип обучения", "Подразделения", "Количество, чел.", "Статус", "Период обучения"]} />
        </>}

        {/* КОМИССИЯ */}
        {tab === "commission" && <>
          <div style={s.toolbar}>
            <BtnIcon color="#0099BB" title="Добавить" onClick={() => setShowAddComm(true)}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" /></svg>
            </BtnIcon>
            <BtnIcon color="#0099BB" title="Редактировать" onClick={() => {}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a1 1 0 000-1.41l-2.34-2.34a1 1 0 00-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z" /></svg>
            </BtnIcon>
            <BtnIcon color="#e53935" title="Удалить" onClick={() => {}}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z" /></svg>
            </BtnIcon>
            <SearchBox value={search} onChange={setSearch} placeholder="Поиск..." />
          </div>
          <div style={s.tableWrap}>
            <table style={s.table}>
              <thead><tr>
                <th style={s.th}><input type="checkbox" /></th>
                <th style={s.th}>Комиссия</th>
                <th style={s.th}>Дата создания</th>
                <th style={s.th}>Основание</th>
                <th style={s.th}>Председатель</th>
                <th style={s.th}>Члены комиссии</th>
              </tr></thead>
              <tbody>
                {commissions.length === 0
                  ? <tr><td colSpan={6} style={{ ...s.td, textAlign: "center", color: "#aaa", padding: 40 }}>Нет данных</td></tr>
                  : commissions.map(c => (
                    <tr key={c.id}>
                      <td style={s.td}><input type="checkbox" /></td>
                      <td style={s.td}>{c.commName}</td>
                      <td style={s.td}>{c.date}</td>
                      <td style={s.td}>{c.order}</td>
                      <td style={s.td}>{c.chairFio}</td>
                      <td style={s.td}>{c.memberFio}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </>}

        {tab === "protocols" && <ProtocolsTab commissions={commissions} />}
        {tab === "certificates" && <CertificatesTab commissions={commissions} />}
      </div>

      {/* Modal: Создать комиссию */}
      {showAddComm && (
        <div style={s.overlay}>
          <div style={{ ...s.modal, width: 500 }}>
            <div style={s.modalHeader}>
              <span style={{ cursor: "pointer", marginRight: 8 }} onClick={() => setShowAddComm(false)}>‹</span>
              СОЗДАТЬ КОМИССИЮ
            </div>
            <div style={s.modalBody}>
              <div style={s.modalSection}>КОМИССИЯ</div>
              <div style={s.formCol}><label style={s.formLabel}>Название комиссии</label><input style={s.formInput} value={commForm.commName} onChange={e => setCommForm(f => ({ ...f, commName: e.target.value }))} placeholder="Название" /></div>
              <div style={s.modalSection}>ВИД ОБУЧЕНИЯ</div>
              <select style={{ ...s.formSelect, marginBottom: 12 }} value={commForm.type} onChange={e => setCommForm(f => ({ ...f, type: e.target.value }))}>
                {TB_COURSES.map(c => <option key={c}>{c}</option>)}
              </select>
              <div style={s.modalSection}>ПРЕДСЕДАТЕЛЬ КОМИССИИ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Должность</label><input style={s.formInput} value={commForm.chairPos} onChange={e => setCommForm(f => ({ ...f, chairPos: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>ФИО</label><input style={s.formInput} value={commForm.chairFio} onChange={e => setCommForm(f => ({ ...f, chairFio: e.target.value }))} /></div>
              </div>
              <div style={s.modalSection}>ЧЛЕН КОМИССИИ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Должность</label><input style={s.formInput} value={commForm.memberPos} onChange={e => setCommForm(f => ({ ...f, memberPos: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>ФИО</label><input style={s.formInput} value={commForm.memberFio} onChange={e => setCommForm(f => ({ ...f, memberFio: e.target.value }))} /></div>
              </div>
              <button style={{ ...s.btnBlue, marginBottom: 12 }}>+ ДОБАВИТЬ ЧЛЕНА КОМИССИИ</button>
              <div style={s.modalSection}>ОСНОВАНИЕ</div>
              <div style={s.formRow}>
                <div style={s.formCol}><label style={s.formLabel}>Приказ №</label><input style={s.formInput} value={commForm.order} onChange={e => setCommForm(f => ({ ...f, order: e.target.value }))} /></div>
                <div style={s.formCol}><label style={s.formLabel}>Дата</label><input type="date" style={s.formInput} value={commForm.date} onChange={e => setCommForm(f => ({ ...f, date: e.target.value }))} /></div>
              </div>
            </div>
            <div style={s.modalFooter}>
              <button style={s.btnGray} onClick={() => setShowAddComm(false)}>ОТМЕНИТЬ</button>
              <button style={s.btnBlue} onClick={() => { setCommissions(p => [...p, { id: Date.now(), ...commForm }]); setShowAddComm(false); }}>СОЗДАТЬ</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Main ──────────────────────────────────────────────────────────────────────
type Role = "login" | "hr" | "tb" | "uc";

const USERS: Record<string, { role: Role; name: string }> = {
  "Ahmetova": { role: "hr", name: "Ахметова" },
  "Ivanov": { role: "tb", name: "Иванов" },
  "CPUqwe": { role: "uc", name: "Директор УЦ" },
};

export default function PromControl() {
  const [role, setRole] = useState<Role>("login");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [userName, setUserName] = useState("");

  const doLogin = () => {
    const u = USERS[login];
    if (u) { setRole(u.role); setUserName(u.name); setError(""); }
    else setError("Неверный логин или пароль");
  };

  if (role === "login") return (
    <div style={s.loginBg}>
      <Logo />
      <div style={s.loginCard}>
        <div><label style={s.loginLabel}>Логин:</label>
          <input style={s.loginInput} placeholder="Введите Логин" value={login} onChange={e => setLogin(e.target.value)} onKeyDown={e => e.key === "Enter" && doLogin()} />
        </div>
        <div><label style={s.loginLabel}>Пароль:</label>
          <div style={{ position: "relative" }}>
            <input style={{ ...s.loginInput, paddingRight: 36 }} placeholder="Введите пароль" type={showPass ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} onKeyDown={e => e.key === "Enter" && doLogin()} />
            <span style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", cursor: "pointer", color: "#888", userSelect: "none" }} onClick={() => setShowPass(v => !v)}>{showPass ? "🙈" : "👁"}</span>
          </div>
        </div>
        {error && <div style={{ color: "#ffcccc", fontSize: 13 }}>{error}</div>}
        <div style={s.loginForgot}>Забыли пароль?</div>
        <button style={s.loginBtn} onClick={doLogin}>Войти</button>
      </div>

      {/* ── Быстрый вход (демо) ── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 11, letterSpacing: 1, textTransform: "uppercase" }}>Быстрый вход</div>
        <div style={{ display: "flex", gap: 8 }}>
          {[
            { label: "HR", login: "Ahmetova", role: "hr" as Role, name: "Ахметова", color: "#e67e22" },
            { label: "ТБ", login: "Ivanov",   role: "tb" as Role, name: "Иванов",   color: "#27ae60" },
            { label: "УЦ", login: "CPUqwe",   role: "uc" as Role, name: "Директор УЦ", color: "#8e44ad" },
          ].map(({ label, role: r, name, color }) => (
            <button
              key={label}
              onClick={() => { setRole(r); setUserName(name); setError(""); }}
              style={{
                background: color,
                color: "#fff",
                border: "none",
                borderRadius: 8,
                padding: "8px 18px",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                letterSpacing: 0.5,
                boxShadow: "0 2px 8px rgba(0,0,0,0.18)",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div style={s.loginFooter}>ТОО «NeoSafety»<br />support@neosafety.kz<br />тел техподдержки: +7 (701) 778-45-90</div>
    </div>
  );

  return (
    <div style={s.page}>
      <div style={s.topbar}>
        <div style={s.topbarLogo}><Logo compact /></div>
        <div style={s.topbarUser} onClick={() => setRole("login")}>
          <span>{userName}</span>
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="15" stroke="white" strokeWidth="1.5" />
            <circle cx="16" cy="12" r="5" fill="white" />
            <path d="M6 26c0-5.523 4.477-10 10-10s10 4.477 10 10" fill="white" />
          </svg>
        </div>
      </div>
      {role === "hr" && <HRModule />}
      {role === "tb" && <TBModule />}
      {role === "uc" && <UCModule />}
    </div>
  );
}
