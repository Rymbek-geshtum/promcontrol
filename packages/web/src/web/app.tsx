import { Suspense, lazy } from "react";
import { Switch, Route, useLocation } from "wouter";
import { useStore } from "./lib/store";
import Layout from "./components/Layout";

// Public (keep static — tiny)
import Login from "./pages/Login";
import Index from "./pages/index";
import PromControl from "./pages/PromControl";

// Student
const StudentDashboard = lazy(() => import("./pages/student/StudentDashboard"));
const CourseView = lazy(() => import("./pages/student/CourseView"));
const ExamPage = lazy(() => import("./pages/student/ExamPage"));
const CertificatePage = lazy(() => import("./pages/student/CertificatePage"));
const UserCoursesPage = lazy(() => import("./pages/student/UserCoursesPage"));
const UserDocumentsPage = lazy(() => import("./pages/student/UserDocumentsPage"));
const UserLecturePage = lazy(() => import("./pages/student/UserLecturePage"));

// Instructor (Manager)
const InstructorDashboard = lazy(() => import("./pages/instructor/InstructorDashboard"));
const CourseBuilder = lazy(() => import("./pages/instructor/CourseBuilder"));
const QuestionBankPage = lazy(() => import("./pages/instructor/QuestionBankPage"));
const StudentAnalyticsPage = lazy(() => import("./pages/instructor/StudentAnalyticsPage"));
const ListsPage = lazy(() => import("./pages/instructor/ListsPage"));
const WebinarsPage = lazy(() => import("./pages/instructor/WebinarsPage"));
const DocumentsPage = lazy(() => import("./pages/instructor/DocumentsPage"));
const CoursesPage = lazy(() => import("./pages/instructor/CoursesPage"));
const CompaniesPage = lazy(() => import("./pages/instructor/CompaniesPage"));
const CommissionPage = lazy(() => import("./pages/instructor/CommissionPage"));
const TeachersPage = lazy(() => import("./pages/instructor/TeachersPage"));
const CalendarPage = lazy(() => import("./pages/instructor/CalendarPage"));
const GradeBookPage = lazy(() => import("./pages/teacher/GradeBookPage"));

// Teacher (ПП — Панель Преподавателя)
const TeacherDashboard = lazy(() => import("./pages/teacher/TeacherDashboard"));
const TeacherProfile = lazy(() => import("./pages/teacher/TeacherProfile"));
const TeacherCourses = lazy(() => import("./pages/teacher/TeacherCourses"));
const TeacherWebinars = lazy(() => import("./pages/teacher/TeacherWebinars"));

// Enterprise
const EmployeesPage = lazy(() => import("./pages/enterprise/EmployeesPage"));
const EnterpriseListsPage = lazy(() => import("./pages/enterprise/EnterpriseListsPage"));
const EnterpriseDocumentsPage = lazy(() => import("./pages/enterprise/EnterpriseDocumentsPage"));
const EnterpriseAIMatrixPage = lazy(() => import("./pages/enterprise/EnterpriseAIMatrixPage"));

// PDEK (legacy — keep for compat)
const PDEKDashboard = lazy(() => import("./pages/pdek/PDEKDashboard"));
const ProtocolPage = lazy(() => import("./pages/pdek/ProtocolPage"));

// Admin
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const UsersPage = lazy(() => import("./pages/admin/UsersPage"));
const RegistryPage = lazy(() => import("./pages/admin/RegistryPage"));
const ReportsPage = lazy(() => import("./pages/admin/ReportsPage"));

function AuthGuard({ children }: { children: React.ReactNode }) {
  const user = useStore((s) => s.user);
  const [, navigate] = useLocation();
  if (!user) {
    navigate("/login");
    return null;
  }
  return <>{children}</>;
}

function Page({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard>
      <Layout>
        <Suspense fallback={null}>{children}</Suspense>
      </Layout>
    </AuthGuard>
  );
}

