import { useState } from "react";
import { useStore } from "../../lib/store";
import { useLocation } from "wouter";
import { Bell, CheckCircle, AlertCircle, Clock, BookOpen, Award, X, ChevronRight } from "lucide-react";

const NOTIFS_RU = [
  { id: 1, icon: "doc", text: 'Курс "Безопасность при работе с газовым оборудованием" одобрен.', time: "20 минут назад", type: "success" },
  { id: 2, icon: "clock", text: "Осталось 2 дня до завершения курса «Охрана труда»", time: "1 час назад", type: "warning" },
  { id: 3, icon: "alert", text: "У вас истёк срок удостоверения по промышленной безопасности", time: "3 часа назад", type: "danger" },
  { id: 4, icon: "doc", text: "Рекомендуем пройти следующий курс: «ПБ на объектах»", time: "Вчера", type: "info" },
  { id: 5, icon: "award", text: "Поздравляем! Вы успешно зарегистрировались на платформе", time: "2 дня назад", type: "success" },
  { id: 6, icon: "alert", text: "Пройдено 70% курса — осталось немного, продолжите обучение!", time: "3 дня назад", type: "danger" },
  { id: 7, icon: "doc", text: "Требуется продление удостоверения по электробезопасности", time: "Неделю назад", type: "warning" },
  { id: 8, icon: "clock", text: "Требуется повторная аттестация по охране труда", time: "Неделю назад", type: "warning" },
];
const NOTIFS_KZ = [
  { id: 1, icon: "doc", text: '«Газ жабдығымен жұмыс кезіндегі қауіпсіздік» курсы бекітілді.', time: "20 минут бұрын", type: "success" },
  { id: 2, icon: "clock", text: "«Еңбекті қорғау» курсын аяқтауға 2 күн қалды", time: "1 сағат бұрын", type: "warning" },
  { id: 3, icon: "alert", text: "Өнеркәсіптік қауіпсіздік куәлігінің мерзімі өтті", time: "3 сағат бұрын", type: "danger" },
  { id: 4, icon: "doc", text: "Келесі курсты өтуді ұсынамыз: «Объектілердегі ӨҚ»", time: "Кеше", type: "info" },
  { id: 5, icon: "award", text: "Құттықтаймыз! Платформада тіркеліп болдыңыз", time: "2 күн бұрын", type: "success" },
  { id: 6, icon: "alert", text: "Курстың 70% өтілді — аз қалды, оқуды жалғастырыңыз!", time: "3 күн бұрын", type: "danger" },
  { id: 7, icon: "doc", text: "Электр қауіпсіздігі бойынша куәлікті ұзарту қажет", time: "Апта бұрын", type: "warning" },
  { id: 8, icon: "clock", text: "Еңбекті қорғау бойынша қайта аттестациялау қажет", time: "Апта бұрын", type: "warning" },
];

const NOTIF_TYPE_COLORS: Record<string, { bg: string; color: string }> = {
  success: { bg: "#EEF9F5", color: "#10B981" },
  warning: { bg: "#FFF7ED", color: "#F59E0B" },
  danger: { bg: "#FEF2F2", color: "#EF4444" },
  info: { bg: "#EFF6FF", color: "#3B82F6" },
};

