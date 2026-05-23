import { useState } from "react";
import { useStore } from "../../lib/store";

const WEBINARS_RU = [
  { title: "Промышленная безопасность: актуальные изменения 2026", date: "18.06.2026 14:00", students: 40, status: "upcoming", platform: "Zoom" },
  { title: "Охрана труда: практика применения", date: "25.06.2026 10:00", students: 28, status: "upcoming", platform: "Teams" },
  { title: "Электробезопасность: разбор типичных ошибок", date: "05.06.2026 11:00", students: 35, status: "completed", platform: "Zoom" },
  { title: "Пожарная безопасность на производстве", date: "20.05.2026 15:00", students: 22, status: "completed", platform: "Zoom" },
];
const WEBINARS_KZ = [
  { title: "Өнеркәсіптік қауіпсіздік: 2026 жылғы өзгерістер", date: "18.06.2026 14:00", students: 40, status: "upcoming", platform: "Zoom" },
  { title: "Еңбек қауіпсіздігі: қолдану тәжірибесі", date: "25.06.2026 10:00", students: 28, status: "upcoming", platform: "Teams" },
  { title: "Электр қауіпсіздігі: типтік қателерді талдау", date: "05.06.2026 11:00", students: 35, status: "completed", platform: "Zoom" },
  { title: "Өндірістегі өрт қауіпсіздігі", date: "20.05.2026 15:00", students: 22, status: "completed", platform: "Zoom" },
];

const STATUS_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  upcoming:  { bg: "#EEF6FF", color: "#3B82F6", ru: "Предстоит", kz: "Жоспарда" },
  completed: { bg: "#EEF9F5", color: "#10B981", ru: "Завершён", kz: "Өткен" },
  live:      { bg: "#FEF2F2", color: "#EF4444", ru: "Идёт", kz: "Жүріп жатыр" },
};

type Webinar = { title: string; date: string; students: number; status: string; platform: string };

export default function TeacherWebinars() {
  const lang = useStore((s) => s.lang);
  const [showModal, setShowModal] = useState(false);
  const [extraWebinars, setExtraWebinars] = useState<Webinar[]>([]);
  const [formTitle, setFormTitle] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formPlatform, setFormPlatform] = useState("Zoom");
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const baseWebinars = lang === "ru" ? WEBINARS_RU : WEBINARS_KZ;
  const webinars = [...baseWebinars, ...extraWebinars];

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    topBar: { display: "flex", gap: "12px", marginBottom: "24px" },
    createBtn: {
      padding: "10px 22px", background: "#00B5CC", color: "white",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600,
    },
    table: { background: "white", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" },
    thead: { display: "flex", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600 },
    tr: { display: "flex", borderBottom: "1px solid #E5E7EB", alignItems: "center" },
    td: { padding: "13px 16px", fontSize: "13px", color: "#1A1A1A" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600 },
    actionBtn: {
      padding: "6px 14px", background: "white", border: "1px solid #E5E7EB",
      borderRadius: "6px", cursor: "pointer", fontSize: "12px", color: "#374151",
    },
    // modal
    overlay: {
      position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.4)",
      display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000,
    },
    modal: { background: "white", borderRadius: "16px", padding: "28px", width: "480px", maxWidth: "95vw" },
    modalTitle: { fontSize: "18px", fontWeight: 700, marginBottom: "20px", color: "#1A1A1A" },
    label: { display: "block", fontSize: "12px", color: "#6B7280", fontWeight: 600, marginBottom: "6px" },
    input: { width: "100%", padding: "10px 14px", border: "1px solid #E5E7EB", borderRadius: "8px", fontSize: "14px", outline: "none", boxSizing: "border-box" as const, marginBottom: "14px" },
    modalBtns: { display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "4px" },
    cancelBtn: { padding: "10px 22px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px" },
    saveBtn: { padding: "10px 22px", background: "#00B5CC", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600 },
  };

  return (
    <div style={s.page}>
      <div style={s.topBar}>
        <button style={s.createBtn} onClick={() => setShowModal(true)}>
          {t("+ Запланировать вебинар", "+ Вебинар жоспарлау")}
        </button>
      </div>

      <div style={s.table}>
        <div style={s.thead}>
          <div style={{ ...s.th, flex: 3 }}>{t("Тема вебинара", "Вебинар тақырыбы")}</div>
          <div style={{ ...s.th, flex: 1.5 }}>{t("Дата / Время", "Күн / Уақыт")}</div>
          <div style={{ ...s.th, width: 100 }}>{t("Студентов", "Студент")}</div>
          <div style={{ ...s.th, width: 100 }}>Platform</div>
          <div style={{ ...s.th, width: 120 }}>{t("Статус", "Мәртебе")}</div>
          <div style={{ ...s.th, width: 120 }}></div>
        </div>
        {webinars.map((w, i) => {
          const st = STATUS_MAP[w.status];
          return (
            <div key={i} style={{ ...s.tr, background: "white" }}>
              <div style={{ ...s.td, flex: 3, fontWeight: 500 }}>{w.title}</div>
              <div style={{ ...s.td, flex: 1.5, color: "#6B7280" }}>{w.date}</div>
              <div style={{ ...s.td, width: 100, color: "#6B7280" }}>{w.students}</div>
              <div style={{ ...s.td, width: 100, color: "#6B7280" }}>{w.platform}</div>
              <div style={{ ...s.td, width: 120 }}>
                <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                  {lang === "ru" ? st.ru : st.kz}
                </span>
              </div>
              <div style={{ ...s.td, width: 120 }}>
                {w.status === "upcoming" && (
                  <button style={s.actionBtn}>{t("Начать", "Бастау")}</button>
                )}
                {w.status === "completed" && (
                  <button style={s.actionBtn}>{t("Запись", "Жазба")}</button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div style={s.overlay} onClick={() => setShowModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={s.modalTitle}>{t("Новый вебинар", "Жаңа вебинар")}</div>
            <label style={s.label}>{t("Тема вебинара", "Вебинар тақырыбы")}</label>
            <input
              style={s.input}
              value={formTitle}
              onChange={e => setFormTitle(e.target.value)}
              placeholder={t("Введите тему...", "Тақырыпты енгізіңіз...")}
            />
            <label style={s.label}>{t("Дата и время", "Күн мен уақыт")}</label>
            <input
              type="datetime-local"
              style={s.input}
              value={formDate}
              onChange={e => setFormDate(e.target.value)}
            />
            <label style={s.label}>Platform</label>
            <select style={s.input} value={formPlatform} onChange={e => setFormPlatform(e.target.value)}>
              <option>Zoom</option>
              <option>Microsoft Teams</option>
              <option>Google Meet</option>
            </select>
            <div style={s.modalBtns}>
              <button style={s.cancelBtn} onClick={() => setShowModal(false)}>{t("Отмена", "Бас тарту")}</button>
              <button
                style={s.saveBtn}
                onClick={() => {
                  if (!formTitle.trim()) return;
                  const dateStr = formDate
                    ? new Date(formDate).toLocaleString("ru-RU", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }).replace(",", "")
                    : "—";
                  setExtraWebinars(ws => [...ws, { title: formTitle, date: dateStr, students: 0, status: "upcoming", platform: formPlatform }]);
                  setFormTitle(""); setFormDate(""); setFormPlatform("Zoom");
                  setShowModal(false);
                }}
              >
                {t("Сохранить", "Сақтау")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
