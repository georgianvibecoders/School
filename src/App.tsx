import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Courses from './pages/Courses';
import News from './pages/News';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import StudentProfiles from './pages/StudentProfiles';
import StudentDashboard from './pages/dashboards/StudentDashboard';
import TeacherDashboard from './pages/dashboards/TeacherDashboard';
import ParentDashboard from './pages/dashboards/ParentDashboard';
import AdminDashboard from './pages/dashboards/AdminDashboard';
import Elearning from './pages/Elearning';

// Specific Dashboard Sub-pages
import StudentSchedule from './pages/dashboards/StudentSchedule';
import StudentGrades from './pages/dashboards/StudentGrades';
import TeacherClasses from './pages/dashboards/TeacherClasses';
import TeacherAssignments from './pages/dashboards/TeacherAssignments';
import ParentProgress from './pages/dashboards/ParentProgress';
import ParentMessages from './pages/dashboards/ParentMessages';
import ParentBilling from './pages/dashboards/ParentBilling';
import AdminUsers from './pages/dashboards/AdminUsers';
import AdminCourses from './pages/dashboards/AdminCourses';
import AdminSettings from './pages/dashboards/AdminSettings';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/auth" element={<Auth />} />
        
        {/* Dashboards and E-Learning */}
        <Route path="/dashboard/student" element={<StudentDashboard />} />
        <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
        <Route path="/dashboard/parent" element={<ParentDashboard />} />
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/elearning" element={<Elearning />} />

        {/* Specific Dashboard Sub-pages */}
        <Route path="/dashboard/student/schedule" element={<StudentSchedule />} />
        <Route path="/dashboard/student/grades" element={<StudentGrades />} />

        <Route path="/dashboard/teacher/classes" element={<TeacherClasses />} />
        <Route path="/dashboard/teacher/assignments" element={<TeacherAssignments />} />

        <Route path="/dashboard/parent/progress" element={<ParentProgress />} />
        <Route path="/dashboard/parent/messages" element={<ParentMessages />} />
        <Route path="/dashboard/parent/billing" element={<ParentBilling />} />

        <Route path="/dashboard/admin/users" element={<AdminUsers />} />
        <Route path="/dashboard/admin/courses" element={<AdminCourses />} />
        <Route path="/dashboard/admin/settings" element={<AdminSettings />} />

        {/* Public Website Routes */}
        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />
        <Route path="/about" element={
          <Layout>
            <About />
          </Layout>
        } />
        <Route path="/students" element={
          <Layout>
            <StudentProfiles />
          </Layout>
        } />
        <Route path="/courses" element={
          <Layout>
            <Courses />
          </Layout>
        } />
        <Route path="/news" element={
          <Layout>
            <News />
          </Layout>
        } />
        <Route path="/contact" element={
          <Layout>
            <Contact />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}
