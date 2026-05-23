import { useState } from "react";
import { useStore } from "../../lib/store";

const DOCS_RU = [
  { name: "Протокол № 12 — Электробезопасность", date: "10.06.2026", type: "protocol", status: "signed" },
  { name: "Акт о прохождении инструктажа — июнь", date: "08.06.2026", type: "act", status: "pending" },
  { name: "Приказ о направлении на обучение", date: "01.06.2026", type: "order", status: "signed" },
  { name: "Протокол № 11 — Охрана труда", date: "20.05.2026", type: "protocol", status: "signed" },
  { name: "Акт о прохождении инструктажа — май", date: "18.05.2026", type: "act", status: "signed" },
];
const DOCS_KZ = [
  { name: "№ 12 хаттама — Электр қауіпсіздігі", date: "10.06.2026", type: "protocol", status: "signed" },
  { name: "Нұсқама өту актісі — маусым", date: "08.06.2026", type: "act", status: "pending" },
  { name: "Оқуға жіберу туралы бұйрық", date: "01.06.2026", type: "order", status: "signed" },
  { name: "№ 11 хаттама — Еңбек қауіпсіздігі", date: "20.05.2026", type: "protocol", status: "signed" },
  { name: "Нұсқама өту актісі — мамыр", date: "18.05.2026", type: "act", status: "signed" },
];

const TYPE_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  protocol: { bg: "#EEF6FF", color: "#3B82F6", ru: "Протокол", kz: "Хаттама" },
  act:      { bg: "#FFF7ED", color: "#F59E0B", ru: "Акт", kz: "Акт" },
  order:    { bg: "#F5F3FF", color: "#8B5CF6", ru: "Приказ", kz: "Бұйрық" },
};
const STATUS_MAP: Record<string, { bg: string; color: string; ru: string; kz: string }> = {
  signed:  { bg: "#EEF9F5", color: "#10B981", ru: "Подписан", kz: "Қол қойылды" },
  pending: { bg: "#FFF7ED", color: "#F59E0B", ru: "Ожидает подписи", kz: "Қол күтеді" },
};