export default function StudentDashboard() {
  const { user, lang } = useStore();
  const [, navigate] = useLocation();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const notifs = lang === "ru" ? NOTIFS_RU : NOTIFS_KZ;

  const [showNotifs, setShowNotifs] = useState(false);
  const [readIds, setReadIds] = useState<number[]>([]);
  const [form, setForm] = useState({
    fio: user?.name || "",
    email: user?.email || "",
    phone: "",
    company: "",
    department: "",
    position: user?.title || "",
    tabnum: "",
  });
  const [saved, setSaved] = useState(false);

  const unread = notifs.filter(n => !readIds.includes(n.id)).length;

  const markRead = (id: number) => setReadIds(prev => [...prev, id]);
  const markAllRead = () => setReadIds(notifs.map(n => n.id));

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, system-ui, sans-serif" },
    topBar: { marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" },
    notifBtn: {
      position: "relative" as const, padding: "10px 20px", background: "#E5E7EB",
      border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer",
      fontSize: "14px", fontWeight: 500, color: "#1A1A1A", display: "inline-flex",
      alignItems: "center", gap: "8px",
    },
    badge: {
      position: "absolute" as const, top: -6, right: -6, width: 20, height: 20,
      borderRadius: "50%", background: "#EF4444", color: "white",
      fontSize: "11px", fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center",
    },
    layout: { display: "grid", gridTemplateColumns: "1fr 320px", gap: "24px" },
    card: {
      background: "white", borderRadius: "12px", padding: "28px",
      boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
    },
    title: { fontSize: "22px", fontWeight: 700, color: "#1A1A1A", marginBottom: "20px" },
    label: { fontSize: "13px", color: "#6B7280", marginBottom: "6px", display: "block", fontWeight: 500 },
    input: {
      width: "100%", padding: "11px 14px", border: "1.5px solid #E5E7EB",
      borderRadius: "8px", fontSize: "14px", color: "#1A1A1A", outline: "none",
      boxSizing: "border-box" as const, background: "white",
    },
    row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
    divider: { height: 1, background: "#E5E7EB", margin: "24px 0" },
    photoBox: {
      border: "1px solid #E5E7EB", borderRadius: "8px", padding: "20px 24px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    },
    uploadBtn: {
      padding: "10px 20px", background: "#00B5CC", color: "white", border: "none",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500,
    },
    cancelBtn: {
      padding: "10px 20px", background: "white", color: "#1A1A1A", border: "1px solid #E5E7EB",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500,
    },
    saveBtn: {
      padding: "10px 24px", background: "#00B5CC", color: "white", border: "none",
      borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500,
    },
  };

  return (
    <div style={s.page}>
      {/* Top bar */}
      <div style={s.topBar}>
        <button style={s.notifBtn} onClick={() => setShowNotifs(v => !v)}>
          <Bell size={16} />
          {t("Уведомления", "Хабарламалар")}
          {unread > 0 && <span style={s.badge}>{unread}</span>}
        </button>
      </div>

      {/* Main layout */}
      <div style={s.layout}>
        {/* Left — profile form */}
        <form style={s.card} onSubmit={handleSave}>
          <div style={s.title}>{t("Создать профиль", "Профиль жасау")}</div>

          {/* FIO */}
          <div style={{ marginBottom: "16px" }}>
            <label style={s.label}>{t("ФИО", "АТӘ")}</label>
            <input
              style={s.input}
              placeholder={t("Введите ФИО", "АТӘ енгізіңіз")}
              value={form.fio}
              onChange={e => setForm({ ...form, fio: e.target.value })}
            />
          </div>

          {/* Email + Phone */}
          <div style={s.row}>
            <div>
              <label style={s.label}>Email*</label>
              <input
                style={s.input}
                placeholder={t("Введите Email", "Email енгізіңіз")}
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div>
              <label style={s.label}>{t("Телефон*", "Телефон*")}</label>
              <input
                style={s.input}
                placeholder="+7"
                value={form.phone}
                onChange={e => setForm({ ...form, phone: e.target.value })}
              />
            </div>
          </div>

          {/* Company + Department */}
          <div style={s.row}>
            <div>
              <label style={s.label}>{t("Предприятие*", "Кәсіпорын*")}</label>
              <input
                style={s.input}
                placeholder={t("Введите название компании", "Компания атын енгізіңіз")}
                value={form.company}
                onChange={e => setForm({ ...form, company: e.target.value })}
              />
            </div>
            <div>
              <label style={s.label}>{t("Подразделение*", "Бөлімше*")}</label>
              <input
                style={s.input}
                placeholder={t("Введите подразделение", "Бөлімшені енгізіңіз")}
                value={form.department}
                onChange={e => setForm({ ...form, department: e.target.value })}
              />
            </div>
          </div>

          {/* Position + Tab num */}
          <div style={s.row}>
            <div>
              <label style={s.label}>{t("Должность*", "Лауазым*")}</label>
              <input
                style={s.input}
                placeholder={t("Введите должность", "Лауазымды енгізіңіз")}
                value={form.position}
                onChange={e => setForm({ ...form, position: e.target.value })}
              />
            </div>
            <div>
              <label style={s.label}>{t("Табельный номер*", "Табель нөмірі*")}</label>
              <input
                style={s.input}
                placeholder={t("Введите табельный номер", "Табель нөмірін енгізіңіз")}
                value={form.tabnum}
                onChange={e => setForm({ ...form, tabnum: e.target.value })}
              />
            </div>
          </div>

          <div style={s.divider} />

          {/* Photo upload */}
          <div style={{ marginBottom: "8px", fontSize: "16px", fontWeight: 700, color: "#1A1A1A" }}>
            {t("Фото Профиля", "Профиль фотосы")}
          </div>
          <div style={s.photoBox}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                <BookOpen size={20} color="#9CA3AF" />
                <span style={{ color: "#6B7280", fontSize: "14px" }}>{t("Загрузите фото", "Фото жүктеңіз")}</span>
              </div>
              <div style={{ color: "#9CA3AF", fontSize: "12px" }}>
                {t("Поддерживаемые типы файлов: JPG, SVG, PNG 120×120 (px)", "Қолдауы: JPG, SVG, PNG 120×120 (px)")}
              </div>
            </div>
            <button type="button" style={s.uploadBtn}>{t("Загрузить", "Жүктеу")}</button>
          </div>

          <div style={{ display: "flex", gap: "12px", marginTop: "24px" }}>
            <button type="button" style={s.cancelBtn} onClick={() => setForm({ fio: "", email: "", phone: "", company: "", department: "", position: "", tabnum: "" })}>
              {t("Отмена", "Бас тарту")}
            </button>
            <button type="submit" style={{ ...s.saveBtn, background: saved ? "#10B981" : "#00B5CC" }}>
              {saved ? t("Сохранено!", "Сақталды!") : t("Сохранить", "Сақтау")}
            </button>
          </div>
        </form>

        {/* Right — notifications panel */}
        <div style={s.card}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div style={{ fontSize: "16px", fontWeight: 700, color: "#1A1A1A" }}>
              {t("Уведомления", "Хабарламалар")}
            </div>
            {unread > 0 && (
              <button onClick={markAllRead} style={{
                fontSize: "12px", color: "#00B5CC", background: "none",
                border: "none", cursor: "pointer", fontWeight: 500,
              }}>
                {t("Прочитать все", "Барлығын оқу")}
              </button>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {notifs.map(n => {
              const isRead = readIds.includes(n.id);
              const colors = NOTIF_TYPE_COLORS[n.type];
              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: "10px",
                    padding: "10px 12px", borderRadius: "8px", cursor: "pointer",
                    background: isRead ? "transparent" : "#F9FAFB",
                    transition: "background 0.15s",
                  }}
                >
                  <div style={{
                    width: 28, height: 28, borderRadius: "50%",
                    background: colors.bg, display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0, marginTop: 1,
                  }}>
                    {n.type === "success" && <CheckCircle size={14} color={colors.color} />}
                    {n.type === "danger" && <AlertCircle size={14} color={colors.color} />}
                    {n.type === "warning" && <Clock size={14} color={colors.color} />}
                    {n.type === "info" && <BookOpen size={14} color={colors.color} />}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{
                      fontSize: "12px", color: isRead ? "#6B7280" : "#1A1A1A",
                      lineHeight: 1.4, marginBottom: "2px",
                      fontWeight: isRead ? 400 : 500,
                    }}>
                      {n.text}
                    </div>
                    <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{n.time}</div>
                  </div>
                  {!isRead && (
                    <div style={{
                      width: 6, height: 6, borderRadius: "50%",
                      background: "#00B5CC", flexShrink: 0, marginTop: 6,
                    }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Floating notification drawer (when bell clicked from top) */}
      {showNotifs && (
        <div style={{
          position: "fixed", top: 0, right: 0, bottom: 0, width: 380,
          background: "white", boxShadow: "-4px 0 20px rgba(0,0,0,0.1)",
          zIndex: 1000, display: "flex", flexDirection: "column",
          fontFamily: "Inter, system-ui, sans-serif",
        }}>
          <div style={{
            padding: "20px 24px", borderBottom: "1px solid #E5E7EB",
            display: "flex", justifyContent: "space-between", alignItems: "center",
          }}>
            <div>
              <div style={{ fontSize: "18px", fontWeight: 700, color: "#1A1A1A" }}>
                {t("Уведомления", "Хабарламалар")}
              </div>
              {unread > 0 && (
                <div style={{ fontSize: "12px", color: "#6B7280", marginTop: "2px" }}>
                  {t(`${unread} непрочитанных`, `${unread} оқылмаған`)}
                </div>
              )}
            </div>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              {unread > 0 && (
                <button onClick={markAllRead} style={{
                  fontSize: "12px", color: "#00B5CC", background: "none",
                  border: "none", cursor: "pointer", fontWeight: 500,
                }}>
                  {t("Прочитать все", "Барлығын оқу")}
                </button>
              )}
              <button onClick={() => setShowNotifs(false)} style={{
                background: "none", border: "none", cursor: "pointer",
                color: "#6B7280", padding: "4px",
              }}>
                <X size={20} />
              </button>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "8px 16px" }}>
            {notifs.map(n => {
              const isRead = readIds.includes(n.id);
              const colors = NOTIF_TYPE_COLORS[n.type];
              return (
                <div
                  key={n.id}
                  onClick={() => markRead(n.id)}
                  style={{
                    display: "flex", alignItems: "flex-start", gap: "12px",
                    padding: "14px 12px", borderRadius: "10px", cursor: "pointer",
                    background: isRead ? "transparent" : "#F0FAFB",
                    marginBottom: "4px", transition: "background 0.15s",
                    borderLeft: isRead ? "3px solid transparent" : `3px solid ${colors.color}`,
                  }}
                >
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: colors.bg, display: "flex", alignItems: "center",
                    justifyContent: "center", flexShrink: 0,
                  }}>
                    {n.type === "success" && <CheckCircle size={16} color={colors.color} />}
                    {n.type === "danger" && <AlertCircle size={16} color={colors.color} />}
                    {n.type === "warning" && <Clock size={16} color={colors.color} />}
                    {n.type === "info" && <BookOpen size={16} color={colors.color} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "13px", color: "#1A1A1A", lineHeight: 1.45,
                      marginBottom: "4px", fontWeight: isRead ? 400 : 500,
                    }}>
                      {n.text}
                    </div>
                    <div style={{ fontSize: "11px", color: "#9CA3AF" }}>{n.time}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
