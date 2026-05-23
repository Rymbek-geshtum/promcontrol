import { useStore } from '../../lib/store';
import { COURSES } from '../../lib/mockData';
import { Award, Download, QrCode, CheckCircle } from 'lucide-react';

// Minimal QR-like visual (SVG pattern)
function QRMock({ value }: { value: string }) {
  const seed = value.split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  const cells = Array.from({ length: 7 }, (_, r) =>
    Array.from({ length: 7 }, (_, c) => ((seed * (r + 1) * (c + 1)) % 3) < 1)
  );
  return (
    <div className="inline-block bg-white p-1.5 rounded">
      {cells.map((row, r) => (
        <div key={r} className="flex">
          {row.map((on, c) => (
            <div key={c} className={`w-2 h-2 ${on ? 'bg-black' : 'bg-white'}`} />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function CertificatePage() {
  const { lang, user } = useStore();
  const completed = COURSES.filter(c => c.status === 'completed' && c.certNumber);

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white flex items-center gap-3">
          <Award size={24} className="text-[#E8A020]" />
          {lang === 'ru' ? 'Мои удостоверения' : 'Менің куәліктерім'}
        </h1>
        <p className="text-[#4A7FA5] text-sm mt-1">{lang === 'ru' ? 'Выданные удостоверения о прохождении аттестации' : 'Берілген аттестациядан өткен куәліктер'}</p>
      </div>

      {completed.map(course => (
        <div key={course.id} className="mb-6">
          {/* Certificate Card */}
          <div className="bg-gradient-to-r from-[#0A1628] to-[#0D1F3C] border border-[#E8A020]/40 rounded-2xl overflow-hidden">
            {/* Header stripe */}
            <div className="h-2 bg-gradient-to-r from-[#E8A020] to-[#F0C040]" />
            <div className="p-8">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <img src="/ktj-logo.png" alt="КТЖ" className="h-6 object-contain opacity-90" />
                    <span className="text-[10px] text-[#4A7FA5] font-medium uppercase tracking-widest">
                      {lang === 'ru' ? 'Учебный центр КТЖ' : 'КТЖ Оқу орталығы'}
                    </span>
                  </div>
                  <h2 className="text-xs text-[#E8A020] font-bold uppercase tracking-widest mt-4 mb-2">
                    {lang === 'ru' ? 'Удостоверение о прохождении аттестации' : 'Аттестациядан өткені туралы куәлік'}
                  </h2>
                  <p className="text-lg font-bold text-white">{user?.name}</p>
                  <p className="text-sm text-[#8AAEC8] mt-1">{user?.title}</p>
                  <p className="text-xs text-[#4A7FA5]">{user?.branch}</p>

                  <div className="mt-4 space-y-1">
                    <p className="text-xs text-[#4A7FA5]">{lang === 'ru' ? 'Прошёл(а) аттестацию по программе:' : 'Бағдарлама бойынша аттестациядан өтті:'}</p>
                    <p className="text-sm font-semibold text-white">{lang === 'ru' ? course.title : course.titleKz}</p>
                    <p className="text-xs text-[#4A7FA5]">{lang === 'ru' ? 'В соответствии с Приказом МЧС РК № 332' : 'ТЖМ ҚР № 332 бұйрығына сәйкес'}</p>
                  </div>

                  <div className="flex gap-6 mt-5">
                    <div>
                      <p className="text-[10px] text-[#4A7FA5]">{lang === 'ru' ? 'Оценка' : 'Баға'}</p>
                      <p className="text-lg font-bold text-green-400">{course.score}%</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#4A7FA5]">{lang === 'ru' ? 'Дата выдачи' : 'Берілген күні'}</p>
                      <p className="text-sm font-semibold text-white">15.05.2024</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#4A7FA5]">{lang === 'ru' ? 'Действительно до' : 'Жарамды'}</p>
                      <p className="text-sm font-semibold text-white">15.05.2027</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#4A7FA5]">ИИН</p>
                      <p className="text-sm font-mono text-white">{user?.iin}</p>
                    </div>
                  </div>
                </div>

                {/* QR Block */}
                <div className="flex-shrink-0 text-center ml-8">
                  <QRMock value={course.certNumber || 'KTJ-CERT'} />
                  <p className="text-[10px] text-[#4A7FA5] mt-2">{lang === 'ru' ? 'Проверить подлинность' : 'Шынайылықты тексеру'}</p>
                  <p className="text-[10px] font-mono text-[#E8A020] mt-1">{course.certNumber}</p>
                </div>
              </div>

              {/* Commission signatures */}
              <div className="mt-6 pt-5 border-t border-[#1A3050]">
                <p className="text-[10px] text-[#4A7FA5] mb-3 uppercase tracking-wider">{lang === 'ru' ? 'Подписи комиссии ПДЭК' : 'ТДЭК комиссиясының қолдары'}</p>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { role: lang === 'ru' ? 'Председатель ПДЭК' : 'ТДЭК Төрағасы', name: 'Жумабеков С.А.' },
                    { role: lang === 'ru' ? 'Секретарь' : 'Хатшы', name: 'Сейткалиева А.М.' },
                    { role: lang === 'ru' ? 'Член комиссии' : 'Комиссия мүшесі', name: 'Байгалиев К.Т.' },
                  ].map(sig => (
                    <div key={sig.name}>
                      <p className="text-[10px] text-[#4A7FA5]">{sig.role}</p>
                      <div className="h-px bg-[#1A3050] mt-2 mb-1" />
                      <p className="text-xs text-white">{sig.name}</p>
                      <div className="flex items-center gap-1 mt-0.5">
                        <CheckCircle size={10} className="text-green-400" />
                        <span className="text-[10px] text-green-400">{lang === 'ru' ? 'ЭЦП' : 'ЭЦҚ'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 mt-5">
                <button className="flex items-center gap-2 px-4 py-2 bg-[#E8A020] text-[#050D1A] rounded-lg text-xs font-bold hover:bg-[#F0B030] transition">
                  <Download size={14} />
                  {lang === 'ru' ? 'Скачать PDF' : 'PDF жүктеу'}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-[#1A3050] border border-[#2A4060] rounded-lg text-xs text-[#8AAEC8] hover:bg-[#1E3A5F] transition">
                  <QrCode size={14} />
                  {lang === 'ru' ? 'Показать QR' : 'QR көрсету'}
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      {completed.length === 0 && (
        <div className="text-center py-16 text-[#2A4060]">
          <Award size={40} className="mx-auto mb-3 opacity-30" />
          <p>{lang === 'ru' ? 'Пока нет удостоверений' : 'Куәліктер жоқ'}</p>
        </div>
      )}
    </div>
  );
}
