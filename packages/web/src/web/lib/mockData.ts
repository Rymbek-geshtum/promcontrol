export interface Course {
  id: string;
  title: string;
  titleKz: string;
  module: 'general' | 'special';
  description: string;
  descriptionKz: string;
  hoursLogged: number;
  totalHours: number;
  status: 'not_started' | 'in_progress' | 'completed';
  score?: number;
  certNumber?: string;
  modules: CourseModule[];
}

export interface CourseModule {
  id: string;
  title: string;
  type: 'video' | 'document' | 'interactive';
  duration: number; // minutes
  completed: boolean;
}

export const COURSES: Course[] = [
  {
    id: 'c1',
    title: 'Закон РК «О гражданской защите»',
    titleKz: 'ҚР «Азаматтық қорғау туралы» Заңы',
    module: 'general',
    description: 'Основы гражданской защиты, права и обязанности работников.',
    descriptionKz: 'Азаматтық қорғаудың негіздері, қызметкерлердің құқықтары мен міндеттері.',
    hoursLogged: 32,
    totalHours: 40,
    status: 'in_progress',
    modules: [
      { id: 'm1', title: 'Глава 1. Общие положения', type: 'document', duration: 60, completed: true },
      { id: 'm2', title: 'Глава 2. Государственная система', type: 'video', duration: 90, completed: true },
      { id: 'm3', title: 'Глава 3. Права и обязанности', type: 'document', duration: 75, completed: true },
      { id: 'm4', title: 'Интерактивный сценарий: ЧС на путях', type: 'interactive', duration: 120, completed: false },
      { id: 'm5', title: 'Глава 4. Ответственность', type: 'document', duration: 45, completed: false },
    ],
  },
  {
    id: 'c2',
    title: 'Правила безопасности на железнодорожном транспорте',
    titleKz: 'Теміржол көлігіндегі қауіпсіздік ережелері',
    module: 'special',
    description: 'Отраслевые правила МЧС РК. Приказ № 332.',
    descriptionKz: 'ҚР ТЖМ салалық ережелері. № 332 бұйрық.',
    hoursLogged: 40,
    totalHours: 40,
    status: 'completed',
    score: 92,
    certNumber: 'КТЖ-2024-001247',
    modules: [
      { id: 'm6', title: 'Раздел 1. Основные требования', type: 'document', duration: 90, completed: true },
      { id: 'm7', title: 'Раздел 2. Грузоподъёмные краны', type: 'video', duration: 120, completed: true },
      { id: 'm8', title: 'Раздел 3. Сосуды под давлением', type: 'document', duration: 90, completed: true },
      { id: 'm9', title: 'ПЛА: Разбор аварийных ситуаций', type: 'interactive', duration: 150, completed: true },
    ],
  },
  {
    id: 'c3',
    title: 'Противопожарная безопасность',
    titleKz: 'Өрт қауіпсіздігі',
    module: 'special',
    description: 'Правила пожарной безопасности для объектов КТЖ.',
    descriptionKz: 'КТЖ объектілеріндегі өрт қауіпсіздігі ережелері.',
    hoursLogged: 0,
    totalHours: 40,
    status: 'not_started',
    modules: [
      { id: 'm10', title: 'Нормативная база', type: 'document', duration: 60, completed: false },
      { id: 'm11', title: 'Практика эвакуации', type: 'video', duration: 90, completed: false },
    ],
  },
];

export interface ExamQuestion {
  id: string;
  text: string;
  textKz: string;
  options: { id: string; text: string; textKz: string }[];
  correctId: string;
  topic: string;
  topicKz: string;
}

// Weak topics stored per user (keyed by userId or 'default')
export const WEAK_TOPICS_KEY = 'ktj_weak_topics';

