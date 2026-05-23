import { useState } from "react";
import { useStore } from "../../lib/store";
import { ArrowLeft, Pencil, Trash2, Search, X, Users, Calendar, FileText } from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

interface Commission {
  nameRu: string;
  nameKz: string;
  date: string;
  basisRu: string;
  basisKz: string;
  chairRu: string;
  chairKz: string;
  membersRu: string[];
  membersKz: string[];
}

const COMMISSIONS: Commission[] = [
  {
    nameRu: "Безопасность и охрана труда",
    nameKz: "Қауіпсіздік және еңбекті қорғау",
    date: "12.06.2026",
    basisRu: "Приказ № 234, от 20.04.2026",
    basisKz: "Бұйрық № 234, 20.04.2026",
    chairRu: "Директор, Абаев Абай Абаевич",
    chairKz: "Директор, Абаев Абай Абаевич",
    membersRu: [
      "Преподаватель, Маираев Николай Михайлович",
      "Инженер ОТиПБ, Сейткали Аян Болатович",
      "Специалист по ОТ, Ержанова Дана Асыловна",
    ],
    membersKz: [
      "Оқытушы, Маираев Николай Михайлович",
      "ОТиПБ инженері, Сейткали Аян Болатович",
      "ЕҚ маманы, Ержанова Дана Асыловна",
    ],
  },
  {
    nameRu: "Электробезопасность",
    nameKz: "Электр қауіпсіздігі",
    date: "12.06.2026",
    basisRu: "Приказ № 234, от 20.04.2026",
    basisKz: "Бұйрық № 234, 20.04.2026",
    chairRu: "Директор, Абаев Абай Абаевич",
    chairKz: "Директор, Абаев Абай Абаевич",
    membersRu: [
      "Преподаватель, Курбатов Тимур Данилович",
      "Энергетик, Мухамедов Айдар Серикович",
    ],
    membersKz: [
      "Оқытушы, Курбатов Тимур Данилович",
      "Энергетик, Мухамедов Айдар Серикович",
    ],
  },
  {
    nameRu: "Промышленная безопасность",
    nameKz: "Өнеркәсіптік қауіпсіздік",
    date: "22.05.2026",
    basisRu: "Приказ № 234, от 20.04.2026",
    basisKz: "Бұйрық № 234, 20.04.2026",
    chairRu: "Директор, Абаев Абай Абаевич",
    chairKz: "Директор, Абаев Абай Абаевич",
    membersRu: [
      "Преподаватель, Алалькин Николай Георгиевич",
      "Инженер ПБ, Касымов Бейбут Нурланович",
      "Специалист, Байжанова Гульнур Сериковна",
      "Специалист, Досов Ерболат Кайратович",
    ],
    membersKz: [
      "Оқытушы, Алалькин Николай Георгиевич",
      "ПҚ инженері, Касымов Бейбут Нурланович",
      "Маман, Байжанова Гульнур Сериковна",
      "Маман, Досов Ерболат Кайратович",
    ],
  },
  {
    nameRu: "Обучение (группа 1)",
    nameKz: "Оқыту (1-топ)",
    date: "18.05.2026",
    basisRu: "Приказ № 234, от 20.04.2026",
    basisKz: "Бұйрық № 234, 20.04.2026",
    chairRu: "Директор, Абаев Абай Абаевич",
    chairKz: "Директор, Абаев Абай Абаевич",
    membersRu: [
      "Преподаватель, Маметов Кайрат Дауренович",
      "Преподаватель, Иванов Иван Николаевич",
    ],
    membersKz: [
      "Оқытушы, Маметов Кайрат Дауренович",
      "Оқытушы, Иванов Иван Николаевич",
    ],
  },
  {
    nameRu: "Обучение (группа 2)",
    nameKz: "Оқыту (2-топ)",
    date: "12.05.2026",
    basisRu: "Приказ № 234, от 20.04.2026",
    basisKz: "Бұйрық № 234, 20.04.2026",
    chairRu: "Директор, Абаев Абай Абаевич",
    chairKz: "Директор, Абаев Абай Абаевич",
    membersRu: [
      "Преподаватель, Жамин Кайрат Маратович",
      "Специалист, Нурланова Зарина Маратовна",
    ],
    membersKz: [
      "Оқытушы, Жамин Кайрат Маратович",
      "Маман, Нурланова Зарина Маратовна",
    ],
  },
];

// ─── MODALS ───────────────────────────────────────────────────────────────────

