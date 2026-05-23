import { useState } from "react";
import { useStore } from "../../lib/store";
import { FileText, Download, Award, AlertTriangle, Clock, XCircle, ChevronRight } from "lucide-react";

// ─── Mock data ────────────────────────────────────────────────────────────────
const DOCS_RU = [
  { id: 1, name: "Протокол проверки знаний № 156",  course: "Безопасность и охрана труда",    date: "12.06.2026", type: "protocol",    status: "valid", certNum: "ПРО-КТЖ-2026-156", issueDate: "12.06.2026", expiryDate: "—",         fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза",  company: 'АО «КТЖ — Грузовые перевозки»' },
  { id: 2, name: "Удостоверение по охране труда",   course: "Введение в охрану труда",        date: "12.03.2026", type: "certificate", status: "valid", certNum: "УД-КТЖ-2026-400",  issueDate: "12.03.2026", expiryDate: "12.03.2029", fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза",  company: 'АО «КТЖ — Грузовые перевозки»' },
  { id: 3, name: "Акт о прохождении обучения",      course: "Промышленная безопасность",      date: "05.02.2026", type: "act",         status: "valid", certNum: "АКТ-КТЖ-2026-003",  issueDate: "05.02.2026", expiryDate: "—",         fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза",  company: 'АО «КТЖ — Грузовые перевозки»' },
];
const DOCS_KZ = [
  { id: 1, name: "Білімді тексеру хаттамасы № 156", course: "Қауіпсіздік және еңбекті қорғау", date: "12.06.2026", type: "protocol",    status: "valid", certNum: "ПРО-КТЖ-2026-156", issueDate: "12.06.2026", expiryDate: "—",         fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
  { id: 2, name: "Еңбекті қорғау куәлігі",          course: "Еңбекті қорғауға кіріспе",       date: "12.03.2026", type: "certificate", status: "valid", certNum: "УД-КТЖ-2026-400",  issueDate: "12.03.2026", expiryDate: "12.03.2029", fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
  { id: 3, name: "Оқытудан өту туралы акт",         course: "Өнеркәсіптік қауіпсіздік",       date: "05.02.2026", type: "act",         status: "valid", certNum: "АКТ-КТЖ-2026-003",  issueDate: "05.02.2026", expiryDate: "—",         fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
];

const OVERDUE_RU = [
  { id: 10, name: "Удостоверение по электробезопасности",   course: "Электробезопасность (1 группа)",  date: "15.01.2025", type: "certificate", status: "expired",     expiredDaysAgo: 483,  certNum: "УД-КТЖ-2025-312",  issueDate: "15.01.2025", expiryDate: "15.01.2026", fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза", company: 'АО «КТЖ — Грузовые перевозки»' },
  { id: 11, name: "Протокол ПДЭК — Пожарная безопасность", course: "Пожарно-технический минимум",      date: "—",          type: "protocol",    status: "failed",      attemptDate: "10.04.2026", score: 52, certNum: "ПРО-КТЖ-2026-089", issueDate: "10.04.2026", expiryDate: "—", fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза", company: 'АО «КТЖ — Грузовые перевозки»' },
  { id: 12, name: "Удостоверение по ОТ (продление)",        course: "Охрана труда (плановое)",          date: "—",          type: "certificate", status: "not_started", deadline: "30.06.2026", certNum: "—", issueDate: "—", expiryDate: "—", fio: "Алибеков Нурлан Серикович", position: "Машинист электровоза", company: 'АО «КТЖ — Грузовые перевозки»' },
];
const OVERDUE_KZ = [
  { id: 10, name: "Электр қауіпсіздігі куәлігі",           course: "Электр қауіпсіздігі (1 топ)",     date: "15.01.2025", type: "certificate", status: "expired",     expiredDaysAgo: 483,  certNum: "УД-КТЖ-2025-312",  issueDate: "15.01.2025", expiryDate: "15.01.2026", fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
  { id: 11, name: "ТДЭК хаттамасы — Өрт қауіпсіздігі",    course: "Өрт-техникалық минимум",           date: "—",          type: "protocol",    status: "failed",      attemptDate: "10.04.2026", score: 52, certNum: "ПРО-КТЖ-2026-089", issueDate: "10.04.2026", expiryDate: "—", fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
  { id: 12, name: "Еңбек қауіпсіздігі куәлігі (жаңарту)",  course: "Еңбек қауіпсіздігі (жоспарлы)",   date: "—",          type: "certificate", status: "not_started", deadline: "30.06.2026", certNum: "—", issueDate: "—", expiryDate: "—", fio: "Алибеков Нурлан Серикович", position: "Электровоз машинисі", company: '«КТЖ — Жүк тасымалы» АҚ' },
];

const STATUS_OVERDUE_CONFIG: Record<string, { label: string; labelKz: string; color: string; bg: string; icon: typeof AlertTriangle }> = {
  expired:     { label: "Просрочено",  labelKz: "Мерзімі өткен", color: "#EF4444", bg: "#FEF2F2", icon: XCircle },
  failed:      { label: "Не сдано",   labelKz: "Тапсырылмады",  color: "#F59E0B", bg: "#FFFBEB", icon: AlertTriangle },
  not_started: { label: "Не пройдено",labelKz: "Өтілмеген",     color: "#6B7280", bg: "#F3F4F6", icon: Clock },
};

type Doc = typeof DOCS_RU[0];
type OverdueDoc = typeof OVERDUE_RU[0];

// ─── QR-заглушка ─────────────────────────────────────────────────────────────
function QR({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg">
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
}

// ─── Комиссия (общая заглушка) ────────────────────────────────────────────────
const COMMISSION_MEMBERS = [
  { name: "Маратов Азамат Кенжебекович",  role: "Председатель"  },
  { name: "Сейткали Бауыржан Данярович",  role: "Член комиссии" },
  { name: "Петрова Елена Владимировна",   role: "Член комиссии" },
  { name: "Ахмет Нурлан Сейткалиевич",   role: "Секретарь"     },
];

// ─── Бланк протокола (одна колонка) ──────────────────────────────────────────
function ProtocolBlank({ doc, onBack, lang }: { doc: Doc | OverdueDoc; onBack: () => void; lang: string }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const chairman = COMMISSION_MEMBERS[0];
  const others   = COMMISSION_MEMBERS.slice(1);
  const protNum  = doc.certNum.replace("ПРО-КТЖ-2026-","").replace("ПРО-КТЖ-2025-","");

  return (
    <div style={{ background: "#F5F7FA", minHeight: "100%", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#374151" }}>
          ← {t("Назад","Артқа")}
        </button>
        <button onClick={() => window.print()} style={{ padding: "10px 28px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}>
          {t("РАСПЕЧАТАТЬ","БАСЫП ШЫҒАРУ")}
        </button>
      </div>

      <div style={{ background: "white", borderRadius: 12, padding: "48px 56px", maxWidth: 860, margin: "0 auto", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A" }}>
        <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", marginBottom: 28 }}>
          КТЖ — КОРПОРАТИВНЫЙ УЧЕБНЫЙ ЦЕНТР
        </div>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <div style={{ fontSize: 14, fontWeight: 700, textTransform: "uppercase", lineHeight: 1.5 }}>
            ПРОТОКОЛ ЗАСЕДАНИЯ ЭКЗАМЕНАЦИОННОЙ КОМИССИИ ПО ПРОВЕРКЕ<br/>
            ЗНАНИЙ ПО БЕЗОПАСНОСТИ И ОХРАНЕ ТРУДА РАБОТНИКОВ
          </div>
        </div>

        <div style={{ display: "flex", gap: 32, marginBottom: 28, fontSize: 13 }}>
          <div><strong>№ {protNum}</strong></div>
          <div>{doc.issueDate !== "—" ? doc.issueDate : doc.date !== "—" ? doc.date : "___________"}</div>
        </div>

        <div style={{ marginBottom: 20, fontSize: 13 }}>
          <div style={{ fontWeight: 700, textTransform: "uppercase", marginBottom: 10 }}>КОМИССИЯ В СОСТАВЕ:</div>
          <div style={{ display: "flex", gap: 32, marginBottom: 6 }}>
            <div style={{ width: 160, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
            <div>Директор / {chairman.name}</div>
          </div>
          {others.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 32, marginBottom: 6 }}>
              <div style={{ width: 160, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
              <div>Лектор / {m.name}</div>
            </div>
          ))}
        </div>

        <div style={{ fontSize: 13, marginBottom: 16, lineHeight: 1.7 }}>
          На основании приказа от "20" апреля 2026 года, № 395<br/>
          приняла экзамен и установила:
        </div>
        <div style={{ fontSize: 13, marginBottom: 20 }}>
          <strong>Вид проверки знаний:</strong> периодический
        </div>

        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, marginBottom: 28 }}>
          <thead>
            <tr style={{ background: "#F9FAFB" }}>
              {["Фамилия, имя, отчество","Наименование организации","Должность","Отметка о проверке знаний","Примечание"].map(h => (
                <th key={h} style={{ border: "1px solid #D1D5DB", padding: "10px 12px", fontWeight: 600, textAlign: "left", fontSize: 12 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{doc.fio}</td>
              <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{doc.company}</td>
              <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>{doc.position}</td>
              <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}>
                {(doc as any).score ? `${(doc as any).score}% — Не прошёл` : "Прошёл проверку знаний"}
              </td>
              <td style={{ border: "1px solid #D1D5DB", padding: "10px 12px" }}></td>
            </tr>
          </tbody>
        </table>

        <div style={{ fontSize: 13, marginBottom: 6 }}>
          <div style={{ display: "flex", gap: 32, marginBottom: 8 }}>
            <div style={{ width: 160, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
            <div>{chairman.name}</div>
          </div>
          {others.map((m, i) => (
            <div key={i} style={{ display: "flex", gap: 32, marginBottom: 8 }}>
              <div style={{ width: 160, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
              <div>{m.name}</div>
            </div>
          ))}
        </div>
        <div style={{ fontSize: 13, marginBottom: 24 }}>{doc.issueDate !== "—" ? doc.issueDate : "___________"}</div>

        <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
          {COMMISSION_MEMBERS.map((_, i) => <QR key={i}/>)}
        </div>

        <div style={{ fontSize: 10, color: "#9CA3AF", lineHeight: 1.6, borderTop: "1px solid #E5E7EB", paddingTop: 14 }}>
          Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
        </div>
      </div>
    </div>
  );
}

// ─── Бланк удостоверения (две колонки — удостоверение + протокол) ─────────────
function CertBlank({ doc, onBack, lang }: { doc: Doc | OverdueDoc; onBack: () => void; lang: string }) {
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const chairman = COMMISSION_MEMBERS[0];
  const others   = COMMISSION_MEMBERS.slice(1, 3);
  const certShort = doc.certNum.replace("УД-КТЖ-2026-","").replace("УД-КТЖ-2025-","");

  return (
    <div style={{ background: "#F5F7FA", minHeight: "100%", padding: 24 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "white", border: "1px solid #E5E7EB", borderRadius: 8, padding: "8px 16px", cursor: "pointer", fontSize: 13, color: "#374151" }}>
          ← {t("Назад","Артқа")}
        </button>
        <button onClick={() => window.print()} style={{ padding: "10px 28px", background: "#00B5CC", color: "white", border: "none", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 700, letterSpacing: "0.05em" }}>
          {t("РАСПЕЧАТАТЬ","БАСЫП ШЫҒАРУ")}
        </button>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, maxWidth: 1200, margin: "0 auto" }}>

        {/* ── ЛЕВАЯ: Удостоверение ─────────────────────────────────────── */}
        <div style={{ background: "white", borderRadius: 12, padding: "32px 28px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A" }}>
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", textAlign: "center", marginBottom: 4, letterSpacing: "0.04em" }}>
            АО «НК «КТЖ» — КОРПОРАТИВНЫЙ УЧЕБНЫЙ ЦЕНТР
          </div>
          <div style={{ borderTop: "2px solid #1A1A1A", borderBottom: "2px solid #1A1A1A", padding: "6px 0", textAlign: "center", marginBottom: 20 }}>
            <div style={{ fontSize: 20, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>УДОСТОВЕРЕНИЕ</div>
            <div style={{ fontSize: 11, color: "#6B7280" }}>по проверке знаний правил, норм и инструкций по безопасности и охране труда</div>
          </div>

          {/* Фото + данные */}
          <div style={{ display: "flex", gap: 16, marginBottom: 20 }}>
            <div style={{ width: 80, height: 100, background: "#E5E7EB", borderRadius: 4, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #D1D5DB" }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" fill="#9CA3AF"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" fill="#9CA3AF"/></svg>
            </div>
            <div style={{ flex: 1, fontSize: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4, lineHeight: 1.3 }}>{doc.fio}</div>
              <div style={{ color: "#6B7280", marginBottom: 1 }}>Должность</div>
              <div style={{ marginBottom: 6 }}>{doc.position}</div>
              <div style={{ color: "#6B7280", marginBottom: 1 }}>Место работы</div>
              <div style={{ marginBottom: 6 }}>{doc.company}</div>
              <div style={{ color: "#6B7280", marginBottom: 1 }}>Учебный центр</div>
              <div>КТЖ — Корпоративный учебный центр</div>
            </div>
          </div>

          <div style={{ padding: "10px 14px", background: "#F0FBFD", borderRadius: 6, borderLeft: "3px solid #00B5CC", marginBottom: 16 }}>
            <div style={{ fontSize: 10, color: "#6B7280", fontWeight: 600, textTransform: "uppercase", marginBottom: 3 }}>Сдал(а) экзамен на знание:</div>
            <div style={{ fontSize: 13, fontWeight: 700 }}>{doc.course}</div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 11, marginBottom: 16 }}>
            <div>
              <div style={{ color: "#6B7280", marginBottom: 2 }}>Удостоверение</div>
              <div style={{ fontWeight: 700 }}>№{certShort}</div>
            </div>
            <div>
              <div style={{ color: "#6B7280", marginBottom: 2 }}>Основание</div>
              <div>Протокол №156</div>
              <div style={{ color: "#9CA3AF" }}>от {doc.issueDate !== "—" ? doc.issueDate : "___"}</div>
            </div>
            <div>
              <div style={{ color: "#6B7280", marginBottom: 2 }}>Действителен до</div>
              <div style={{ fontWeight: 700 }}>{doc.expiryDate !== "—" ? doc.expiryDate : "—"}</div>
            </div>
          </div>

          <div style={{ fontSize: 11, marginBottom: 12 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#6B7280" }}>Председатель экзаменационной комиссии</span>
              <span style={{ fontWeight: 600 }}>ФИО</span>
            </div>
            <div style={{ color: "#00B5CC", fontSize: 10, marginBottom: 8 }}>✓ Подписано ЭЦП</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ color: "#6B7280" }}>Член комиссии</span>
              <span style={{ fontWeight: 600 }}>ФИО</span>
            </div>
            <div style={{ color: "#00B5CC", fontSize: 10 }}>✓ Подписано ЭЦП</div>
          </div>

          <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
            <QR/><QR/><QR/>
          </div>

          <div style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.5, borderTop: "1px solid #E5E7EB", paddingTop: 10 }}>
            Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
          </div>
        </div>

        {/* ── ПРАВАЯ: Протокол ─────────────────────────────────────────── */}
        <div style={{ background: "white", borderRadius: 12, padding: "32px 28px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", fontFamily: "Times New Roman, serif", color: "#1A1A1A" }}>
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", marginBottom: 20 }}>
            КТЖ — КОРПОРАТИВНЫЙ УЧЕБНЫЙ ЦЕНТР
          </div>
          <div style={{ textAlign: "center", marginBottom: 16 }}>
            <div style={{ fontSize: 13, fontWeight: 700, textTransform: "uppercase", lineHeight: 1.5 }}>
              ПРОТОКОЛ ЗАСЕДАНИЯ ЭКЗАМЕНАЦИОННОЙ КОМИССИИ ПО ПРОВЕРКЕ<br/>
              ЗНАНИЙ ПО БЕЗОПАСНОСТИ И ОХРАНЕ ТРУДА РАБОТНИКОВ
            </div>
          </div>
          <div style={{ display: "flex", gap: 24, marginBottom: 20, fontSize: 12 }}>
            <div><strong>№ 156</strong></div>
            <div>{doc.issueDate !== "—" ? doc.issueDate : "___________"}</div>
          </div>

          <div style={{ fontSize: 12, marginBottom: 16 }}>
            <div style={{ fontWeight: 700, textTransform: "uppercase", marginBottom: 8 }}>КОМИССИЯ В СОСТАВЕ:</div>
            <div style={{ display: "flex", gap: 20, marginBottom: 4 }}>
              <div style={{ width: 140, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
              <div>Директор / {chairman.name}</div>
            </div>
            {others.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 20, marginBottom: 4 }}>
                <div style={{ width: 140, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
                <div>Лектор / {m.name}</div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 12, marginBottom: 12, lineHeight: 1.6 }}>
            На основании приказа от "20" апреля 2026 года, № 395<br/>
            приняла экзамен и установила:
          </div>
          <div style={{ fontSize: 12, marginBottom: 16 }}><strong>Вид проверки знаний:</strong> периодический</div>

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
                <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{doc.fio}</td>
                <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{doc.company}</td>
                <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>{doc.position}</td>
                <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}>Прошёл проверку знаний</td>
                <td style={{ border: "1px solid #D1D5DB", padding: "7px 8px" }}></td>
              </tr>
            </tbody>
          </table>

          <div style={{ fontSize: 12, marginBottom: 6 }}>
            <div style={{ display: "flex", gap: 20, marginBottom: 6 }}>
              <div style={{ width: 140, fontWeight: 700 }}>ПРЕДСЕДАТЕЛЬ</div>
              <div>{chairman.name}</div>
            </div>
            {others.map((m, i) => (
              <div key={i} style={{ display: "flex", gap: 20, marginBottom: 6 }}>
                <div style={{ width: 140, fontWeight: 700 }}>ЧЛЕН КОМИССИИ</div>
                <div>{m.name}</div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 12, marginBottom: 20 }}>{doc.issueDate !== "—" ? doc.issueDate : "___________"}</div>

          <div style={{ display: "flex", gap: 10, marginBottom: 12, flexWrap: "wrap" }}>
            {COMMISSION_MEMBERS.map((_, i) => <QR key={i}/>)}
          </div>

          <div style={{ fontSize: 8.5, color: "#9CA3AF", lineHeight: 1.5, borderTop: "1px solid #E5E7EB", paddingTop: 10 }}>
            Данный документ согласно пункту 1 статьи 7 ЗРК от 7 января 2003 года №370-II «Об электронном документе и электронной цифровой подписи» равнозначен документу на бумажном носителе.
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function UserDocumentsPage() {
  const { lang } = useStore();
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const docs    = lang === "ru" ? DOCS_RU    : DOCS_KZ;
  const overdue = lang === "ru" ? OVERDUE_RU : OVERDUE_KZ;

  const [tab,       setTab]       = useState<"valid" | "overdue">("valid");
  const [printDoc,  setPrintDoc]  = useState<Doc | OverdueDoc | null>(null);
  const [printType, setPrintType] = useState<"protocol" | "certificate" | "act" | null>(null);

  const openBlank = (doc: Doc | OverdueDoc) => {
    setPrintDoc(doc);
    setPrintType(doc.type as any);
  };

  // ── Бланк открыт ──────────────────────────────────────────────────────────
  if (printDoc) {
    const onBack = () => { setPrintDoc(null); setPrintType(null); };
    if (printType === "certificate") {
      return <CertBlank doc={printDoc} onBack={onBack} lang={lang}/>;
    }
    return <ProtocolBlank doc={printDoc} onBack={onBack} lang={lang}/>;
  }

  const s: Record<string, React.CSSProperties> = {
    page:    { padding: 24, background: "#F5F7FA", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif" },
    table:   { width: "100%", borderCollapse: "collapse" as const, background: "white", borderRadius: 12, overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #E8ECF0" },
    th:      { padding: "14px 16px", fontSize: 12, color: "#6B7280", fontWeight: 600, textAlign: "left" as const, borderBottom: "1px solid #E8ECF0", background: "#F9FAFB" },
    td:      { padding: "14px 16px", fontSize: 13, color: "#1A1A1A", borderBottom: "1px solid #F3F4F6" },
    iconBtn: { padding: "6px 12px", background: "none", border: "1px solid #E8ECF0", borderRadius: 7, cursor: "pointer", color: "#374151", display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, fontWeight: 500 },
  };

  const typeLabel = (type: string) =>
    type === "protocol" ? t("Протокол","Хаттама") :
    type === "certificate" ? t("Удостоверение","Куәлік") :
    t("Акт","Акт");

  const typeIcon = (type: string) =>
    type === "certificate" ? <Award size={15} color="#00B5CC"/> : <FileText size={15} color="#00B5CC"/>;

  return (
    <div style={s.page}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#1A1A1A" }}>
          {t("Мои документы","Менің құжаттарым")}
        </h2>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 4, background: "white", border: "1px solid #E5E7EB", borderRadius: 10, padding: 4, marginBottom: 20, width: "fit-content" }}>
        <button onClick={() => setTab("valid")} style={{ padding: "8px 20px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, background: tab==="valid" ? "#00B5CC" : "transparent", color: tab==="valid" ? "white" : "#6B7280" }}>
          {t("Актуальные","Өзекті")}
          <span style={{ marginLeft: 6, background: tab==="valid" ? "rgba(255,255,255,0.25)" : "#F3F4F6", color: tab==="valid" ? "white" : "#6B7280", borderRadius: 10, padding: "1px 7px", fontSize: 11 }}>{docs.length}</span>
        </button>
        <button onClick={() => setTab("overdue")} style={{ padding: "8px 20px", borderRadius: 7, border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 6, background: tab==="overdue" ? "#EF4444" : "transparent", color: tab==="overdue" ? "white" : "#EF4444" }}>
          <AlertTriangle size={13}/>
          {t("Просроченные / Не сданные","Мерзімі өткен / Тапсырылмады")}
          <span style={{ background: tab==="overdue" ? "rgba(255,255,255,0.25)" : "#FEF2F2", color: tab==="overdue" ? "white" : "#EF4444", borderRadius: 10, padding: "1px 7px", fontSize: 11 }}>{overdue.length}</span>
        </button>
      </div>

      {/* Актуальные */}
      {tab === "valid" && (
        <table style={s.table}>
          <thead>
            <tr>
              <th style={s.th}>{t("Тип","Түр")}</th>
              <th style={s.th}>{t("Документ","Құжат")}</th>
              <th style={s.th}>{t("Курс","Курс")}</th>
              <th style={s.th}>{t("Дата","Күні")}</th>
              <th style={s.th}>{t("Действителен до","Жарамдылық")}</th>
              <th style={s.th}></th>
            </tr>
          </thead>
          <tbody>
            {docs.map(doc => (
              <tr key={doc.id}
                style={{ borderBottom: "1px solid #F3F4F6", cursor: "pointer" }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.background = "#F8FFFE"}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.background = "white"}
              >
                <td style={s.td}>
                  <span style={{ padding: "3px 8px", borderRadius: 6, fontSize: 11, fontWeight: 600, background: "#E0F7FA", color: "#00B5CC" }}>
                    {typeLabel(doc.type)}
                  </span>
                </td>
                <td style={s.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    {typeIcon(doc.type)}
                    <span style={{ fontWeight: 500 }}>{doc.name}</span>
                  </div>
                </td>
                <td style={{ ...s.td, color: "#6B7280", maxWidth: 200, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{doc.course}</td>
                <td style={{ ...s.td, color: "#6B7280" }}>{doc.issueDate}</td>
                <td style={{ ...s.td, color: doc.expiryDate !== "—" ? "#10B981" : "#9CA3AF", fontWeight: doc.expiryDate !== "—" ? 600 : 400 }}>{doc.expiryDate}</td>
                <td style={s.td}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <button
                      onClick={e => { e.stopPropagation(); openBlank(doc); }}
                      title={t("Открыть бланк","Бланкті ашу")}
                      style={{ background: "none", border: "none", cursor: "pointer", padding: 4, borderRadius: 6, color: "#00B5CC", display: "flex", alignItems: "center" }}
                    >
                      <FileText size={15}/>
                    </button>
                    <button style={{ ...s.iconBtn }}><Download size={13}/>PDF</button>
                    <ChevronRight size={15} color="#D1D5DB"/>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Просроченные */}
      {tab === "overdue" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {overdue.map(doc => {
            const cfg  = STATUS_OVERDUE_CONFIG[doc.status];
            const Icon = cfg.icon;
            const showBlank = doc.status !== "not_started" && doc.certNum !== "—";
            return (
              <div key={doc.id} style={{ background: "white", borderRadius: 12, border: `1px solid ${doc.status==="expired" ? "#FCA5A5" : doc.status==="failed" ? "#FCD34D" : "#E5E7EB"}`, boxShadow: "0 1px 4px rgba(0,0,0,0.04)", padding: "16px 20px" }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ width: 40, height: 40, borderRadius: 10, background: cfg.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
                      <Icon size={18} color={cfg.color}/>
                    </div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: "#1A1A1A", marginBottom: 3 }}>{doc.name}</div>
                      <div style={{ fontSize: 12, color: "#6B7280" }}>{doc.course}</div>
                      <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap" as const, gap: 8 }}>
                        {doc.status === "expired" && (
                          <>
                            <span style={{ fontSize: 12, color: "#6B7280" }}>{t("Выдано:","Берілді:")} {doc.date}</span>
                            <span style={{ fontSize: 12, color: "#EF4444", fontWeight: 500 }}>• {t(`Просрочено на ${(doc as any).expiredDaysAgo} дн.`,`${(doc as any).expiredDaysAgo} күн өткен`)}</span>
                          </>
                        )}
                        {doc.status === "failed" && (
                          <>
                            <span style={{ fontSize: 12, color: "#6B7280" }}>{t("Попытка:","Әрекет:")} {(doc as any).attemptDate}</span>
                            <span style={{ fontSize: 12, color: "#F59E0B", fontWeight: 500 }}>• {t(`Результат: ${(doc as any).score}% (нужно 80%)`,`Нәтиже: ${(doc as any).score}% (80% керек)`)}</span>
                          </>
                        )}
                        {doc.status === "not_started" && (
                          <span style={{ fontSize: 12, color: "#EF4444", fontWeight: 500 }}>{t(`Дедлайн: ${(doc as any).deadline}`,`Мерзім: ${(doc as any).deadline}`)}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexDirection: "column" as const, alignItems: "flex-end", gap: 8, flexShrink: 0 }}>
                    <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, background: cfg.bg, color: cfg.color, whiteSpace: "nowrap" as const }}>
                      {lang==="ru" ? cfg.label : cfg.labelKz}
                    </span>
                    <div style={{ display: "flex", gap: 6 }}>
                      {showBlank && (
                        <button
                          onClick={() => openBlank(doc)}
                          title={t("Открыть бланк","Бланкті ашу")}
                          style={{ padding: "6px 12px", background: "#E8F9FC", color: "#00B5CC", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}
                        >
                          <FileText size={13}/>{t("Бланк","Бланк")}
                        </button>
                      )}
                      {doc.status === "failed" && (
                        <button style={{ padding: "6px 14px", background: "#F59E0B", color: "white", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                          {t("Пересдать","Қайта тапсыру")}
                        </button>
                      )}
                      {doc.status === "expired" && (
                        <button style={{ padding: "6px 14px", background: "#EF4444", color: "white", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                          {t("Записаться","Жазылу")}
                        </button>
                      )}
                      {doc.status === "not_started" && (
                        <button style={{ padding: "6px 14px", background: "#00B5CC", color: "white", border: "none", borderRadius: 7, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                          {t("Начать","Бастау")}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