export const EXAM_QUESTIONS: ExamQuestion[] = [
  {
    id: 'q1',
    topic: 'Комиссия ПДЭК',
    topicKz: 'ТДЭК комиссиясы',
    text: 'Что такое ПДЭК?',
    textKz: 'ТДЭК дегеніміз не?',
    options: [
      { id: 'a', text: 'Постоянно действующая экзаменационная комиссия', textKz: 'Тұрақты жұмыс істейтін емтихан комиссиясы' },
      { id: 'b', text: 'Производственный департамент экономического контроля', textKz: 'Экономикалық бақылау өндірістік департаменті' },
      { id: 'c', text: 'Плановый департамент эксплуатации и контроля', textKz: 'Жоспарлы пайдалану және бақылау департаменті' },
      { id: 'd', text: 'Правила допуска эксплуатации крановых установок', textKz: 'Кран қондырғыларын пайдалану рұқсаттары' },
    ],
    correctId: 'a',
  },
  {
    id: 'q2',
    topic: 'Нормативы и пороги',
    topicKz: 'Нормативтер мен шектер',
    text: 'Минимальный порог прохождения экзамена по ПБ в РК составляет:',
    textKz: 'ҚР-да ПҚ бойынша емтиханды тапсырудың минималды шегі:',
    options: [
      { id: 'a', text: '60%', textKz: '60%' },
      { id: 'b', text: '70%', textKz: '70%' },
      { id: 'c', text: '80%', textKz: '80%' },
      { id: 'd', text: '90%', textKz: '90%' },
    ],
    correctId: 'c',
  },
  {
    id: 'q3',
    topic: 'Нормативные акты',
    topicKz: 'Нормативтік актілер',
    text: 'Какой нормативный акт регулирует промышленную безопасность на ж/д транспорте РК?',
    textKz: 'ҚР теміржол көлігіндегі өнеркәсіптік қауіпсіздікті қандай нормативтік акт реттейді?',
    options: [
      { id: 'a', text: 'Приказ МЧС РК № 332', textKz: 'ҚР ТЖМ № 332 бұйрығы' },
      { id: 'b', text: 'Закон РК № 209-III', textKz: 'ҚР № 209-III Заңы' },
      { id: 'c', text: 'Постановление Правительства № 120', textKz: 'Үкімет қаулысы № 120' },
      { id: 'd', text: 'СТ РК ISO 45001', textKz: 'СТ РК ISO 45001' },
    ],
    correctId: 'a',
  },
  {
    id: 'q4',
    topic: 'Нормативы и пороги',
    topicKz: 'Нормативтер мен шектер',
    text: 'Минимальное количество академических часов для первичного курса:',
    textKz: 'Бастапқы курс үшін ең аз академиялық сағат саны:',
    options: [
      { id: 'a', text: '20 часов', textKz: '20 сағат' },
      { id: 'b', text: '30 часов', textKz: '30 сағат' },
      { id: 'c', text: '40 часов', textKz: '40 сағат' },
      { id: 'd', text: '80 часов', textKz: '80 сағат' },
    ],
    correctId: 'c',
  },
  {
    id: 'q5',
    topic: 'Комиссия ПДЭК',
    topicKz: 'ТДЭК комиссиясы',
    text: 'Что должен содержать протокол заседания ПДЭК?',
    textKz: 'ТДЭК мәжілісінің хаттамасы нені қамтуы керек?',
    options: [
      { id: 'a', text: 'Только оценки слушателей', textKz: 'Тек тыңдаушылардың бағалары' },
      { id: 'b', text: 'ФИО, должность, оценка, номер удостоверения, подписи членов комиссии', textKz: 'Аты-жөні, лауазымы, баға, куәлік нөмірі, комиссия мүшелерінің қолдары' },
      { id: 'c', text: 'Только подписи преподавателей', textKz: 'Тек оқытушылардың қолдары' },
      { id: 'd', text: 'Список присутствовавших без оценок', textKz: 'Қатысушылар тізімі бағасыз' },
    ],
    correctId: 'b',
  },
  {
    id: 'q6',
    topic: 'Пожарная безопасность',
    topicKz: 'Өрт қауіпсіздігі',
    text: 'Первая помощь при обнаружении задымления в тоннеле:',
    textKz: 'Туннельдегі түтінді анықтаған кезде алғашқы көмек:',
    options: [
      { id: 'a', text: 'Продолжить движение', textKz: 'Қозғалысты жалғастыру' },
      { id: 'b', text: 'Немедленно остановить состав, сообщить диспетчеру, эвакуировать пассажиров', textKz: 'Дереу поезды тоқтату, диспетчерге хабарлау, жолаушыларды эвакуациялау' },
      { id: 'c', text: 'Ускорить выезд из тоннеля', textKz: 'Туннельден шығуды жеделдету' },
      { id: 'd', text: 'Ждать указания от проводника', textKz: 'Проводниктің нұсқауын күту' },
    ],
    correctId: 'b',
  },
  {
    id: 'q7',
    topic: 'Средства защиты (СИЗ)',
    topicKz: 'Қорғану құралдары (ЖҚҚ)',
    text: 'СИЗ расшифровывается как:',
    textKz: 'ЖҚҚ дегеніміз:',
    options: [
      { id: 'a', text: 'Система инфраструктурной защиты', textKz: 'Инфрақұрылымдық қорғау жүйесі' },
      { id: 'b', text: 'Средство индивидуальной защиты', textKz: 'Жеке қорғану құралы' },
      { id: 'c', text: 'Стандарт инженерной защиты', textKz: 'Инженерлік қорғаудың стандарты' },
      { id: 'd', text: 'Система измерения защитных параметров', textKz: 'Қорғаудың өлшем жүйесі' },
    ],
    correctId: 'b',
  },
  {
    id: 'q8',
    topic: 'Электронные документы',
    topicKz: 'Электрондық құжаттар',
    text: 'QR-код на удостоверении предназначен для:',
    textKz: 'Куәліктегі QR-код не үшін арналған:',
    options: [
      { id: 'a', text: 'Декоративных целей', textKz: 'Безендіру мақсатында' },
      { id: 'b', text: 'Проверки подлинности удостоверения через реестр', textKz: 'Тіркелім арқылы куәліктің шынайылығын тексеру' },
      { id: 'c', text: 'Доступа к курсу', textKz: 'Курсқа кіру' },
      { id: 'd', text: 'Хранения личных данных', textKz: 'Жеке деректерді сақтау' },
    ],
    correctId: 'b',
  },
  {
    id: 'q9',
    topic: 'Контроль и проверки',
    topicKz: 'Бақылау және тексерулер',
    text: 'При проверке МЧС учебный центр обязан предоставить:',
    textKz: 'ТЖМ тексеруінде оқу орталығы міндетті түрде ұсынуы керек:',
    options: [
      { id: 'a', text: 'Только учебные программы', textKz: 'Тек оқу бағдарламалары' },
      { id: 'b', text: 'Единый реестр обученных сотрудников и протоколы ПДЭК', textKz: 'Оқытылған қызметкерлердің бірыңғай тіркелімі және ТДЭК хаттамалары' },
      { id: 'c', text: 'Только дипломы преподавателей', textKz: 'Тек оқытушылардың дипломдары' },
      { id: 'd', text: 'Отчёт о финансовых расходах', textKz: 'Қаржылық шығындар туралы есеп' },
    ],
    correctId: 'b',
  },
  {
    id: 'q10',
    topic: 'Электронные документы',
    topicKz: 'Электрондық құжаттар',
    text: 'ЭЦП (электронно-цифровая подпись) в РК выдаётся через:',
    textKz: 'ҚР-да ЭЦҚ (электрондық цифрлық қолтаңба) арқылы беріледі:',
    options: [
      { id: 'a', text: 'Местный банк', textKz: 'Жергілікті банк' },
      { id: 'b', text: 'НУЦ РК (Национальный удостоверяющий центр)', textKz: 'ҚР ҰКО (Ұлттық куәландырушы орталық)' },
      { id: 'c', text: 'Налоговые органы', textKz: 'Салық органдары' },
      { id: 'd', text: 'Министерство образования', textKz: 'Білім министрлігі' },
    ],
    correctId: 'b',
  },
];

