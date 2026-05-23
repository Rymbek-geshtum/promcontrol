export type Lang = 'ru' | 'kz';

export const t: Record<string, Record<Lang, string>> = {
  // Nav
  dashboard: { ru: 'Главная', kz: 'Басты бет' },
  courses: { ru: 'Курсы', kz: 'Курстар' },
  exam: { ru: 'Экзамен', kz: 'Емтихан' },
  certificate: { ru: 'Удостоверение', kz: 'Куәлік' },
  protocol: { ru: 'Протокол', kz: 'Хаттама' },
  users: { ru: 'Пользователи', kz: 'Пайдаланушылар' },
  registry: { ru: 'Реестр', kz: 'Тіркелім' },
  reports: { ru: 'Отчёты', kz: 'Есептер' },
  logout: { ru: 'Выйти', kz: 'Шығу' },
  settings: { ru: 'Настройки', kz: 'Параметрлер' },

  // Auth
  login: { ru: 'Войти', kz: 'Кіру' },
  username: { ru: 'Логин', kz: 'Логин' },
  password: { ru: 'Пароль', kz: 'Құпиясөз' },
  loginTitle: { ru: 'Вход в систему', kz: 'Жүйеге кіру' },
  loginSubtitle: { ru: 'Корпоративная система обучения КТЖ', kz: 'ҚТЖ корпоративтік оқыту жүйесі' },

  // Common
  create: { ru: 'Создать', kz: 'Жасау' },
  edit: { ru: 'Редактировать', kz: 'Өңдеу' },
  delete: { ru: 'Удалить', kz: 'Жою' },
  save: { ru: 'Сохранить', kz: 'Сақтау' },
  cancel: { ru: 'Отмена', kz: 'Бас тарту' },
  search: { ru: 'Поиск', kz: 'Іздеу' },
  filter: { ru: 'Фильтр', kz: 'Сүзгі' },
  export: { ru: 'Экспорт', kz: 'Экспорт' },
  add: { ru: 'Добавить', kz: 'Қосу' },
  send: { ru: 'Отправить', kz: 'Жіберу' },
  close: { ru: 'Закрыть', kz: 'Жабу' },
  actions: { ru: 'Действия', kz: 'Іс-әрекеттер' },
  status: { ru: 'Статус', kz: 'Мәртебе' },
  name: { ru: 'Название', kz: 'Атауы' },
  date: { ru: 'Дата', kz: 'Күні' },
  phone: { ru: 'Телефон', kz: 'Телефон' },
  email: { ru: 'Email', kz: 'Email' },
  all: { ru: 'Все', kz: 'Барлығы' },
  active: { ru: 'Активный', kz: 'Белсенді' },
  inactive: { ru: 'Неактивный', kz: 'Белсенді емес' },

  // Status labels
  inProcess: { ru: 'В процессе', kz: 'Үдерісте' },
  planned: { ru: 'Запланирован', kz: 'Жоспарланған' },
  completed: { ru: 'Завершён', kz: 'Аяқталды' },
  cancelled: { ru: 'Отменён', kz: 'Бас тартылды' },
  onApproval: { ru: 'На согласовании', kz: 'Келісімде' },
  rejected: { ru: 'Отклонён', kz: 'Қабылданбады' },
  published: { ru: 'Опубликован', kz: 'Жарияланды' },

  // Dashboard
  totalUsers: { ru: 'Всего пользователей', kz: 'Барлық пайдаланушылар' },
  totalCourses: { ru: 'Всего курсов', kz: 'Барлық курстар' },
  totalTeachers: { ru: 'Всего преподавателей', kz: 'Барлық оқытушылар' },
  totalCompanies: { ru: 'Всего предприятий', kz: 'Барлық кәсіпорындар' },
  topCourses: { ru: 'Топ курсов', kz: 'Үздік курстар' },
  newCourses: { ru: 'Новые курсы', kz: 'Жаңа курстар' },
  notifications: { ru: 'Уведомления', kz: 'Хабарландырулар' },
  students: { ru: 'Слушателей', kz: 'Тыңдаушылар' },

  // Lists
  lists: { ru: 'Списки', kz: 'Тізімдер' },
  createList: { ru: 'Создать список', kz: 'Тізім жасау' },
  listName: { ru: 'Список обучения', kz: 'Оқыту тізімі' },
  direction: { ru: 'Направление', kz: 'Бағыт' },
  count: { ru: 'Количество', kz: 'Саны' },
  teacher: { ru: 'Преподаватель', kz: 'Оқытушы' },
  dates: { ru: 'Сроки', kz: 'Мерзімдер' },
  format: { ru: 'Формат', kz: 'Формат' },
  online: { ru: 'Онлайн', kz: 'Онлайн' },
  offline: { ru: 'Офлайн', kz: 'Офлайн' },
  webinar: { ru: 'Вебинар', kz: 'Вебинар' },

  // Webinars
  webinars: { ru: 'Вебинары', kz: 'Вебинарлар' },
  createWebinar: { ru: 'Создать вебинар', kz: 'Вебинар жасау' },
  datetime: { ru: 'Дата / Время', kz: 'Күні / Уақыты' },
  link: { ru: 'Ссылка', kz: 'Сілтеме' },
  join: { ru: 'Войти', kz: 'Кіру' },

  // Documents
  documents: { ru: 'Документы', kz: 'Құжаттар' },
  ready: { ru: 'Готовые', kz: 'Дайын' },
  signing: { ru: 'На подписании', kz: 'Қол қоюда' },
  protocols: { ru: 'Протоколы', kz: 'Хаттамалар' },
  certs: { ru: 'Удостоверения', kz: 'Куәліктер' },
  fio: { ru: 'ФИО', kz: 'ТАӘ' },
  company: { ru: 'Предприятие', kz: 'Кәсіпорын' },
  position: { ru: 'Должность', kz: 'Лауазым' },
  course: { ru: 'Курс', kz: 'Курс' },
  sendForSign: { ru: 'Отправить на подпись', kz: 'Қол қоюға жіберу' },
  inviteSign: { ru: 'Пригласить через SMS', kz: 'SMS арқылы шақыру' },
  signStatus: { ru: 'Статус подписи', kz: 'Қол қою мәртебесі' },
  signed: { ru: 'Подписан', kz: 'Қол қойылды' },
  awaitSign: { ru: 'Ожидает подписи', kz: 'Қол күтеді' },

  // Courses
  createCourse: { ru: 'Создать курс', kz: 'Курс жасау' },
  modules: { ru: 'Модулей', kz: 'Модульдер' },
  duration: { ru: 'Длительность', kz: 'Ұзақтығы' },
  testBuilder: { ru: 'Составить тесты', kz: 'Тест жасау' },
  aiAnalysis: { ru: 'AI-анализ', kz: 'AI-талдау' },
  selectCourse: { ru: 'Выберите курс', kz: 'Курсты таңдаңыз' },
  selectGroup: { ru: 'Выберите группу', kz: 'Топты таңдаңыз' },
  selectPeriod: { ru: 'Выберите период', kz: 'Кезеңді таңдаңыз' },
  generate: { ru: 'Сформировать', kz: 'Қалыптастыру' },

  // Teachers
  teachers: { ru: 'Преподаватели', kz: 'Оқытушылар' },
  addTeacher: { ru: 'Добавить преподавателя', kz: 'Оқытушы қосу' },
  teacherName: { ru: 'ФИО преподавателя', kz: 'Оқытушының ТАӘ' },

  // Companies
  companies: { ru: 'Предприятия', kz: 'Кәсіпорындар' },
  createCompany: { ru: 'Создать предприятие', kz: 'Кәсіпорын жасау' },
  employeeCount: { ru: 'Численность', kz: 'Сандық құрамы' },
  contactPerson: { ru: 'Контактное лицо', kz: 'Байланыс тұлғасы' },

  // Commission
  commission: { ru: 'Комиссия', kz: 'Комиссия' },
  createCommission: { ru: 'Создать комиссию', kz: 'Комиссия жасау' },
  basis: { ru: 'Основание', kz: 'Негіздеме' },
  chairman: { ru: 'Председатель комиссии', kz: 'Комиссия төрағасы' },
  members: { ru: 'Члены комиссии', kz: 'Комиссия мүшелері' },

  // Student
  myCourses: { ru: 'Мои курсы', kz: 'Менің курстарым' },
  myDocuments: { ru: 'Мои документы', kz: 'Менің құжаттарым' },
  profile: { ru: 'Профиль', kz: 'Профиль' },
  createProfile: { ru: 'Создать профиль', kz: 'Профиль жасау' },
  editProfile: { ru: 'Редактировать профиль', kz: 'Профильді өңдеу' },
  progress: { ru: 'Прогресс', kz: 'Прогресс' },
  hoursStudied: { ru: 'Часов изучено', kz: 'Оқу сағаты' },
  hoursRequired: { ru: 'из 40 акад. часов', kz: '40 акад. сағаттан' },
  startCourse: { ru: 'Начать курс', kz: 'Курсты бастау' },
  continueCourse: { ru: 'Продолжить', kz: 'Жалғастыру' },
  takeExam: { ru: 'Перейти к экзамену', kz: 'Емтиханға өту' },
  examLocked: { ru: 'Экзамен недоступен — требуется 40 часов', kz: 'Емтихан жабық — 40 сағат қажет' },
  downloadCert: { ru: 'Скачать удостоверение', kz: 'Куәлікті жүктеу' },
  generalModule: { ru: 'Общий модуль', kz: 'Жалпы модуль' },
  specialModule: { ru: 'Специальный модуль', kz: 'Арнайы модуль' },
  notStarted: { ru: 'Не начат', kz: 'Басталмаған' },
  inProgress: { ru: 'В процессе', kz: 'Үдерісте' },
  uploadPhoto: { ru: 'Загрузить фото', kz: 'Фото жүктеу' },
  department: { ru: 'Подразделение', kz: 'Бөлімше' },
  tabNum: { ru: 'Табельный номер', kz: 'Табель нөмірі' },
  iin: { ru: 'ИИН', kz: 'ЖСН' },
  branch: { ru: 'Филиал', kz: 'Филиал' },

  // Exam
  examTitle: { ru: 'Режим экзамена', kz: 'Емтихан режимі' },
  examInstructions: { ru: 'Не переключайте вкладки. Копирование запрещено. Удачи!', kz: 'Қойындыларды ауыстырмаңыз. Көшіруге тыйым салынған. Сәттілік!' },
  question: { ru: 'Вопрос', kz: 'Сұрақ' },
  submitExam: { ru: 'Завершить экзамен', kz: 'Емтиханды аяқтау' },
  tabWarning: { ru: '⚠️ Предупреждение: переключение вкладок зафиксировано!', kz: '⚠️ Ескерту: қойынды ауыстыру тіркелді!' },
  webcamLabel: { ru: 'Верификация камеры', kz: 'Камераны тексеру' },
  webcamActive: { ru: 'Камера активна', kz: 'Камера белсенді' },

  // Teacher panel (ПП)
  myWebinars: { ru: 'Мои вебинары', kz: 'Менің вебинарларым' },
  myStudents: { ru: 'Мои слушатели', kz: 'Менің тыңдаушыларым' },
  conductWebinar: { ru: 'Провести вебинар', kz: 'Вебинар өткізу' },
  courseBuilder: { ru: 'Конструктор курса', kz: 'Курс құрастырушы' },
  addQuestion: { ru: 'Добавить вопрос', kz: 'Сұрақ қосу' },
  uploadMaterial: { ru: 'Загрузить материал', kz: 'Материал жүктеу' },
  studentAnalytics: { ru: 'Аналитика слушателей', kz: 'Тыңдаушылар аналитикасы' },
  activeCourses: { ru: 'Активных курсов', kz: 'Белсенді курстар' },
  totalStudents2: { ru: 'Всего слушателей', kz: 'Барлық тыңдаушылар' },
  upcomingWebinars: { ru: 'Предстоящих вебинаров', kz: 'Алдағы вебинарлар' },
  avgScore: { ru: 'Средний балл', kz: 'Орташа балл' },

  // Enterprise
  employees: { ru: 'Сотрудники', kz: 'Қызметкерлер' },
  addEmployee: { ru: 'Добавить сотрудника', kz: 'Қызметкер қосу' },
  importEmployees: { ru: 'Импорт (Excel)', kz: 'Импорт (Excel)' },
  employeeName: { ru: 'ФИО сотрудника', kz: 'Қызметкердің ТАӘ' },
  trainingStatus: { ru: 'Статус обучения', kz: 'Оқыту мәртебесі' },
  certExpiry: { ru: 'Срок удостоверения', kz: 'Куәлік мерзімі' },

  // Admin
  branchStats: { ru: 'Статистика по филиалам', kz: 'Филиал бойынша статистика' },
  certRegistry: { ru: 'Реестр удостоверений', kz: 'Куәліктер тіркелімі' },
  auditLog: { ru: 'Журнал аудита', kz: 'Аудит журналы' },
  exportReport: { ru: 'Выгрузить отчёт', kz: 'Есепті экспорттау' },
  totalStudents: { ru: 'Всего слушателей', kz: 'Жалпы тыңдаушылар' },
  certified: { ru: 'Аттестовано', kz: 'Аттестатталған' },
  passRate: { ru: 'Успеваемость', kz: 'Үлгерім' },

  // PDEK (old compat)
  signProtocol: { ru: 'Подписать ЭЦП (NCALayer)', kz: 'ЭЦҚ қол қою (NCALayer)' },
  protocolNumber: { ru: 'Номер протокола', kz: 'Хаттама нөмірі' },
  commissionMembers: { ru: 'Члены комиссии', kz: 'Комиссия мүшелері' },
  examResults: { ru: 'Результаты экзаменов', kz: 'Емтихан нәтижелері' },
  generateProtocol: { ru: 'Сформировать протокол PDF', kz: 'PDF хаттамасын жасау' },
  pending: { ru: 'Ожидает подписи', kz: 'Қол күтуде' },
};

export function tr(key: string, lang: Lang): string {
  return t[key]?.[lang] ?? key;
}
