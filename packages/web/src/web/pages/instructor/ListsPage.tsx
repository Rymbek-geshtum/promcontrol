import { useState } from "react";
import { useStore } from "../../lib/store";
import { Pencil, Trash2, Search, ArrowLeft, RefreshCw, CheckCircle2, XCircle, Clock, Brain, X, Upload, Download, Bell, ChevronDown } from "lucide-react";

const ALL_TOPICS = [
  { ru: "Комиссия ПДЭК", kz: "ТДЭК комиссиясы" },
  { ru: "Нормативы и пороги", kz: "Нормативтер мен шектер" },
  { ru: "Нормативные акты", kz: "Нормативтік актілер" },
  { ru: "Пожарная безопасность", kz: "Өрт қауіпсіздігі" },
  { ru: "Средства защиты (СИЗ)", kz: "Қорғану құралдары (ЖҚҚ)" },
  { ru: "Электронные документы", kz: "Электрондық құжаттар" },
  { ru: "Аварийные ситуации", kz: "Авариялық жағдайлар" },
  { ru: "Охрана труда", kz: "Еңбекті қорғау" },
];

function getWeakTopicsForPerson(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
  const count = 2 + (Math.abs(hash) % 3);
  const shuffled = [...ALL_TOPICS].sort((a, b) => {
    const ha = (hash * a.ru.charCodeAt(0)) & 0xffffffff;
    const hb = (hash * b.ru.charCodeAt(0)) & 0xffffffff;
    return ha - hb;
  });
  return shuffled.slice(0, count).map((topic, i) => ({
    ...topic,
    score: 30 + ((Math.abs(hash) + i * 17) % 40),
  }));
}