export const EMPLOYEES = [
  { id: 'e1', name: 'Алибеков Нурлан Серикович', iin: '850312350012', title: 'Машинист электровоза', branch: 'Алматинский филиал', status: 'certified', certNo: 'КТЖ-2024-001247', expire: '2026-05-15' },
  { id: 'e2', name: 'Жаксыбеков Арман Данияр', iin: '900605400123', title: 'Помощник машиниста', branch: 'Алматинский филиал', status: 'in_progress', certNo: '', expire: '' },
  { id: 'e3', name: 'Мухамедова Зарина Сейткали', iin: '951120350456', title: 'Инженер по ОТ', branch: 'Астанинский филиал', status: 'certified', certNo: 'КТЖ-2024-001248', expire: '2026-05-15' },
  { id: 'e4', name: 'Сатыбалдиев Ержан Болат', iin: '870330300789', title: 'Начальник станции', branch: 'Карагандинский филиал', status: 'expired', certNo: 'КТЖ-2023-000892', expire: '2024-05-10' },
  { id: 'e5', name: 'Тлеубаева Гульнар Асан', iin: '920715400111', title: 'Диспетчер движения', branch: 'Шымкентский филиал', status: 'certified', certNo: 'КТЖ-2024-001249', expire: '2026-05-15' },
  { id: 'e6', name: 'Кожамбердиев Руслан Марат', iin: '881001350222', title: 'Электромеханик', branch: 'Карагандинский филиал', status: 'not_started', certNo: '', expire: '' },
  { id: 'e7', name: 'Байгалиева Дана Сейт', iin: '940318300333', title: 'Кладовщик ГСМ', branch: 'Актюбинский филиал', status: 'certified', certNo: 'КТЖ-2024-001250', expire: '2026-05-15' },
  { id: 'e8', name: 'Омаров Тимур Каиркен', iin: '860920400444', title: 'Мастер ПЧ', branch: 'Астанинский филиал', status: 'in_progress', certNo: '', expire: '' },
];

