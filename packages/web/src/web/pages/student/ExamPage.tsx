import { useState, useEffect, useRef } from 'react';
import { useParams, useLocation } from 'wouter';
import { useStore } from '../../lib/store';
import { EXAM_QUESTIONS, WEAK_TOPICS_KEY } from '../../lib/mockData';
import { Camera, AlertTriangle, CheckCircle, XCircle, Clock, Shield, Brain } from 'lucide-react';

function shuffleArray<T>(arr: T[]): T[] {
  return [...arr].sort(() => Math.random() - 0.5);
}

function getWeakTopics(userId: string): string[] {
  try {
    const raw = localStorage.getItem(`${WEAK_TOPICS_KEY}_${userId}`);
    return raw ? JSON.parse(raw) : [];
  } catch { return []; }
}

function saveWeakTopics(userId: string, topics: string[]) {
  localStorage.setItem(`${WEAK_TOPICS_KEY}_${userId}`, JSON.stringify(topics));
}

function buildQuestions(userId: string) {
  const weak = getWeakTopics(userId);
  const allShuffled = shuffleArray(EXAM_QUESTIONS);
  let pool: typeof EXAM_QUESTIONS;
  if (weak.length > 0) {
    const weakQs = allShuffled.filter(q => weak.includes(q.topic));
    const others = allShuffled.filter(q => !weak.includes(q.topic));
    // Put weak-topic questions first, then fill up to 10
    pool = [...weakQs, ...others].slice(0, 10);
  } else {
    pool = allShuffled.slice(0, 10);
  }
  return pool.map(q => ({ ...q, options: shuffleArray(q.options) }));
}

