import { useLocation } from 'wouter';
import { useStore } from '../lib/store';
import {
  LayoutDashboard, BookOpen, FileText, Users, LogOut,
  Video, Building2, UserCheck, ClipboardList, Bell, ChevronDown,
  GraduationCap, Award, User, Brain, Calendar, NotebookPen
} from 'lucide-react';

// Official KTJ Logo SVG
function KTJLogo({ size = 36 }: { size?: number }) {
  return (
    <img
      src="https://upload.wikimedia.org/wikipedia/ru/c/c8/Kazakhstan_Temir_Zholy_Logo.svg"
      alt="КТЖ"
      width={size}
      height={size}
      style={{ objectFit: 'contain' }}
      onError={(e) => {
        // Fallback if SVG fails to load
        const el = e.currentTarget as HTMLImageElement;
        el.style.display = 'none';
        const next = el.nextElementSibling as HTMLElement | null;
        if (next) next.style.display = 'flex';
      }}
    />
  );
}

// ---- Nav configs per role ----
const NAV_MANAGER = [
  { key: 'dashboard', label: { ru: 'Дашборд', kz: 'Дашборд' }, icon: LayoutDashboard, href: '/instructor' },
  { key: 'lists', label: { ru: 'Списки', kz: 'Тізімдер' }, icon: ClipboardList, href: '/instructor/lists' },
  { key: 'webinars', label: { ru: 'Вебинары', kz: 'Вебинарлар' }, icon: Video, href: '/instructor/webinars' },
  { key: 'documents', label: { ru: 'Документы', kz: 'Құжаттар' }, icon: FileText, href: '/instructor/documents' },
  { key: 'courses', label: { ru: 'Курсы', kz: 'Курстар' }, icon: BookOpen, href: '/instructor/courses' },
  { key: 'teachers', label: { ru: 'Преподаватели', kz: 'Оқытушылар' }, icon: GraduationCap, href: '/instructor/teachers' },
  { key: 'companies', label: { ru: 'Предприятия', kz: 'Кәсіпорындар' }, icon: Building2, href: '/instructor/companies' },
  { key: 'commission', label: { ru: 'Комиссии', kz: 'Комиссиялар' }, icon: UserCheck, href: '/instructor/commission' },
  { key: 'calendar', label: { ru: 'Календарь', kz: 'Күнтізбе' }, icon: Calendar, href: '/instructor/calendar' },
  { key: 'gradebook', label: { ru: 'Журналы', kz: 'Журналдар' }, icon: NotebookPen, href: '/instructor/gradebook' },
];

const NAV_STUDENT = [
  { key: 'profile', label: { ru: 'Профиль', kz: 'Профиль' }, icon: User, href: '/student' },
  { key: 'courses', label: { ru: 'Мои курсы', kz: 'Менің курстарым' }, icon: BookOpen, href: '/student/courses' },
  { key: 'documents', label: { ru: 'Мои документы', kz: 'Менің құжаттарым' }, icon: FileText, href: '/student/documents' },
];

// ПП — Панель Преподавателя
const NAV_TEACHER = [
  { key: 'dashboard', label: { ru: 'Дашборд', kz: 'Дашборд' }, icon: LayoutDashboard, href: '/teacher' },
  { key: 'profile', label: { ru: 'Профиль', kz: 'Профиль' }, icon: User, href: '/teacher/profile' },
  { key: 'courses', label: { ru: 'Мои курсы', kz: 'Менің курстарым' }, icon: BookOpen, href: '/teacher/courses' },
  { key: 'webinars', label: { ru: 'Мои вебинары', kz: 'Менің вебинарларым' }, icon: Video, href: '/teacher/webinars' },
  { key: 'gradebook', label: { ru: 'Журнал', kz: 'Журнал' }, icon: NotebookPen, href: '/teacher/gradebook' },
];

const NAV_ADMIN = [
  { key: 'dashboard', label: { ru: 'Дашборд', kz: 'Дашборд' }, icon: LayoutDashboard, href: '/admin' },
  { key: 'users', label: { ru: 'Пользователи', kz: 'Пайдаланушылар' }, icon: Users, href: '/admin/users' },
  { key: 'registry', label: { ru: 'Реестр', kz: 'Тізілім' }, icon: Award, href: '/admin/registry' },
  { key: 'reports', label: { ru: 'Отчёты', kz: 'Есептер' }, icon: ClipboardList, href: '/admin/reports' },
];

