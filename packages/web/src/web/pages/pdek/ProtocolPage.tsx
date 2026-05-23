import { useState } from 'react';
import { useParams, useLocation } from 'wouter';
import { useStore } from '../../lib/store';
import { PROTOCOLS } from '../../lib/mockData';

type NCAState = 'idle' | 'connecting' | 'connected' | 'signing' | 'signed' | 'error';

export default function ProtocolPage() {
  const { id } = useParams<{ id: string }>();
  const { lang } = useStore();
  const [, navigate] = useLocation();
  const protocol = PROTOCOLS.find(p => p.id === id) || PROTOCOLS[0];

  const [ncaState, setNcaState] = useState<NCAState>('idle');
  const [sigs, setSigs] = useState(protocol.signatures);

  const t = (ru: string, kz: string) => lang === 'ru' ? ru : kz;

  const handleNCAConnect = async () => {
    setNcaState('connecting');
    await new Promise(r => setTimeout(r, 1500));
    setNcaState('connected');
  };

  const handleSign = async () => {
    setNcaState('signing');
    await new Promise(r => setTimeout(r, 2000));
    setSigs(prev => prev.map((s: any) => {
      if (!s.signed) return { ...s, signed: true, date: new Date().toISOString().slice(0, 10) };
      return s;
    }));
    setNcaState('signed');
  };

  const allSigned = sigs.every((s: any) => s.signed);

  const s: Record<string, React.CSSProperties> = {
    page:       { padding: '24px', background: '#F5F7FA', minHeight: '100vh', fontFamily: 'Inter, sans-serif', maxWidth: '900px' },
    backBtn:    { display: 'flex', alignItems: 'center', gap: '6px', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', padding: '8px 16px', cursor: 'pointer', fontSize: '13px', color: '#6B7280', marginBottom: '20px' },
    card:       { background: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '16px' },
    cardTitle:  { fontSize: '11px', fontWeight: 700, color: '#00B5CC', textTransform: 'uppercase' as const, letterSpacing: '0.08em', marginBottom: '16px' },
    grid2:      { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' },
    fieldLbl:   { fontSize: '11px', color: '#9CA3AF', marginBottom: '3px' },
    fieldVal:   { fontSize: '14px', color: '#1A1A1A', fontWeight: 500 },
    protocolTop:{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0' },
    badgeGreen: { display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '3px 10px', borderRadius: '20px', background: '#ECFDF5', color: '#10B981', fontWeight: 600 },
    badgeRed:   { display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '3px 10px', borderRadius: '20px', background: '#FEF2F2', color: '#EF4444', fontWeight: 600 },
    badgeYellow:{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '11px', padding: '3px 10px', borderRadius: '20px', background: '#FFFBEB', color: '#F59E0B', fontWeight: 600 },
    scoreCircle:{ width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: 700 },
    sigRow:     { display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', borderRadius: '8px', background: '#F9FAFB', border: '1px solid #E5E7EB', marginBottom: '8px' },
    avatar:     { width: '32px', height: '32px', borderRadius: '50%', background: '#E0F7FA', color: '#00B5CC', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '12px', flexShrink: 0 },
    ncaCard:    { background: '#FFFBEB', borderRadius: '12px', padding: '20px', border: '1px solid #FDE68A', boxShadow: '0 1px 4px rgba(0,0,0,0.06)', marginBottom: '16px' },
    ncaTitle:   { fontSize: '13px', fontWeight: 700, color: '#92400E', marginBottom: '12px' },
    connectBtn: { padding: '10px 20px', background: 'white', border: '1px solid #FCD34D', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', color: '#92400E', fontWeight: 600 },
    signBtn:    { padding: '10px 22px', background: '#00B5CC', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 700 },
    codeBlock:  { background: '#F3F4F6', borderRadius: '6px', padding: '10px 12px', fontSize: '11px', fontFamily: 'monospace', color: '#6B7280', wordBreak: 'break-all' as const, marginBottom: '12px', border: '1px solid #E5E7EB' },
    actionRow:  { display: 'flex', gap: '12px' },
    dlBtn:      { padding: '10px 22px', background: '#00B5CC', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', fontWeight: 600 },
    printBtn:   { padding: '10px 22px', background: 'white', border: '1px solid #E5E7EB', borderRadius: '8px', cursor: 'pointer', fontSize: '14px', color: '#374151' },
  };

  return (
    <div style={s.page}>
      <button style={s.backBtn} onClick={() => navigate('/pdek')}>
        ‹ {t('К списку протоколов', 'Хаттамалар тізіміне')}
      </button>

      {/* Protocol header */}
      <div style={s.card}>
        <div style={{ borderTop: '3px solid #00B5CC', margin: '-24px -24px 20px', borderRadius: '12px 12px 0 0' }} />
        <div style={s.protocolTop}>
          <div>
            <div style={{ fontSize: '11px', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
              {t('Учебный центр КТЖ', 'КТЖ Оқу орталығы')}
            </div>
            <div style={{ fontSize: '15px', fontWeight: 700, color: '#00B5CC', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {t('Протокол заседания ПДЭК', 'ТДЭК мәжілісінің хаттамасы')}
            </div>
            <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '4px' }}>
              {t('По результатам аттестации по промышленной безопасности', 'Өнеркәсіптік қауіпсіздік аттестациясының нәтижелері бойынша')}
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{t('Номер протокола', 'Хаттама нөмірі')}</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#1A1A1A', fontFamily: 'monospace' }}>{protocol.number}</div>
            <div style={{ fontSize: '12px', color: '#6B7280', marginTop: '2px' }}>{protocol.date}</div>
          </div>
        </div>
      </div>

      {/* 2-col: student + result */}
      <div style={s.grid2}>
        <div style={s.card}>
          <div style={s.cardTitle}>{t('Данные слушателя', 'Тыңдаушы деректері')}</div>
          {[
            { label: t('ФИО', 'Аты-жөні'), value: protocol.student },
            { label: t('Должность', 'Лауазымы'), value: protocol.title },
            { label: t('Место работы', 'Жұмыс орны'), value: protocol.branch },
            { label: t('Курс', 'Курс'), value: protocol.course },
          ].map(f => (
            <div key={f.label} style={{ marginBottom: '12px' }}>
              <div style={s.fieldLbl}>{f.label}</div>
              <div style={s.fieldVal}>{f.value}</div>
            </div>
          ))}
        </div>

        <div style={s.card}>
          <div style={s.cardTitle}>{t('Результат экзамена', 'Емтихан нәтижесі')}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px' }}>
            <div style={{
              ...s.scoreCircle,
              background: protocol.status === 'pass' ? '#ECFDF5' : '#FEF2F2',
              color: protocol.status === 'pass' ? '#10B981' : '#EF4444',
            }}>
              {protocol.score}%
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: '14px', color: protocol.status === 'pass' ? '#10B981' : '#EF4444' }}>
                {protocol.status === 'pass' ? t('✓ АТТЕСТОВАН', '✓ АТТЕСТАТТАЛДЫ') : t('✗ НЕ АТТЕСТОВАН', '✗ АТТЕСТАТТАЛМАДЫ')}
              </div>
              <div style={{ fontSize: '12px', color: '#9CA3AF', marginTop: '2px' }}>{t('Порог: 80%', 'Шек: 80%')}</div>
            </div>
          </div>
          <div style={s.fieldLbl}>{t('Номер удостоверения', 'Куәлік нөмірі')}</div>
          <div style={{ ...s.fieldVal, fontFamily: 'monospace' }}>{protocol.certNo || '—'}</div>
        </div>
      </div>

      {/* Commission signatures */}
      <div style={s.card}>
        <div style={s.cardTitle}>{t('Состав комиссии ПДЭК', 'ТДЭК комиссиясының құрамы')}</div>
        {sigs.map((sig: any, i: number) => (
          <div key={i} style={s.sigRow}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={s.avatar}>{sig.name.split(' ')[0][0]}</div>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 500, color: '#1A1A1A' }}>{sig.name}</div>
                <div style={{ fontSize: '11px', color: '#9CA3AF' }}>{(protocol.commission[i] || '').split('—')[1]?.trim()}</div>
              </div>
            </div>
            <div>
              {sig.signed
                ? <span style={s.badgeGreen}>✓ {t('ЭЦП', 'ЭЦҚ')} {sig.date}</span>
                : <span style={s.badgeYellow}>⏳ {t('Ожидает', 'Күтуде')}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* NCA signing */}
      {!allSigned && (
        <div style={s.ncaCard}>
          <div style={s.ncaTitle}>🔐 {t('Подписание ЭЦП через NCALayer', 'NCALayer арқылы ЭЦҚ қол қою')}</div>

          {ncaState === 'idle' && (
            <div>
              <div style={{ fontSize: '13px', color: '#78350F', marginBottom: '12px' }}>
                {t('Подключитесь к NCALayer для подписания. Убедитесь, что приложение запущено.',
                   'Қол қою үшін NCALayer-ге қосылыңыз. Қолданба іске қосылғанына көз жеткізіңіз.')}
              </div>
              <div style={{ fontSize: '12px', color: '#9CA3AF', marginBottom: '12px' }}>
                ws://127.0.0.1:13579 — {t('не подключено', 'қосылмаған')}
              </div>
              <button style={s.connectBtn} onClick={handleNCAConnect}>
                🔗 {t('Подключить NCALayer', 'NCALayer қосу')}
              </button>
            </div>
          )}

          {ncaState === 'connecting' && (
            <div style={{ fontSize: '13px', color: '#78350F' }}>
              ⏳ {t('Подключение к NCALayer...', 'NCALayer-ге қосылуда...')}
            </div>
          )}

          {ncaState === 'connected' && (
            <div>
              <div style={{ fontSize: '12px', color: '#10B981', marginBottom: '10px' }}>
                ✓ ws://127.0.0.1:13579 — {t('подключено', 'қосылды')}
              </div>
              <div style={s.codeBlock}>
                {`{"action":"signData","version":"1.0","token":"${protocol.number}","data":"${btoa(protocol.student + protocol.date + protocol.score)}"}`}
              </div>
              <button style={s.signBtn} onClick={handleSign}>
                🔏 {t('Подписать ЭЦП', 'ЭЦҚ қол қою')}
              </button>
            </div>
          )}

          {ncaState === 'signing' && (
            <div style={{ fontSize: '13px', color: '#78350F' }}>
              ⏳ {t('Подписание CMS/PKCS#7...', 'CMS/PKCS#7 қол қоюда...')}
            </div>
          )}

          {ncaState === 'signed' && (
            <div style={{ fontSize: '13px', color: '#10B981', fontWeight: 600 }}>
              ✓ {t('Протокол успешно подписан ЭЦП!', 'Хаттамаға ЭЦҚ сәтті қол қойылды!')}
            </div>
          )}
        </div>
      )}

      {/* Actions */}
      <div style={s.actionRow}>
        <button style={s.dlBtn}>⬇ {t('Скачать PDF', 'PDF жүктеу')}</button>
        <button style={s.printBtn}>🖨️ {t('Печать', 'Басып шығару')}</button>
      </div>
    </div>
  );
}