function CreateCommissionModal({ lang, onClose }: { lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [form, setForm] = useState({ name: "", date: "", basis: "", chair: "", members: "" });
  const field: React.CSSProperties = { width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" };
  const label: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 4, display: "block" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 480, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{t("Создать комиссию", "Комиссия жасау")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={label}>{t("Наименование комиссии", "Комиссия атауы")}</label>
            <input style={field} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <div style={{ flex: 1 }}>
              <label style={label}>{t("Дата создания", "Құрылған күні")}</label>
              <input style={field} type="date" value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
            </div>
          </div>
          <div>
            <label style={label}>{t("Основание (приказ)", "Негізі (бұйрық)")}</label>
            <input style={field} value={form.basis} onChange={e => setForm({ ...form, basis: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Председатель комиссии", "Комиссия төрағасы")}</label>
            <input style={field} value={form.chair} onChange={e => setForm({ ...form, chair: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Члены комиссии (через запятую)", "Комиссия мүшелері (үтірмен бөліп)")}</label>
            <textarea style={{ ...field, resize: "vertical", minHeight: 72 } as React.CSSProperties}
              value={form.members} onChange={e => setForm({ ...form, members: e.target.value })} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>{t("Отмена", "Бас тарту")}</button>
          <button onClick={onClose} style={{ padding: "9px 20px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t("Создать", "Жасау")}</button>
        </div>
      </div>
    </div>
  );
}

function EditCommissionModal({ commission, lang, onClose }: { commission: Commission; lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [form, setForm] = useState({
    name: lang === "ru" ? commission.nameRu : commission.nameKz,
    date: commission.date,
    basis: lang === "ru" ? commission.basisRu : commission.basisKz,
    chair: lang === "ru" ? commission.chairRu : commission.chairKz,
    members: (lang === "ru" ? commission.membersRu : commission.membersKz).join(", "),
  });
  const field: React.CSSProperties = { width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", boxSizing: "border-box" };
  const label: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: "#374151", marginBottom: 4, display: "block" };
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 480, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>{t("Редактировать комиссию", "Комиссияны өзгерту")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <div>
            <label style={label}>{t("Наименование комиссии", "Комиссия атауы")}</label>
            <input style={field} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Дата создания", "Құрылған күні")}</label>
            <input style={field} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Основание (приказ)", "Негізі (бұйрық)")}</label>
            <input style={field} value={form.basis} onChange={e => setForm({ ...form, basis: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Председатель комиссии", "Комиссия төрағасы")}</label>
            <input style={field} value={form.chair} onChange={e => setForm({ ...form, chair: e.target.value })} />
          </div>
          <div>
            <label style={label}>{t("Члены комиссии (через запятую)", "Комиссия мүшелері (үтірмен бөліп)")}</label>
            <textarea style={{ ...field, resize: "vertical", minHeight: 72 } as React.CSSProperties}
              value={form.members} onChange={e => setForm({ ...form, members: e.target.value })} />
          </div>
        </div>
        <div style={{ display: "flex", gap: 10, marginTop: 22, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>{t("Отмена", "Бас тарту")}</button>
          <button onClick={onClose} style={{ padding: "9px 20px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>{t("Сохранить", "Сақтау")}</button>
        </div>
      </div>
    </div>
  );
}

function DeleteCommissionModal({ commission, lang, onClose }: { commission: Commission; lang: string; onClose: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const name = lang === "ru" ? commission.nameRu : commission.nameKz;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 400, maxWidth: "92vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }} onClick={e => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#EF4444" }}>{t("Удалить комиссию", "Комиссияны жою")}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#9CA3AF" }}><X size={18} /></button>
        </div>
        <p style={{ margin: "0 0 20px", fontSize: 14, color: "#374151", lineHeight: 1.6 }}>
          {t(`Вы уверены, что хотите удалить комиссию "${name}"? Это действие необратимо.`,
             `"${name}" комиссиясын жойғыңыз келетініне сенімдісіз бе? Бұл әрекетті болдырмауға болмайды.`)}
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

export default function CommissionPage() {
  const lang = useStore((s) => s.lang);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const [selected, setSelected] = useState<Set<number>>(new Set());
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const [modal, setModal] = useState<"create" | "edit" | "delete" | null>(null);
  const [search, setSearch] = useState("");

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

  const firstSelected = selected.size > 0 ? [...selected][0] : null;
  const filteredCommissions = COMMISSIONS.filter(c =>
    (lang === "ru" ? c.nameRu : c.nameKz).toLowerCase().includes(search.toLowerCase())
  );

  // ── DETAIL VIEW ──
  if (openIdx !== null) {
    const com = COMMISSIONS[openIdx];
    const name = lang === "ru" ? com.nameRu : com.nameKz;
    const basis = lang === "ru" ? com.basisRu : com.basisKz;
    const chair = lang === "ru" ? com.chairRu : com.chairKz;
    const members = lang === "ru" ? com.membersRu : com.membersKz;

    return (
      <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
        <button onClick={() => setOpenIdx(null)}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 14, marginBottom: 20, padding: 0 }}>
          <ArrowLeft size={16} />{t("Назад к комиссиям", "Комиссияларға оралу")}
        </button>

        {/* Header card */}
        <div style={{ background: "white", borderRadius: 12, padding: "24px 28px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <h2 style={{ margin: "0 0 16px", fontSize: 20, fontWeight: 700, color: "#1A1A1A" }}>{name}</h2>
          <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <Calendar size={16} color="#00B5CC" style={{ marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>{t("Дата создания", "Құрылған күні")}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1A1A" }}>{com.date}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
              <FileText size={16} color="#00B5CC" style={{ marginTop: 2 }} />
              <div>
                <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em", marginBottom: 2 }}>{t("Основание", "Негізі")}</div>
                <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1A1A" }}>{basis}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Chair card */}
        <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 14 }}>
            {t("Председатель комиссии", "Комиссия төрағасы")}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, borderRadius: "50%", background: "#E0F7FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Users size={18} color="#00B5CC" />
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{chair.split(", ").slice(1).join(", ")}</div>
              <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{chair.split(", ")[0]}</div>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: "#E0F7FA", color: "#00B5CC" }}>
                {t("Председатель", "Төраға")}
              </span>
            </div>
          </div>
        </div>

        {/* Members card */}
        <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 14 }}>
            {t(`Члены комиссии (${members.length})`, `Комиссия мүшелері (${members.length})`)}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {members.map((member, idx) => {
              const parts = member.split(", ");
              const role = parts[0];
              const fullName = parts.slice(1).join(", ");
              return (
                <div key={idx} style={{ display: "flex", alignItems: "center", gap: 12, paddingBottom: idx < members.length - 1 ? 12 : 0, borderBottom: idx < members.length - 1 ? "1px solid #F3F4F6" : "none" }}>
                  <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#F5F7FA", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: 14, fontWeight: 700, color: "#9CA3AF" }}>
                    {idx + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500, color: "#1A1A1A" }}>{fullName || member}</div>
                    {fullName && <div style={{ fontSize: 12, color: "#6B7280", marginTop: 1 }}>{role}</div>}
                  </div>
                  <div>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500, background: "#F9FAFB", color: "#6B7280" }}>
                      {t("Член комиссии", "Комиссия мүшесі")}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ── LIST VIEW ──
  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>{t("Комиссии", "Комиссиялар")}</h1>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <button style={primaryBtn} onClick={() => setModal("create")}>{t("Создать комиссию", "Комиссия жасау")}</button>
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
                  checked={filteredCommissions.length > 0 && filteredCommissions.every((_, i) => selected.has(i))}
                  onClick={e => e.stopPropagation()}
                  onChange={e => {
                    if (e.target.checked) setSelected(new Set(filteredCommissions.map((_, i) => i)));
                    else setSelected(new Set());
                  }} />
              </th>
              <th style={th}>{t("Комиссия", "Комиссия")}</th>
              <th style={{ ...th, width: 140 }}>{t("Дата создания", "Құрылған күні")}</th>
              <th style={th}>{t("Основание", "Негізі")}</th>
              <th style={th}>{t("Председатель комиссии", "Комиссия төрағасы")}</th>
              <th style={th}>{t("Члены комиссии", "Комиссия мүшелері")}</th>
            </tr>
          </thead>
          <tbody>
            {filteredCommissions.map((row, i) => {
              const membersList = (lang === "ru" ? row.membersRu : row.membersKz).join(", ");
              return (
                <tr key={i}
                  style={{ borderBottom: "1px solid #F3F4F6", background: selected.has(i) ? "#F0FBFD" : "white", cursor: "pointer" }}
                  onClick={() => setOpenIdx(i)}>
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <input type="checkbox" checked={selected.has(i)} onChange={() => {}} onClick={e => toggleSelect(i, e)} style={{ cursor: "pointer" }} />
                  </td>
                  <td style={{ ...td, fontWeight: 500 }}>{lang === "ru" ? row.nameRu : row.nameKz}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.date}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{lang === "ru" ? row.basisRu : row.basisKz}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{lang === "ru" ? row.chairRu : row.chairKz}</td>
                  <td style={{ ...td, color: "#6B7280", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{membersList}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {modal === "create" && <CreateCommissionModal lang={lang} onClose={() => setModal(null)} />}
      {modal === "edit" && firstSelected !== null && <EditCommissionModal commission={COMMISSIONS[firstSelected]} lang={lang} onClose={() => setModal(null)} />}
      {modal === "delete" && firstSelected !== null && <DeleteCommissionModal commission={COMMISSIONS[firstSelected]} lang={lang} onClose={() => setModal(null)} />}
    </div>
  );
}
