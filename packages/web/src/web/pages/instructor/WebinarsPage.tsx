import { useState } from "react";
import { useStore } from "../../lib/store";
import { Pencil, Trash2, ExternalLink, Video, Upload, Download, Bell, X, ChevronDown } from "lucide-react";

const WEBINARS = [
  { nameRu: "Введение в охрану труда и промышленную безопасность", nameKz: "Еңбек қорғауға және өнеркәсіптік қауіпсіздікке кіріспе", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", datetime: "12.06.2026 / 12:00", teacher: "Маираев Н.М.", status: "planned", hasLink: true },
  { nameRu: "Общие требования безопасности на производстве", nameKz: "Өндірістегі жалпы қауіпсіздік талаптары", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", datetime: "12.06.2026 / 10:00", teacher: "Жаканов Л.М.", status: "inProcess", hasLink: true },
  { nameRu: "Ответственность должностных лиц за нарушение требований ПБ", nameKz: "ПБ талаптарын бұзғаны үшін лауазымды адамдардың жауапкершілігі", directionRu: "Промышленная безопасность", directionKz: "Өнеркәсіптік қауіпсіздік", datetime: "22.05.2026 / 18:00", teacher: "Хамзин К.М.", status: "completed", hasLink: false },
  { nameRu: "Расследование аварий и инцидентов", nameKz: "Апаттар мен оқиғаларды тергеу", directionRu: "Электробезопасность", directionKz: "Электр қауіпсіздігі", datetime: "18.05.2026 / 09:00", teacher: "Маираев Н.М.", status: "cancelled", hasLink: false },
  { nameRu: "Безопасная эксплуатация подъемных сооружений", nameKz: "Көтергіш құрылыстарды қауіпсіз пайдалану", directionRu: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", datetime: "12.05.2026 / 12:00", teacher: "Курбатов Т.Д.", status: "completed", hasLink: false },
  { nameRu: "Пожарно-технический минимум", nameKz: "Өрт-техникалық минимум", directionRu: "Пожарная безопасность", directionKz: "Өрт қауіпсіздігі", datetime: "20.06.2026 / 14:00", teacher: "Жамин К.М.", status: "planned", hasLink: true },
];

const STATUS_CONFIG: Record<string, { color: string; bgColor: string; labelRu: string; labelKz: string }> = {
  planned:   { color: "#6B7280", bgColor: "#F9FAFB", labelRu: "Запланирован", labelKz: "Жоспарланған" },
  inProcess: { color: "#3B82F6", bgColor: "#EFF6FF", labelRu: "В процессе",   labelKz: "Үдерісте" },
  completed: { color: "#10B981", bgColor: "#ECFDF5", labelRu: "Завершён",     labelKz: "Аяқталды" },
  cancelled: { color: "#EF4444", bgColor: "#FEF2F2", labelRu: "Отменён",      labelKz: "Бас тартылды" },
};

const MOCK_LEARNERS = [
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
];

// ── CREATE WEBINAR PAGE ──
function CreateWebinarPage({ lang, onCancel }: { lang: string; onCancel: () => void }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [title, setTitle] = useState("");

  const btn: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 6,
    padding: "9px 18px", borderRadius: 8, border: "1px solid #E5E7EB",
    cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#1A1A1A", background: "white",
  };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "12px 16px", fontSize: 12, color: "#6B7280", fontWeight: 600, textAlign: "left", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" };
  const td: React.CSSProperties = { padding: "12px 16px", fontSize: 13, color: "#1A1A1A", borderBottom: "1px solid #E5E7EB" };
  const dropdownStyle: React.CSSProperties = {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8,
    background: "white", cursor: "pointer", fontSize: 13, color: "#6B7280",
    gap: 8, minWidth: 180,
  };

  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {/* Top action bar */}
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={btn}><Upload size={14} />{t("Загрузить список", "Тізімді жүктеу")}</button>
        <button style={btn}><Download size={14} />{t("Скачать шаблон списка", "Тізім үлгісін жүктеп алу")}</button>
        <button style={primaryBtn}><Bell size={14} />{t("Сохранить и оповестить", "Сақтап хабарлау")}</button>
        <button style={btn} onClick={onCancel}><X size={14} />{t("Отмена", "Болдырмау")}</button>
      </div>

      {/* Title input */}
      <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          placeholder={t("Введите название вебинара", "Вебинардың атауын енгізіңіз")}
          style={{ width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: 8, padding: "12px 16px", fontSize: 16, color: "#1A1A1A", outline: "none", background: "white" }}
        />
      </div>

      {/* Single row of dropdowns */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={dropdownStyle}>{t("Выбрать направление", "Бағытты таңдау")} <ChevronDown size={14} /></button>
        <button style={dropdownStyle}>{t("Выбрать преподавателя", "Оқытушыны таңдау")} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{t("Выбрать дату / время", "Күн / уақытты таңдау")} <span style={{ color: "#9CA3AF", fontSize: 16 }}>›</span></button>
      </div>

      {/* Learner table */}
      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>{t("ФИО", "Аты-жөні")}</th>
              <th style={th}>{t("Должность", "Лауазымы")}</th>
              <th style={th}>{t("Предприятие", "Кәсіпорын")}</th>
              <th style={th}>{t("Табельный номер", "Табель нөмірі")}</th>
              <th style={th}>{t("Номер телефона", "Телефон нөмірі")}</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_LEARNERS.map((l, i) => (
              <tr key={i}>
                <td style={td}>{l.fio}</td>
                <td style={td}>{l.position}</td>
                <td style={td}>{l.company}</td>
                <td style={td}>{l.tab}</td>
                <td style={td}>{l.phone}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={5} style={{ padding: "12px 16px" }}>
                <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "#00B5CC", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  {t("Добавить слушателя", "Тыңдаушы қосу")} <span style={{ fontSize: 18, lineHeight: 1 }}>⊕</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── EDIT WEBINAR PAGE ──
function EditWebinarPage({ webinarIdx, lang, onCancel }: { webinarIdx: number; lang: string; onCancel: () => void }) {
  const webinar = WEBINARS[webinarIdx];
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [title, setTitle] = useState(lang === "ru" ? webinar.nameRu : webinar.nameKz);

  const btn: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 6,
    padding: "9px 18px", borderRadius: 8, border: "1px solid #E5E7EB",
    cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#1A1A1A", background: "white",
  };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "12px 16px", fontSize: 12, color: "#6B7280", fontWeight: 600, textAlign: "left", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" };
  const td: React.CSSProperties = { padding: "12px 16px", fontSize: 13, color: "#1A1A1A", borderBottom: "1px solid #E5E7EB" };
  const dropdownStyle: React.CSSProperties = {
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8,
    background: "white", cursor: "pointer", fontSize: 13, color: "#6B7280",
    gap: 8, minWidth: 180,
  };

  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={btn}><Upload size={14} />{t("Загрузить список", "Тізімді жүктеу")}</button>
        <button style={btn}><Download size={14} />{t("Скачать шаблон списка", "Тізім үлгісін жүктеп алу")}</button>
        <button style={primaryBtn}><Bell size={14} />{t("Сохранить и оповестить", "Сақтап хабарлау")}</button>
        <button style={btn} onClick={onCancel}><X size={14} />{t("Отмена", "Болдырмау")}</button>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
        <input
          value={title}
          onChange={e => setTitle(e.target.value)}
          style={{ width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: 8, padding: "12px 16px", fontSize: 16, color: "#1A1A1A", outline: "none", background: "white" }}
        />
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{lang === "ru" ? webinar.directionRu : webinar.directionKz} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{webinar.teacher} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{webinar.datetime} <span style={{ color: "#9CA3AF", fontSize: 16 }}>›</span></button>
      </div>

      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th style={th}>{t("ФИО", "Аты-жөні")}</th>
              <th style={th}>{t("Должность", "Лауазымы")}</th>
              <th style={th}>{t("Предприятие", "Кәсіпорын")}</th>
              <th style={th}>{t("Табельный номер", "Табель нөмірі")}</th>
              <th style={th}>{t("Номер телефона", "Телефон нөмірі")}</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_LEARNERS.map((l, i) => (
              <tr key={i}>
                <td style={td}>{l.fio}</td>
                <td style={td}>{l.position}</td>
                <td style={td}>{l.company}</td>
                <td style={td}>{l.tab}</td>
                <td style={td}>{l.phone}</td>
              </tr>
            ))}
            <tr>
              <td colSpan={5} style={{ padding: "12px 16px" }}>
                <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 13, color: "#00B5CC", fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}>
                  {t("Добавить слушателя", "Тыңдаушы қосу")} <span style={{ fontSize: 18, lineHeight: 1 }}>⊕</span>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function WebinarsPage() {
  const { lang } = useStore();
  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [selected, setSelected] = useState<Set<number>>(new Set());

  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const toggleSelect = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(selected);
    s.has(i) ? s.delete(i) : s.add(i);
    setSelected(s);
  };

  const btn: React.CSSProperties = {
    display: "flex", alignItems: "center", gap: 6,
    padding: "9px 18px", borderRadius: 8, border: "1px solid #E5E7EB",
    cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#1A1A1A", background: "white",
  };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "12px 16px", fontSize: 12, color: "#6B7280", fontWeight: 600, textAlign: "left" };
  const td: React.CSSProperties = { padding: "12px 16px", fontSize: 13, color: "#1A1A1A" };

  // ── CREATE VIEW ──
  if (view === "create") {
    return <CreateWebinarPage lang={lang} onCancel={() => setView("list")} />;
  }

  // ── EDIT VIEW ──
  if (view === "edit") {
    const editIdx = Array.from(selected)[0];
    return <EditWebinarPage webinarIdx={editIdx} lang={lang} onCancel={() => setView("list")} />;
  }

  // ── LIST VIEW ──
  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
          {t("Вебинары", "Вебинарлар")}
        </h1>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={primaryBtn} onClick={() => setView("create")}>{t("Создать вебинар", "Вебинар жасау")}</button>
        <button
          style={{ ...btn, opacity: selected.size === 1 ? 1 : 0.5, cursor: selected.size === 1 ? "pointer" : "not-allowed" }}
          onClick={() => { if (selected.size === 1) setView("edit"); }}
        >
          <Pencil size={15} />{t("Редактировать", "Өңдеу")}
        </button>
        <button
          style={{ ...btn, color: "#EF4444", opacity: selected.size > 0 ? 1 : 0.5, cursor: selected.size > 0 ? "pointer" : "not-allowed" }}
        >
          <Trash2 size={15} color="#EF4444" />{t("Удалить", "Жою")}
        </button>
      </div>

      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
              <th style={{ ...th, width: 40 }}><input type="checkbox" /></th>
              <th style={{ ...th, minWidth: 220 }}>{t("Название", "Атауы")}</th>
              <th style={th}>{t("Направление", "Бағыт")}</th>
              <th style={{ ...th, width: 160 }}>{t("Дата / Время", "Күні / Уақыты")}</th>
              <th style={th}>{t("Преподаватель", "Оқытушы")}</th>
              <th style={{ ...th, width: 140 }}>{t("Статус", "Мәртебе")}</th>
              <th style={{ ...th, width: 100 }}>{t("Ссылка", "Сілтеме")}</th>
            </tr>
          </thead>
          <tbody>
            {WEBINARS.map((row, i) => {
              const sc = STATUS_CONFIG[row.status];
              const isSelected = selected.has(i);
              return (
                <tr
                  key={i}
                  style={{ borderBottom: "1px solid #E5E7EB", background: isSelected ? "#F0FBFD" : "white" }}
                >
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => {}}
                      onClick={e => toggleSelect(i, e)}
                      style={{ cursor: "pointer" }}
                    />
                  </td>
                  <td style={{ ...td, fontWeight: 500 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <Video size={14} color="#00B5CC" />
                      {t(row.nameRu, row.nameKz)}
                    </div>
                  </td>
                  <td style={{ ...td, color: "#6B7280" }}>{t(row.directionRu, row.directionKz)}</td>
                  <td style={{ ...td, color: "#6B7280", whiteSpace: "nowrap" }}>{row.datetime}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.teacher}</td>
                  <td style={td}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: sc.bgColor, color: sc.color }}>
                      {t(sc.labelRu, sc.labelKz)}
                    </span>
                  </td>
                  <td style={td}>
                    {row.hasLink ? (
                      <button
                        style={{ display: "flex", alignItems: "center", gap: 4, padding: "5px 12px", background: "#E8F9FC", color: "#00B5CC", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 500 }}
                        onClick={e => e.stopPropagation()}
                      >
                        <ExternalLink size={13} />{t("Войти", "Кіру")}
                      </button>
                    ) : (
                      <span style={{ color: "#D1D5DB", fontSize: 12 }}>—</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