const LISTS = [
  { nameRu: "Список обучения БиОТ КТЖ", nameKz: "ҚТЖ БиОТ оқыту тізімі", direction: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", count: 3, teacher: "Маметов К.Д.", dates: "12.05.2026 – 12.06.2026", format: "Онлайн", formatKz: "Онлайн", status: "inProcess" },
  { nameRu: "Список обучения БиОТ КТЖ", nameKz: "ҚТЖ БиОТ оқыту тізімі", direction: "Безопасность и охрана труда", directionKz: "Қауіпсіздік және еңбекті қорғау", count: 153, teacher: "Иванов И.Н.", dates: "22.05.2026 – 05.06.2026", format: "Онлайн", formatKz: "Онлайн", status: "onApproval" },
  { nameRu: "Список обучения ПТМ КТЖ", nameKz: "ҚТЖ ПТМ оқыту тізімі", direction: "Пожарно-технический минимум", directionKz: "Өрт-техникалық минимум", count: 61, teacher: "Иванов И.Н.", dates: "08.05.2026", format: "Вебинар", formatKz: "Вебинар", status: "planned" },
  { nameRu: "Список обучения ПБ КТЖ", nameKz: "ҚТЖ ПБ оқыту тізімі", direction: "Промышленная безопасность", directionKz: "Өнеркәсіптік қауіпсіздік", count: 38, teacher: "Алалькин Н.Г.", dates: "08.05.2026", format: "Офлайн", formatKz: "Офлайн", status: "inProcess" },
  { nameRu: "Список обучения ЭБ КТЖ", nameKz: "ҚТЖ ЭБ оқыту тізімі", direction: "Электробезопасность", directionKz: "Электр қауіпсіздігі", count: 225, teacher: "Курбатов Т.Д.", dates: "08.05.2026", format: "Вебинар", formatKz: "Вебинар", status: "planned" },
  { nameRu: "Список обучения ЭБ КТЖ", nameKz: "ҚТЖ ЭБ оқыту тізімі", direction: "Электробезопасность", directionKz: "Электр қауіпсіздігі", count: 45, teacher: "Маираев Н.М.", dates: "08.05.2026", format: "Онлайн", formatKz: "Онлайн", status: "inProcess" },
  { nameRu: "Список обучения ПТМ КТЖ", nameKz: "ҚТЖ ПТМ оқыту тізімі", direction: "Электробезопасность", directionKz: "Электр қауіпсіздігі", count: 6, teacher: "Жамин К.М.", dates: "08.05.2026", format: "Офлайн", formatKz: "Офлайн", status: "completed" },
];

const LEARNERS_BY_LIST: Record<number, { id: string; name: string; dept: string; result: "passed" | "failed" | "pending" }[]> = {
  0: [
    { id: "1", name: "Асанов Марат Бекович", dept: "Отдел ОТ", result: "passed" },
    { id: "2", name: "Дюсенов Ерлан Сейткалиевич", dept: "Технический отдел", result: "failed" },
    { id: "3", name: "Жаксыбеков Нурлан Маратович", dept: "Отдел кадров", result: "pending" },
  ],
  1: Array.from({ length: 12 }, (_, i) => ({
    id: String(i),
    name: ["Сейткали Аян Болатович","Ержанов Данияр Асылович","Мухамедова Айгерим","Байжанова Гульнур Сериковна","Досов Ерболат Кайратович","Нурланова Зарина","Касымов Бейбут Нурланович","Алтынбекова Меруерт","Исмаилов Тимур Русланович","Бекова Айнур Алибековна","Турганбаев Санжар Маратович","Кожахметова Дильназ"][i],
    dept: ["Производство","ОТиПБ","Бухгалтерия","HR","Логистика","ИТ","Юридический","Производство","ОТиПБ","HR","Логистика","ИТ"][i],
    result: (["passed","passed","failed","passed","failed","pending","passed","failed","passed","passed","failed","pending"][i] as "passed"|"failed"|"pending"),
  })),
  2: Array.from({ length: 8 }, (_, i) => ({
    id: String(i),
    name: ["Абдрахманов Серик","Ахметова Камила","Беков Алмас","Галиева Динара","Есенов Нурбек","Жакупов Марат","Закиров Тимур","Иванова Наталья"][i],
    dept: ["Производство","Производство","ОТиПБ","Бухгалтерия","ИТ","Логистика","HR","Бухгалтерия"][i],
    result: (["passed","failed","pending","passed","failed","passed","pending","passed"][i] as "passed"|"failed"|"pending"),
  })),
  3: Array.from({ length: 6 }, (_, i) => ({
    id: String(i),
    name: ["Мусаев Олжас","Нурбекова Айна","Оразов Болат","Петрова Светлана","Рахимов Азиз","Сатыбалдина Гульмира"][i],
    dept: ["Производство","ОТиПБ","Технический","HR","Логистика","Бухгалтерия"][i],
    result: (["passed","passed","failed","passed","failed","pending"][i] as "passed"|"failed"|"pending"),
  })),
  4: Array.from({ length: 10 }, (_, i) => ({
    id: String(i),
    name: ["Темирбеков Серик","Уразбаев Дамир","Фадеева Ольга","Хасанов Руслан","Цой Александр","Шаймерденов Асет","Щербакова Ирина","Эрнестов Виктор","Юсупов Тимур","Яковлева Анна"][i],
    dept: ["ОТиПБ","Производство","Бухгалтерия","ИТ","Логистика","HR","Бухгалтерия","Производство","ОТиПБ","HR"][i],
    result: (["passed","failed","passed","pending","failed","passed","passed","failed","pending","passed"][i] as "passed"|"failed"|"pending"),
  })),
  5: Array.from({ length: 5 }, (_, i) => ({
    id: String(i),
    name: ["Абенов Кайрат","Бекова Жанна","Велиев Рустам","Григорьева Татьяна","Дьяков Павел"][i],
    dept: ["ОТиПБ","HR","Производство","Бухгалтерия","ИТ"][i],
    result: (["passed","failed","pending","passed","failed"][i] as "passed"|"failed"|"pending"),
  })),
  6: Array.from({ length: 6 }, (_, i) => ({
    id: String(i),
    name: ["Ерматов Санжар","Жуков Андрей","Зиядуллаев Бахтиёр","Исабаева Гульназ","Камалов Тимур","Латипова Малика"][i],
    dept: ["ОТиПБ","Производство","HR","ОТиПБ","Логистика","Бухгалтерия"][i],
    result: (["passed","passed","passed","passed","passed","passed"][i] as "passed"|"failed"|"pending"),
  })),
};

const STATUS_CONFIG: Record<string, { color: string; bgColor: string; labelRu: string; labelKz: string }> = {
  inProcess:  { color: "#3B82F6", bgColor: "#EFF6FF", labelRu: "В процессе",    labelKz: "Үдерісте" },
  onApproval: { color: "#F59E0B", bgColor: "#FFFBEB", labelRu: "На оформлении", labelKz: "Ресімделуде" },
  planned:    { color: "#6B7280", bgColor: "#F9FAFB", labelRu: "Запланирован",  labelKz: "Жоспарланған" },
  completed:  { color: "#10B981", bgColor: "#ECFDF5", labelRu: "Завершён",      labelKz: "Аяқталды" },
};

const RESULT_CONFIG = {
  passed:  { color: "#10B981", bg: "#ECFDF5", icon: CheckCircle2, ru: "Сдал",     kz: "Тапсырды" },
  failed:  { color: "#EF4444", bg: "#FEF2F2", icon: XCircle,      ru: "Не сдал",  kz: "Тапсырмады" },
  pending: { color: "#F59E0B", bg: "#FFFBEB", icon: Clock,        ru: "Ожидание", kz: "Күту" },
};

const MOCK_CREATE_LEARNERS = [
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
  { fio: "Мухамбаев Мурат Матаевич", position: "Проходник", company: "ТОО «КТЖ – Грузовые перев...", tab: "15548", phone: "+7 702 569 84 56" },
];

function AiModal({ name, lang, onClose }: { name: string; lang: string; onClose: () => void }) {
  const topics = getWeakTopicsForPerson(name);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
      onClick={onClose}
    >
      <div
        style={{ background: "white", borderRadius: 16, padding: 28, width: 420, maxWidth: "90vw", boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <Brain size={18} color="#7C3AED" />
              <span style={{ fontWeight: 700, fontSize: 15, color: "#1A1A1A" }}>{t("AI-анализ ошибок", "Қателерді AI-талдау")}</span>
            </div>
            <div style={{ fontSize: 13, color: "#6B7280" }}>{name}</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, color: "#9CA3AF" }}>
            <X size={18} />
          </button>
        </div>
        <div style={{ background: "#F5F3FF", borderRadius: 10, padding: "12px 14px", marginBottom: 16, fontSize: 13, color: "#5B21B6", lineHeight: 1.5 }}>
          {t(
            `Обучающийся допустил ошибки в ${topics.length} разделах. Рекомендуется повторить материал и пройти пересдачу.`,
            `Оқушы ${topics.length} бөлімде қате жіберді. Материалды қайталап, қайта тапсыру ұсынылады.`
          )}
        </div>
        <div style={{ fontSize: 12, fontWeight: 600, color: "#6B7280", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>
          {t("Слабые разделы", "Әлсіз бөлімдер")}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {topics.map((topic, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: "#1A1A1A", marginBottom: 3 }}>
                  {lang === "ru" ? topic.ru : topic.kz}
                </div>
                <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${topic.score}%`, background: topic.score < 50 ? "#EF4444" : "#F59E0B", borderRadius: 3 }} />
                </div>
              </div>
              <div style={{ fontSize: 12, fontWeight: 600, color: topic.score < 50 ? "#EF4444" : "#F59E0B", minWidth: 36, textAlign: "right" }}>
                {topic.score}%
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 20, display: "flex", justifyContent: "flex-end" }}>
          <button
            onClick={onClose}
            style={{ padding: "8px 20px", background: "#7C3AED", color: "white", border: "none", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}
          >
            {t("Закрыть", "Жабу")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── CREATE LIST PAGE ──
function CreateListPage({ lang, onCancel }: { lang: string; onCancel: () => void }) {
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
          placeholder={t("Введите название списка", "Тізімнің атауын енгізіңіз")}
          style={{ width: "100%", boxSizing: "border-box", border: "1px solid #E5E7EB", borderRadius: 8, padding: "12px 16px", fontSize: 16, color: "#1A1A1A", outline: "none", background: "white" }}
        />
      </div>

      {/* Dropdowns row 1 */}
      <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <button style={dropdownStyle}>{t("Выбрать направление", "Бағытты таңдау")} <ChevronDown size={14} /></button>
        <button style={dropdownStyle}>{t("Выбрать формат", "Форматты таңдау")} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{t("Выбрать дату", "Күнді таңдау")} <span style={{ color: "#9CA3AF", fontSize: 16 }}>›</span></button>
      </div>

      {/* Dropdowns row 2 */}
      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={dropdownStyle}>{t("Выбрать курс", "Курсты таңдау")} <ChevronDown size={14} /></button>
        <button style={dropdownStyle}>{t("Выбрать преподавателя", "Оқытушыны таңдау")} <ChevronDown size={14} /></button>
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
            {MOCK_CREATE_LEARNERS.map((l, i) => (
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

// ── EDIT LIST PAGE ──
function EditListPage({ listIdx, lang, onCancel }: { listIdx: number; lang: string; onCancel: () => void }) {
  const list = LISTS[listIdx];
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [title, setTitle] = useState(lang === "ru" ? list.nameRu : list.nameKz);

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

  const learners = LEARNERS_BY_LIST[listIdx] || [];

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

      <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{lang === "ru" ? list.direction : list.directionKz} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{lang === "ru" ? list.format : list.formatKz} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{list.dates} <span style={{ color: "#9CA3AF", fontSize: 16 }}>›</span></button>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 20, flexWrap: "wrap" }}>
        <button style={dropdownStyle}>{t("Выбрать курс", "Курсты таңдау")} <ChevronDown size={14} /></button>
        <button style={{ ...dropdownStyle, color: "#1A1A1A" }}>{list.teacher} <ChevronDown size={14} /></button>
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
            {learners.map((l, i) => (
              <tr key={i}>
                <td style={td}>{l.name}</td>
                <td style={td}>{l.dept}</td>
                <td style={td}>ТОО «КТЖ»</td>
                <td style={td}>{10000 + i}</td>
                <td style={td}>+7 700 000 00 0{i}</td>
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

export default function ListsPage() {
  const { lang } = useStore();
  const [view, setView] = useState<"list" | "create" | "edit">("list");
  const [checked, setChecked] = useState<Set<number>>(new Set());
  const [search, setSearch] = useState("");
  const [openListIdx, setOpenListIdx] = useState<number | null>(null);
  const [resultFilter, setResultFilter] = useState<"all" | "passed" | "failed" | "pending">("all");
  const [detailSearch, setDetailSearch] = useState("");
  const [selectedLearners, setSelectedLearners] = useState<Set<string>>(new Set());
  const [retakeCreated, setRetakeCreated] = useState(false);
  const [aiModal, setAiModal] = useState<{ name: string } | null>(null);

  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const filtered = LISTS.filter(l =>
    (lang === "ru" ? l.nameRu : l.nameKz).toLowerCase().includes(search.toLowerCase())
  );

  const toggleCheck = (i: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(checked);
    s.has(i) ? s.delete(i) : s.add(i);
    setChecked(s);
  };

  const closeList = () => {
    setOpenListIdx(null);
    setResultFilter("all");
    setDetailSearch("");
    setSelectedLearners(new Set());
    setRetakeCreated(false);
  };

  const learners = openListIdx !== null ? (LEARNERS_BY_LIST[openListIdx] || []) : [];
  const filteredLearners = learners.filter(l => {
    const matchFilter = resultFilter === "all" || l.result === resultFilter;
    const matchSearch =
      l.name.toLowerCase().includes(detailSearch.toLowerCase()) ||
      l.dept.toLowerCase().includes(detailSearch.toLowerCase());
    return matchFilter && matchSearch;
  });

  const failedCount = learners.filter(l => l.result === "failed").length;
  const passedCount = learners.filter(l => l.result === "passed").length;
  const pendingCount = learners.filter(l => l.result === "pending").length;

  const toggleLearner = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const s = new Set(selectedLearners);
    s.has(id) ? s.delete(id) : s.add(id);
    setSelectedLearners(s);
  };

  const selectAllFailed = () => {
    setSelectedLearners(new Set(learners.filter(l => l.result === "failed").map(l => l.id)));
    setResultFilter("failed");
  };

  const createRetakeList = () => {
    setRetakeCreated(true);
    setTimeout(() => setRetakeCreated(false), 3000);
    setSelectedLearners(new Set());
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
    return <CreateListPage lang={lang} onCancel={() => setView("list")} />;
  }

  // ── EDIT VIEW ──
  if (view === "edit") {
    const editIdx = Array.from(checked)[0];
    return <EditListPage listIdx={editIdx} lang={lang} onCancel={() => setView("list")} />;
  }

  // ── DETAIL VIEW ──
  if (openListIdx !== null) {
    const list = LISTS[openListIdx];
    const sc = STATUS_CONFIG[list.status];
    return (
      <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
        <button
          onClick={closeList}
          style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 14, marginBottom: 20, padding: 0 }}
        >
          <ArrowLeft size={16} />
          {t("Назад к спискам", "Тізімдерге оралу")}
        </button>

        <div style={{ background: "white", borderRadius: 12, padding: "20px 24px", marginBottom: 16, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>
                {lang === "ru" ? list.nameRu : list.nameKz}
              </h2>
              <div style={{ marginTop: 4, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{lang === "ru" ? list.direction : list.directionKz}</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>•</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{list.teacher}</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>•</span>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{list.dates}</span>
              </div>
            </div>
            <span style={{ padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, background: sc.bgColor, color: sc.color }}>
              {lang === "ru" ? sc.labelRu : sc.labelKz}
            </span>
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 16 }}>
            {[
              { label: t("Всего", "Барлығы"), value: learners.length, color: "#1A1A1A", bg: "#F5F7FA" },
              { label: t("Сдали", "Тапсырды"), value: passedCount, color: "#10B981", bg: "#ECFDF5" },
              { label: t("Не сдали", "Тапсырмады"), value: failedCount, color: "#EF4444", bg: "#FEF2F2" },
              { label: t("Ожидание", "Күту"), value: pendingCount, color: "#F59E0B", bg: "#FFFBEB" },
            ].map(stat => (
              <div key={stat.label} style={{ background: stat.bg, borderRadius: 8, padding: "10px 16px", minWidth: 90, textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {retakeCreated && (
          <div style={{ background: "#ECFDF5", border: "1px solid #10B981", borderRadius: 10, padding: "12px 16px", marginBottom: 16, color: "#065F46", fontSize: 14, fontWeight: 500, display: "flex", alignItems: "center", gap: 8 }}>
            <CheckCircle2 size={16} color="#10B981" />
            {t("Список для пересдачи успешно создан!", "Қайта тапсыруға арналған тізім сәтті жасалды!")}
          </div>
        )}

        <div style={{ display: "flex", gap: 10, marginBottom: 16, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ display: "flex", gap: 4, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: 3 }}>
            {(["all", "passed", "failed", "pending"] as const).map(f => {
              const labels = { all: t("Все", "Барлығы"), passed: t("Сдали", "Тапсырды"), failed: t("Не сдали", "Тапсырмады"), pending: t("Ожидание", "Күту") };
              const colors = { all: "#1A1A1A", passed: "#10B981", failed: "#EF4444", pending: "#F59E0B" };
              return (
                <button
                  key={f}
                  onClick={() => setResultFilter(f)}
                  style={{ padding: "6px 14px", borderRadius: 6, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 500, background: resultFilter === f ? "#F5F7FA" : "transparent", color: resultFilter === f ? colors[f] : "#6B7280" }}
                >
                  {labels[f]}
                </button>
              );
            })}
          </div>

          <div style={{ position: "relative" }}>
            <Search size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
            <input
              value={detailSearch}
              onChange={e => setDetailSearch(e.target.value)}
              placeholder={t("Поиск...", "Іздеу...")}
              style={{ paddingLeft: 30, padding: "8px 12px 8px 30px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 200, background: "white" }}
            />
          </div>

          <div style={{ flex: 1 }} />

          {failedCount > 0 && (
            <button onClick={selectAllFailed} style={{ ...btn, color: "#EF4444", borderColor: "#FCA5A5" }}>
              <XCircle size={14} color="#EF4444" />
              {t(`Выбрать не сдавших (${failedCount})`, `Тапсырмағандарды таңдау (${failedCount})`)}
            </button>
          )}

          {selectedLearners.size > 0 && (
            <button onClick={createRetakeList} style={{ ...primaryBtn, background: "#F59E0B" }}>
              <RefreshCw size={14} />
              {t(`Создать список пересдачи (${selectedLearners.size})`, `Қайта тапсыру тізімін жасау (${selectedLearners.size})`)}
            </button>
          )}
        </div>

        <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
                <th style={{ ...th, width: 44 }}>
                  <input
                    type="checkbox"
                    checked={filteredLearners.length > 0 && filteredLearners.every(l => selectedLearners.has(l.id))}
                    onChange={e => {
                      if (e.target.checked) setSelectedLearners(new Set(filteredLearners.map(l => l.id)));
                      else setSelectedLearners(new Set());
                    }}
                  />
                </th>
                <th style={{ ...th, width: 40 }}>№</th>
                <th style={th}>{t("ФИО", "Аты-жөні")}</th>
                <th style={th}>{t("Подразделение", "Бөлім")}</th>
                <th style={{ ...th, width: 140 }}>{t("Результат", "Нәтиже")}</th>
                <th style={{ ...th, width: 120 }}>{t("AI-анализ", "AI-талдау")}</th>
              </tr>
            </thead>
            <tbody>
              {filteredLearners.map((l, idx) => {
                const rc = RESULT_CONFIG[l.result];
                const Icon = rc.icon;
                const isSel = selectedLearners.has(l.id);
                return (
                  <tr key={l.id} style={{ borderBottom: "1px solid #E5E7EB", background: isSel ? "#FFF8F0" : "white" }}>
                    <td style={td} onClick={e => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSel}
                        onChange={() => {}}
                        onClick={e => toggleLearner(l.id, e)}
                        style={{ cursor: "pointer" }}
                      />
                    </td>
                    <td style={{ ...td, color: "#9CA3AF" }}>{idx + 1}</td>
                    <td style={{ ...td, fontWeight: 500 }}>{l.name}</td>
                    <td style={{ ...td, color: "#6B7280" }}>{l.dept}</td>
                    <td style={td}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: rc.bg, color: rc.color }}>
                        <Icon size={12} />
                        {lang === "ru" ? rc.ru : rc.kz}
                      </span>
                    </td>
                    <td style={td}>
                      {l.result === "failed" && (
                        <button
                          onClick={e => { e.stopPropagation(); setAiModal({ name: l.name }); }}
                          style={{ display: "inline-flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 8, border: "1px solid #C4B5FD", background: "#F5F3FF", color: "#7C3AED", fontSize: 12, fontWeight: 500, cursor: "pointer" }}
                        >
                          <Brain size={12} />
                          {t("Анализ", "Талдау")}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
              {filteredLearners.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: "2rem", textAlign: "center", color: "#9CA3AF", fontSize: 13 }}>
                    {t("Нет обучающихся", "Оқушылар жоқ")}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {aiModal && (
          <AiModal name={aiModal.name} lang={lang} onClose={() => setAiModal(null)} />
        )}
      </div>
    );
  }

  // ── LIST VIEW ──
  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: 0 }}>
          {t("Списки обучения", "Оқыту тізімдері")}
        </h1>
      </div>

      <div style={{ display: "flex", gap: 10, marginBottom: 20, alignItems: "center", flexWrap: "wrap" }}>
        <button style={primaryBtn} onClick={() => setView("create")}>{t("Создать", "Жасау")}</button>
        <button
          style={{ ...btn, opacity: checked.size === 1 ? 1 : 0.5, cursor: checked.size === 1 ? "pointer" : "not-allowed" }}
          onClick={() => { if (checked.size === 1) setView("edit"); }}
        >
          <Pencil size={15} />{t("Редактировать", "Өңдеу")}
        </button>
        <button style={{ ...btn, color: "#EF4444", opacity: checked.size > 0 ? 1 : 0.5, cursor: checked.size > 0 ? "pointer" : "not-allowed" }}>
          <Trash2 size={15} color="#EF4444" />{t("Удалить", "Жою")}
        </button>
        <div style={{ flex: 1 }} />
        <div style={{ position: "relative" }}>
          <Search size={15} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#9CA3AF" }} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={t("Поиск...", "Іздеу...")}
            style={{ paddingLeft: 32, padding: "9px 14px 9px 32px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, outline: "none", width: 220, background: "white" }}
          />
        </div>
      </div>

      <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>
              <th style={{ ...th, width: 44 }}>
                <input type="checkbox" />
              </th>
              <th style={{ ...th, minWidth: 220 }}>{t("Список обучения", "Оқыту тізімі")}</th>
              <th style={th}>{t("Направление", "Бағыт")}</th>
              <th style={{ ...th, width: 100 }}>{t("Кол-во", "Саны")}</th>
              <th style={th}>{t("Преподаватель", "Оқытушы")}</th>
              <th style={th}>{t("Сроки", "Мерзімдер")}</th>
              <th style={{ ...th, width: 100 }}>{t("Формат", "Формат")}</th>
              <th style={{ ...th, width: 140 }}>{t("Статус", "Мәртебе")}</th>
              <th style={{ ...th, width: 100 }}></th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => {
              const sc = STATUS_CONFIG[row.status];
              const isChecked = checked.has(i);
              return (
                <tr
                  key={i}
                  style={{ borderBottom: "1px solid #E5E7EB", background: isChecked ? "#F0FBFD" : "white", cursor: "pointer" }}
                  onClick={() => setOpenListIdx(i)}
                >
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      onClick={e => toggleCheck(i, e)}
                      style={{ cursor: "pointer" }}
                    />
                  </td>
                  <td style={{ ...td, fontWeight: 500 }}>{lang === "ru" ? row.nameRu : row.nameKz}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{lang === "ru" ? row.direction : row.directionKz}</td>
                  <td style={td}>{row.count}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{row.teacher}</td>
                  <td style={{ ...td, color: "#6B7280", whiteSpace: "nowrap" }}>{row.dates}</td>
                  <td style={td}>{lang === "ru" ? row.format : row.formatKz}</td>
                  <td style={td}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 12, fontWeight: 500, background: sc.bgColor, color: sc.color }}>
                      {lang === "ru" ? sc.labelRu : sc.labelKz}
                    </span>
                  </td>
                  <td style={td} onClick={e => e.stopPropagation()}>
                    <button
                      onClick={() => setOpenListIdx(i)}
                      style={{ padding: "5px 12px", background: "white", border: "1px solid #E5E7EB", borderRadius: 6, cursor: "pointer", fontSize: 12, color: "#00B5CC", fontWeight: 500 }}
                    >
                      {t("Открыть", "Ашу")}
                    </button>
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
