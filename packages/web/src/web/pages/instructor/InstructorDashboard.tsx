import { useState } from "react";
import { useStore } from "../../lib/store";
import { Users, BookOpen, GraduationCap, Building2, TrendingUp, Award } from "lucide-react";

const MONTHS_RU = ["Январь","Февраль","Март","Апрель","Май","Июнь","Июль","Август","Сентябрь","Октябрь","Ноябрь","Декабрь"];
const MONTHS_KZ = ["Қаңтар","Ақпан","Наурыз","Сәуір","Мамыр","Маусым","Шілде","Тамыз","Қыркүйек","Қазан","Қараша","Желтоқсан"];
const DAYS_RU = ["Пн","Вт","Ср","Чт","Пт","Сб","Вс"];
const DAYS_KZ = ["Дс","Сс","Ср","Бс","Жм","Сн","Жк"];

function getCalendarDays(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = first === 0 ? 6 : first - 1;
  const cells: (number | null)[] = [];
  for (let i = 0; i < offset; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
}

function DonutChart({ pct, color, size = 90, label }: { pct: number; color: string; size?: number; label: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const dash = (pct / 100) * circ;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg width={size} height={size} viewBox="0 0 90 90">
        <circle cx="45" cy="45" r={r} fill="none" stroke="#E5E7EB" strokeWidth="9" />
        <circle
          cx="45" cy="45" r={r} fill="none" stroke={color} strokeWidth="9"
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round"
          strokeDashoffset={circ / 4}
        />
        <text x="45" y="50" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1A1A1A">{pct}%</text>
      </svg>
      <span style={{ fontSize: "11px", color: "#6B7280", textAlign: "center" }}>{label}</span>
    </div>
  );
}

const STAT_DATA = [
  { labelRu: "Всего пользователей", labelKz: "Барлық пайдаланушылар", value: "11 965", icon: Users, color: "#00B5CC", bg: "#E8F9FC" },
  { labelRu: "Всего курсов", labelKz: "Барлық курстар", value: "95", icon: BookOpen, color: "#6366F1", bg: "#EEF2FF" },
  { labelRu: "Всего преподавателей", labelKz: "Барлық оқытушылар", value: "48", icon: GraduationCap, color: "#10B981", bg: "#ECFDF5" },
  { labelRu: "Всего предприятий", labelKz: "Барлық кәсіпорындар", value: "67", icon: Building2, color: "#F59E0B", bg: "#FFFBEB" },
  { labelRu: "Завершили обучение", labelKz: "Оқуды аяқтады", value: "8 340", icon: Award, color: "#EF4444", bg: "#FEF2F2" },
  { labelRu: "Рост за месяц", labelKz: "Ай ішіндегі өсім", value: "+12%", icon: TrendingUp, color: "#8B5CF6", bg: "#F5F3FF" },
];

const TOP_COURSES = [
  { nameRu: "Введение в охрану труда и промышленную безопасность", nameKz: "Еңбек қорғауға кіріспе", students: 215 },
  { nameRu: "Организация системы промышленной безопасности на предприятии", nameKz: "Кәсіпорындағы ПБ жүйесін ұйымдастыру", students: 132 },
  { nameRu: "Ответственность должностных лиц за нарушение требований ПБ", nameKz: "ПБ талаптарын бұзғаны үшін жауапкершілік", students: 116 },
  { nameRu: "Безопасная эксплуатация подъемных сооружений", nameKz: "Көтергіш құрылыстарды қауіпсіз пайдалану", students: 58 },
  { nameRu: "Безопасная эксплуатация электроустановок", nameKz: "Электр қондырғыларын қауіпсіз пайдалану", students: 119 },
];

const NEW_COURSES = [
  { nameRu: "Промышленная безопасность в нефтегазовой отрасли", nameKz: "Мұнай-газ саласындағы өнеркәсіптік қауіпсіздік", date: "14.05.2026" },
  { nameRu: "Введение в охрану труда и промышленную безопасность", nameKz: "Еңбек қорғауға кіріспе", date: "13.05.2026" },
  { nameRu: "Электробезопасность для персонала", nameKz: "Персонал үшін электр қауіпсіздігі", date: "12.05.2026" },
  { nameRu: "Пожарно-технический минимум", nameKz: "Өрт-техникалық минимум", date: "10.05.2026" },
  { nameRu: "Основы гражданской защиты", nameKz: "Азаматтық қорғаудың негіздері", date: "08.05.2026" },
];

const NOTIFS = [
  { color: "#3B82F6", textRu: "Новый преподаватель успешно зарегистрирован на платформе", textKz: "Жаңа оқытушы платформада тіркелді", time: "20 мин назад / 20 мин бұрын" },
  { color: "#10B981", textRu: "Предприятие ТОО «КТЖ Экспресс» добавлено в систему", textKz: "«ҚТЖ Экспресс» ЖШС жүйеге қосылды", time: "8 часов / 8 сағат" },
  { color: "#EF4444", textRu: "23 сотрудника просрочили обязательные курсы", textKz: "23 қызметкер міндетті курстарды мерзімінен өткізді", time: "14.05.2026" },
  { color: "#F59E0B", textRu: "Доступен новый курс на одобрение в разделе Курсы", textKz: "Курстар бөлімінде жаңа курс бекітуді күтеді", time: "03.05.2026" },
];

const DONUT_DATA = [
  { pct: 70, color: "#00B5CC", labelRu: "Завершение курсов", labelKz: "Курсты аяқтау" },
  { pct: 85, color: "#6366F1", labelRu: "Посещаемость вебинаров", labelKz: "Вебинар қатысуы" },
  { pct: 60, color: "#10B981", labelRu: "Успеваемость экзаменов", labelKz: "Емтихан үлгерімі" },
];

export default function InstructorDashboard() {
  const { lang } = useStore();
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());
  const calDays = getCalendarDays(calYear, calMonth);
  const months = lang === 'ru' ? MONTHS_RU : MONTHS_KZ;
  const days = lang === 'ru' ? DAYS_RU : DAYS_KZ;

  const card: React.CSSProperties = {
    background: "white", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
  };

  return (
    <div style={{ padding: "24px", background: "#F5F7FA", minHeight: "100vh", fontFamily: "Inter, sans-serif" }}>
      {/* Stat cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "16px", marginBottom: "24px" }}>
        {STAT_DATA.map((s, i) => {
          const Icon = s.icon;
          return (
            <div key={i} style={{ ...card, padding: "18px 16px" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                <Icon size={20} color={s.color} />
              </div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#1A1A1A" }}>{s.value}</div>
              <div style={{ fontSize: "11px", color: "#6B7280", marginTop: 2 }}>{lang === 'ru' ? s.labelRu : s.labelKz}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: "24px" }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          {/* Donut charts */}
          <div style={{ ...card, padding: "24px" }}>
            <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A1A", marginBottom: 20 }}>
              {lang === 'ru' ? 'Показатели обучения' : 'Оқыту көрсеткіштері'}
            </div>
            <div style={{ display: "flex", gap: "40px", justifyContent: "space-around" }}>
              {DONUT_DATA.map((d, i) => (
                <DonutChart key={i} pct={d.pct} color={d.color} label={lang === 'ru' ? d.labelRu : d.labelKz} />
              ))}
            </div>
          </div>

          {/* Two tables side by side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            {/* Top courses */}
            <div style={{ ...card, padding: "20px" }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#1A1A1A", marginBottom: 16 }}>
                {lang === 'ru' ? 'Топ курсов' : 'Үздік курстар'}
              </div>
              {TOP_COURSES.map((c, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "8px 0", borderBottom: i < TOP_COURSES.length - 1 ? "1px solid #F3F4F6" : "none", gap: 8 }}>
                  <span style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.4, flex: 1 }}>
                    {lang === 'ru' ? c.nameRu : c.nameKz}
                  </span>
                  <span style={{ fontSize: "12px", color: "#00B5CC", fontWeight: 600, whiteSpace: "nowrap" }}>
                    {c.students} {lang === 'ru' ? 'чел.' : 'адам'}
                  </span>
                </div>
              ))}
            </div>

            {/* New courses */}
            <div style={{ ...card, padding: "20px" }}>
              <div style={{ fontSize: "14px", fontWeight: 700, color: "#1A1A1A", marginBottom: 16 }}>
                {lang === 'ru' ? 'Новые курсы' : 'Жаңа курстар'}
              </div>
              {NEW_COURSES.map((c, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "8px 0", borderBottom: i < NEW_COURSES.length - 1 ? "1px solid #F3F4F6" : "none", gap: 8 }}>
                  <span style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.4, flex: 1 }}>
                    {lang === 'ru' ? c.nameRu : c.nameKz}
                  </span>
                  <span style={{ fontSize: "11px", color: "#6B7280", whiteSpace: "nowrap" }}>{c.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div style={{ ...card, padding: "20px" }}>
            <div style={{ fontSize: "14px", fontWeight: 700, color: "#1A1A1A", marginBottom: 16 }}>
              {lang === 'ru' ? 'Уведомления' : 'Хабарландырулар'}
            </div>
            {NOTIFS.map((n, i) => (
              <div key={i} style={{ display: "flex", gap: 12, padding: "10px 0", borderBottom: i < NOTIFS.length - 1 ? "1px solid #F3F4F6" : "none", alignItems: "flex-start" }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: n.color, marginTop: 5, flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: "12px", color: "#1A1A1A", lineHeight: 1.4 }}>{lang === 'ru' ? n.textRu : n.textKz}</div>
                  <div style={{ fontSize: "11px", color: "#9CA3AF", marginTop: 2 }}>{n.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Calendar */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ ...card, padding: "20px" }}>
            {/* Month nav */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <button onClick={() => { let m = calMonth - 1; let y = calYear; if (m < 0) { m = 11; y--; } setCalMonth(m); setCalYear(y); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 16, padding: "2px 6px" }}>‹</button>
              <span style={{ fontSize: "13px", fontWeight: 600, color: "#1A1A1A" }}>{months[calMonth]} {calYear}</span>
              <button onClick={() => { let m = calMonth + 1; let y = calYear; if (m > 11) { m = 0; y++; } setCalMonth(m); setCalYear(y); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#6B7280", fontSize: 16, padding: "2px 6px" }}>›</button>
            </div>
            {/* Day headers */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2, marginBottom: 4 }}>
              {days.map(d => (
                <div key={d} style={{ fontSize: "10px", color: "#9CA3AF", textAlign: "center", fontWeight: 600, padding: "2px 0" }}>{d}</div>
              ))}
            </div>
            {/* Days grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 2 }}>
              {calDays.map((d, i) => {
                const isToday = d === today.getDate() && calMonth === today.getMonth() && calYear === today.getFullYear();
                const hasEvent = d && [5, 12, 18, 22, 27].includes(d);
                return (
                  <div key={i} style={{
                    height: 28, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                    borderRadius: 6, cursor: d ? "pointer" : "default",
                    background: isToday ? "#00B5CC" : "transparent",
                    color: isToday ? "#fff" : d ? "#1A1A1A" : "transparent",
                    fontSize: "12px", fontWeight: isToday ? 700 : 400,
                    position: "relative",
                  }}>
                    {d ?? ""}
                    {hasEvent && !isToday && (
                      <div style={{ width: 4, height: 4, borderRadius: "50%", background: "#00B5CC", position: "absolute", bottom: 2 }} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Upcoming events */}
          <div style={{ ...card, padding: "20px" }}>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#1A1A1A", marginBottom: 12 }}>
              {lang === 'ru' ? 'Ближайшие события' : 'Жақын оқиғалар'}
            </div>
            {[
              { date: "22 мая", dateKz: "22 мамыр", textRu: "Вебинар: Охрана труда (12:00)", textKz: "Вебинар: Еңбек қорғау (12:00)", color: "#00B5CC" },
              { date: "27 мая", dateKz: "27 мамыр", textRu: "Экзамен: Электробезопасность", textKz: "Емтихан: Электр қауіпсіздігі", color: "#6366F1" },
              { date: "05 июн", dateKz: "05 маус", textRu: "Дедлайн: Список обучения БиОТ", textKz: "Дедлайн: БиОТ оқыту тізімі", color: "#EF4444" },
            ].map((ev, i) => (
              <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: i < 2 ? "1px solid #F3F4F6" : "none", alignItems: "flex-start" }}>
                <div style={{ width: 3, background: ev.color, borderRadius: 2, alignSelf: "stretch", flexShrink: 0 }} />
                <div>
                  <div style={{ fontSize: "11px", color: ev.color, fontWeight: 600 }}>{lang === 'ru' ? ev.date : ev.dateKz}</div>
                  <div style={{ fontSize: "12px", color: "#1A1A1A" }}>{lang === 'ru' ? ev.textRu : ev.textKz}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