export default function App() {
  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={Index} />
      <Route path="/login" component={Login} />
      <Route path="/promcontrol" component={PromControl} />

      {/* Student */}
      <Route path="/student">{() => <Page><StudentDashboard /></Page>}</Route>
      <Route path="/student/courses">{() => <Page><UserCoursesPage /></Page>}</Route>
      <Route path="/student/documents">{() => <Page><UserDocumentsPage /></Page>}</Route>
      <Route path="/student/lecture/:id">{() => <Page><UserLecturePage /></Page>}</Route>
      <Route path="/student/course/:id">{() => <Page><CourseView /></Page>}</Route>
      <Route path="/student/exam/:id">{() => <Page><ExamPage /></Page>}</Route>
      <Route path="/student/certificates">{() => <Page><CertificatePage /></Page>}</Route>
      <Route path="/student/certificate/:id">{() => <Page><CertificatePage /></Page>}</Route>

      {/* Instructor (Manager) */}
      <Route path="/instructor">{() => <Page><InstructorDashboard /></Page>}</Route>
      <Route path="/instructor/calendar">{() => <Page><CalendarPage /></Page>}</Route>
      <Route path="/instructor/lists">{() => <Page><ListsPage /></Page>}</Route>
      <Route path="/instructor/webinars">{() => <Page><WebinarsPage /></Page>}</Route>
      <Route path="/instructor/documents">{() => <Page><DocumentsPage /></Page>}</Route>
      <Route path="/instructor/courses">{() => <Page><CoursesPage /></Page>}</Route>
      <Route path="/instructor/companies">{() => <Page><CompaniesPage /></Page>}</Route>
      <Route path="/instructor/commission">{() => <Page><CommissionPage /></Page>}</Route>
      <Route path="/instructor/teachers">{() => <Page><TeachersPage /></Page>}</Route>
      <Route path="/instructor/course/new">{() => <Page><CourseBuilder /></Page>}</Route>
      <Route path="/instructor/course/:id/edit">{() => <Page><CourseBuilder /></Page>}</Route>
      <Route path="/instructor/gradebook">{() => <Page><GradeBookPage readonly={true} /></Page>}</Route>
      <Route path="/instructor/questions">{() => <Page><QuestionBankPage /></Page>}</Route>
      <Route path="/instructor/analytics">{() => <Page><StudentAnalyticsPage /></Page>}</Route>

      {/* Teacher (ПП) */}
      <Route path="/teacher">{() => <Page><TeacherDashboard /></Page>}</Route>
      <Route path="/teacher/profile">{() => <Page><TeacherProfile /></Page>}</Route>
      <Route path="/teacher/courses">{() => <Page><TeacherCourses /></Page>}</Route>
      <Route path="/teacher/webinars">{() => <Page><TeacherWebinars /></Page>}</Route>
      <Route path="/teacher/gradebook">{() => <Page><GradeBookPage readonly={false} /></Page>}</Route>

      {/* Enterprise */}
      <Route path="/enterprise">{() => <Page><EmployeesPage /></Page>}</Route>
      <Route path="/enterprise/employees">{() => <Page><EmployeesPage /></Page>}</Route>
      <Route path="/enterprise/lists">{() => <Page><EnterpriseListsPage /></Page>}</Route>
      <Route path="/enterprise/documents">{() => <Page><EnterpriseDocumentsPage /></Page>}</Route>
      <Route path="/enterprise/ai-matrix">{() => <Page><EnterpriseAIMatrixPage /></Page>}</Route>

      {/* PDEK (legacy) */}
      <Route path="/pdek">{() => <Page><PDEKDashboard /></Page>}</Route>
      <Route path="/pdek/protocols">{() => <Page><PDEKDashboard /></Page>}</Route>
      <Route path="/pdek/protocol/:id">{() => <Page><ProtocolPage /></Page>}</Route>

      {/* Admin */}
      <Route path="/admin">{() => <Page><AdminDashboard /></Page>}</Route>
      <Route path="/admin/users">{() => <Page><UsersPage /></Page>}</Route>
      <Route path="/admin/registry">{() => <Page><RegistryPage /></Page>}</Route>
      <Route path="/admin/reports">{() => <Page><ReportsPage /></Page>}</Route>

      {/* Fallback */}
      <Route>
        {() => {
          const [, navigate] = useLocation();
          navigate("/login");
          return null;
        }}
      </Route>
    </Switch>
  );
}