export default function EnterpriseDocumentsPage() {
  const lang = useStore((s) => s.lang);
  const [showSmsModal, setShowSmsModal] = useState(false);
  const [smsCode, setSmsCode] = useState("");
  const [smsSent, setSmsSent] = useState(false);
  const t = (ru: string, kz: string) => lang === "ru" ? ru : kz;
  const docs = lang === "ru" ? DOCS_RU : DOCS_KZ;

  const handleSign = () => setShowSmsModal(true);
  const handleSendSms = () => setSmsSent(true);
  const handleConfirm = () => { setShowSmsModal(false); setSmsCode(""); setSmsSent(false); };

  const s: Record<string, React.CSSProperties> = {
    page: { padding: "24px", background: "#F5F7FA", minHeight: "100vh" },
    topBar: { display: "flex", gap: "12px", marginBottom: "24px" },
    btn: { padding: "10px 22px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: 500, color: "#1A1A1A" },
    table: { background: "white", borderRadius: "12px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", overflow: "hidden" },
    thead: { display: "flex", background: "#F9FAFB", borderBottom: "1px solid #E5E7EB" },
    th: { padding: "12px 16px", fontSize: "12px", color: "#6B7280", fontWeight: 600 },
    tr: { display: "flex", borderBottom: "1px solid #E5E7EB", alignItems: "center" },
    td: { padding: "12px 16px", fontSize: "13px", color: "#1A1A1A" },
    badge: { padding: "3px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 600 },
    signBtn: { padding: "6px 14px", background: "#00B5CC", color: "white", border: "none", borderRadius: "6px", cursor: "pointer", fontSize: "12px", fontWeight: 600 },
    dlBtn: { padding: "6px 14px", background: "white", border: "1px solid #E5E7EB", borderRadius: "6px", cursor: "pointer", fontSize: "12px" },
    // modal
    overlay: { position: "fixed" as const, inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000 },
    modal: { background: "white", borderRadius: "16px", padding: "32px", width: "400px", maxWidth: "95vw", textAlign: "center" as const },
    modalTitle: { fontSize: "18px", fontWeight: 700, marginBottom: "8px", color: "#1A1A1A" },
    modalSub: { fontSize: "13px", color: "#6B7280", marginBottom: "24px" },
    codeInput: { width: "100%", padding: "14px", textAlign: "center" as const, fontSize: "24px", letterSpacing: "12px", border: "2px solid #E5E7EB", borderRadius: "10px", outline: "none", boxSizing: "border-box" as const, marginBottom: "16px" },
    smsBtn: { width: "100%", padding: "12px", background: "#00B5CC", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "15px", fontWeight: 600, marginBottom: "12px" },
    cancelBtn: { width: "100%", padding: "10px", background: "white", border: "1px solid #E5E7EB", borderRadius: "8px", cursor: "pointer", fontSize: "14px" },
  };

  return (
    <div style={s.page}>
      <div style={s.topBar}>
        <button style={s.btn}>{t("Запросить документ", "Құжат сұрау")}</button>
        <button style={s.btn}>{t("Скачать все", "Барлығын жүктеу")}</button>
      </div>

      <div style={s.table}>
        <div style={s.thead}>
          <div style={{ ...s.th, flex: 3 }}>{t("Документ", "Құжат")}</div>
          <div style={{ ...s.th, flex: 1 }}>{t("Тип", "Түрі")}</div>
          <div style={{ ...s.th, width: 120 }}>{t("Дата", "Күні")}</div>
          <div style={{ ...s.th, width: 150 }}>{t("Статус", "Мәртебе")}</div>
          <div style={{ ...s.th, width: 160 }}></div>
        </div>
        {docs.map((doc, i) => {
          const tp = TYPE_MAP[doc.type];
          const st = STATUS_MAP[doc.status];
          return (
            <div key={i} style={{ ...s.tr, background: "white" }}>
              <div style={{ ...s.td, flex: 3, fontWeight: 500 }}>{doc.name}</div>
              <div style={{ ...s.td, flex: 1 }}>
                <span style={{ ...s.badge, background: tp.bg, color: tp.color }}>
                  {lang === "ru" ? tp.ru : tp.kz}
                </span>
              </div>
              <div style={{ ...s.td, width: 120, color: "#6B7280" }}>{doc.date}</div>
              <div style={{ ...s.td, width: 150 }}>
                <span style={{ ...s.badge, background: st.bg, color: st.color }}>
                  {lang === "ru" ? st.ru : st.kz}
                </span>
              </div>
              <div style={{ ...s.td, width: 160, display: "flex", gap: "8px" }}>
                {doc.status === "pending" && (
                  <button style={s.signBtn} onClick={handleSign}>
                    {t("Подписать", "Қол қою")}
                  </button>
                )}
                <button style={s.dlBtn}>PDF</button>
              </div>
            </div>
          );
        })}
      </div>

      {showSmsModal && (
        <div style={s.overlay} onClick={() => setShowSmsModal(false)}>
          <div style={s.modal} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: "36px", marginBottom: "12px" }}>🔐</div>
            <div style={s.modalTitle}>{t("Подпись документа", "Құжатқа қол қою")}</div>
            <div style={s.modalSub}>
              {smsSent
                ? t("Введите код из SMS, отправленного на ваш номер", "SMS кодын енгізіңіз")
                : t("Для подписания документа подтвердите личность через SMS", "Құжатқа қол қою үшін SMS арқылы жеке басыңызды растаңыз")
              }
            </div>
            {smsSent ? (
              <>
                <input
                  style={s.codeInput}
                  maxLength={6}
                  placeholder="000000"
                  value={smsCode}
                  onChange={e => setSmsCode(e.target.value.replace(/\D/g, ""))}
                />
                <button style={s.smsBtn} onClick={handleConfirm} disabled={smsCode.length < 4}>
                  {t("Подтвердить и подписать", "Растап қол қою")}
                </button>
              </>
            ) : (
              <button style={s.smsBtn} onClick={handleSendSms}>
                {t("Получить код по SMS", "SMS арқылы код алу")}
              </button>
            )}
            <button style={s.cancelBtn} onClick={() => setShowSmsModal(false)}>
              {t("Отмена", "Бас тарту")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