export const PROTOCOLS = [
  {
    id: 'p1', number: '2024-КТЖ-047', date: '2024-05-15',
    student: 'Алибеков Нурлан Серикович', course: 'Правила безопасности на ж/д транспорте',
    score: 92, status: 'pass', certNo: 'КТЖ-2024-001247',
    branch: 'Алматинский филиал', title: 'Машинист электровоза',
    commission: ['Жумабеков С.А. — Председатель', 'Сейткалиева А.М. — Секретарь', 'Байгалиев К.Т. — Член'],
    signatures: [
      { name: 'Жумабеков С.А.', signed: true, date: '2024-05-15' },
      { name: 'Сейткалиева А.М.', signed: false, date: '' },
    ],
  },
  {
    id: 'p2', number: '2024-КТЖ-046', date: '2024-05-14',
    student: 'Мухамедова Зарина Сейткали', course: 'Закон РК «О гражданской защите»',
    score: 87, status: 'pass', certNo: 'КТЖ-2024-001248',
    branch: 'Астанинский филиал', title: 'Инженер по ОТ',
    commission: ['Жумабеков С.А. — Председатель', 'Сейткалиева А.М. — Секретарь'],
    signatures: [
      { name: 'Жумабеков С.А.', signed: true, date: '2024-05-14' },
      { name: 'Сейткалиева А.М.', signed: true, date: '2024-05-14' },
    ],
  },
  {
    id: 'p3', number: '2024-КТЖ-048', date: '2024-05-16',
    student: 'Жаксыбеков Арман Данияр', course: 'Правила безопасности на ж/д транспорте',
    score: 65, status: 'fail', certNo: '',
    branch: 'Алматинский филиал', title: 'Помощник машиниста',
    commission: ['Жумабеков С.А. — Председатель', 'Сейткалиева А.М. — Секретарь'],
    signatures: [
      { name: 'Жумабеков С.А.', signed: false, date: '' },
      { name: 'Сейткалиева А.М.', signed: false, date: '' },
    ],
  },
];

