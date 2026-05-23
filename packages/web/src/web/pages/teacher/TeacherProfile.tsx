import { useState } from "react";
import { useStore } from "../../lib/store";

export default function TeacherProfile() {
  const lang = useStore((s) => s.lang);
  const user = useStore((s) => s.user);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const [form, setForm] = useState({
    name: user?.name || "Маираев Николай Михайлович",
    email: user?.email || "mairaev@ktj.kz",
    phone: "+7 700 123 45 78",
    direction: t("Безопасность и охрана труда", "Еңбек қауіпсіздігі"),
    bio: t(
      "Преподаватель с 12-летним стажем в области охраны труда и промышленной безопасности.",
      "Еңбек қауіпсіздігі саласында 12 жылдық тәжірибесі бар оқытушы."
    ),
  });

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    card: { background: "white", borderRadius: "12px", padding: "28px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", maxWidth: "680px" },
    title: { fontSize: "18px", fontWeight: 700, color: "#1A1A1A", marginBottom: "24px" },
    avatarWrap: { display: "flex", alignItems: "center", gap: "20px", marginBottom: "28px" },
    avatar: {
      width: "80px", height: "80px", borderRadius: "50%", background: "#00B5CC",
      display: "flex", alignItems: "center", justifyContent: "center",
      fontSize: "28px", fontWeight: 700, color: "white",
    },
    avatarBtn: {
      padding: "8px 16px", background: "white", border: "1px solid #E5E7EB",
      borderRadius: "8px", cursor: "pointer", fontSize: "13px", color: "#374151",
    },
    label: { display: "block", fontSize: "12px", color: "#6B7280", fontWeight: 600, marginBottom: "6px" },
    input: {
      width: "100%", padding: "10px 14px", border: "1px solid #E5E7EB",
      borderRadius: "8px", fontSize: "14px", color: "#1A1A1A", outline: "none",
      boxSizing: "border-box" as const,
    },
    row: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" },
    field: { marginBottom: "16px" },
    textarea: {
      width: "100%", padding: "10px 14px", border: "1px solid #E5E7EB",
      borderRadius: "8px", fontSize: "14px", color: "#1A1A1A", outline: "none",
      boxSizing: "border-box" as const, resize: "vertical" as const, minHeight: "90px",
    },
    saveBtn: {
      padding: "11px 28px", background: "#00B5CC", color: "white",
      border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 600,
    },
  };

  const initials = form.name.split(" ").map((n: string) => n[0]).slice(0, 2).join("");

  return (
    <div style={s.page}>
      <div style={s.card}>
        <div style={s.title}>{t("Мой профиль", "Менің профилім")}</div>

        <div style={s.avatarWrap}>
          <div style={s.avatar}>{initials}</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: "15px", marginBottom: "6px" }}>{form.name}</div>
            <button style={s.avatarBtn}>{t("Изменить фото", "Фотоны өзгерту")}</button>
          </div>
        </div>

        <div style={s.row}>
          <div>
            <label style={s.label}>{t("Полное имя", "Толық аты")}</label>
            <input style={s.input} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={s.label}>{t("Направление", "Бағыт")}</label>
            <input style={s.input} value={form.direction} onChange={e => setForm({ ...form, direction: e.target.value })} />
          </div>
        </div>
        <div style={s.row}>
          <div>
            <label style={s.label}>Email</label>
            <input style={s.input} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label style={s.label}>{t("Телефон", "Телефон")}</label>
            <input style={s.input} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
        </div>
        <div style={s.field}>
          <label style={s.label}>{t("О себе", "Өзім туралы")}</label>
          <textarea style={s.textarea} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
        </div>

        <button style={s.saveBtn}>{t("Сохранить изменения", "Өзгерістерді сақтау")}</button>
      </div>
    </div>
  );
}
