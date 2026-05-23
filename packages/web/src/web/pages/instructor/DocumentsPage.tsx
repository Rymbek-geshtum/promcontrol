import { useState, useEffect, useRef } from "react";
import { useStore } from "../../lib/store";
import {
  Send, MessageSquare, FileCheck, FileText, Award, ClipboardList,
  BookOpen, Building2, AlertTriangle, Calendar, ArrowLeft,
  Download, Eye, CheckCircle, Clock, ChevronRight, X,
  ShieldCheck, Smartphone, Key, Upload, QrCode, Loader2
} from "lucide-react";

type TabId = "directions" | "applications" | "protocols" | "certs" | "journal" | "regulations" | "schedule" | "incidents";

// ─── Static reference data ────────────────────────────────────────────────────
const COMPANIES = ['ТОО "Пассажирские перевозки"', 'ТОО "КТЖ Инфраструктура"', 'АО "Локомотив"', 'ТОО "Казжелдортранс"'];
const BRANCHES  = ["Центр оценки и развития персонала железнодорожного транспорта", "Карагандинский учебный центр транспорта", "Актюбинский учебный центр транспорта", "Павлодарский учебный центр транспорта", "Таразский учебный центр транспорта"];
const COURSES   = [
  "Введение в охрану труда и промышленную безопасность",
  "Общие требования безопасности на производстве",
  "Ответственность должностных лиц за нарушение требований ПБ",
  "Расследование аварий и инцидентов",
  "Безопасная эксплуатация подъемных сооружений",
  "Правила безопасности на железнодорожном транспорте",
];
const PEOPLE = [
  { fio: "Иванов Иван Иванович",            position: "Путевой проходчик",    phone: "+7 701 234 56 78" },
  { fio: "Шамаев Кайрат Калкаманович",       position: "Машинист электровоза", phone: "+7 702 345 67 89" },
  { fio: "Ахметова Гүлнар Сейтқалиқызы",    position: "Инженер по ОТ",        phone: "+7 703 456 78 90" },
  { fio: "Петров Сергей Владимирович",       position: "Начальник участка",    phone: "+7 704 567 89 01" },
  { fio: "Джаксыбекова Айнур Нурлановна",   position: "Специалист по ПБ",     phone: "+7 705 678 90 12" },
];
const INSTRUCTORS = ["Маратов А.К.", "Сейткали Б.Д.", "Петрова Е.В.", "Ахмет Н.С."];

// ─── Initial mock lists (mutable via state) ───────────────────────────────────
const INIT_DIRECTIONS = PEOPLE.map((p, i) => ({
  id: i + 1, fio: p.fio, position: p.position,
  company: COMPANIES[i % COMPANIES.length], branch: BRANCHES[i % BRANCHES.length],
  course: COURSES[i], startDate: `${10 + i}.06.2026`, endDate: `${14 + i}.06.2026`,
  docNum: `НО-2026-${100 + i}`,
  status: i === 0 ? "signed" : i === 1 ? "pending" : "draft" as string,
}));

const INIT_APPLICATIONS = PEOPLE.map((p, i) => ({
  id: i + 1, company: COMPANIES[i % COMPANIES.length],
  contactFio: p.fio, contactPhone: p.phone, course: COURSES[i],
  count: 3 + i, submittedDate: `0${i + 1}.06.2026`,
  docNum: `ЗАЯ-2026-${200 + i}`,
  status: i < 2 ? "approved" : i === 2 ? "review" : "new" as string,
}));

const INIT_PROTOCOLS = PEOPLE.map((p, i) => ({
  id: i + 1, fio: p.fio, position: p.position,
  company: COMPANIES[i % COMPANIES.length], course: COURSES[i],
  score: 60 + i * 7, maxScore: 100, passed: i < 3,
  testDate: `0${i + 1}.06.2026`, docNum: `ПРО-2026-${300 + i}`,
}));

const INIT_COMMISSION = [
  { id: 1, title: "Протокол экзаменационной комиссии №12", date: "05.06.2026", branch: "Карагандинский учебный центр транспорта",  docNum: "КОМ-2026-012", members: 5, signed: 3, status: "signing" },
  { id: 2, title: "Протокол экзаменационной комиссии №11", date: "28.05.2026", branch: "Актюбинский учебный центр транспорта",    docNum: "КОМ-2026-011", members: 4, signed: 4, status: "signed"  },
  { id: 3, title: "Протокол экзаменационной комиссии №10", date: "20.05.2026", branch: "Павлодарский учебный центр транспорта",  docNum: "КОМ-2026-010", members: 5, signed: 5, status: "signed"  },
  { id: 4, title: "Протокол экзаменационной комиссии №9",  date: "12.05.2026", branch: "Таразский учебный центр транспорта",     docNum: "КОМ-2026-009", members: 4, signed: 0, status: "draft"   },
];

const INIT_CERTS = PEOPLE.slice(0, 4).map((p, i) => ({
  id: i + 1, fio: p.fio, position: p.position,
  company: COMPANIES[i % COMPANIES.length], course: COURSES[i],
  issueDate: `0${i + 2}.06.2026`, expiryDate: `0${i + 2}.06.2029`,
  certNum: `УД-КТЖ-2026-${400 + i}`, status: "issued",
}));

const INIT_JOURNAL = PEOPLE.map((p, i) => ({
  id: i + 1, fio: p.fio, position: p.position,
  company: COMPANIES[i % COMPANIES.length], course: COURSES[i],
  branch: BRANCHES[i % BRANCHES.length],
  startDate: `0${i + 1}.06.2026`, endDate: `0${i + 5}.06.2026`,
  result: i < 3 ? "passed" : "failed" as string,
  certNum: i < 3 ? `УД-КТЖ-2026-${400 + i}` : "—",
}));

const INIT_REGULATIONS = [
  { id: 1, title: "Правила обеспечения промышленной безопасности для опасных производственных объектов",                type: "Закон РК",       num: "ЗРК-202-VI",      date: "11.04.2014", status: "active" },
  { id: 2, title: "Трудовой кодекс Республики Казахстан (ст. 182–196: безопасность труда)",                           type: "Кодекс РК",      num: "ТК-РК-2015",      date: "23.11.2015", status: "active" },
  { id: 3, title: "Регламент проведения обучения по промышленной безопасности КТЖ",                                    type: "Приказ КТЖ",     num: "ПР-КТЖ-2023-45",  date: "15.03.2023", status: "active" },
  { id: 4, title: "Порядок проверки знаний работников по вопросам ПБ и охраны труда",                                  type: "Приказ КТЖ",     num: "ПР-КТЖ-2022-88",  date: "10.07.2022", status: "active" },
  { id: 5, title: "Требования к учебным центрам по обучению промышленной безопасности",                                type: "Нормативный акт", num: "НА-МЭ-2021-33",  date: "01.09.2021", status: "active" },
];

const INIT_SCHEDULES = [
  { id: 1, course: COURSES[0], branch: BRANCHES[0], startDate: "09.06.2026", endDate: "13.06.2026", instructor: INSTRUCTORS[0], enrolled: 12, capacity: 15, status: "upcoming" },
  { id: 2, course: COURSES[1], branch: BRANCHES[1], startDate: "16.06.2026", endDate: "20.06.2026", instructor: INSTRUCTORS[1], enrolled:  8, capacity: 15, status: "upcoming" },
  { id: 3, course: COURSES[2], branch: BRANCHES[0], startDate: "02.06.2026", endDate: "06.06.2026", instructor: INSTRUCTORS[2], enrolled: 15, capacity: 15, status: "active"   },
  { id: 4, course: COURSES[3], branch: BRANCHES[2], startDate: "19.05.2026", endDate: "23.05.2026", instructor: INSTRUCTORS[3], enrolled: 11, capacity: 12, status: "done"     },
];

const INIT_INCIDENTS = [
  { id: 1, title: "Акт о несчастном случае на производстве №3", company: COMPANIES[0], date: "28.04.2026", category: "Лёгкий",           status: "closed", docNum: "АКТ-2026-003" },
  { id: 2, title: "Акт о несчастном случае на производстве №2", company: COMPANIES[1], date: "15.03.2026", category: "Средней тяжести", status: "review", docNum: "АКТ-2026-002" },
  { id: 3, title: "Акт о происшествии (инцидент) №5",           company: COMPANIES[2], date: "02.05.2026", category: "Инцидент",         status: "closed", docNum: "АКТ-2026-005" },
  { id: 4, title: "Акт о несчастном случае на производстве №4", company: COMPANIES[3], date: "12.05.2026", category: "Лёгкий",           status: "open",   docNum: "АКТ-2026-004" },
];

// ─── Status map ───────────────────────────────────────────────────────────────
const STATUS_MAP: Record<string, { labelRu: string; labelKz: string; color: string; bg: string }> = {
  signed:   { labelRu: "Подписан",         labelKz: "Қол қойылды",   color: "#10B981", bg: "#ECFDF5" },
  pending:  { labelRu: "Ожидает SMS",      labelKz: "SMS күтуде",    color: "#F59E0B", bg: "#FFFBEB" },
  draft:    { labelRu: "Черновик",         labelKz: "Жоба",          color: "#6B7280", bg: "#F9FAFB" },
  approved: { labelRu: "Одобрена",         labelKz: "Мақұлданды",    color: "#10B981", bg: "#ECFDF5" },
  review:   { labelRu: "На рассмотрении",  labelKz: "Қарауда",       color: "#F59E0B", bg: "#FFFBEB" },
  new:      { labelRu: "Новая",            labelKz: "Жаңа",          color: "#00B5CC", bg: "#E8F9FC" },
  signing:  { labelRu: "На подписании",    labelKz: "Қол қоюда",     color: "#F59E0B", bg: "#FFFBEB" },
  issued:   { labelRu: "Выдано",           labelKz: "Берілді",       color: "#10B981", bg: "#ECFDF5" },
  active:   { labelRu: "Действующий",      labelKz: "Қолданыстағы",  color: "#10B981", bg: "#ECFDF5" },
  upcoming: { labelRu: "Предстоит",        labelKz: "Алдағы",        color: "#00B5CC", bg: "#E8F9FC" },
  done:     { labelRu: "Завершено",        labelKz: "Аяқталды",      color: "#6B7280", bg: "#F9FAFB" },
  passed:   { labelRu: "Сдан",             labelKz: "Өтті",          color: "#10B981", bg: "#ECFDF5" },
  failed:   { labelRu: "Не сдан",          labelKz: "Өтпеді",        color: "#EF4444", bg: "#FEF2F2" },
  closed:   { labelRu: "Закрыт",           labelKz: "Жабылды",       color: "#6B7280", bg: "#F9FAFB" },
  open:     { labelRu: "Открыт",           labelKz: "Ашық",          color: "#EF4444", bg: "#FEF2F2" },
};

function StatusBadge({ status, lang }: { status: string; lang: string }) {
  const s = STATUS_MAP[status] ?? STATUS_MAP.draft;
  return (
    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: s.bg, color: s.color, whiteSpace: "nowrap" }}>
      {lang === "ru" ? s.labelRu : s.labelKz}
    </span>
  );
}

