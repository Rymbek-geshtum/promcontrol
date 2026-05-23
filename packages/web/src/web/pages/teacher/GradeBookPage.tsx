import { useState } from "react";
import { useStore } from "../../lib/store";
import {
  BookOpen, ChevronDown, ChevronRight, Check, X, Plus, Save,
  AlertTriangle, CheckCircle, Clock, User, Calendar, Edit3, Eye
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type AttendStatus = "П" | "Н" | null;
type Grade = 1 | 2 | 3 | 4 | 5 | null;
type AdmissionStatus = "admitted" | "not_admitted_grade" | "not_admitted_attendance" | "pending";

interface Session {
  id: number;
  date: string; // "DD.MM.YYYY"
  topic: string;
}

interface StudentRecord {
  id: number;
  fio: string;
  position: string;
  company: string;
  attendance: Record<number, AttendStatus>; // sessionId → status
  grades: Record<number, Grade>;            // sessionId → grade
}

interface OfflineCourse {
  id: number;
  title: string;
  startDate: string;
  endDate: string;
  passingGrade: number; // configurable threshold (e.g. 4.0)
  minAttendancePct: number; // e.g. 80
  sessions: Session[];
  students: StudentRecord[];
  status: "active" | "completed";
}

// ─── Mock Data ────────────────────────────────────────────────────────────────
const MOCK_COURSES: OfflineCourse[] = [
  {
    id: 1,
    title: "Электробезопасность — 3 группа",
    startDate: "02.06.2026",
    endDate: "20.06.2026",
    passingGrade: 4.0,
    minAttendancePct: 80,
    status: "active",
    sessions: [
      { id: 1, date: "02.06.2026", topic: "Вводное занятие" },
      { id: 2, date: "04.06.2026", topic: "Основы электробезопасности" },
      { id: 3, date: "07.06.2026", topic: "Защитные средства" },
      { id: 4, date: "09.06.2026", topic: "Первая помощь" },
      { id: 5, date: "12.06.2026", topic: "Нормативные документы" },
    ],
    students: [
      {
        id: 1, fio: "Иванов Иван Иванович", position: "Путевой проходчик", company: 'ТОО "КТЖ Инфраструктура"',
        attendance: { 1: "П", 2: "П", 3: "П", 4: "Н", 5: "П" },
        grades:     { 1: 4,   2: 5,   3: 4,   4: null, 5: 5 },
      },
      {
        id: 2, fio: "Шамаев Кайрат Калкаманович", position: "Машинист электровоза", company: 'АО "Локомотив"',
        attendance: { 1: "П", 2: "П", 3: "Н", 4: "Н", 5: "П" },
        grades:     { 1: 3,   2: 3,   3: null, 4: null, 5: 3 },
      },
      {
        id: 3, fio: "Ахметова Гүлнар Сейтқалиқызы", position: "Инженер по ОТ", company: 'ТОО "Пассажирские перевозки"',
        attendance: { 1: "П", 2: "П", 3: "П", 4: "П", 5: "П" },
        grades:     { 1: 5,   2: 5,   3: 5,   4: 4,   5: 5 },
      },
      {
        id: 4, fio: "Петров Сергей Владимирович", position: "Начальник участка", company: 'ТОО "Казжелдортранс"',
        attendance: { 1: "Н", 2: "Н", 3: "П", 4: "Н", 5: "Н" },
        grades:     { 1: null, 2: null, 3: 2, 4: null, 5: null },
      },
      {
        id: 5, fio: "Джаксыбекова Айнур Нурлановна", position: "Специалист по ПБ", company: 'АО "Локомотив"',
        attendance: { 1: "П", 2: "П", 3: "П", 4: "П", 5: null },
        grades:     { 1: 4,   2: 4,   3: 4,   4: 3,   5: null },
      },
    ],
  },
  {
    id: 2,
    title: "Промышленная безопасность — группа А",
    startDate: "10.06.2026",
    endDate: "28.06.2026",
    passingGrade: 3.5,
    minAttendancePct: 80,
    status: "active",
    sessions: [
      { id: 1, date: "10.06.2026", topic: "Введение в ПБ" },
      { id: 2, date: "12.06.2026", topic: "Нормативная база" },
      { id: 3, date: "15.06.2026", topic: "Расследование аварий" },
    ],
    students: [
      {
        id: 6, fio: "Мусин Дамир Серикович", position: "Технолог", company: 'АО "Локомотив"',
        attendance: { 1: "П", 2: "П", 3: "П" },
        grades:     { 1: 4,   2: 4,   3: 5 },
      },
      {
        id: 7, fio: "Ержанова Бибигуль Асановна", position: "Мастер участка", company: 'ТОО "КТЖ Инфраструктура"',
        attendance: { 1: "П", 2: "Н", 3: "П" },
        grades:     { 1: 3,   2: null, 3: 4 },
      },
    ],
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function calcAvgGrade(student: StudentRecord, sessions: Session[]): number | null {
  const gradeValues = sessions.map(s => student.grades[s.id]).filter((g): g is Grade & number => g !== null) as number[];
  if (gradeValues.length === 0) return null;
  return gradeValues.reduce((a, b) => a + b, 0) / gradeValues.length;
}

function calcAttendancePct(student: StudentRecord, sessions: Session[]): number {
  const attended = sessions.filter(s => student.attendance[s.id] === "П").length;
  if (sessions.length === 0) return 0;
  return Math.round((attended / sessions.length) * 100);
}

function getAdmissionStatus(student: StudentRecord, course: OfflineCourse): AdmissionStatus {
  const avg = calcAvgGrade(student, course.sessions);
  const att = calcAttendancePct(student, course.sessions);
  if (avg === null) return "pending";
  if (att < course.minAttendancePct) return "not_admitted_attendance";
  if (avg < course.passingGrade) return "not_admitted_grade";
  return "admitted";
}

const ADMISSION_CONFIG: Record<AdmissionStatus, { bg: string; color: string; ruLabel: string }> = {
  admitted:               { bg: "#EEF9F5", color: "#10B981", ruLabel: "Допущен" },
  not_admitted_grade:     { bg: "#FFF7ED", color: "#F97316", ruLabel: "Не допущен (балл)" },
  not_admitted_attendance:{ bg: "#FEF2F2", color: "#EF4444", ruLabel: "Не допущен (явка)" },
  pending:                { bg: "#F3F4F6", color: "#6B7280", ruLabel: "Ожидает" },
};

// ─── Sub-components ───────────────────────────────────────────────────────────

function AddSessionModal({ onClose, onAdd, lang }: {
  onClose: () => void;
  onAdd: (date: string, topic: string) => void;
  lang: string;
}) {
  const [date, setDate] = useState("");
  const [topic, setTopic] = useState("");
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "white", borderRadius: 16, padding: 28, width: 400, boxShadow: "0 20px 60px rgba(0,0,0,0.2)" }}>
        <h3 style={{ margin: "0 0 20px", fontSize: 16, fontWeight: 700, color: "#1A1A1A" }}>
          {t("Добавить занятие", "Сабақ қосу")}
        </h3>
        <div style={{ marginBottom: 14 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
            {t("Дата", "Күні")}
          </label>
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            style={{ width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }}
          />
        </div>
        <div style={{ marginBottom: 20 }}>
          <label style={{ fontSize: 12, fontWeight: 600, color: "#374151", display: "block", marginBottom: 6 }}>
            {t("Тема занятия", "Сабақ тақырыбы")}
          </label>
          <input
            type="text"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            placeholder={t("Введите тему", "Тақырыпты енгізіңіз")}
            style={{ width: "100%", padding: "9px 12px", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 13, boxSizing: "border-box" }}
          />
        </div>
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={onClose} style={{ padding: "9px 20px", border: "1px solid #E5E7EB", borderRadius: 8, background: "white", cursor: "pointer", fontSize: 13 }}>
            {t("Отмена", "Бас тарту")}
          </button>
          <button
            onClick={() => {
              if (!date || !topic.trim()) return;
              // Format date to DD.MM.YYYY
              const [y, m, d] = date.split("-");
              onAdd(`${d}.${m}.${y}`, topic.trim());
              onClose();
            }}
            disabled={!date || !topic.trim()}
            style={{ padding: "9px 20px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600, opacity: (!date || !topic.trim()) ? 0.5 : 1 }}
          >
            {t("Добавить", "Қосу")}
          </button>
        </div>
      </div>
    </div>
  );
}

function GradeCell({ value, onChange, readonly }: { value: Grade; onChange?: (g: Grade) => void; readonly?: boolean }) {
  const [open, setOpen] = useState(false);
  const grades: Grade[] = [5, 4, 3, 2, 1, null];
  const colorMap: Record<number, string> = { 5: "#10B981", 4: "#3B82F6", 3: "#F59E0B", 2: "#EF4444", 1: "#DC2626" };
  const color = value ? colorMap[value] : "#D1D5DB";
  if (readonly) {
    return (
      <div style={{ textAlign: "center", fontSize: 14, fontWeight: 700, color: value ? colorMap[value] : "#D1D5DB" }}>
        {value ?? "—"}
      </div>
    );
  }
  return (
    <div style={{ position: "relative", textAlign: "center" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: 36, height: 28, borderRadius: 6, border: `1.5px solid ${color}`, background: value ? `${color}22` : "white",
          color, fontWeight: 700, fontSize: 14, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center" }}
      >
        {value ?? "—"}
      </button>
      {open && (
        <div style={{ position: "absolute", top: 32, left: "50%", transform: "translateX(-50%)", background: "white", border: "1px solid #E5E7EB",
          borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", zIndex: 100, padding: 6, display: "flex", gap: 4 }}>
          {grades.map(g => (
            <button key={String(g)} onClick={() => { onChange?.(g); setOpen(false); }}
              style={{ width: 30, height: 30, borderRadius: 6, border: g === value ? `2px solid ${g ? colorMap[g] : "#D1D5DB"}` : "1px solid #E5E7EB",
                background: g ? `${colorMap[g]}15` : "white", cursor: "pointer", fontWeight: 700, fontSize: 13, color: g ? colorMap[g] : "#9CA3AF" }}>
              {g ?? "×"}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function AttendCell({ value, onChange, readonly }: { value: AttendStatus; onChange?: (v: AttendStatus) => void; readonly?: boolean }) {
  const cycle: AttendStatus[] = ["П", "Н", null];
  const cfg = value === "П" ? { bg: "#EEF9F5", color: "#10B981" } : value === "Н" ? { bg: "#FEF2F2", color: "#EF4444" } : { bg: "#F9FAFB", color: "#9CA3AF" };
  if (readonly) {
    return (
      <div style={{ textAlign: "center" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: cfg.color }}>{value ?? "—"}</span>
      </div>
    );
  }
  return (
    <div style={{ textAlign: "center" }}>
      <button
        onClick={() => { const next = cycle[(cycle.indexOf(value) + 1) % cycle.length] ?? null; onChange?.(next); }}
        style={{ width: 34, height: 28, borderRadius: 6, border: "none", background: cfg.bg, color: cfg.color,
          fontWeight: 700, fontSize: 13, cursor: "pointer" }}
      >
        {value ?? "—"}
      </button>
    </div>
  );
}

// ─── Main Journal Table ───────────────────────────────────────────────────────
function JournalTable({ course, readonly, lang }: { course: OfflineCourse; readonly?: boolean; lang: string }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [data, setData] = useState<OfflineCourse>(course);
  const [saved, setSaved] = useState(false);
  const [addModal, setAddModal] = useState(false);

  function updateAttend(studentId: number, sessionId: number, val: AttendStatus) {
    setData(prev => ({
      ...prev,
      students: prev.students.map(s =>
        s.id === studentId ? { ...s, attendance: { ...s.attendance, [sessionId]: val } } : s
      )
    }));
  }

  function updateGrade(studentId: number, sessionId: number, val: Grade) {
    setData(prev => ({
      ...prev,
      students: prev.students.map(s =>
        s.id === studentId ? { ...s, grades: { ...s.grades, [sessionId]: val } } : s
      )
    }));
  }

  function addSession(date: string, topic: string) {
    const newId = Math.max(0, ...data.sessions.map(s => s.id)) + 1;
    setData(prev => ({
      ...prev,
      sessions: [...prev.sessions, { id: newId, date, topic }],
      students: prev.students.map(s => ({
        ...s,
        attendance: { ...s.attendance, [newId]: null },
        grades: { ...s.grades, [newId]: null },
      }))
    }));
  }

  function handleSave() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const COL_W = 90; // px per session column
  const HEADER_H = 56;
  const STUDENT_COL = 260;

  return (
    <div>
      {/* Toolbar */}
      {!readonly && (
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <button
            onClick={() => setAddModal(true)}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: "#00B5CC", color: "white",
              border: "none", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            <Plus size={14} /> {t("Добавить занятие", "Сабақ қосу")}
          </button>
          <button
            onClick={handleSave}
            style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 16px", background: saved ? "#10B981" : "white",
              color: saved ? "white" : "#374151", border: "1px solid #E5E7EB", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
            {saved ? <Check size={14} /> : <Save size={14} />}
            {saved ? t("Сохранено", "Сақталды") : t("Сохранить", "Сақтау")}
          </button>
          <span style={{ marginLeft: "auto", fontSize: 12, color: "#6B7280" }}>
            {t("Порог допуска:", "Жіберу шегі:")} <strong style={{ color: "#1A1A1A" }}>{data.passingGrade}</strong>
            {" | "}
            {t("Мин. явка:", "Мин. қатысу:")} <strong style={{ color: "#1A1A1A" }}>{data.minAttendancePct}%</strong>
          </span>
        </div>
      )}

      {/* Scrollable table */}
      <div style={{ overflowX: "auto", border: "1px solid #E5E7EB", borderRadius: 12 }}>
        <table style={{ borderCollapse: "collapse", minWidth: STUDENT_COL + data.sessions.length * COL_W + 200 }}>
          <thead>
            {/* Session dates */}
            <tr style={{ background: "#F8FAFC" }}>
              <th style={{ width: STUDENT_COL, padding: "10px 16px", textAlign: "left", fontSize: 12, fontWeight: 700, color: "#374151", borderBottom: "1px solid #E5E7EB", position: "sticky", left: 0, background: "#F8FAFC" }}>
                {t("Слушатель", "Тыңдаушы")}
              </th>
              {data.sessions.map(s => (
                <th key={s.id} style={{ width: COL_W, padding: "8px 4px", textAlign: "center", borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #F3F4F6" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#1A1A1A" }}>{s.date}</div>
                  <div style={{ fontSize: 10, color: "#6B7280", marginTop: 2, maxWidth: 80, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", margin: "2px auto 0" }} title={s.topic}>{s.topic}</div>
                </th>
              ))}
              <th style={{ width: 70, padding: "10px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, color: "#374151", borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }}>
                {t("Сред.", "Орт.")}
              </th>
              <th style={{ width: 72, padding: "10px 8px", textAlign: "center", fontSize: 11, fontWeight: 700, color: "#374151", borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }}>
                {t("Явка", "Қатысу")}
              </th>
              <th style={{ minWidth: 150, padding: "10px 12px", textAlign: "center", fontSize: 11, fontWeight: 700, color: "#374151", borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }}>
                {t("Допуск", "Жіберу")}
              </th>
            </tr>
            {/* "Attend / Grade" sub-header */}
            <tr style={{ background: "#F8FAFC" }}>
              <th style={{ position: "sticky", left: 0, background: "#F8FAFC", borderBottom: "1px solid #E5E7EB" }} />
              {data.sessions.map(s => (
                <th key={s.id} style={{ borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #F3F4F6", padding: "4px 4px" }}>
                  <div style={{ display: "flex", justifyContent: "space-around", fontSize: 10, color: "#9CA3AF", fontWeight: 600 }}>
                    <span>{t("Явка", "Қат.")}</span>
                    <span>{t("Оценка", "Баға")}</span>
                  </div>
                </th>
              ))}
              <th style={{ borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }} />
              <th style={{ borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }} />
              <th style={{ borderBottom: "1px solid #E5E7EB", borderLeft: "1px solid #E5E7EB" }} />
            </tr>
          </thead>
          <tbody>
            {data.students.map((student, idx) => {
              const avg = calcAvgGrade(student, data.sessions);
              const attPct = calcAttendancePct(student, data.sessions);
              const admission = getAdmissionStatus(student, data);
              const admCfg = ADMISSION_CONFIG[admission];
              return (
                <tr key={student.id} style={{ background: idx % 2 === 0 ? "white" : "#FAFAFA", borderBottom: "1px solid #F3F4F6" }}>
                  {/* Student info */}
                  <td style={{ padding: "10px 16px", position: "sticky", left: 0, background: idx % 2 === 0 ? "white" : "#FAFAFA", borderRight: "1px solid #E5E7EB" }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A", marginBottom: 2 }}>{student.fio}</div>
                    <div style={{ fontSize: 11, color: "#6B7280" }}>{student.position}</div>
                    <div style={{ fontSize: 10, color: "#9CA3AF", marginTop: 1 }}>{student.company}</div>
                  </td>
                  {/* Sessions */}
                  {data.sessions.map(s => (
                    <td key={s.id} style={{ padding: "8px 4px", borderLeft: "1px solid #F3F4F6", verticalAlign: "middle" }}>
                      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", gap: 2 }}>
                        <AttendCell
                          value={student.attendance[s.id] ?? null}
                          onChange={v => updateAttend(student.id, s.id, v)}
                          readonly={readonly}
                        />
                        <GradeCell
                          value={student.grades[s.id] ?? null}
                          onChange={g => updateGrade(student.id, s.id, g)}
                          readonly={readonly}
                        />
                      </div>
                    </td>
                  ))}
                  {/* Average */}
                  <td style={{ padding: "8px", textAlign: "center", borderLeft: "1px solid #E5E7EB" }}>
                    {avg !== null ? (
                      <span style={{
                        fontSize: 14, fontWeight: 800,
                        color: avg >= data.passingGrade ? "#10B981" : "#EF4444"
                      }}>
                        {avg.toFixed(1)}
                      </span>
                    ) : (
                      <span style={{ fontSize: 12, color: "#9CA3AF" }}>—</span>
                    )}
                  </td>
                  {/* Attendance % */}
                  <td style={{ padding: "8px", textAlign: "center", borderLeft: "1px solid #E5E7EB" }}>
                    <span style={{ fontSize: 13, fontWeight: 700, color: attPct >= data.minAttendancePct ? "#10B981" : "#EF4444" }}>
                      {attPct}%
                    </span>
                  </td>
                  {/* Admission */}
                  <td style={{ padding: "8px 12px", textAlign: "center", borderLeft: "1px solid #E5E7EB" }}>
                    <span style={{ display: "inline-block", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700,
                      background: admCfg.bg, color: admCfg.color }}>
                      {admCfg.ruLabel}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {addModal && (
        <AddSessionModal lang={lang} onClose={() => setAddModal(false)} onAdd={addSession} />
      )}
    </div>
  );
}

// ─── Course Selector Card ─────────────────────────────────────────────────────
function CourseCard({ course, onClick, lang }: { course: OfflineCourse; onClick: () => void; lang: string }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const totalStudents = course.students.length;
  const admitted = course.students.filter(s => getAdmissionStatus(s, course) === "admitted").length;

  return (
    <div
      onClick={onClick}
      style={{ background: "white", borderRadius: 12, padding: 20, cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        border: "1px solid #E5E7EB", transition: "all 0.15s" }}
      onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.1)"; (e.currentTarget as HTMLElement).style.borderColor = "#00B5CC"; }}
      onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)"; (e.currentTarget as HTMLElement).style.borderColor = "#E5E7EB"; }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: "#EEF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <BookOpen size={20} color="#3B82F6" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A", marginBottom: 2 }}>{course.title}</div>
            <div style={{ fontSize: 11, color: "#6B7280", display: "flex", alignItems: "center", gap: 4 }}>
              <Calendar size={10} />
              {course.startDate} — {course.endDate}
            </div>
          </div>
        </div>
        <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
          background: course.status === "active" ? "#EEF9F5" : "#F3F4F6",
          color: course.status === "active" ? "#10B981" : "#6B7280" }}>
          {course.status === "active" ? t("Активный", "Белсенді") : t("Завершён", "Аяқталды")}
        </span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
        <div style={{ background: "#F8FAFC", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#1A1A1A" }}>{totalStudents}</div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>{t("Слушателей", "Тыңдаушы")}</div>
        </div>
        <div style={{ background: "#F8FAFC", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#1A1A1A" }}>{course.sessions.length}</div>
          <div style={{ fontSize: 10, color: "#6B7280" }}>{t("Занятий", "Сабақ")}</div>
        </div>
        <div style={{ background: "#EEF9F5", borderRadius: 8, padding: "8px 12px", textAlign: "center" }}>
          <div style={{ fontSize: 18, fontWeight: 800, color: "#10B981" }}>{admitted}/{totalStudents}</div>
          <div style={{ fontSize: 10, color: "#10B981" }}>{t("Допущено", "Жіберілді")}</div>
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 12, fontSize: 12, color: "#00B5CC", fontWeight: 600 }}>
        {t("Открыть журнал", "Журналды ашу")} <ChevronRight size={13} />
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function GradeBookPage({ readonly = false }: { readonly?: boolean }) {
  const lang = useStore(s => s.lang);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const [selectedCourse, setSelectedCourse] = useState<OfflineCourse | null>(null);

  if (selectedCourse) {
    return (
      <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 20 }}>
          <button
            onClick={() => setSelectedCourse(null)}
            style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB",
              borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#6B7280" }}>
            ← {t("Журналы", "Журналдар")}
          </button>
          <span style={{ color: "#9CA3AF", fontSize: 13 }}>/</span>
          <span style={{ fontSize: 13, fontWeight: 600, color: "#1A1A1A" }}>{selectedCourse.title}</span>
          {readonly && (
            <span style={{ marginLeft: 8, padding: "3px 10px", background: "#EEF6FF", color: "#3B82F6", borderRadius: 20, fontSize: 11, fontWeight: 700, display: "flex", alignItems: "center", gap: 4 }}>
              <Eye size={11} /> {t("Просмотр", "Қарау")}
            </span>
          )}
        </div>

        {/* Course header */}
        <div style={{ background: "white", borderRadius: 12, padding: 20, marginBottom: 20, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <div>
              <h2 style={{ margin: "0 0 6px", fontSize: 20, fontWeight: 800, color: "#1A1A1A" }}>{selectedCourse.title}</h2>
              <div style={{ display: "flex", gap: 20, fontSize: 12, color: "#6B7280", flexWrap: "wrap" }}>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><Calendar size={12} /> {selectedCourse.startDate} — {selectedCourse.endDate}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><User size={12} /> {selectedCourse.students.length} {t("слушателей", "тыңдаушы")}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 4 }}><BookOpen size={12} /> {selectedCourse.sessions.length} {t("занятий", "сабақ")}</span>
              </div>
            </div>
            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
              {/* Admission summary */}
              {(["admitted","not_admitted_grade","not_admitted_attendance","pending"] as AdmissionStatus[]).map(st => {
                const cnt = selectedCourse.students.filter(s => getAdmissionStatus(s, selectedCourse) === st).length;
                const cfg = ADMISSION_CONFIG[st];
                return cnt > 0 ? (
                  <span key={st} style={{ display: "flex", alignItems: "center", gap: 5, padding: "5px 12px", borderRadius: 20, background: cfg.bg, color: cfg.color, fontSize: 12, fontWeight: 700 }}>
                    {cnt} — {cfg.ruLabel}
                  </span>
                ) : null;
              })}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div style={{ display: "flex", gap: 16, marginBottom: 16, flexWrap: "wrap" }}>
          {[
            { label: t("П — присутствовал", "П — қатысты"), color: "#10B981", bg: "#EEF9F5" },
            { label: t("Н — неявка", "Н — қатыспады"), color: "#EF4444", bg: "#FEF2F2" },
            { label: t("Оценки: 5–отлично, 4–хорошо, 3–удовл., 2–неудовл.", "Бағалар: 5–үздік, 4–жақсы, 3–қанаг., 2–қанаг.емес"), color: "#6B7280", bg: "#F9FAFB" },
          ].map((item, i) => (
            <span key={i} style={{ display: "flex", alignItems: "center", gap: 6, padding: "5px 12px", borderRadius: 20, background: item.bg, color: item.color, fontSize: 11, fontWeight: 600 }}>
              {item.label}
            </span>
          ))}
        </div>

        <JournalTable course={selectedCourse} readonly={readonly} lang={lang} />
      </div>
    );
  }

  // Course list
  return (
    <div style={{ padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {/* Header */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: "#EEF6FF", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Edit3 size={18} color="#3B82F6" />
          </div>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#1A1A1A" }}>
              {readonly ? t("Журналы курсов", "Курс журналдары") : t("Журнал занятий", "Сабақ журналы")}
            </h1>
            <p style={{ margin: 0, fontSize: 12, color: "#6B7280" }}>
              {readonly
                ? t("Итоги обучения по офлайн-курсам", "Офлайн курстардың оқу нәтижелері")
                : t("Оценки и посещаемость офлайн-курсов", "Офлайн курстардың бағалары мен қатысуы")
              }
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))", gap: 12, marginBottom: 24 }}>
        {[
          { label: t("Активных курсов", "Белсенді курстар"), value: MOCK_COURSES.filter(c => c.status === "active").length, color: "#10B981", bg: "#EEF9F5" },
          { label: t("Всего слушателей", "Барлық тыңдаушы"), value: MOCK_COURSES.reduce((a, c) => a + c.students.length, 0), color: "#3B82F6", bg: "#EEF6FF" },
          { label: t("Допущено к тесту", "Тестке жіберілді"), value: MOCK_COURSES.reduce((a, c) => a + c.students.filter(s => getAdmissionStatus(s, c) === "admitted").length, 0), color: "#10B981", bg: "#EEF9F5" },
          { label: t("Не допущено", "Жіберілмеді"), value: MOCK_COURSES.reduce((a, c) => a + c.students.filter(s => ["not_admitted_grade","not_admitted_attendance"].includes(getAdmissionStatus(s, c))).length, 0), color: "#EF4444", bg: "#FEF2F2" },
        ].map((stat, i) => (
          <div key={i} style={{ background: stat.bg, borderRadius: 12, padding: "16px 20px" }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: stat.color }}>{stat.value}</div>
            <div style={{ fontSize: 12, color: stat.color, fontWeight: 600 }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Course cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 16 }}>
        {MOCK_COURSES.map(c => (
          <CourseCard key={c.id} course={c} onClick={() => setSelectedCourse(c)} lang={lang} />
        ))}
      </div>
    </div>
  );
}