// Enterprise role
const NAV_ENTERPRISE = [
  { key: 'employees', label: { ru: 'Сотрудники', kz: 'Қызметкерлер' }, icon: Users, href: '/enterprise/employees' },
  { key: 'lists', label: { ru: 'Списки', kz: 'Тізімдер' }, icon: ClipboardList, href: '/enterprise/lists' },
  { key: 'documents', label: { ru: 'Документы', kz: 'Құжаттар' }, icon: FileText, href: '/enterprise/documents' },
  { key: 'ai-matrix', label: { ru: 'AI-матрица', kz: 'AI-матрица' }, icon: Brain, href: '/enterprise/ai-matrix' },
];

const NAV_MAP: Record<string, typeof NAV_MANAGER> = {
  instructor: NAV_MANAGER,
  student: NAV_STUDENT,
  teacher: NAV_TEACHER,
  admin: NAV_ADMIN,
  enterprise: NAV_ENTERPRISE,
};

// Mobile media query hook
function useIsMobile() {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, lang, setLang, logout } = useStore();
  const [location, navigate] = useLocation();

  if (!user) return <>{children}</>;

  const nav = NAV_MAP[user.role] ?? NAV_ADMIN;
  const isMobile = useIsMobile();

  if (isMobile) {
    // Mobile layout — bottom tab bar for student
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#F5F7FA', fontFamily: 'Inter, system-ui, sans-serif' }}>
        {/* Mobile Header */}
        <header style={{
          height: '56px', background: '#FFFFFF', borderBottom: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 16px', flexShrink: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <KTJLogo size={28} />
            <div style={{ display: 'none', width: 28, height: 28, background: '#00B5CC', borderRadius: 6, alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>КТЖ</div>
            <span style={{ fontSize: '14px', fontWeight: 700, color: '#1A1A1A' }}>КТЖ Hub</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{ display: 'flex', gap: '3px', background: '#F3F4F6', borderRadius: '7px', padding: '2px' }}>
              {(['ru', 'kz'] as const).map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: '3px 8px', borderRadius: '5px', border: 'none', cursor: 'pointer',
                  fontSize: '11px', fontWeight: 600, transition: 'all 0.15s',
                  background: lang === l ? '#00B5CC' : 'transparent',
                  color: lang === l ? '#fff' : '#6B7280',
                }}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '4px', color: '#6B7280' }}>
              <Bell size={18} />
              <span style={{ position: 'absolute', top: '0px', right: '0px', width: '7px', height: '7px', background: '#EF4444', borderRadius: '50%', border: '1.5px solid white' }} />
            </button>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', background: '#F5F7FA' }}>
          {children}
        </main>

        {/* Bottom nav */}
        <nav style={{
          height: '64px', background: '#FFFFFF', borderTop: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', flexShrink: 0,
          boxShadow: '0 -2px 8px rgba(0,0,0,0.06)'
        }}>
          {nav.map(item => {
            const Icon = item.icon;
            const active = location === item.href || (item.href !== '/' && item.href.length > 1 && location.startsWith(item.href + '/'));
            return (
              <button key={item.key} onClick={() => navigate(item.href)} style={{
                flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
                padding: '8px 4px', border: 'none', cursor: 'pointer', background: 'transparent',
                color: active ? '#00B5CC' : '#9CA3AF',
              }}>
                <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                <span style={{ fontSize: '9px', fontWeight: active ? 600 : 400, textAlign: 'center', lineHeight: 1.2 }}>
                  {item.label[lang]}
                </span>
              </button>
            );
          })}
          <button onClick={() => { logout(); navigate('/'); }} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px',
            padding: '8px 4px', border: 'none', cursor: 'pointer', background: 'transparent', color: '#9CA3AF',
          }}>
            <LogOut size={20} strokeWidth={1.8} />
            <span style={{ fontSize: '9px', textAlign: 'center' }}>{lang === 'ru' ? 'Выйти' : 'Шығу'}</span>
          </button>
        </nav>
      </div>
    );
  }

  // Desktop layout
  return (
    <div style={{ display: 'flex', height: '100vh', background: '#F5F7FA', overflow: 'hidden', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Sidebar */}
      <aside style={{
        width: '130px', flexShrink: 0, display: 'flex', flexDirection: 'column',
        background: '#FFFFFF', borderRight: '1px solid #E5E7EB',
        boxShadow: '2px 0 8px rgba(0,0,0,0.04)'
      }}>
        {/* Logo */}
        <div style={{ padding: '16px 12px 14px', borderBottom: '1px solid #F3F4F6' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <KTJLogo size={52} />
            {/* Fallback hidden div */}
            <div style={{ display: 'none', width: 44, height: 44, background: '#00B5CC', borderRadius: 8, alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 800, fontSize: 13 }}>КТЖ</div>
            <span style={{ fontSize: '11px', fontWeight: 700, color: '#1A1A1A', textAlign: 'center', lineHeight: 1.2 }}>
              {lang === 'ru' ? 'КТЖ Hub' : 'ҚТЖ Hub'}
            </span>
          </div>
        </div>

        {/* Nav items */}
        <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {nav.map(item => {
            const Icon = item.icon;
            const active = location === item.href || (item.href !== '/' && item.href.length > 1 && location.startsWith(item.href + '/'));
            return (
              <button
                key={item.key}
                onClick={() => navigate(item.href)}
                style={{
                  width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
                  gap: '4px', padding: '10px 8px', borderRadius: '10px', border: 'none',
                  cursor: 'pointer', transition: 'all 0.15s',
                  background: 'transparent',
                  color: active ? '#00B5CC' : '#6B7280',
                }}
                onMouseEnter={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = '#1A1A1A'; } }}
                onMouseLeave={e => { if (!active) { (e.currentTarget as HTMLElement).style.color = '#6B7280'; } }}
              >
                <Icon size={20} strokeWidth={active ? 2.5 : 1.8} />
                <span style={{ fontSize: '10px', fontWeight: active ? 600 : 400, textAlign: 'center', lineHeight: 1.3 }}>
                  {item.label[lang]}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Bottom */}
        <div style={{ padding: '12px 8px', borderTop: '1px solid #F3F4F6' }}>
          <button
            onClick={() => { logout(); navigate('/'); }}
            style={{
              width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: '4px', padding: '10px 8px', borderRadius: '10px', border: 'none',
              cursor: 'pointer', background: 'transparent', color: '#6B7280', transition: 'all 0.15s',
            }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#FEF2F2'; (e.currentTarget as HTMLElement).style.color = '#EF4444'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#6B7280'; }}
          >
            <LogOut size={20} strokeWidth={1.8} />
            <span style={{ fontSize: '10px', textAlign: 'center' }}>
              {lang === 'ru' ? 'Выйти' : 'Шығу'}
            </span>
          </button>
        </div>
      </aside>

      {/* Main area */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Top header */}
        <header style={{
          height: '60px', background: '#FFFFFF', borderBottom: '1px solid #E5E7EB',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '0 24px', flexShrink: 0, boxShadow: '0 1px 4px rgba(0,0,0,0.05)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }} id="header-actions" />

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginLeft: 'auto' }}>
            {/* Lang toggle */}
            <div style={{ display: 'flex', gap: '4px', background: '#F3F4F6', borderRadius: '8px', padding: '3px' }}>
              {(['ru', 'kz'] as const).map(l => (
                <button key={l} onClick={() => setLang(l)} style={{
                  padding: '4px 10px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                  fontSize: '12px', fontWeight: 600, transition: 'all 0.15s',
                  background: lang === l ? '#00B5CC' : 'transparent',
                  color: lang === l ? '#fff' : '#6B7280',
                }}>{l.toUpperCase()}</button>
              ))}
            </div>

            {/* Notifications */}
            <button style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', padding: '6px', borderRadius: '8px', color: '#6B7280' }}>
              <Bell size={20} />
              <span style={{
                position: 'absolute', top: '2px', right: '2px', width: '8px', height: '8px',
                background: '#EF4444', borderRadius: '50%', border: '2px solid white'
              }} />
            </button>

            {/* Avatar */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '50%', background: '#00B5CC',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: '#fff', fontWeight: 700, fontSize: '13px',
              }}>
                {user.name.split(' ').map((w: string) => w[0]).slice(0, 2).join('')}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#1A1A1A', lineHeight: 1.2 }}>
                  {user.name.split(' ').slice(0, 2).join(' ')}
                </span>
                <span style={{ fontSize: '10px', color: '#6B7280' }}>{user.title}</span>
              </div>
              <ChevronDown size={14} color="#6B7280" />
            </div>
          </div>
        </header>

        {/* Page content */}
        <main style={{ flex: 1, overflowY: 'auto', background: '#F5F7FA' }}>
          {children}
        </main>
      </div>
    </div>
  );
}