// ─── Reusable UI ──────────────────────────────────────────────────────────────
function DetailSection({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <span style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</span>
      <span style={{ fontSize: 13, color: "#1A1A1A", fontWeight: 500 }}>{value}</span>
    </div>
  );
}
function DetailGrid({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px 32px" }}>{children}</div>;
}

function DocPreview({ title, children, onClose, lang, actions }: {
  title: string; children: React.ReactNode; onClose: () => void;
  lang: string; actions?: React.ReactNode;
}) {
  return (
    <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
      <div style={{ padding: "16px 24px", borderBottom: "1px solid #E5E7EB", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onClose} style={{ display: "flex", alignItems: "center", gap: 6, background: "none", border: "1px solid #E5E7EB", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>
          <ArrowLeft size={14} /> {lang === "ru" ? "Назад" : "Артқа"}
        </button>
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{title}</h2>
        </div>
        <div style={{ display: "flex", gap: 8 }}>{actions}</div>
      </div>
      <div style={{ padding: 24 }}>
        <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 8, padding: "16px 24px", marginBottom: 24, display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 8, background: "#00B5CC", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <FileText size={24} color="white" />
          </div>
          <div>
            <div style={{ fontSize: 11, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>КТЖ — Корпоративный учебный центр</div>
            <div style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A", marginTop: 2 }}>{title}</div>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}

// ─── Modal shell ──────────────────────────────────────────────────────────────
function Modal({ title, onClose, onSubmit, lang, children, submitLabel }: {
  title: string; onClose: () => void; onSubmit: () => void;
  lang: string; children: React.ReactNode; submitLabel?: string;
}) {
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: 16 }}>
      <div style={{ background: "white", borderRadius: 16, width: "100%", maxWidth: 560, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 24px 64px rgba(0,0,0,0.2)" }}>
        {/* Header */}
        <div style={{ padding: "20px 24px 16px", borderBottom: "1px solid #E5E7EB", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "#1A1A1A" }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, color: "#6B7280" }}><X size={20} /></button>
        </div>
        {/* Body */}
        <div style={{ padding: "20px 24px" }}>{children}</div>
        {/* Footer */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid #E5E7EB", display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13, color: "#6B7280", fontWeight: 500 }}>
            {lang === "ru" ? "Отмена" : "Бас тарту"}
          </button>
          <button onClick={onSubmit} style={{ padding: "9px 24px", border: "none", borderRadius: 8, background: "#00B5CC", cursor: "pointer", fontSize: 13, color: "white", fontWeight: 600 }}>
            {submitLabel ?? (lang === "ru" ? "Создать" : "Жасау")}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Form field helpers ───────────────────────────────────────────────────────
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
      <label style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>{label}</label>
      {children}
    </div>
  );
}
const inputStyle: React.CSSProperties = {
  padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8,
  fontSize: 13, color: "#1A1A1A", outline: "none", width: "100%", boxSizing: "border-box",
};
const selectStyle: React.CSSProperties = { ...inputStyle, background: "white", cursor: "pointer" };
function Row2({ children }: { children: React.ReactNode }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>{children}</div>;
}

// ─── ESign Modal ─────────────────────────────────────────────────────────────
type ESignStep = "invite" | "sms" | "signer" | "method" | "egov" | "nca" | "done";

interface CommissionMember {
  name: string;
  role: string;
  phone: string;
  signed: boolean;
}

function ESignModal({ doc, members, lang, onClose, onAllSigned }: {
  doc: { title: string; docNum: string; date: string };
  members: CommissionMember[];
  lang: string;
  onClose: () => void;
  onAllSigned: () => void;
}) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [step, setStep] = useState<ESignStep>("invite");
  const [sentPhones, setSentPhones] = useState<Set<string>>(new Set());
  const [signerIdx, setSignerIdx] = useState(0);
  const [method, setMethod] = useState<"egov" | "nca" | "">("");
  const [ncaFile, setNcaFile] = useState<string>("");
  const [ncaPassword, setNcaPassword] = useState("");
  const [ncaError, setNcaError] = useState(false);
  const [egovProgress, setEgovProgress] = useState(0);
  const [signersSigned, setSignersSigned] = useState<boolean[]>(members.map(m => m.signed));
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const unsigned = members.filter((m, i) => !signersSigned[i]);

  // eGov QR auto-confirm after 3s
  useEffect(() => {
    if (step === "egov") {
      setEgovProgress(0);
      timerRef.current = setInterval(() => {
        setEgovProgress(p => {
          if (p >= 100) {
            clearInterval(timerRef.current!);
            handleSignSuccess();
            return 100;
          }
          return p + 5;
        });
      }, 150);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [step]);

  const handleSignSuccess = () => {
    const newSigned = [...signersSigned];
    newSigned[signerIdx] = true;
    setSignersSigned(newSigned);
    const nextIdx = members.findIndex((_, i) => i !== signerIdx && !newSigned[i]);
    if (newSigned.every(Boolean)) {
      setStep("done");
      setTimeout(onAllSigned, 1500);
    } else {
      setSignerIdx(nextIdx >= 0 ? nextIdx : signerIdx);
      setStep("done");
    }
  };

  const overlayStyle: React.CSSProperties = {
    position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)",
    display: "flex", alignItems: "center", justifyContent: "center",
    zIndex: 2000, padding: 16,
  };
  const cardStyle: React.CSSProperties = {
    background: "white", borderRadius: 20, width: "100%",
    maxWidth: 560, maxHeight: "92vh", overflowY: "auto",
    boxShadow: "0 32px 80px rgba(0,0,0,0.25)",
  };
  const hdr: React.CSSProperties = {
    padding: "20px 24px 16px", borderBottom: "1px solid #E5E7EB",
    display: "flex", alignItems: "center", justifyContent: "space-between",
  };
  const body: React.CSSProperties = { padding: "24px" };
  const primaryBtn: React.CSSProperties = {
    padding: "11px 24px", background: "#00B5CC", color: "white",
    border: "none", borderRadius: 10, cursor: "pointer", fontSize: 14,
    fontWeight: 600, width: "100%",
  };
  const secBtn: React.CSSProperties = {
    padding: "11px 24px", background: "white", color: "#6B7280",
    border: "1px solid #E5E7EB", borderRadius: 10, cursor: "pointer",
    fontSize: 14, fontWeight: 500, width: "100%",
  };

  // ── Stepper ────────────────────────────────────────────────────────────────
  const STEPS = [
    { id: "invite", label: t("Инвайт", "Инвайт") },
    { id: "sms",    label: "SMS" },
    { id: "signer", label: t("Документ", "Құжат") },
    { id: "method", label: t("Метод", "Әдіс") },
    { id: "done",   label: t("Готово", "Дайын") },
  ];
  const stepIdx = { invite: 0, sms: 1, signer: 2, method: 2, egov: 3, nca: 3, done: 4 }[step] ?? 0;

  const Stepper = () => (
    <div style={{ display: "flex", alignItems: "center", gap: 0, padding: "0 24px 20px", paddingTop: 4 }}>
      {STEPS.map((s, i) => (
        <div key={s.id} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none" }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700,
              background: i < stepIdx ? "#10B981" : i === stepIdx ? "#00B5CC" : "#E5E7EB",
              color: i <= stepIdx ? "white" : "#9CA3AF",
            }}>
              {i < stepIdx ? "✓" : i + 1}
            </div>
            <span style={{ fontSize: 10, color: i <= stepIdx ? "#1A1A1A" : "#9CA3AF", fontWeight: i === stepIdx ? 700 : 400, whiteSpace: "nowrap" }}>{s.label}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div style={{ flex: 1, height: 2, background: i < stepIdx ? "#10B981" : "#E5E7EB", margin: "0 4px", marginBottom: 20 }} />
          )}
        </div>
      ))}
    </div>
  );

  // ── Step: Invite ───────────────────────────────────────────────────────────
  if (step === "invite") {
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{t("Электронное подписание", "Электрондық қол қою")}</div>
              <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{doc.docNum} · {doc.date}</div>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={body}>
            <Stepper />
            <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A1A", marginBottom: 4 }}>{t("Члены комиссии", "Комиссия мүшелері")}</div>
            <div style={{ fontSize: 12, color: "#6B7280", marginBottom: 16 }}>{t("Каждый получит SMS с одноразовой ссылкой для подписания.", "Әрқайсысы қол қою үшін бір реттік сілтемемен SMS алады.")}</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}>
              {members.map((m, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                  background: "#F9FAFB", borderRadius: 10, border: "1px solid #E5E7EB"
                }}>
                  <div style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: signersSigned[i] ? "#ECFDF5" : "#E8F9FC",
                    border: `2px solid ${signersSigned[i] ? "#10B981" : "#00B5CC"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 12, fontWeight: 700, color: signersSigned[i] ? "#10B981" : "#00B5CC", flexShrink: 0,
                  }}>
                    {signersSigned[i] ? "✓" : m.name.split(" ").map(w => w[0]).join("").slice(0,2)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{m.name}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{m.role}</div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 12, color: "#6B7280" }}>{m.phone}</span>
                    {signersSigned[i]
                      ? <span style={{ fontSize: 11, color: "#10B981", fontWeight: 600 }}>✓ {t("Подписан", "Қол қойды")}</span>
                      : <button
                          onClick={() => setSentPhones(s => new Set(s).add(m.phone))}
                          style={{
                            padding: "5px 12px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", border: "none",
                            background: sentPhones.has(m.phone) ? "#ECFDF5" : "#E8F9FC",
                            color: sentPhones.has(m.phone) ? "#10B981" : "#00B5CC",
                          }}
                        >
                          {sentPhones.has(m.phone) ? `✓ ${t("Отправлен", "Жіберілді")}` : t("Отправить", "Жіберу")}
                        </button>
                    }
                  </div>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => { setSentPhones(new Set(members.map(m => m.phone))); }} style={{ ...secBtn, flex: "none", width: "auto", padding: "11px 18px" }}>
                {t("Отправить всем", "Барлығына жіберу")}
              </button>
              <button
                onClick={() => setStep("sms")}
                disabled={sentPhones.size === 0}
                style={{ ...primaryBtn, opacity: sentPhones.size === 0 ? 0.4 : 1 }}
              >
                {t("Далее — симуляция подписания →", "Әрі қарай — қол қою симуляциясы →")}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: SMS ──────────────────────────────────────────────────────────────
  if (step === "sms") {
    const m = members.find((_, i) => !signersSigned[i]) ?? members[0];
    const idx = members.indexOf(m);
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{t("SMS-инвайт", "SMS-шақыру")}</div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={body}>
            <Stepper />
            <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>
              {t(`Симуляция: ${m.name} получил(а) SMS на номер ${m.phone}`, `Симуляция: ${m.name} ${m.phone} нөміріне SMS алды`)}
            </div>
            {/* Phone mockup */}
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 24 }}>
              <div style={{
                width: 260, background: "#1A1A1A", borderRadius: 32, padding: "12px 8px 20px",
                boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              }}>
                {/* status bar */}
                <div style={{ display: "flex", justifyContent: "space-between", padding: "0 12px 8px", fontSize: 10, color: "#9CA3AF" }}>
                  <span>9:41</span><span>●●● WiFi 🔋</span>
                </div>
                {/* notch */}
                <div style={{ width: 80, height: 20, background: "#1A1A1A", borderRadius: 12, margin: "0 auto 10px" }} />
                {/* SMS bubble */}
                <div style={{ background: "#2A2A2A", borderRadius: 16, padding: "14px 16px", margin: "0 8px" }}>
                  <div style={{ fontSize: 10, color: "#6B7280", marginBottom: 6 }}>КТЖ-Учебный Центр</div>
                  <div style={{ fontSize: 12, color: "white", lineHeight: 1.6, marginBottom: 10 }}>
                    {t(
                      `Вас приглашают подписать документ:\n«${doc.title}»\n№ ${doc.docNum}\n\nСсылка для подписания:`,
                      `Сізді құжатқа қол қоюға шақырады:\n«${doc.title}»\n№ ${doc.docNum}\n\nҚол қою сілтемесі:`
                    )}
                  </div>
                  <div style={{
                    background: "#00B5CC", borderRadius: 8, padding: "8px 12px",
                    fontSize: 11, color: "white", fontWeight: 600, textAlign: "center", cursor: "pointer",
                    wordBreak: "break-all",
                  }}>
                    https://lms.ktj.kz/sign/{doc.docNum}
                  </div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginTop: 8, textAlign: "right" }}>
                    {new Date().toLocaleTimeString("ru", { hour: "2-digit", minute: "2-digit" })}
                  </div>
                </div>
              </div>
            </div>
            <button onClick={() => { setSignerIdx(idx); setStep("signer"); }} style={primaryBtn}>
              {t("Открыть ссылку →", "Сілтемені ашу →")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: Signer page (document preview) ──────────────────────────────────
  if (step === "signer") {
    const m = members[signerIdx];
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1A1A1A" }}>{t("Подписание документа", "Құжатқа қол қою")}</div>
              <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>lms.ktj.kz/sign/{doc.docNum}</div>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={body}>
            <Stepper />
            {/* Persona */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "12px 14px", background: "#F0FBFD", borderRadius: 10, marginBottom: 16, border: "1px solid #BAE6F5" }}>
              <div style={{ width: 36, height: 36, borderRadius: "50%", background: "#00B5CC", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: 13, fontWeight: 700, flexShrink: 0 }}>
                {m.name.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{m.name}</div>
                <div style={{ fontSize: 11, color: "#6B7280" }}>{m.role} · {m.phone}</div>
              </div>
            </div>
            {/* Document card */}
            <div style={{ border: "1px solid #E5E7EB", borderRadius: 12, padding: "16px 18px", marginBottom: 20 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 8, background: "#E8F9FC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <FileText size={20} color="#00B5CC"/>
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A1A", marginBottom: 2 }}>{doc.title}</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>№ {doc.docNum} · {doc.date}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {[
                  [t("Тип документа", "Құжат түрі"), t("Протокол комиссии", "Комиссия хаттамасы")],
                  [t("Ваша роль", "Сіздің рөліңіз"), m.role],
                  [t("Подписей требуется", "Қажетті қолдар"), `${members.length}`],
                  [t("Действительна до", "Жарамды"), "14.06.2029"],
                ].map(([label, value], i) => (
                  <div key={i} style={{ background: "#F9FAFB", borderRadius: 8, padding: "8px 12px" }}>
                    <div style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 600, textTransform: "uppercase", marginBottom: 2 }}>{label}</div>
                    <div style={{ fontSize: 12, color: "#1A1A1A", fontWeight: 500 }}>{value}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ fontSize: 11, color: "#6B7280", lineHeight: 1.6, marginBottom: 20, padding: "10px 14px", background: "#FFFBEB", borderRadius: 8, borderLeft: "3px solid #F59E0B" }}>
              {t(
                "Подписывая этот документ, вы подтверждаете достоверность содержащихся в нём сведений. Электронная подпись имеет юридическую силу согласно ЗРК №370-II.",
                "Бұл құжатқа қол қою арқылы сіз онда қамтылған мәліметтердің дұрыстығын растайсыз. ЭЦП ҚР №370-II Заңына сәйкес заңды күшке ие.",
              )}
            </div>
            <button onClick={() => setStep("method")} style={primaryBtn}>
              {t("Подписать →", "Қол қою →")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: Method choice ────────────────────────────────────────────────────
  if (step === "method") {
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{t("Способ подписания", "Қол қою әдісі")}</div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={body}>
            <Stepper />
            <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 20 }}>
              {t("Выберите, как вы хотите подписать документ:", "Құжатқа қалай қол қоятыныңызды таңдаңыз:")}
            </div>
            {[
              {
                id: "egov" as const,
                icon: <Smartphone size={28} color="#00B5CC"/>,
                title: "eGov Mobile",
                subtitle: t("НКА ЭЦП через мобильное приложение", "Мобильді қосымша арқылы НҚА ЭЦП"),
                tag: t("Рекомендуется", "Ұсынылады"),
              },
              {
                id: "nca" as const,
                icon: <Key size={28} color="#6B7280"/>,
                title: t("Файловый ключ (NCA)", "Файлдық кілт (НҚА)"),
                subtitle: t("Загрузить файл .p12 / .pfx + ввести пароль", ".p12 / .pfx файлын жүктеу + парольді енгізу"),
                tag: "",
              },
            ].map(opt => (
              <div
                key={opt.id}
                onClick={() => setMethod(opt.id)}
                style={{
                  display: "flex", alignItems: "center", gap: 16, padding: "16px 18px",
                  borderRadius: 12, border: `2px solid ${method === opt.id ? "#00B5CC" : "#E5E7EB"}`,
                  background: method === opt.id ? "#F0FBFD" : "white",
                  cursor: "pointer", marginBottom: 12, transition: "all 0.15s",
                }}
              >
                <div style={{ width: 52, height: 52, borderRadius: 12, background: method === opt.id ? "#E8F9FC" : "#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {opt.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>{opt.title}</span>
                    {opt.tag && <span style={{ fontSize: 10, fontWeight: 700, color: "#10B981", background: "#ECFDF5", padding: "2px 8px", borderRadius: 20 }}>{opt.tag}</span>}
                  </div>
                  <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{opt.subtitle}</div>
                </div>
                <div style={{ width: 20, height: 20, borderRadius: "50%", border: `2px solid ${method === opt.id ? "#00B5CC" : "#D1D5DB"}`, background: method === opt.id ? "#00B5CC" : "white", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  {method === opt.id && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "white" }}/>}
                </div>
              </div>
            ))}
            <div style={{ height: 16 }}/>
            <button onClick={() => method && setStep(method)} disabled={!method} style={{ ...primaryBtn, opacity: method ? 1 : 0.4 }}>
              {t("Продолжить →", "Жалғастыру →")}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: eGov ─────────────────────────────────────────────────────────────
  if (step === "egov") {
    const confirmed = egovProgress >= 100;
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>eGov Mobile</div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={{ ...body, textAlign: "center" }}>
            <Stepper />
            {!confirmed ? (
              <>
                <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 24 }}>
                  {t("Откройте eGov Mobile и отсканируйте QR-код для подписания документа", "eGov Mobile қосымшасын ашып, QR-кодты сканерлеңіз")}
                </div>
                {/* QR placeholder */}
                <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
                  <div style={{ padding: 16, background: "white", border: "2px solid #E5E7EB", borderRadius: 16, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
                    <svg width="160" height="160" viewBox="0 0 160 160" fill="none">
                      <rect width="160" height="160" fill="white"/>
                      {/* Corner squares */}
                      <rect x="10" y="10" width="50" height="50" rx="4" fill="none" stroke="#1A1A1A" strokeWidth="6"/>
                      <rect x="20" y="20" width="30" height="30" rx="2" fill="#1A1A1A"/>
                      <rect x="100" y="10" width="50" height="50" rx="4" fill="none" stroke="#1A1A1A" strokeWidth="6"/>
                      <rect x="110" y="20" width="30" height="30" rx="2" fill="#1A1A1A"/>
                      <rect x="10" y="100" width="50" height="50" rx="4" fill="none" stroke="#1A1A1A" strokeWidth="6"/>
                      <rect x="20" y="110" width="30" height="30" rx="2" fill="#1A1A1A"/>
                      {/* Data pattern */}
                      {[70,80,90,75,85,95,72,82,92].map((x, i) => (
                        <rect key={i} x={x} y={40 + (i % 3) * 12} width="8" height="8" fill="#1A1A1A" opacity="0.7"/>
                      ))}
                      {[10,25,40,55,70,85,100,115,130].map((x, i) => (
                        <rect key={i} x={x} y={75 + (i % 4) * 10} width="6" height="6" fill="#1A1A1A" opacity="0.6"/>
                      ))}
                      {[15,30,45,60,100,115,130].map((x, i) => (
                        <rect key={i} x={x} y={125 + (i % 2) * 8} width="8" height="8" fill="#1A1A1A" opacity="0.5"/>
                      ))}
                      {/* Center logo */}
                      <rect x="65" y="65" width="30" height="30" rx="6" fill="#00B5CC"/>
                      <text x="80" y="84" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold">e</text>
                    </svg>
                  </div>
                  <div style={{ marginTop: 12, fontSize: 11, color: "#9CA3AF" }}>
                    {t("Действителен 2 минуты", "2 минут бойы жарамды")}
                  </div>
                </div>
                {/* Progress */}
                <div style={{ background: "#F3F4F6", borderRadius: 8, padding: "12px 16px", marginBottom: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "#6B7280", marginBottom: 8 }}>
                    <span>{t("Ожидание подтверждения...", "Растау күтілуде...")}</span>
                    <span style={{ color: "#00B5CC", fontWeight: 600 }}>{egovProgress}%</span>
                  </div>
                  <div style={{ height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${egovProgress}%`, background: "linear-gradient(90deg, #00B5CC, #10B981)", borderRadius: 3, transition: "width 0.1s" }}/>
                  </div>
                </div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>
                  {t("Подтверждение придёт автоматически после сканирования", "Сканерлеуден кейін растау автоматты түрде келеді")}
                </div>
              </>
            ) : (
              <>
                <div style={{ width: 72, height: 72, borderRadius: "50%", background: "#ECFDF5", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                  <CheckCircle size={40} color="#10B981"/>
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#10B981", marginBottom: 8 }}>{t("Подписано!", "Қол қойылды!")}</div>
                <div style={{ fontSize: 13, color: "#6B7280" }}>{t("Подпись eGov Mobile подтверждена", "eGov Mobile қолтаңбасы расталды")}</div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // ── Step: NCA file ─────────────────────────────────────────────────────────
  if (step === "nca") {
    return (
      <div style={overlayStyle}>
        <div style={cardStyle}>
          <div style={hdr}>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>{t("Файловый ключ НКА", "НҚА файлдық кілті")}</div>
            <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
          </div>
          <div style={body}>
            <Stepper />
            {/* File upload */}
            <div
              onClick={() => setNcaFile("GOSTKNCA_12345.p12")}
              style={{
                border: `2px dashed ${ncaFile ? "#10B981" : "#E5E7EB"}`,
                borderRadius: 12, padding: "28px 20px", textAlign: "center",
                cursor: "pointer", marginBottom: 16, background: ncaFile ? "#ECFDF5" : "#F9FAFB",
                transition: "all 0.15s",
              }}
            >
              {ncaFile ? (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <CheckCircle size={24} color="#10B981"/>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#10B981" }}>{ncaFile}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{t("Файл выбран", "Файл таңдалды")}</div>
                  </div>
                </div>
              ) : (
                <>
                  <Upload size={32} color="#9CA3AF" style={{ marginBottom: 8 }}/>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>
                    {t("Выберите файл ключа", "Кілт файлын таңдаңыз")}
                  </div>
                  <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 4 }}>.p12 / .pfx — GOST ключ НКА РК</div>
                </>
              )}
            </div>
            {/* Password */}
            <div style={{ marginBottom: 6, fontSize: 12, fontWeight: 600, color: "#374151" }}>
              {t("Пароль к ключу", "Кілт парол")}
            </div>
            <input
              type="password"
              value={ncaPassword}
              onChange={e => { setNcaPassword(e.target.value); setNcaError(false); }}
              placeholder={t("Введите пароль...", "Парольді енгізіңіз...")}
              style={{
                padding: "10px 14px", border: `1px solid ${ncaError ? "#EF4444" : "#E5E7EB"}`,
                borderRadius: 8, fontSize: 13, width: "100%", boxSizing: "border-box",
                outline: "none", marginBottom: 4,
              }}
            />
            {ncaError && (
              <div style={{ fontSize: 11, color: "#EF4444", marginBottom: 12 }}>{t("Неверный пароль. Попробуйте ещё раз.", "Қате пароль. Қайтадан көріңіз.")}</div>
            )}
            {!ncaError && <div style={{ height: 16 }}/>}
            <button
              onClick={() => {
                if (!ncaFile) return;
                if (ncaPassword.length < 4) { setNcaError(true); return; }
                handleSignSuccess();
              }}
              disabled={!ncaFile}
              style={{ ...primaryBtn, opacity: ncaFile ? 1 : 0.4 }}
            >
              <ShieldCheck size={16} style={{ marginRight: 6, verticalAlign: "middle" }}/>
              {t("Подписать документ", "Құжатқа қол қою")}
            </button>
            <div style={{ marginTop: 12, fontSize: 11, color: "#9CA3AF", textAlign: "center", lineHeight: 1.6 }}>
              {t("Ключ не передаётся на сервер. Подписание происходит локально в браузере.", "Кілт серверге берілмейді. Қол қою браузерде жергілікті түрде жүзеге асырылады.")}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── Step: Done ─────────────────────────────────────────────────────────────
  const allDone = signersSigned.every(Boolean);
  return (
    <div style={overlayStyle}>
      <div style={cardStyle}>
        <div style={hdr}>
          <div style={{ fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>
            {allDone ? t("Протокол подписан", "Хаттамаға қол қойылды") : t("Подпись получена", "Қолтаңба алынды")}
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280" }}><X size={20}/></button>
        </div>
        <div style={{ ...body, textAlign: "center" }}>
          <Stepper />
          <div style={{ width: 80, height: 80, borderRadius: "50%", background: allDone ? "#ECFDF5" : "#FFF7ED", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
            {allDone
              ? <ShieldCheck size={44} color="#10B981"/>
              : <CheckCircle size={44} color="#F59E0B"/>
            }
          </div>
          {allDone ? (
            <>
              <div style={{ fontSize: 18, fontWeight: 700, color: "#10B981", marginBottom: 8 }}>{t("Все подписи получены!", "Барлық қолдар алынды!")}</div>
              <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 24, lineHeight: 1.6 }}>
                {t("Протокол полностью подписан. Статус изменён на «Подписан». На документе появился штамп ЭЦП.", "Хаттамаға толық қол қойылды. Мәртебе «Қол қойылды» деп өзгертілді. Құжатта ЭЦП мөрі пайда болды.")}
              </div>
              {/* ЭЦП штамп */}
              <div style={{ border: "2px solid #10B981", borderRadius: 12, padding: "16px 20px", background: "#F0FDF4", marginBottom: 24, textAlign: "left" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <ShieldCheck size={18} color="#10B981"/>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#10B981" }}>{t("Штамп ЭЦП", "ЭЦП мөрі")}</span>
                </div>
                {members.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0", borderBottom: i < members.length - 1 ? "1px solid #D1FAE5" : "none" }}>
                    <CheckCircle size={14} color="#10B981"/>
                    <div>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#1A1A1A" }}>{m.name}</span>
                      <span style={{ fontSize: 11, color: "#6B7280", marginLeft: 6 }}>· {m.role}</span>
                    </div>
                    <span style={{ marginLeft: "auto", fontSize: 10, color: "#6B7280" }}>{doc.date}</span>
                  </div>
                ))}
                <div style={{ marginTop: 10, fontSize: 10, color: "#6B7280", lineHeight: 1.5 }}>
                  {t("Согласно п. 1 ст. 7 ЗРК №370-II «Об ЭД и ЭЦП»", "ЭҚ және ЭЦП туралы ҚР №370-II Заңының 7-бабы 1-тармағы")}
                </div>
              </div>
            </>
          ) : (
            <>
              <div style={{ fontSize: 17, fontWeight: 700, color: "#F59E0B", marginBottom: 8 }}>
                {t(`Подписано: ${signersSigned.filter(Boolean).length} из ${members.length}`, `Қол қойды: ${signersSigned.filter(Boolean).length} / ${members.length}`)}
              </div>
              <div style={{ fontSize: 13, color: "#6B7280", marginBottom: 24 }}>
                {t("Ожидаем подписи остальных членов комиссии.", "Комиссияның басқа мүшелерінің қолтаңбасын күтеміз.")}
              </div>
            </>
          )}
          <div style={{ display: "flex", gap: 10 }}>
            {!allDone && unsigned.length > 0 && (
              <button onClick={() => { setStep("sms"); }} style={{ ...primaryBtn, flex: 1 }}>
                {t("Следующий подписант →", "Келесі қол қоюшы →")}
              </button>
            )}
            <button onClick={onClose} style={{ ...secBtn, flex: 1 }}>
              {t("Закрыть", "Жабу")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═════════════════════════════════════════════════════════════════════════════
export default function DocumentsPage() {
  const { lang } = useStore();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;

  const [tab, setTab]       = useState<TabId>("directions");
  const [detail, setDetail] = useState<any>(null);
  const [printDoc, setPrintDoc] = useState<any>(null);
  const [printCert, setPrintCert] = useState<any>(null);

  // lists (mutable)
  const [directions,  setDirections]  = useState(INIT_DIRECTIONS);
  const [applications, setApplications] = useState(INIT_APPLICATIONS);
  const [commission,  setCommission]  = useState(INIT_COMMISSION);
  const [schedules,   setSchedules]   = useState(INIT_SCHEDULES);
  const [incidents,   setIncidents]   = useState(INIT_INCIDENTS);

  // modals
  const [showDirModal,  setShowDirModal]  = useState(false);
  const [showAppModal,  setShowAppModal]  = useState(false);
  const [showComModal,  setShowComModal]  = useState(false);
  const [showSchModal,  setShowSchModal]  = useState(false);
  const [showIncModal,  setShowIncModal]  = useState(false);

  // ESign modal
  const [esignModal,   setEsignModal]   = useState(false);
  const [esignDoc,     setEsignDoc]     = useState<typeof INIT_COMMISSION[0] | null>(null);
  const [esignMembers, setEsignMembers] = useState<CommissionMember[]>([]);

  // ── Form states ────────────────────────────────────────────────────────────
  const emptyDir  = { fio: "", position: "", company: COMPANIES[0], branch: BRANCHES[0], course: COURSES[0], startDate: "", endDate: "" };
  const emptyApp  = { company: COMPANIES[0], contactFio: "", contactPhone: "", course: COURSES[0], count: "1" };
  const emptyCom  = { branch: BRANCHES[0], date: "", memberCount: "3" };
  const emptySch  = { course: COURSES[0], branch: BRANCHES[0], instructor: INSTRUCTORS[0], startDate: "", endDate: "", capacity: "15" };
  const emptyInc  = { title: "", company: COMPANIES[0], date: "", category: "Лёгкий" };

  const [dirForm,  setDirForm]  = useState(emptyDir);
  const [appForm,  setAppForm]  = useState(emptyApp);
  const [comForm,  setComForm]  = useState(emptyCom);
  const [schForm,  setSchForm]  = useState(emptySch);
  const [incForm,  setIncForm]  = useState(emptyInc);

  // ── Counters for doc nums ──────────────────────────────────────────────────
  const [dirCount,  setDirCount]  = useState(directions.length  + 1);
  const [appCount,  setAppCount]  = useState(applications.length + 1);
  const [comCount,  setComCount]  = useState(commission.length   + 1);
  const [schCount,  setSchCount]  = useState(schedules.length    + 1);
  const [incCount,  setIncCount]  = useState(incidents.length    + 1);

  // ── Submit handlers ────────────────────────────────────────────────────────
  const submitDir = () => {
    const n = dirCount;
    setDirections(prev => [...prev, {
      id: Date.now(), fio: dirForm.fio || "Не указано", position: dirForm.position || "—",
      company: dirForm.company, branch: dirForm.branch, course: dirForm.course,
      startDate: dirForm.startDate || "—", endDate: dirForm.endDate || "—",
      docNum: `НО-2026-${100 + n}`, status: "draft",
    }]);
    setDirCount(n + 1); setDirForm(emptyDir); setShowDirModal(false);
  };

  const submitApp = () => {
    const n = appCount;
    setApplications(prev => [...prev, {
      id: Date.now(), company: appForm.company,
      contactFio: appForm.contactFio || "Не указано", contactPhone: appForm.contactPhone || "—",
      course: appForm.course, count: parseInt(appForm.count) || 1,
      submittedDate: new Date().toLocaleDateString("ru-RU"),
      docNum: `ЗАЯ-2026-${200 + n}`, status: "new",
    }]);
    setAppCount(n + 1); setAppForm(emptyApp); setShowAppModal(false);
  };

  const submitCom = () => {
    const n = comCount;
    const num = commission.length + 1;
    setCommission(prev => [...prev, {
      id: Date.now(),
      title: `Протокол экзаменационной комиссии №${num}`,
      date: comForm.date || new Date().toLocaleDateString("ru-RU"),
      branch: comForm.branch,
      docNum: `КОМ-2026-0${String(num).padStart(2,"0")}`,
      members: parseInt(comForm.memberCount) || 3,
      signed: 0, status: "draft",
    }]);
    setComCount(n + 1); setComForm(emptyCom); setShowComModal(false);
  };

  const submitSch = () => {
    setSchedules(prev => [...prev, {
      id: Date.now(), course: schForm.course, branch: schForm.branch,
      startDate: schForm.startDate || "—", endDate: schForm.endDate || "—",
      instructor: schForm.instructor, enrolled: 0,
      capacity: parseInt(schForm.capacity) || 15, status: "upcoming",
    }]);
    setSchCount(c => c + 1); setSchForm(emptySch); setShowSchModal(false);
  };

  const submitInc = () => {
    const n = incCount;
    setIncidents(prev => [...prev, {
      id: Date.now(),
      title: incForm.title || `Акт о несчастном случае на производстве №${n}`,
      company: incForm.company, date: incForm.date || new Date().toLocaleDateString("ru-RU"),
      category: incForm.category, status: "open",
      docNum: `АКТ-2026-0${String(n).padStart(2,"0")}`,
    }]);
    setIncCount(n + 1); setIncForm(emptyInc); setShowIncModal(false);
  };

  // ── Styles ─────────────────────────────────────────────────────────────────
  const btn: React.CSSProperties = { display: "flex", alignItems: "center", gap: 6, padding: "9px 16px", borderRadius: 8, border: "1px solid #E5E7EB", cursor: "pointer", fontSize: 13, fontWeight: 500, color: "#1A1A1A", background: "white" };
  const primaryBtn: React.CSSProperties = { ...btn, background: "#00B5CC", color: "white", border: "none" };
  const th: React.CSSProperties = { padding: "11px 14px", fontSize: "11px", color: "#6B7280", fontWeight: 700, textAlign: "left", textTransform: "uppercase", letterSpacing: "0.04em" };
  const td: React.CSSProperties = { padding: "12px 14px", fontSize: 13, color: "#1A1A1A" };

  const Table = ({ head, rows }: { head: React.ReactNode; rows: React.ReactNode }) => (
    <div style={{ background: "white", borderRadius: 12, boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead><tr style={{ background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" }}>{head}</tr></thead>
        <tbody>{rows}</tbody>
      </table>
    </div>
  );

  const Tr = ({ onClick, children }: { onClick?: () => void; children: React.ReactNode }) => (
    <tr onClick={onClick}
      style={{ borderBottom: "1px solid #F3F4F6", cursor: onClick ? "pointer" : "default" }}
      onMouseEnter={e => onClick && ((e.currentTarget as HTMLElement).style.background = "#F8FFFE")}
      onMouseLeave={e => ((e.currentTarget as HTMLElement).style.background = "white")}
    >{children}</tr>
  );



  // ── Tab content ────────────────────────────────────────────────────────────
  const renderContent = () => {

    // ── DIRECTIONS ─────────────────────────────────────────────────────────
    if (tab === "directions") {
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={`${t("Направление на обучение", "Оқуға жолдама")} №${d.docNum}`} onClose={() => setDetail(null)} lang={lang}
            actions={<>
              <button style={btn}><Download size={14}/>{t("Скачать PDF", "PDF жүктеу")}</button>
              {d.status !== "signed" && <button style={primaryBtn} onClick={() => { setEsignDoc(d as any); setEsignMembers([]); setEsignModal(true); }}><MessageSquare size={14}/>{t("Отправить на подпись", "Қол қоюға жіберу")}</button>}
            </>}
          >
            <DetailGrid>
              <DetailSection label={t("Номер документа","Құжат нөмірі")} value={d.docNum}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
              <DetailSection label={t("Дата начала","Басталу күні")} value={d.startDate}/>
              <DetailSection label={t("ФИО сотрудника","Қызметкердің ТАӘ")} value={d.fio}/>
              <DetailSection label={t("Должность","Лауазым")} value={d.position}/>
              <DetailSection label={t("Предприятие","Кәсіпорын")} value={d.company}/>
              <DetailSection label={t("Учебный центр","Оқу орталығы")} value={d.branch}/>
              <DetailSection label={t("Дата окончания","Аяқталу күні")} value={d.endDate}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: "#F0FBFD", borderRadius: 8, borderLeft: "3px solid #00B5CC" }}>
              <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, marginBottom: 4 }}>{t("Курс обучения","Оқу курсы")}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{d.course}</div>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
            <button style={primaryBtn} onClick={() => setShowDirModal(true)}>{t("Создать направление","Жолдама жасау")}</button>
            <button style={btn}><Download size={14}/>{t("Скачать все PDF","Барлығын PDF жүктеу")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("№ документа","Құжат №")}</th>
              <th style={th}>{t("ФИО","ТАӘ")}</th>
              <th style={th}>{t("Предприятие","Кәсіпорын")}</th>
              <th style={th}>{t("Курс","Курс")}</th>
              <th style={th}>{t("Учебный центр","Оқу орталығы")}</th>
              <th style={th}>{t("Дата начала","Басталу күні")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={directions.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, fontWeight: 600, color: "#00B5CC" }}>{d.docNum}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.fio}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.company}</td>
                <td style={{ ...td, color: "#6B7280", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.course}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.branch}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.startDate}</td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}><ChevronRight size={16} color="#D1D5DB"/></td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── APPLICATIONS ───────────────────────────────────────────────────────
    if (tab === "applications") {
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={`${t("Заявка на обучение","Оқуға өтінім")} №${d.docNum}`} onClose={() => setDetail(null)} lang={lang}
            actions={<>
              <button style={btn}><Download size={14}/>{t("Скачать PDF","PDF жүктеу")}</button>
              {d.status === "new" && <button style={primaryBtn}>{t("Принять в работу","Қабылдау")}</button>}
            </>}
          >
            <DetailGrid>
              <DetailSection label={t("Номер документа","Құжат нөмірі")} value={d.docNum}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
              <DetailSection label={t("Дата подачи","Берілген күні")} value={d.submittedDate}/>
              <DetailSection label={t("Предприятие","Кәсіпорын")} value={d.company}/>
              <DetailSection label={t("Контактное лицо","Байланыс тұлғасы")} value={d.contactFio}/>
              <DetailSection label={t("Телефон","Телефон")} value={d.contactPhone}/>
              <DetailSection label={t("Кол-во обучающихся","Оқушылар саны")} value={`${d.count} чел.`}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: "#F0FBFD", borderRadius: 8, borderLeft: "3px solid #00B5CC" }}>
              <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, marginBottom: 4 }}>{t("Запрашиваемый курс","Сұралатын курс")}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{d.course}</div>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={primaryBtn} onClick={() => setShowAppModal(true)}>{t("Создать заявку","Өтінім жасау")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("№ документа","Құжат №")}</th>
              <th style={th}>{t("Предприятие","Кәсіпорын")}</th>
              <th style={th}>{t("Контактное лицо","Байланыс тұлғасы")}</th>
              <th style={th}>{t("Курс","Курс")}</th>
              <th style={th}>{t("Кол-во","Саны")}</th>
              <th style={th}>{t("Дата подачи","Берілген күні")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={applications.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, fontWeight: 600, color: "#00B5CC" }}>{d.docNum}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.company}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.contactFio}</td>
                <td style={{ ...td, color: "#6B7280", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.course}</td>
                <td style={{ ...td, fontWeight: 600 }}>{d.count}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.submittedDate}</td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}><ChevronRight size={16} color="#D1D5DB"/></td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── PROTOCOLS ─────────────────────────────────────────────────────────
    if (tab === "protocols") {
      // ── Официальный бланк протокола (по макету Figma) ──
      if (printDoc) {
        const d = printDoc;
        const allMembers = [
          { name: "Маратов Азамат Кенжебекович",   role: "Председатель", roleKz: "Төраға",        signed: true  },
          { name: "Сейткали Бауыржан Данярович",    role: "Член комиссии", roleKz: "Комиссия мүшесі", signed: d.signed>=2 },
          { name: "Петрова Елена Владимировна",     role: "Член комиссии", roleKz: "Комиссия мүшесі", signed: d.signed>=3 },
          { name: "Ахмет Нурлан Сейткалиевич",     role: "Секретарь",    roleKz: "Хатшы",          signed: d.signed>=4 },
          { name: "Джаксыбекова Айнур Нурлановна", role: "Член комиссии", roleKz: "Комиссия мүшесі", signed: d.signed>=5 },
        ].slice(0, d.members);
        const chairman = allMembers[0];
        const otherMembers = allMembers.slice(1);
        const STUDENTS = [
          { fio: "Шамаев Кайрат Калкаманович",   org: "АО «КТЖ — Грузовые перевозки»",   position: "Составитель поездов",   result: "Прошел проверку знаний" },
          { fio: "Иванова Марина Сергеевна",      org: "АО «КТЖ — Пассажирские перевозки»", position: "Проводник",           result: "Прошел проверку знаний" },
          { fio: "Алимов Бауыржан Нурланович",    org: "АО «КТЖ — Экспресс»",             position: "Машинист",              result: "Прошел проверку знаний" },
        ].slice(0, Math.min(3, d.members));

        // fake QR placeholder SVG
        const QR = () => (
          <svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="72" height="72" fill="#f3f4f6"/>
            {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
              const v = (r*7+c*3+r+c)%3===0;
              return v ? <rect key={`${r}-${c}`} x={4+c*9} y={4+r*9} width="8" height="8" fill="#1A1A1A"/> : null;
            }))}
            <rect x="4" y="4" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
            <rect x="42" y="4" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
            <rect x="4" y="42" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
          </svg>
        );

        return (
          <div style={{ background: "#F5F7FA", minHeight: "100%", padding: "24px" }}>
            {/* Toolbar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <button
                onClick={() => setPrintDoc(null)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#374151" }}
              >
                ← {t("Назад", "Артқа")}
              </button>
              <button
                onClick={() => window.print()}
                style={{ padding: "10px 28px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}
              >
                {t("РАСПЕЧАТАТЬ", "БАСЫП ШЫҒАРУ")}
              </button>
            </div>

            {/* Бланк */}
            <div style={{ background: "white", borderRadius: 12, padding: "48px 56px", maxWidth: 900, margin: "0 auto", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A" }}>
              {/* Шапка */}
              <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 28, textTransform: "uppercase" }}>
                КТЖ — КОРПОРАТИВНЫЙ УЧЕБНЫЙ ЦЕНТР
              </div>

              {/* Заголовок */}
              <div style={{ textAlign: "center", marginBottom: 24 }}>
                <div style={{ fontSize: 14, fontWeight: 700, textTransform: "uppercase", lineHeight: 1.5 }}>
                  ПРОТОКОЛ ЗАСЕДАНИЯ ЭКЗАМЕНАЦИОННОЙ КОМИССИИ ПО ПРОВЕРКЕ<br/>
                  ЗНАНИЙ ПО БЕЗОПАСНОСТИ И ОХРАНЕ ТРУДА РАБОТНИКОВ
                </div>
              </div>

              {/* № и дата */}
              <div style={{ display: "flex", gap: 32, marginBottom: 28, fontSize: 13 }}>
                <div><strong>№ {d.docNum}</strong></div>
                <div>{d.date}</div>
              </div>

              {/* Состав комиссии */}
              <div style={{ marginBottom: 20, fontSize: 13 }}>
                <div style={{ fontWeight: 700, textTransform: "uppercase", marginBottom: 10 }}>КОМИССИЯ В СОСТАВЕ:</div>
                <div style={{ display: "flex", gap: 32, marginBottom: 6 }}>
                  <div style={{ width: 160, fontWeight: 700 }}>{t("ПРЕДСЕДАТЕЛЬ", "ТӨРАҒА")}</div>
                  <div>Директор / {chairman.name}</div>
                </div>
                {otherMembers.map((m, i) => (
                  <div key={i} style={{ display: "flex", gap: 32, marginBottom: 6 }}>
                    <div style={{ width: 160, fontWeight: 700 }}>{t("ЧЛЕН КОМИССИИ", "КОМИССИЯ МҮШЕСІ")}</div>
                    <div>Лектор / {m.name}</div>
                  </div>
                ))}
              </div>

              {/* Основание */}
              <div style={{ fontSize: 13, marginBottom: 16, lineHeight: 1.7 }}>
                На основании приказа от "20" апреля 2026 года, № 395<br/>
                приняла экзамен и установила:
              </div>

              {/* Вид проверки */}
              <div style={{ fontSize: 13, marginBottom: 20 }}>
                <strong>Вид проверки знаний:</strong> периодический
              </div>

              {/* Таблица */}
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 28 }}>
                <thead>
                  <tr style={{ background: "#F9FAFB" }}>
                    {["Фамилия, имя, отчество", "Наименование организации", "Должность", "Отметка о проверке знаний", "Примечание"].map(h => (
                      <th key={h} style={{ border: "1px solid #D1D5DB", padding: "10px 12px", fontWeight: 600, textAlign: "left", fontSize: 12 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {STUDENTS.map((s, i) => (
                    <tr key={i}>
                      <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{s.fio}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{s.org}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{s.position}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{s.result}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}></td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Подписи */}
              <div style={{ fontSize: 13, marginBottom: 6 }}>
                <div style={{ display: "flex", gap: 32, marginBottom: 8 }}>
                  <div style={{ width: 160, fontWeight: 700 }}>{t("ПРЕДСЕДАТЕЛЬ", "ТӨРАҒА")}</div>
                  <div>{chairman.name}</div>
                </div>
                {otherMembers.map((m, i) => (
                  <div key={i} style={{ display: "flex", gap: 32, marginBottom: 8 }}>
                    <div style={{ width: 160, fontWeight: 700 }}>{t("ЧЛЕН КОМИССИИ", "КОМИССИЯ МҮШЕСІ")}</div>
                    <div>{m.name}</div>
                  </div>
                ))}
              </div>

              {/* Дата */}
              <div style={{ fontSize: 13, marginBottom: 24 }}>{d.date}</div>

              {/* QR-коды */}
              <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
                {allMembers.filter(m => m.signed).map((m, i) => (
                  <div key={i} style={{ textAlign: "center" }}>
                    <QR />
                    <div style={{ fontSize: 9, color: "#6B7280", marginTop: 4, maxWidth: 72, wordBreak: "break-all" }}>{m.name.split(" ")[0]}</div>
                  </div>
                ))}
              </div>

              {/* Юридическая оговорка */}
              <div style={{ fontSize: 10, color: "#9CA3AF", lineHeight: 1.6, borderTop: "1px solid #E5E7EB", paddingTop: 14 }}>
                Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
              </div>
            </div>
          </div>
        );
      }

      // ── Детальный просмотр (карточка) ──
      if (detail) {
        const d = detail;
        const membersList = [
          { name: "Маратов Азамат Кенжебекович",      role: t("Председатель комиссии","Комиссия төрағасы"), signed: true,        phone: "+7 701 100 10 01" },
          { name: "Сейткали Бауыржан Данярович",       role: t("Член комиссии","Комиссия мүшесі"),          signed: d.signed>=2, phone: "+7 702 200 20 02" },
          { name: "Петрова Елена Владимировна",        role: t("Член комиссии","Комиссия мүшесі"),          signed: d.signed>=3, phone: "+7 703 300 30 03" },
          { name: "Ахмет Нурлан Сейткалиевич",        role: t("Секретарь","Хатшы"),                        signed: d.signed>=4, phone: "+7 704 400 40 04" },
          { name: "Джаксыбекова Айнур Нурлановна",    role: t("Член комиссии","Комиссия мүшесі"),          signed: d.signed>=5, phone: "+7 705 500 50 05" },
        ].slice(0, d.members);
        return (
          <DocPreview title={d.title} onClose={() => setDetail(null)} lang={lang}
            actions={<>
              <button style={btn} onClick={() => { setDetail(null); setPrintDoc(d); }}><FileText size={14}/>{t("Открыть бланк","Бланкті ашу")}</button>
              <button style={btn}><Download size={14}/>{t("Скачать PDF","PDF жүктеу")}</button>
              {d.status === "signing" && <button style={primaryBtn} onClick={() => { setEsignDoc(d); setEsignMembers(membersList); setEsignModal(true); }}><MessageSquare size={14}/>{t("Электронное подписание","Электрондық қол қою")}</button>}
            </>}
          >
            <DetailGrid>
              <DetailSection label={t("Номер протокола","Хаттама нөмірі")} value={d.docNum}/>
              <DetailSection label={t("Дата заседания","Мәжіліс күні")} value={d.date}/>
              <DetailSection label={t("Учебный центр / филиал","Оқу орталығы / филиал")} value={d.branch}/>
              <DetailSection label={t("Членов комиссии","Комиссия мүшелері")} value={`${d.members} чел.`}/>
              <DetailSection label={t("Подписали","Қол қойды")} value={`${d.signed} из ${d.members}`}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
            </DetailGrid>
            <div style={{ marginTop: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A1A", marginBottom: 12 }}>{t("Состав комиссии","Комиссия құрамы")}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {membersList.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "#F9FAFB", borderRadius: 8, border: "1px solid #E5E7EB" }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: m.signed ? "#ECFDF5" : "#F9FAFB", border: `2px solid ${m.signed ? "#10B981" : "#E5E7EB"}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      {m.signed ? <CheckCircle size={18} color="#10B981"/> : <Clock size={18} color="#D1D5DB"/>}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{m.name}</div>
                      <div style={{ fontSize: 11, color: "#6B7280" }}>{m.role} · {m.phone}</div>
                    </div>
                    {!m.signed && d.status === "signing" && (
                      <button onClick={() => { setEsignDoc(d); setEsignMembers(membersList); setEsignModal(true); }} style={{ padding: "6px 12px", background: "#E8F9FC", color: "#00B5CC", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>{t("Подписать","Қол қою")}</button>
                    )}
                    {m.signed && <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981" }}>{t("Подписан","Қол қойылды")}</span>}
                  </div>
                ))}
              </div>
            </div>
          </DocPreview>
        );
      }

      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={primaryBtn} onClick={() => setShowComModal(true)}>{t("Создать протокол","Хаттама жасау")}</button>
            <button style={btn}><MessageSquare size={14}/>{t("Отправить на подпись","Қол қоюға жіберу")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("№ протокола","Хаттама №")}</th>
              <th style={th}>{t("Название","Атауы")}</th>
              <th style={th}>{t("Учебный центр","Оқу орталығы")}</th>
              <th style={th}>{t("Дата","Күні")}</th>
              <th style={th}>{t("Подписи","Қолтаңбалар")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={commission.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, fontWeight: 600, color: "#00B5CC" }}>{d.docNum}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.title}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.branch}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.date}</td>
                <td style={td}><span style={{ fontSize: 13, fontWeight: 600, color: d.signed===d.members ? "#10B981" : "#F59E0B" }}>{d.signed}/{d.members}</span></td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={e => { e.stopPropagation(); setPrintDoc(d); }}
                      title={t("Открыть бланк протокола","Хаттама бланкін ашу")}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, color: "#00B5CC", display: "flex", alignItems: "center" }}
                    >
                      <FileText size={17}/>
                    </button>
                    <ChevronRight size={16} color="#D1D5DB"/>
                  </div>
                </td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── CERTS ──────────────────────────────────────────────────────────────
    if (tab === "certs") {
      // ── Официальный бланк удостоверения (по макету Figma) ──────────────
      if (printCert) {
        const d = printCert;
        // Привязываем удостоверение к протоколу комиссии (первый подписанный)
        const relatedProtocol = INIT_COMMISSION.find(p => p.status === "signed") ?? INIT_COMMISSION[1];
        const allMembers = [
          { name: "Маратов Азамат Кенжебекович",    role: "Председатель",  signed: true },
          { name: "Сейткали Бауыржан Данярович",    role: "Член комиссии", signed: true },
          { name: "Петрова Елена Владимировна",     role: "Член комиссии", signed: true },
          { name: "Ахмет Нурлан Сейткалиевич",     role: "Секретарь",     signed: true },
        ].slice(0, relatedProtocol.members);
        const chairman = allMembers[0];
        const otherMembers = allMembers.slice(1);

        const QR = () => (
          <svg width="64" height="64" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="72" height="72" fill="#f3f4f6"/>
            {[0,1,2,3,4,5,6].map(r => [0,1,2,3,4,5,6].map(c => {
              const v = (r*7+c*3+r+c)%3===0;
              return v ? <rect key={`${r}-${c}`} x={4+c*9} y={4+r*9} width="8" height="8" fill="#1A1A1A"/> : null;
            }))}
            <rect x="4" y="4" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
            <rect x="42" y="4" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
            <rect x="4" y="42" width="26" height="26" fill="none" stroke="#1A1A1A" strokeWidth="3"/>
          </svg>
        );

        return (
          <div style={{ background: "#F5F7FA", minHeight: "100%", padding: "24px" }}>
            {/* Toolbar */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
              <button
                onClick={() => setPrintCert(null)}
                style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#374151" }}
              >
                ← {t("Назад", "Артқа")}
              </button>
              <button
                onClick={() => window.print()}
                style={{ padding: "10px 28px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}
              >
                {t("РАСПЕЧАТАТЬ", "БАСЫП ШЫҒАРУ")}
              </button>
            </div>

            {/* Двухколоночный бланк */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 1200, margin: "0 auto" }}>

              {/* ── ЛЕВАЯ ЧАСТЬ: Удостоверение ─────────────────────────── */}
              <div style={{ background: "white", borderRadius: 12, padding: "32px 28px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A", position: "relative" }}>
                {/* Шапка */}
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", textAlign: "center", marginBottom: 4, letterSpacing: "0.04em" }}>
                  АО «НК «КТЖ» — КОРПОРАТИВНЫЙ УЧЕБНЫЙ ЦЕНТР
                </div>
                <div style={{ borderTop: "2px solid #1A1A1A", borderBottom: "2px solid #1A1A1A", padding: "6px 0", textAlign: "center", marginBottom: 20 }}>
                  <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>УДОСТОВЕРЕНИЕ</div>
                  <div style={{ fontSize: 11, color: "#6B7280" }}>по проверке знаний правил, норм и инструкций по безопасности и охране труда</div>
                </div>

                {/* Фото + данные */}
                <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
                  {/* Фото-заглушка */}
                  <div style={{ width: 80, height: 100, background: "#E5E7EB", borderRadius: 4, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #D1D5DB" }}>
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="#9CA3AF"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#9CA3AF"/></svg>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{d.fio}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 2 }}>Должность</div>
                    <div style={{ fontSize: 12, marginBottom: 6 }}>{d.position}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 2 }}>Место работы</div>
                    <div style={{ fontSize: 12, marginBottom: 6 }}>{d.company}</div>
                    <div style={{ fontSize: 11, color: "#6B7280", marginBottom: 2 }}>Учебное заведение/центр</div>
                    <div style={{ fontSize: 12 }}>ТОО "Promcontrol Education"</div>
                  </div>
                </div>

                {/* Курс */}
                <div style={{ padding: "10px 14px", background: "#F0FBFD", borderRadius: 6, borderLeft: "3px solid #00B5CC", marginBottom: 16 }}>
                  <div style={{ fontSize: 10, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", marginBottom: 3 }}>Сдал(а) экзамен на знание:</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: "#1A1A1A" }}>{d.course}</div>
                </div>

                {/* Реквизиты */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 11, marginBottom: 16 }}>
                  <div>
                    <div style={{ color: "#6B7280", marginBottom: 2 }}>Удостоверение</div>
                    <div style={{ fontWeight: 700 }}>№{d.certNum.replace("УД-КТЖ-2026-","")}</div>
                  </div>
                  <div>
                    <div style={{ color: "#6B7280", marginBottom: 2 }}>Основание</div>
                    <div>Протокол №{relatedProtocol.docNum.replace("КОМ-2026-0","").replace("КОМ-2026-","")}</div>
                    <div style={{ color: "#9CA3AF" }}>от {relatedProtocol.date}</div>
                  </div>
                  <div>
                    <div style={{ color: "#6B7280", marginBottom: 2 }}>Действителен до</div>
                    <div style={{ fontWeight: 700 }}>{d.expiryDate}</div>
                  </div>
                </div>

                {/* Подписи */}
                <div style={{ fontSize: 11, marginBottom: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ color: "#6B7280" }}>Председатель экзаменационной комиссии</span>
                    <span style={{ fontWeight: 600 }}>ФИО</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 2 }}>
                    <span style={{ color: "#00B5CC", fontSize: 10 }}>✓ Подписано ЭЦП</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ color: "#6B7280" }}>Член комиссии</span>
                    <span style={{ fontWeight: 600 }}>ФИО</span>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ color: "#00B5CC", fontSize: 10 }}>✓ Подписано ЭЦП</span>
                  </div>
                </div>

                {/* QR-коды */}
                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <QR /><QR /><QR />
                </div>

                {/* Юридическая оговорка */}
                <div style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.5, borderTop: "1px solid #E5E7EB", paddingTop: 10 }}>
                  Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
                </div>
              </div>

              {/* ── ПРАВАЯ ЧАСТЬ: Протокол ─────────────────────────────── */}
              <div style={{ background: "white", borderRadius: 12, padding: "32px 28px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A" }}>
                {/* Шапка протокола */}
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", marginBottom: 20 }}>
                  ТОО PROMCONTROL EDUCATION
                </div>
                <div style={{ textAlign: "center", marginBottom: 16 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", lineHeight: 1.5 }}>
                    ПРОТОКОЛ ЗАСЕДАНИЯ ЭКЗАМЕНАЦИОННОЙ КОМИССИИ ПО ПРОВЕРКЕ<br/>
                    ЗНАНИЙ ПО БЕЗОПАСНОСТИ И ОХРАНЕ ТРУДА РАБОТНИКОВ
                  </div>
                </div>
                <div style={{ display: "flex", gap: 24, marginBottom: 20, fontSize: 12 }}>
                  <div><strong>№ {relatedProtocol.docNum.replace("КОМ-2026-","")}</strong></div>
                  <div>{relatedProtocol.date}</div>
                </div>

                {/* Состав комиссии */}
                <div style={{ fontSize: 12, marginBottom: 16 }}>
                  <div style={{ fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>КОМИССИЯ В СОСТАВЕ:</div>
                  <div style={{ display: "flex", gap: 24, marginBottom: 4 }}>
                    <div style={{ width: 140, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
                    <div>Директор / {chairman.name}</div>
                  </div>
                  {otherMembers.map((m, i) => (
                    <div key={i} style={{ display: "flex", gap: 24, marginBottom: 4 }}>
                      <div style={{ width: 140, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
                      <div>Лектор / {m.name}</div>
                    </div>
                  ))}
                </div>

                {/* Основание */}
                <div style={{ fontSize: 12, marginBottom: 12, lineHeight: 1.6 }}>
                  На основании приказа от "20" апреля 2026 года, № 395<br/>
                  приняла экзамен и установила:
                </div>
                <div style={{ fontSize: 12, marginBottom: 16 }}>
                  <strong>Вид проверки знаний:</strong> периодический
                </div>

                {/* Таблица */}
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 11, marginBottom: 20 }}>
                  <thead>
                    <tr style={{ background: "#F9FAFB" }}>
                      {["Фамилия, имя, отчество","Наименование организации","Должность","Отметка о проверке знаний","Примечание"].map(h => (
                        <th key={h} style={{ border: "1px solid #D1D5DB", padding: "7px 8px", fontWeight: 600, textAlign: "left", fontSize: 10 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{d.fio}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{d.company}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{d.position}</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>Прошел проверку знаний</td>
                      <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}></td>
                    </tr>
                  </tbody>
                </table>

                {/* Подписи */}
                <div style={{ fontSize: 12, marginBottom: 6 }}>
                  <div style={{ display: "flex", gap: 24, marginBottom: 6 }}>
                    <div style={{ width: 140, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
                    <div>{chairman.name}</div>
                  </div>
                  {otherMembers.map((m, i) => (
                    <div key={i} style={{ display: "flex", gap: 24, marginBottom: 6 }}>
                      <div style={{ width: 140, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
                      <div>{m.name}</div>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 12, marginBottom: 20 }}>{relatedProtocol.date}</div>

                {/* QR-коды */}
                <div style={{ display: "flex", gap: 12, marginBottom: 12, flexWrap: "wrap" }}>
                  {allMembers.map((_, i) => <QR key={i}/>)}
                </div>

                {/* Юридическая оговорка */}
                <div style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.5, borderTop: "1px solid #E5E7EB", paddingTop: 10 }}>
                  Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
                </div>
              </div>
            </div>
          </div>
        );
      }

      // ── Детальная карточка удостоверения ─────────────────────────────────
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={`${t("Удостоверение","Куәлік")} №${d.certNum}`} onClose={() => setDetail(null)} lang={lang}
            actions={<>
              <button style={btn} onClick={() => { setDetail(null); setPrintCert(d); }}><FileText size={14}/>{t("Открыть бланк","Бланкті ашу")}</button>
              <button style={btn}><Download size={14}/>{t("Скачать PDF","PDF жүктеу")}</button>
            </>}
          >
            <DetailGrid>
              <DetailSection label={t("Номер удостоверения","Куәлік нөмірі")} value={d.certNum}/>
              <DetailSection label={t("Дата выдачи","Берілген күні")} value={d.issueDate}/>
              <DetailSection label={t("Действительно до","Жарамдылық мерзімі")} value={d.expiryDate}/>
              <DetailSection label={t("ФИО","ТАӘ")} value={d.fio}/>
              <DetailSection label={t("Должность","Лауазым")} value={d.position}/>
              <DetailSection label={t("Предприятие","Кәсіпорын")} value={d.company}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: "#F0FBFD", borderRadius: 8, borderLeft: "3px solid #00B5CC" }}>
              <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, marginBottom: 4 }}>{t("Пройденный курс","Аяқталған курс")}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{d.course}</div>
            </div>
            <div style={{ marginTop: 20, padding: 24, background: "linear-gradient(135deg,#F0FBFD 0%,#E8F9FC 100%)", borderRadius: 12, border: "2px solid #00B5CC", textAlign: "center" }}>
              <div style={{ fontSize: 11, color: "#6B7280", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>АО «НК «КТЖ» — Корпоративный учебный центр</div>
              <Award size={40} color="#00B5CC" style={{ marginBottom: 8 }}/>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#1A1A1A", marginBottom: 4 }}>{t("УДОСТОВЕРЕНИЕ","КУӘЛІК")}</div>
              <div style={{ fontSize: 14, color: "#1A1A1A", marginBottom: 4 }}>выдано <strong>{d.fio}</strong></div>
              <div style={{ fontSize: 12, color: "#6B7280" }}>{t("в том, что он(а) прошёл(а) обучение по курсу:","ол мына курс бойынша оқудан өткені туралы:")}</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#00B5CC", marginTop: 8 }}>{d.course}</div>
              <div style={{ fontSize: 11, color: "#9CA3AF", marginTop: 12 }}>{d.certNum} · {t("Действителен до","Жарамдылық мерзімі")}: {d.expiryDate}</div>
            </div>
          </DocPreview>
        );
      }

      // ── Список удостоверений ──────────────────────────────────────────────
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={btn}><Download size={14}/>{t("Скачать все удостоверения","Барлық куәліктерді жүктеу")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("№ удостоверения","Куәлік №")}</th>
              <th style={th}>{t("ФИО","ТАӘ")}</th>
              <th style={th}>{t("Предприятие","Кәсіпорын")}</th>
              <th style={th}>{t("Курс","Курс")}</th>
              <th style={th}>{t("Дата выдачи","Берілген күні")}</th>
              <th style={th}>{t("Действительно до","Жарамдылық мерзімі")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={INIT_CERTS.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, fontWeight: 600, color: "#00B5CC" }}>{d.certNum}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.fio}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.company}</td>
                <td style={{ ...td, color: "#6B7280", maxWidth: 180, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.course}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.issueDate}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.expiryDate}</td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={e => { e.stopPropagation(); setPrintCert(d); }}
                      title={t("Открыть бланк","Бланкті ашу")}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, color: "#00B5CC", display: "flex", alignItems: "center" }}
                    >
                      <FileText size={15}/>
                    </button>
                    <ChevronRight size={16} color="#D1D5DB"/>
                  </div>
                </td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── JOURNAL ────────────────────────────────────────────────────────────
    if (tab === "journal") {
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={`${t("Запись журнала","Журнал жазбасы")} — ${d.fio}`} onClose={() => setDetail(null)} lang={lang}
            actions={<button style={btn}><Download size={14}/>{t("Выгрузить","Жүктеу")}</button>}
          >
            <DetailGrid>
              <DetailSection label={t("ФИО","ТАӘ")} value={d.fio}/>
              <DetailSection label={t("Должность","Лауазым")} value={d.position}/>
              <DetailSection label={t("Предприятие","Кәсіпорын")} value={d.company}/>
              <DetailSection label={t("Учебный центр","Оқу орталығы")} value={d.branch}/>
              <DetailSection label={t("Дата начала","Басталу күні")} value={d.startDate}/>
              <DetailSection label={t("Дата окончания","Аяқталу күні")} value={d.endDate}/>
              <DetailSection label={t("Результат","Нәтиже")} value={d.result==="passed" ? t("Сдал(а)","Өтті") : t("Не сдал(а)","Өтпеді")}/>
              <DetailSection label={t("Номер удостоверения","Куәлік нөмірі")} value={d.certNum}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: "#F0FBFD", borderRadius: 8, borderLeft: "3px solid #00B5CC" }}>
              <div style={{ fontSize: 12, color: "#6B7280", fontWeight: 600, marginBottom: 4 }}>{t("Курс","Курс")}</div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A" }}>{d.course}</div>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={btn}><Download size={14}/>{t("Выгрузить журнал в Excel","Excel-ге жүктеу")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>#</th>
              <th style={th}>{t("ФИО","ТАӘ")}</th>
              <th style={th}>{t("Предприятие","Кәсіпорын")}</th>
              <th style={th}>{t("Курс","Курс")}</th>
              <th style={th}>{t("Учебный центр","Оқу орталығы")}</th>
              <th style={th}>{t("Дата нач.","Басталу")}</th>
              <th style={th}>{t("Дата оконч.","Аяқталу")}</th>
              <th style={th}>{t("Результат","Нәтиже")}</th>
              <th style={th}>{t("Удостоверение","Куәлік")}</th>
              <th style={th}></th>
            </>}
            rows={INIT_JOURNAL.map((d,i) => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, color: "#9CA3AF" }}>{i+1}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.fio}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.company}</td>
                <td style={{ ...td, color: "#6B7280", maxWidth: 160, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.course}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.branch}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.startDate}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.endDate}</td>
                <td style={td}><StatusBadge status={d.result} lang={lang}/></td>
                <td style={{ ...td, fontFamily: "monospace", fontSize: 11, color: "#00B5CC" }}>{d.certNum}</td>
                <td style={td}><ChevronRight size={16} color="#D1D5DB"/></td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── REGULATIONS ────────────────────────────────────────────────────────
    if (tab === "regulations") {
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={d.title} onClose={() => setDetail(null)} lang={lang}
            actions={<button style={btn}><Download size={14}/>{t("Скачать документ","Құжатты жүктеу")}</button>}
          >
            <DetailGrid>
              <DetailSection label={t("Тип документа","Құжат түрі")} value={d.type}/>
              <DetailSection label={t("Номер","Нөмірі")} value={d.num}/>
              <DetailSection label={t("Дата принятия","Қабылдану күні")} value={d.date}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
            </DetailGrid>
            <div style={{ marginTop: 24, padding: 20, background: "#FFFBEB", borderRadius: 8, border: "1px solid #FDE68A" }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: "#92400E", marginBottom: 8 }}>{t("Область применения","Қолдану аясы")}</div>
              <p style={{ margin: 0, fontSize: 13, color: "#78350F", lineHeight: 1.6 }}>
                {t("Данный нормативный документ распространяется на все предприятия, проводящие обучение в области промышленной безопасности в рамках корпоративного учебного центра АО «НК «КТЖ».",
                   "Осы нормативтік құжат АО «НК «КТЖ» корпоративтік оқу орталығы аясында өнеркәсіптік қауіпсіздік саласында оқыту жүргізетін барлық кәсіпорындарға қолданылады.")}
              </p>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ marginBottom: 20, padding: "12px 16px", background: "#FFFBEB", borderRadius: 8, border: "1px solid #FDE68A", fontSize: 13, color: "#92400E" }}>
            {t("Нормативные документы предоставлены для ознакомления. Редактирование недоступно.",
               "Нормативтік құжаттар танысу үшін берілген. Өңдеу мүмкін емес.")}
          </div>
          <Table
            head={<>
              <th style={th}>{t("Тип","Түрі")}</th>
              <th style={th}>{t("Название","Атауы")}</th>
              <th style={th}>{t("Номер","Нөмірі")}</th>
              <th style={th}>{t("Дата","Күні")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={INIT_REGULATIONS.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={td}><span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#EFF6FF", color: "#2563EB" }}>{d.type}</span></td>
                <td style={{ ...td, fontWeight: 500, maxWidth: 320 }}>{d.title}</td>
                <td style={{ ...td, fontFamily: "monospace", fontSize: 11, color: "#6B7280" }}>{d.num}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.date}</td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}><Eye size={15} color="#D1D5DB"/></td>
              </Tr>
            ))}
          />
        </>
      );
    }

    // ── SCHEDULE ───────────────────────────────────────────────────────────
    if (tab === "schedule") {
      if (detail) {
        const d = detail;
        const pct = Math.round((d.enrolled / d.capacity) * 100);
        return (
          <DocPreview title={`${t("Расписание:","Кесте:")} ${d.course}`} onClose={() => setDetail(null)} lang={lang}
            actions={<button style={btn}><Download size={14}/>{t("Скачать PDF","PDF жүктеу")}</button>}
          >
            <DetailGrid>
              <DetailSection label={t("Учебный центр","Оқу орталығы")} value={d.branch}/>
              <DetailSection label={t("Преподаватель","Оқытушы")} value={d.instructor}/>
              <DetailSection label={t("Дата начала","Басталу күні")} value={d.startDate}/>
              <DetailSection label={t("Дата окончания","Аяқталу күні")} value={d.endDate}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: "#F9FAFB", borderRadius: 8 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: "#6B7280" }}>{t("Заполненность группы","Топ толтырылуы")}</span>
                <span style={{ fontSize: 13, fontWeight: 700 }}>{d.enrolled}/{d.capacity}</span>
              </div>
              <div style={{ height: 8, background: "#E5E7EB", borderRadius: 4, overflow: "hidden" }}>
                <div style={{ height: "100%", width: `${pct}%`, background: pct>=100 ? "#EF4444" : "#00B5CC", borderRadius: 4 }}/>
              </div>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={primaryBtn} onClick={() => setShowSchModal(true)}>{t("Добавить занятие","Сабақ қосу")}</button>
            <button style={btn}><Download size={14}/>{t("Экспорт расписания","Кестені экспорттау")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("Курс","Курс")}</th>
              <th style={th}>{t("Учебный центр","Оқу орталығы")}</th>
              <th style={th}>{t("Преподаватель","Оқытушы")}</th>
              <th style={th}>{t("Дата начала","Басталу")}</th>
              <th style={th}>{t("Дата окончания","Аяқталу")}</th>
              <th style={th}>{t("Заполненность","Толтырылуы")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={schedules.map(d => {
              const pct = Math.round((d.enrolled / d.capacity) * 100);
              return (
                <Tr key={d.id} onClick={() => setDetail(d)}>
                  <td style={{ ...td, fontWeight: 500, maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.course}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{d.branch}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{d.instructor}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{d.startDate}</td>
                  <td style={{ ...td, color: "#6B7280" }}>{d.endDate}</td>
                  <td style={td}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 60, height: 6, background: "#E5E7EB", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ height: "100%", width: `${pct}%`, background: pct>=100 ? "#EF4444" : "#00B5CC", borderRadius: 3 }}/>
                      </div>
                      <span style={{ fontSize: 12, color: "#6B7280" }}>{d.enrolled}/{d.capacity}</span>
                    </div>
                  </td>
                  <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                  <td style={td}><ChevronRight size={16} color="#D1D5DB"/></td>
                </Tr>
              );
            })}
          />
        </>
      );
    }

    // ── INCIDENTS ──────────────────────────────────────────────────────────
    if (tab === "incidents") {
      if (detail) {
        const d = detail;
        return (
          <DocPreview title={d.title} onClose={() => setDetail(null)} lang={lang}
            actions={<>
              <button style={btn}><Download size={14}/>{t("Скачать PDF","PDF жүктеу")}</button>
              {d.status==="open" && <button style={{ ...primaryBtn, background: "#EF4444" }}>{t("Закрыть акт","Актіні жабу")}</button>}
            </>}
          >
            <DetailGrid>
              <DetailSection label={t("Номер документа","Құжат нөмірі")} value={d.docNum}/>
              <DetailSection label={t("Дата","Күні")} value={d.date}/>
              <DetailSection label={t("Предприятие","Кәсіпорын")} value={d.company}/>
              <DetailSection label={t("Категория","Санат")} value={d.category}/>
              <DetailSection label={t("Статус","Мәртебе")} value={STATUS_MAP[d.status]?.labelRu ?? d.status}/>
            </DetailGrid>
            <div style={{ marginTop: 20, padding: "14px 20px", background: d.status==="open" ? "#FEF2F2" : "#F9FAFB", borderRadius: 8, borderLeft: `3px solid ${d.status==="open" ? "#EF4444" : "#E5E7EB"}` }}>
              <p style={{ margin: 0, fontSize: 13, color: "#374151", lineHeight: 1.6 }}>
                {t("Акт составлен по факту несчастного случая/инцидента на производстве. Подлежит учёту в соответствии с требованиями ТК РК и нормативными актами КТЖ.",
                   "Акт өндірістегі жазатайым оқиғаның/инциденттің фактісі бойынша жасалды. ҚР ЕК талаптарына және КТЖ нормативтік актілеріне сәйкес есепке алуға жатады.")}
              </p>
            </div>
          </DocPreview>
        );
      }
      return (
        <>
          <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
            <button style={primaryBtn} onClick={() => setShowIncModal(true)}>{t("Создать акт","Акт жасау")}</button>
            <button style={btn}><Download size={14}/>{t("Скачать все","Барлығын жүктеу")}</button>
          </div>
          <Table
            head={<>
              <th style={th}>{t("№ документа","Құжат №")}</th>
              <th style={th}>{t("Название","Атауы")}</th>
              <th style={th}>{t("Предприятие","Кәсіпорын")}</th>
              <th style={th}>{t("Категория","Санат")}</th>
              <th style={th}>{t("Дата","Күні")}</th>
              <th style={th}>{t("Статус","Мәртебе")}</th>
              <th style={th}></th>
            </>}
            rows={incidents.map(d => (
              <Tr key={d.id} onClick={() => setDetail(d)}>
                <td style={{ ...td, fontWeight: 600, color: "#00B5CC" }}>{d.docNum}</td>
                <td style={{ ...td, fontWeight: 500 }}>{d.title}</td>
                <td style={{ ...td, color: "#6B7280" }}>{d.company}</td>
                <td style={td}>
                  <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: d.category==="Лёгкий" ? "#FEF3C7" : d.category==="Инцидент" ? "#EFF6FF" : "#FEE2E2", color: d.category==="Лёгкий" ? "#92400E" : d.category==="Инцидент" ? "#1D4ED8" : "#991B1B" }}>
                    {d.category}
                  </span>
                </td>
                <td style={{ ...td, color: "#6B7280" }}>{d.date}</td>
                <td style={td}><StatusBadge status={d.status} lang={lang}/></td>
                <td style={td}><ChevronRight size={16} color="#D1D5DB"/></td>
              </Tr>
            ))}
          />
        </>
      );
    }
    return null;
  };

  // ── Render ─────────────────────────────────────────────────────────────────
  const TABS: { id: TabId; labelRu: string; labelKz: string; icon: any }[] = [
    { id: "directions",   labelRu: "Направления",        labelKz: "Жолдамалар",           icon: Send          },
    { id: "applications", labelRu: "Заявки",              labelKz: "Өтінімдер",            icon: Building2     },
    { id: "protocols",    labelRu: "Протоколы",            labelKz: "Хаттамалар",           icon: FileCheck     },
    { id: "certs",        labelRu: "Удостоверения",       labelKz: "Куәліктер",            icon: Award         },
    { id: "journal",      labelRu: "Журнал учёта",        labelKz: "Есеп журналы",         icon: BookOpen      },
    { id: "regulations",  labelRu: "Регламенты / НПА",    labelKz: "Регламенттер / НҚА",   icon: FileText      },
    { id: "schedule",     labelRu: "Расписание",          labelKz: "Кесте",                icon: Calendar      },
    { id: "incidents",    labelRu: "Акты о НС",           labelKz: "АҚ актілері",          icon: AlertTriangle },
  ];

  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 20, fontWeight: 700, color: "#1A1A1A", margin: "0 0 4px" }}>{t("Документы","Құжаттар")}</h1>
        <p style={{ margin: 0, fontSize: 13, color: "#6B7280" }}>{t("Управление документооборотом учебного центра КТЖ","КТЖ оқу орталығының құжат айналымын басқару")}</p>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 20, overflowX: "auto", paddingBottom: 4 }}>
        {TABS.map(tabItem => {
          const Icon = tabItem.icon;
          const active = tab === tabItem.id;
          return (
            <button key={tabItem.id} onClick={() => { setTab(tabItem.id); setDetail(null); setPrintDoc(null); setPrintCert(null); }} style={{
              display: "flex", alignItems: "center", gap: 6, flexShrink: 0,
              padding: "9px 16px", borderRadius: 8, border: active ? "none" : "1px solid #E5E7EB",
              cursor: "pointer", fontSize: 12, fontWeight: 600,
              background: active ? "#00B5CC" : "white", color: active ? "white" : "#6B7280",
              whiteSpace: "nowrap",
            }}>
              <Icon size={13}/>{lang==="ru" ? tabItem.labelRu : tabItem.labelKz}
            </button>
          );
        })}
      </div>

      {renderContent()}

      {/* ── MODAL: Создать направление ─────────────────────────────────── */}
      {showDirModal && (
        <Modal title={t("Создать направление на обучение","Оқуға жолдама жасау")} onClose={() => setShowDirModal(false)} onSubmit={submitDir} lang={lang}>
          <Row2>
            <Field label={t("ФИО сотрудника","Қызметкердің ТАӘ")}>
              <input style={inputStyle} placeholder={t("Иванов Иван Иванович","Иванов Иван Иванович")} value={dirForm.fio} onChange={e => setDirForm(f => ({...f, fio: e.target.value}))}/>
            </Field>
            <Field label={t("Должность","Лауазым")}>
              <input style={inputStyle} placeholder={t("Инженер","Инженер")} value={dirForm.position} onChange={e => setDirForm(f => ({...f, position: e.target.value}))}/>
            </Field>
          </Row2>
          <Field label={t("Предприятие","Кәсіпорын")}>
            <select style={selectStyle} value={dirForm.company} onChange={e => setDirForm(f => ({...f, company: e.target.value}))}>
              {COMPANIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label={t("Учебный центр / филиал","Оқу орталығы / филиал")}>
            <select style={selectStyle} value={dirForm.branch} onChange={e => setDirForm(f => ({...f, branch: e.target.value}))}>
              {BRANCHES.map(b => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Field label={t("Курс обучения","Оқу курсы")}>
            <select style={selectStyle} value={dirForm.course} onChange={e => setDirForm(f => ({...f, course: e.target.value}))}>
              {COURSES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Row2>
            <Field label={t("Дата начала","Басталу күні")}>
              <input style={inputStyle} type="date" value={dirForm.startDate} onChange={e => setDirForm(f => ({...f, startDate: e.target.value}))}/>
            </Field>
            <Field label={t("Дата окончания","Аяқталу күні")}>
              <input style={inputStyle} type="date" value={dirForm.endDate} onChange={e => setDirForm(f => ({...f, endDate: e.target.value}))}/>
            </Field>
          </Row2>
        </Modal>
      )}

      {/* ── MODAL: Создать заявку ──────────────────────────────────────── */}
      {showAppModal && (
        <Modal title={t("Создать заявку на обучение","Оқуға өтінім жасау")} onClose={() => setShowAppModal(false)} onSubmit={submitApp} lang={lang}>
          <Field label={t("Предприятие","Кәсіпорын")}>
            <select style={selectStyle} value={appForm.company} onChange={e => setAppForm(f => ({...f, company: e.target.value}))}>
              {COMPANIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Row2>
            <Field label={t("Контактное лицо (ФИО)","Байланыс тұлғасының ТАӘ")}>
              <input style={inputStyle} placeholder={t("Иванов Иван Иванович","Иванов Иван Иванович")} value={appForm.contactFio} onChange={e => setAppForm(f => ({...f, contactFio: e.target.value}))}/>
            </Field>
            <Field label={t("Телефон","Телефон")}>
              <input style={inputStyle} placeholder="+7 700 000 00 00" value={appForm.contactPhone} onChange={e => setAppForm(f => ({...f, contactPhone: e.target.value}))}/>
            </Field>
          </Row2>
          <Field label={t("Курс обучения","Оқу курсы")}>
            <select style={selectStyle} value={appForm.course} onChange={e => setAppForm(f => ({...f, course: e.target.value}))}>
              {COURSES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Field label={t("Количество обучающихся","Оқушылар саны")}>
            <input style={inputStyle} type="number" min="1" max="50" value={appForm.count} onChange={e => setAppForm(f => ({...f, count: e.target.value}))}/>
          </Field>
        </Modal>
      )}

      {/* ── MODAL: Создать протокол комиссии ──────────────────────────── */}
      {showComModal && (
        <Modal title={t("Создать протокол экзаменационной комиссии","Емтихан комиссиясының хаттамасын жасау")} onClose={() => setShowComModal(false)} onSubmit={submitCom} lang={lang}>
          <Field label={t("Учебный центр / филиал","Оқу орталығы / филиал")}>
            <select style={selectStyle} value={comForm.branch} onChange={e => setComForm(f => ({...f, branch: e.target.value}))}>
              {BRANCHES.map(b => <option key={b}>{b}</option>)}
            </select>
          </Field>
          <Row2>
            <Field label={t("Дата заседания","Мәжіліс күні")}>
              <input style={inputStyle} type="date" value={comForm.date} onChange={e => setComForm(f => ({...f, date: e.target.value}))}/>
            </Field>
            <Field label={t("Количество членов комиссии","Комиссия мүшелерінің саны")}>
              <select style={selectStyle} value={comForm.memberCount} onChange={e => setComForm(f => ({...f, memberCount: e.target.value}))}>
                {["3","4","5"].map(n => <option key={n}>{n}</option>)}
              </select>
            </Field>
          </Row2>
          <div style={{ padding: "12px 16px", background: "#F0FBFD", borderRadius: 8, fontSize: 12, color: "#0891B2" }}>
            {t("После создания протокол перейдёт в статус «Черновик». Для сбора подписей переведите его в статус «На подписании» и отправьте SMS членам комиссии.",
               "Жасалғаннан кейін хаттама «Жоба» мәртебесіне өтеді. Қолтаңбаларды жинау үшін оны «Қол қоюда» мәртебесіне ауыстырып, комиссия мүшелеріне SMS жіберіңіз.")}
          </div>
        </Modal>
      )}

      {/* ── MODAL: Добавить занятие ────────────────────────────────────── */}
      {showSchModal && (
        <Modal title={t("Добавить занятие в расписание","Кестеге сабақ қосу")} onClose={() => setShowSchModal(false)} onSubmit={submitSch} lang={lang} submitLabel={t("Добавить","Қосу")}>
          <Field label={t("Курс обучения","Оқу курсы")}>
            <select style={selectStyle} value={schForm.course} onChange={e => setSchForm(f => ({...f, course: e.target.value}))}>
              {COURSES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Row2>
            <Field label={t("Учебный центр","Оқу орталығы")}>
              <select style={selectStyle} value={schForm.branch} onChange={e => setSchForm(f => ({...f, branch: e.target.value}))}>
                {BRANCHES.map(b => <option key={b}>{b}</option>)}
              </select>
            </Field>
            <Field label={t("Преподаватель","Оқытушы")}>
              <select style={selectStyle} value={schForm.instructor} onChange={e => setSchForm(f => ({...f, instructor: e.target.value}))}>
                {INSTRUCTORS.map(i => <option key={i}>{i}</option>)}
              </select>
            </Field>
          </Row2>
          <Row2>
            <Field label={t("Дата начала","Басталу күні")}>
              <input style={inputStyle} type="date" value={schForm.startDate} onChange={e => setSchForm(f => ({...f, startDate: e.target.value}))}/>
            </Field>
            <Field label={t("Дата окончания","Аяқталу күні")}>
              <input style={inputStyle} type="date" value={schForm.endDate} onChange={e => setSchForm(f => ({...f, endDate: e.target.value}))}/>
            </Field>
          </Row2>
          <Field label={t("Вместимость группы","Топтың сыйымдылығы")}>
            <input style={inputStyle} type="number" min="5" max="30" value={schForm.capacity} onChange={e => setSchForm(f => ({...f, capacity: e.target.value}))}/>
          </Field>
        </Modal>
      )}

      {/* ── MODAL: Создать акт ────────────────────────────────────────── */}
      {showIncModal && (
        <Modal title={t("Создать акт о несчастном случае","Жазатайым оқиға актісін жасау")} onClose={() => setShowIncModal(false)} onSubmit={submitInc} lang={lang}>
          <Field label={t("Название акта","Акт атауы")}>
            <input style={inputStyle} placeholder={t("Акт о несчастном случае на производстве №...","Өндірістегі жазатайым оқиға актісі №...")} value={incForm.title} onChange={e => setIncForm(f => ({...f, title: e.target.value}))}/>
          </Field>
          <Field label={t("Предприятие","Кәсіпорын")}>
            <select style={selectStyle} value={incForm.company} onChange={e => setIncForm(f => ({...f, company: e.target.value}))}>
              {COMPANIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </Field>
          <Row2>
            <Field label={t("Дата происшествия","Оқиға күні")}>
              <input style={inputStyle} type="date" value={incForm.date} onChange={e => setIncForm(f => ({...f, date: e.target.value}))}/>
            </Field>
            <Field label={t("Категория","Санат")}>
              <select style={selectStyle} value={incForm.category} onChange={e => setIncForm(f => ({...f, category: e.target.value}))}>
                <option>Лёгкий</option>
                <option>Средней тяжести</option>
                <option>Тяжёлый</option>
                <option>Со смертельным исходом</option>
                <option>Инцидент</option>
              </select>
            </Field>
          </Row2>
          <div style={{ padding: "12px 16px", background: "#FEF2F2", borderRadius: 8, fontSize: 12, color: "#991B1B", lineHeight: 1.5 }}>
            {t("Акт будет создан со статусом «Открыт» и присвоен новый регистрационный номер. После заполнения всех сведений и завершения расследования акт можно закрыть.",
               "Акт «Ашық» мәртебесімен жасалады және жаңа тіркеу нөмірі берілді. Барлық мәліметтер толтырылып, тергеу аяқталғаннан кейін актіні жабуға болады.")}
          </div>
        </Modal>
      )}

      {esignModal && esignDoc && (
        <ESignModal
          doc={esignDoc}
          members={esignMembers}
          lang={lang}
          onClose={() => { setEsignModal(false); setEsignDoc(null); setEsignMembers([]); }}
          onAllSigned={() => {
            if (esignDoc) {
              setCommission(prev => prev.map(c =>
                c.id === esignDoc.id
                  ? { ...c, status: "signed" as const, signed: c.members }
                  : c
              ));
            }
            setEsignModal(false);
            setEsignDoc(null);
            setEsignMembers([]);
            setDetail(null);
          }}
        />
      )}
    </div>
  );
}