export default function ExamPage() {
  const { id } = useParams<{ id: string }>();
  const { lang, user } = useStore();
  const [, navigate] = useLocation();

  const userId = user?.id || 'student';
  const weakTopics = getWeakTopics(userId);
  const isRetake = weakTopics.length > 0;

  const [phase, setPhase] = useState<'verify' | 'exam' | 'result'>('verify');
  const [webcamGranted, setWebcamGranted] = useState(false);
  const [questions] = useState(() => buildQuestions(userId));
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [current, setCurrent] = useState(0);
  const [tabWarnings, setTabWarnings] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60 * 30); // 30 min
  const [score, setScore] = useState(0);
  const [weakFound, setWeakFound] = useState<string[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (phase !== 'exam') return;
    const timer = setInterval(() => setTimeLeft(t => {
      if (t <= 1) { handleSubmit(); return 0; }
      return t - 1;
    }), 1000);
    return () => clearInterval(timer);
  }, [phase]);

  // Tab switch detection
  useEffect(() => {
    if (phase !== 'exam') return;
    const handler = () => setTabWarnings(w => w + 1);
    document.addEventListener('visibilitychange', handler);
    return () => document.removeEventListener('visibilitychange', handler);
  }, [phase]);

  // Disable copy/paste
  useEffect(() => {
    if (phase !== 'exam') return;
    const block = (e: Event) => e.preventDefault();
    document.addEventListener('copy', block);
    document.addEventListener('cut', block);
    document.addEventListener('contextmenu', block);
    return () => {
      document.removeEventListener('copy', block);
      document.removeEventListener('cut', block);
      document.removeEventListener('contextmenu', block);
    };
  }, [phase]);

  const startWebcam = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) videoRef.current.srcObject = stream;
      setWebcamGranted(true);
    } catch {
      setWebcamGranted(true); // allow without camera for demo
    }
  };

  const handleSubmit = () => {
    const correct = questions.filter(q => answers[q.id] === q.correctId).length;
    const pct = Math.round((correct / questions.length) * 100);
    setScore(pct);
    // Collect failed topics
    const failed = questions
      .filter(q => answers[q.id] !== q.correctId)
      .map(q => q.topic);
    const uniqueFailed = [...new Set(failed)];
    setWeakFound(uniqueFailed);
    if (pct < 80) {
      // Save weak topics for next retake
      saveWeakTopics(userId, uniqueFailed);
    } else {
      // Passed — clear weak topics
      saveWeakTopics(userId, []);
    }
    setPhase('result');
  };

  const fmt = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  if (phase === 'verify') {
    return (
      <div className="min-h-full bg-[#050D1A] flex items-center justify-center p-8">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#E8A020]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield size={32} className="text-[#E8A020]" />
            </div>
            <h1 className="text-xl font-bold text-white">{lang === 'ru' ? 'Верификация перед экзаменом' : 'Емтихан алдындағы тексеру'}</h1>
            <p className="text-[#4A7FA5] text-sm mt-2">{lang === 'ru' ? 'Для начала экзамена необходима идентификация личности' : 'Емтиханды бастау үшін жеке басты сәйкестендіру қажет'}</p>
          </div>

          <div className="bg-[#0A1628] border border-[#1A3050] rounded-xl p-6 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <Camera size={18} className="text-[#E8A020]" />
              <p className="text-sm font-medium text-white">{lang === 'ru' ? 'Верификация через камеру' : 'Камера арқылы тексеру'}</p>
            </div>
            <div className="aspect-video bg-[#050D1A] rounded-lg overflow-hidden mb-3 flex items-center justify-center border border-[#1A3050]">
              <video ref={videoRef} autoPlay muted className="w-full h-full object-cover" />
              {!webcamGranted && (
                <div className="absolute flex flex-col items-center text-center">
                  <Camera size={32} className="text-[#2A4060] mb-2" />
                  <p className="text-xs text-[#4A7FA5]">{lang === 'ru' ? 'Камера не активна' : 'Камера белсенді емес'}</p>
                </div>
              )}
            </div>
            <button onClick={startWebcam} className="w-full py-2 bg-[#1A3050] hover:bg-[#1E3A5F] rounded-lg text-sm text-white transition">
              {webcamGranted ? `✓ ${lang === 'ru' ? 'Камера активна' : 'Камера белсенді'}` : `${lang === 'ru' ? 'Активировать камеру' : 'Камераны белсендіру'}`}
            </button>
          </div>

          <div className="bg-[#0A1628] border border-[#1A3050] rounded-xl p-5 mb-6 space-y-2">
            <p className="text-xs font-medium text-[#8AAEC8] mb-3">{lang === 'ru' ? 'Правила экзамена:' : 'Емтихан ережелері:'}</p>
            {[
              lang === 'ru' ? '⏱ Время: 30 минут на 10 вопросов' : '⏱ Уақыт: 10 сұраққа 30 минут',
              lang === 'ru' ? '📵 Запрещено переключать вкладки' : '📵 Қойындыларды ауыстыруға тыйым',
              lang === 'ru' ? '🚫 Копирование текста заблокировано' : '🚫 Мәтінді көшіруге тыйым',
              lang === 'ru' ? '✅ Порог сдачи: 80% правильных ответов' : '✅ Тапсыру шегі: 80% дұрыс жауап',
              lang === 'ru' ? '📷 Случайные снимки в процессе экзамена' : '📷 Емтихан барысындағы кездейсоқ суреттер',
            ].map(r => <p key={r} className="text-xs text-[#4A7FA5]">{r}</p>)}
          </div>

          {isRetake && (
            <div className="bg-[#00B5CC]/10 border border-[#00B5CC]/30 rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Brain size={14} className="text-[#00B5CC]" />
                <p className="text-[#00B5CC] font-medium text-sm">{lang === 'ru' ? 'Режим AI-пересдачи' : 'AI-қайта тапсыру режимі'}</p>
              </div>
              <p className="text-xs text-[#4A7FA5] mb-2">{lang === 'ru' ? 'Слабые темы предыдущей попытки:' : 'Алдыңғы әрекеттің әлсіз тақырыптары:'}</p>
              <div className="flex flex-wrap gap-1.5">
                {weakTopics.map(t => (
                  <span key={t} className="text-xs bg-[#00B5CC]/20 text-[#00B5CC] px-2 py-0.5 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={() => setPhase('exam')}
            className="w-full bg-[#E8A020] text-[#050D1A] font-bold py-3 rounded-xl text-sm hover:bg-[#F0B030] transition"
          >
            {isRetake ? (lang === 'ru' ? 'Начать пересдачу' : 'Қайта тапсыруды бастау') : (lang === 'ru' ? 'Начать экзамен' : 'Емтиханды бастау')}
          </button>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const passed = score >= 80;
    return (
      <div className="min-h-full bg-[#050D1A] flex items-center justify-center p-8">
        <div className="max-w-md w-full text-center">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${passed ? 'bg-green-400/20' : 'bg-red-400/20'}`}>
            {passed ? <CheckCircle size={40} className="text-green-400" /> : <XCircle size={40} className="text-red-400" />}
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">
            {passed
              ? (lang === 'ru' ? 'Экзамен сдан!' : 'Емтихан тапсырылды!')
              : (lang === 'ru' ? 'Экзамен не сдан' : 'Емтихан тапсырылмады')}
          </h1>
          <p className={`text-4xl font-bold mb-4 ${passed ? 'text-green-400' : 'text-red-400'}`}>{score}%</p>
          <p className="text-[#4A7FA5] text-sm mb-2">{lang === 'ru' ? 'Правильных ответов' : 'Дұрыс жауаптар'}: {questions.filter(q => answers[q.id] === q.correctId).length} / {questions.length}</p>
          {tabWarnings > 0 && <p className="text-yellow-400 text-xs mb-2">⚠️ {lang === 'ru' ? `Зафиксировано переключений вкладок: ${tabWarnings}` : `Қойынды ауыстыру тіркелді: ${tabWarnings}`}</p>}
          <p className="text-[#4A7FA5] text-xs mb-6">{lang === 'ru' ? 'Порог: 80%' : 'Шек: 80%'} • {passed ? '✓' : '✗'}</p>

          {/* Retake mode banner */}
          {isRetake && (
            <div className="bg-[#00B5CC]/10 border border-[#00B5CC]/30 rounded-xl p-4 mb-4 text-left flex items-start gap-3">
              <Brain size={16} className="text-[#00B5CC] mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-[#00B5CC] font-medium text-sm mb-1">{lang === 'ru' ? 'AI-адаптированная пересдача' : 'AI-бейімделген қайта тапсыру'}</p>
                <p className="text-xs text-[#4A7FA5]">{lang === 'ru' ? 'Вопросы были подобраны по вашим слабым темам' : 'Сұрақтар сіздің әлсіз тақырыптарыңыз бойынша таңдалды'}</p>
              </div>
            </div>
          )}

          {passed && (
            <div className="bg-green-400/10 border border-green-400/30 rounded-xl p-4 mb-6 text-left">
              <p className="text-green-400 font-medium text-sm mb-1">{lang === 'ru' ? '✓ Протокол ПДЭК формируется...' : '✓ ТДЭК хаттамасы жасалуда...'}</p>
              <p className="text-xs text-[#4A7FA5]">{lang === 'ru' ? 'Удостоверение будет доступно после подписания протокола членами комиссии' : 'Куәлік комиссия мүшелері хаттамаға қол қойғаннан кейін қол жетімді болады'}</p>
            </div>
          )}

          {!passed && weakFound.length > 0 && (
            <div className="bg-[#1A0A00] border border-orange-400/30 rounded-xl p-4 mb-6 text-left">
              <div className="flex items-center gap-2 mb-3">
                <Brain size={14} className="text-orange-400" />
                <p className="text-orange-400 font-medium text-sm">{lang === 'ru' ? 'AI-анализ: слабые темы' : 'AI-талдау: әлсіз тақырыптар'}</p>
              </div>
              <div className="space-y-1.5">
                {weakFound.map(t => (
                  <div key={t} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400 flex-shrink-0" />
                    <span className="text-xs text-[#8AAEC8]">{t}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-[#4A7FA5] mt-3">{lang === 'ru' ? '→ При следующей пересдаче акцент будет сделан на этих разделах' : '→ Келесі қайта тапсыруда осы бөлімдерге баса назар аударылады'}</p>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={() => navigate('/student')} className="flex-1 py-3 bg-[#0A1628] border border-[#1A3050] rounded-xl text-sm text-white hover:bg-[#1A3050] transition">
              {lang === 'ru' ? 'На главную' : 'Басты бетке'}
            </button>
            {passed && (
              <button onClick={() => navigate('/student/certificates')} className="flex-1 py-3 bg-[#E8A020] text-[#050D1A] font-bold rounded-xl text-sm hover:bg-[#F0B030] transition">
                {lang === 'ru' ? 'Мои удостоверения' : 'Менің куәліктерім'}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  const q = questions[current];
  return (
    <div className="min-h-full bg-[#050D1A] flex flex-col select-none">
      {/* Exam Header */}
      <div className="bg-[#0A1628] border-b border-[#1A3050] px-6 py-3 flex items-center justify-between flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
          <span className="text-xs font-bold text-white uppercase tracking-wider">{lang === 'ru' ? 'РЕЖИМ ЭКЗАМЕНА' : 'ЕМТИХАН РЕЖИМІ'}</span>
        </div>
        <div className="flex items-center gap-4">
          {tabWarnings > 0 && (
            <div className="flex items-center gap-2 bg-yellow-400/20 border border-yellow-400/40 rounded-lg px-3 py-1.5">
              <AlertTriangle size={12} className="text-yellow-400" />
              <span className="text-xs text-yellow-400">{lang === 'ru' ? `Предупреждений: ${tabWarnings}` : `Ескерту: ${tabWarnings}`}</span>
            </div>
          )}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg ${timeLeft < 300 ? 'bg-red-400/20' : 'bg-[#1A3050]'}`}>
            <Clock size={12} className={timeLeft < 300 ? 'text-red-400' : 'text-[#8AAEC8]'} />
            <span className={`text-sm font-mono font-bold ${timeLeft < 300 ? 'text-red-400' : 'text-white'}`}>{fmt(timeLeft)}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Camera size={12} className="text-green-400" />
            <span className="text-xs text-green-400">{lang === 'ru' ? 'Камера' : 'Камера'}</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="flex-shrink-0">
        <div className="flex">
          {questions.map((_, i) => (
            <div key={i} className={`flex-1 h-1 ${i < current ? 'bg-[#E8A020]' : i === current ? 'bg-[#E8A020]/50' : 'bg-[#1A3050]'}`} />
          ))}
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-2xl">
          <p className="text-xs text-[#4A7FA5] mb-2">{lang === 'ru' ? 'Вопрос' : 'Сұрақ'} {current + 1} / {questions.length}</p>
          <h2 className="text-lg font-semibold text-white mb-6">{lang === 'ru' ? q.text : q.textKz}</h2>
          <div className="space-y-3">
            {q.options.map(opt => (
              <button
                key={opt.id}
                onClick={() => setAnswers(a => ({ ...a, [q.id]: opt.id }))}
                className={`w-full text-left px-5 py-4 rounded-xl border text-sm transition ${
                  answers[q.id] === opt.id
                    ? 'border-[#E8A020] bg-[#E8A020]/10 text-white font-medium'
                    : 'border-[#1A3050] bg-[#0A1628] text-[#8AAEC8] hover:border-[#2A4060] hover:text-white'
                }`}
              >
                <span className={`inline-block w-6 h-6 rounded-full border text-center text-xs font-bold mr-3 ${answers[q.id] === opt.id ? 'border-[#E8A020] text-[#E8A020]' : 'border-[#2A4060] text-[#4A7FA5]'}`}>
                  {opt.id.toUpperCase()}
                </span>
                {lang === 'ru' ? opt.text : opt.textKz}
              </button>
            ))}
          </div>

          <div className="flex justify-between mt-8">
            <button
              onClick={() => setCurrent(c => Math.max(0, c - 1))}
              disabled={current === 0}
              className="px-6 py-2.5 bg-[#0A1628] border border-[#1A3050] rounded-lg text-sm text-[#8AAEC8] hover:bg-[#1A3050] disabled:opacity-30 transition"
            >
              ← {lang === 'ru' ? 'Назад' : 'Артқа'}
            </button>
            {current < questions.length - 1 ? (
              <button
                onClick={() => setCurrent(c => c + 1)}
                disabled={!answers[q.id]}
                className="px-6 py-2.5 bg-[#E8A020] text-[#050D1A] rounded-lg text-sm font-bold disabled:opacity-30 hover:bg-[#F0B030] transition"
              >
                {lang === 'ru' ? 'Далее' : 'Келесі'} →
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="px-6 py-2.5 bg-green-500 text-white rounded-lg text-sm font-bold hover:bg-green-400 transition"
              >
                {lang === 'ru' ? 'Завершить экзамен ✓' : 'Емтиханды аяқтау ✓'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