export const BRANCH_STATS = [
  { name: 'Алматинский филиал', branch: 'Алматинский', employees: 124, compliant: 98, certIssued: 87, overdue: 8, total: 124, certified: 98, inProgress: 18, expired: 8, passRate: 89 },
  { name: 'Астанинский филиал', branch: 'Астанинский', employees: 87, compliant: 71, certIssued: 65, overdue: 4, total: 87, certified: 71, inProgress: 12, expired: 4, passRate: 92 },
  { name: 'Карагандинский филиал', branch: 'Карагандинский', employees: 65, compliant: 48, certIssued: 43, overdue: 7, total: 65, certified: 48, inProgress: 10, expired: 7, passRate: 82 },
  { name: 'Шымкентский филиал', branch: 'Шымкентский', employees: 43, compliant: 38, certIssued: 36, overdue: 1, total: 43, certified: 38, inProgress: 4, expired: 1, passRate: 94 },
  { name: 'Актюбинский филиал', branch: 'Актюбинский', employees: 35, compliant: 28, certIssued: 25, overdue: 2, total: 35, certified: 28, inProgress: 5, expired: 2, passRate: 88 },
];

export const CERTIFICATES = [
  { id: 'c1', number: 'KTJ-2025-001234', recipientName: 'Ахметов Серик Болатович', course: 'Охрана труда и ТБ', type: 'HSE Basic', score: 92, issueDate: '2025-01-15', expiryDate: '2026-01-15', signedBy: 'Жумабеков С.А.', status: 'active' },
  { id: 'c2', number: 'KTJ-2025-001235', recipientName: 'Байжанова Алия Нурлановна', course: 'Пожарная безопасность', type: 'Fire Safety', score: 88, issueDate: '2025-01-20', expiryDate: '2026-01-20', signedBy: 'Сейткалиева А.М.', status: 'active' },
  { id: 'c3', number: 'KTJ-2024-009821', recipientName: 'Жаксыбеков Арман Данияр', course: 'Правила безопасности на ж/д', type: 'Rail Safety', score: 75, issueDate: '2024-03-10', expiryDate: '2025-03-10', signedBy: 'Жумабеков С.А.', status: 'expired' },
  { id: 'c4', number: 'KTJ-2025-001302', recipientName: 'Мусин Данияр Ермекович', course: 'Электробезопасность', type: 'Electrical Safety', score: 95, issueDate: '2025-02-05', expiryDate: '2026-02-05', signedBy: 'Жумабеков С.А.', status: 'active' },
  { id: 'c5', number: 'KTJ-2025-001450', recipientName: 'Сейтжанова Гульнара', course: 'Охрана труда и ТБ', type: 'HSE Basic', score: 81, issueDate: '2025-03-01', expiryDate: '2026-03-01', signedBy: 'Сейткалиева А.М.', status: 'active' },
  { id: 'c6', number: 'KTJ-2025-001501', recipientName: 'Рахимов Бауыржан', course: 'Радиационная безопасность', type: 'Radiation Safety', score: 67, issueDate: '2025-03-15', expiryDate: '2026-03-15', signedBy: 'Жумабеков С.А.', status: 'active' },
];

export const AUDIT_LOG = [
  { timestamp: '2025-03-15 14:32:11', type: 'sign', action: 'Protocol KTJ-2025-001234 signed by Жумабеков С.А.', user: 'jumbakov@ktj.kz' },
  { timestamp: '2025-03-15 13:18:44', type: 'auth', action: 'User login successful', user: 'a.akhmetov@ktj.kz' },
  { timestamp: '2025-03-15 12:05:30', type: 'cert', action: 'Certificate KTJ-2025-001501 issued', user: 'system' },
  { timestamp: '2025-03-14 16:45:22', type: 'sign', action: 'Protocol KTJ-2024-009821 signed by Сейткалиева А.М.', user: 'seitkalieva@ktj.kz' },
  { timestamp: '2025-03-14 15:30:10', type: 'auth', action: 'Failed login attempt (3rd)', user: 'unknown' },
  { timestamp: '2025-03-14 11:22:05', type: 'cert', action: 'Certificate KTJ-2025-001450 issued', user: 'system' },
  { timestamp: '2025-03-13 09:14:33', type: 'auth', action: 'User login successful', user: 'r.bauyrjan@ktj.kz' },
  { timestamp: '2025-03-12 17:55:19', type: 'sign', action: 'Protocol KTJ-2025-001302 signed by Жумабеков С.А.', user: 'jumbakov@ktj.kz' },
];
