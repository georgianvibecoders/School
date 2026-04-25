import { ReactNode, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, Calendar, Settings, LogOut, Bell, Search, FileText, BarChart, FileCheck, MessageSquare, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavItem {
  label: string;
  icon: any;
  path: string;
}

const navigationConfig: Record<string, NavItem[]> = {
  student: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/student' },
    { label: 'E-Learning', icon: BookOpen, path: '/elearning' },
    { label: 'Schedule', icon: Calendar, path: '/dashboard/student/schedule' },
    { label: 'Grades', icon: FileCheck, path: '/dashboard/student/grades' },
  ],
  teacher: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/teacher' },
    { label: 'My Classes', icon: Users, path: '/dashboard/teacher/classes' },
    { label: 'E-Learning Manager', icon: BookOpen, path: '/elearning' },
    { label: 'Assignments', icon: FileText, path: '/dashboard/teacher/assignments' },
  ],
  parent: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/parent' },
    { label: "Children's Progress", icon: BarChart, path: '/dashboard/parent/progress' },
    { label: 'Messages', icon: MessageSquare, path: '/dashboard/parent/messages' },
    { label: 'Billing/Fees', icon: FileText, path: '/dashboard/parent/billing' },
  ],
  admin: [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard/admin' },
    { label: 'User Directory', icon: Users, path: '/dashboard/admin/users' },
    { label: 'Course Settings', icon: BookOpen, path: '/dashboard/admin/courses' },
    { label: 'System Logic', icon: Settings, path: '/dashboard/admin/settings' },
  ],
};

export default function DashboardLayout({ children, role }: { children: ReactNode; role: 'student' | 'teacher' | 'parent' | 'admin' }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navItems = navigationConfig[role] || [];

  const handleLogout = () => {
    navigate('/auth');
  };

  const SidebarContent = () => (
    <>
      <div className="p-6 border-b border-slate-800">
        <Link to="/" className="text-2xl font-bold text-white flex items-center gap-2">
          <BookOpen className="h-8 w-8 text-primary-500" />
          EduSchool
        </Link>
      </div>
      <nav className="flex-1 py-6 px-4 space-y-1 overflow-y-auto">
        <div className="mb-4 px-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          {role.toUpperCase()} MENU
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname.startsWith(item.path) && item.path !== '#';
          return (
            <Link
              key={item.label}
              to={item.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-colors ${isActive ? 'bg-primary-600 text-white' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-slate-800">
        <button onClick={handleLogout} className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors">
          <LogOut className="h-5 w-5" />
          Logout
        </button>
      </div>
    </>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col fixed h-full z-20">
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-slate-900/60 z-30 md:hidden backdrop-blur-sm"
            />
            <motion.aside 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
              className="w-64 bg-slate-900 text-white flex flex-col fixed h-full z-40 md:hidden shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

       {/* Main Content */}
      <div className="flex-1 flex flex-col md:ml-64 min-w-0 min-h-screen relative">
         {/* Topbar */}
         <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-10 shrink-0 shadow-sm">
           <div className="flex items-center gap-4 flex-1">
             <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-slate-500 hover:bg-slate-100 rounded-lg md:hidden">
               <Menu className="h-6 w-6" />
             </button>
             <div className="relative max-w-md w-full hidden sm:block">
               <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
               <input type="text" placeholder="Search functionality..." className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-full bg-slate-50 focus:outline-none focus:ring-2 focus:ring-primary-500 text-sm" />
             </div>
           </div>
           
           <div className="flex items-center gap-2 sm:gap-5">
             <button className="relative p-2 text-slate-400 hover:bg-slate-50 rounded-full transition-colors hidden sm:block">
               <Bell className="h-6 w-6" />
               <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
             </button>
             <div className="flex items-center gap-3 sm:pl-5 sm:border-l border-slate-200">
               <div className="text-right hidden sm:block">
                 <p className="text-sm font-bold text-slate-900 leading-none mb-1 capitalize">{role} Account</p>
                 <p className="text-xs text-slate-500 leading-none">{role}@eduschool.edu</p>
               </div>
               <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-full bg-slate-200 flex items-center justify-center text-primary-600 font-bold border-2 border-white shadow-sm overflow-hidden shrink-0">
                 <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${role}&backgroundColor=c0aede`} alt={role} className="h-full w-full object-cover" />
               </div>
             </div>
           </div>
         </header>

         {/* Page Content */}
         <main className="flex-1 p-4 sm:p-6 md:p-8 overflow-x-hidden">
           <div className="max-w-7xl mx-auto">
             {children}
           </div>
         </main>
      </div>
    </div>
  );
}
