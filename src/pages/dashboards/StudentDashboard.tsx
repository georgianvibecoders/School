import { motion } from 'motion/react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { BookOpen, Calendar, Clock, Trophy, Target, TrendingUp, AlertCircle, PlayCircle, BookMarked, UserCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const gpaData = [
  { term: 'Fall 2023', gpa: 3.4 },
  { term: 'Spring 2024', gpa: 3.55 },
  { term: 'Fall 2024', gpa: 3.8 },
  { term: 'Current', gpa: 3.92 },
];

export default function StudentDashboard() {
  return (
    <DashboardLayout role="student">
      <div className="flex flex-col gap-8 pb-10">
        
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-primary-900 to-primary-700 rounded-3xl p-8 text-white shadow-lg overflow-hidden relative">
           <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative z-10">
             <h1 className="text-3xl font-bold mb-2">Welcome back, Alex! 👋</h1>
             <p className="text-primary-100 text-lg mb-6 max-w-2xl">You have 2 pending assignments and your next class starts in 45 minutes. Keep up the great work.</p>
             <div className="flex flex-wrap gap-4">
               <button className="px-6 py-3 bg-white text-primary-900 font-bold rounded-xl shadow-sm hover:shadow-md transition-shadow flex items-center gap-2">
                 <PlayCircle className="h-5 w-5" /> Resume Last Course
               </button>
               <button className="px-6 py-3 bg-primary-800 hover:bg-primary-600 border border-primary-500 font-bold rounded-xl transition-colors flex items-center gap-2">
                 <Calendar className="h-5 w-5" /> View Full Schedule
               </button>
             </div>
           </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Current GPA', value: '3.92', icon: Trophy, trend: '+0.12', color: 'text-yellow-600', bg: 'bg-yellow-100' },
            { label: 'Attendance', value: '96%', icon: Target, trend: 'On Track', color: 'text-green-600', bg: 'bg-green-100' },
            { label: 'Assignments', value: '12/14', icon: BookOpen, trend: '2 Due Soon', color: 'text-blue-600', bg: 'bg-blue-100' },
            { label: 'Study Hours', value: '34h', icon: Clock, trend: 'This Week', color: 'text-purple-600', bg: 'bg-purple-100' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start justify-between group hover:border-primary-300 transition-colors">
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</h3>
                <span className="text-xs font-bold px-2.5 py-1 bg-slate-100 text-slate-600 rounded-md inline-block">{stat.trend}</span>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           
           {/* Left Column: GPA Chart & Courses */}
           <div className="lg:col-span-2 space-y-8">
             
             {/* GPA Chart */}
             <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                    <TrendingUp className="h-6 w-6 text-primary-500" /> Academic Progress
                  </h3>
                  <select className="bg-slate-50 border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-1.5 font-medium outline-none">
                    <option>Yearly</option>
                    <option>Semester</option>
                  </select>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={gpaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                      <YAxis domain={[2.0, 4.0]} axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#0F172A', fontWeight: 'bold' }}
                      />
                      <Area type="monotone" dataKey="gpa" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorGpa)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
             </div>

             {/* Enrolled Courses */}
             <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                  <BookMarked className="h-6 w-6 text-primary-500" /> Enrolled Courses
                </h3>
                <div className="space-y-4">
                  {[
                    { name: 'Advanced Mathematics', instructor: 'Dr. Smith', progress: 75, grade: 'A-', code: 'MAT301' },
                    { name: 'Introduction to Computer Science', instructor: 'Prof. Johnson', progress: 45, grade: 'B+', code: 'CS101' },
                    { name: 'Global History & Politics', instructor: 'Dr. Martinez', progress: 90, grade: 'A', code: 'HIS202' }
                  ].map((course, i) => (
                    <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl border border-slate-200 hover:border-primary-300 transition-colors group cursor-pointer">
                      <div className="h-12 w-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center font-bold shrink-0">
                        {course.code.substring(0,2)}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-900 mb-1">{course.name}</h4>
                        <p className="text-sm text-slate-500 mb-3">{course.instructor} • {course.code}</p>
                        <div className="flex items-center gap-3">
                          <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <div className="h-full bg-primary-500 rounded-full" style={{ width: course.progress + "%" }}></div>
                          </div>
                          <span className="text-xs font-bold text-slate-600 w-8">{course.progress}%</span>
                        </div>
                      </div>
                      <div className="shrink-0 sm:pl-4 sm:border-l border-slate-100 sm:text-right hidden sm:block">
                        <p className="text-xs text-slate-500 font-medium mb-1">Current Grade</p>
                        <p className="text-2xl font-bold text-slate-900">{course.grade}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

           </div>

           {/* Right Column: Schedule & Tasks */}
           <div className="space-y-8">
             
             {/* Today's Schedule */}
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary-500" /> Today's Classes
                  </h3>
                  <button className="text-sm text-primary-600 font-semibold hover:underline">View All</button>
                </div>
                <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
                  {[
                    { time: '09:00 AM', name: 'Advanced Mathematics', room: 'Room 302', type: 'Lecture', status: 'completed' },
                    { time: '11:30 AM', name: 'Computer Science 101', room: 'Lab 4', type: 'Lab', status: 'current' },
                    { time: '02:00 PM', name: 'Global History', room: 'Hall B', type: 'Seminar', status: 'upcoming' },
                  ].map((cls, i) => (
                    <div key={i} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                      <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 relative z-10 transition-colors">
                        {cls.status === 'completed' && <div className="h-3 w-3 rounded-full bg-slate-400"></div>}
                        {cls.status === 'current' && <div className="h-3 w-3 rounded-full bg-primary-500 animate-pulse"></div>}
                        {cls.status === 'upcoming' && <div className="h-3 w-3 rounded-full bg-slate-300"></div>}
                      </div>
                      <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-2xl border ${cls.status === 'current' ? 'border-primary-500 bg-primary-50' : 'border-slate-100 bg-white'}`}>
                        <div className="flex items-center justify-between mb-1">
                          <span className={`text-xs font-bold ${cls.status === 'current' ? 'text-primary-600' : 'text-slate-500'}`}>{cls.time}</span>
                        </div>
                        <h4 className="font-bold text-slate-900 text-sm mb-1">{cls.name}</h4>
                        <p className="text-xs text-slate-500">{cls.room} • {cls.type}</p>
                      </div>
                    </div>
                  ))}
                </div>
             </div>

             {/* Upcoming Tasks */}
             <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-lg border border-slate-800">
               <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                 <AlertCircle className="h-5 w-5 text-yellow-500" /> Pending Tasks
               </h3>
               <div className="space-y-4">
                 {[
                   { title: 'Calculus Assignment 4', course: 'Advanced Mathematics', due: 'Tomorrow, 11:59 PM', urgent: true },
                   { title: 'History Essay Draft', course: 'Global History', due: 'Friday, 5:00 PM', urgent: false },
                   { title: 'Python Project Part 1', course: 'Comp Sci 101', due: 'Next Monday', urgent: false },
                 ].map((task, i) => (
                   <div key={i} className="flex items-start gap-4 p-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer border border-transparent hover:border-slate-700">
                     <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${task.urgent ? 'bg-red-500' : 'bg-primary-500'}`}></div>
                     <div>
                       <h4 className="font-semibold text-sm mb-1">{task.title}</h4>
                       <p className="text-xs text-slate-400 mb-1">{task.course}</p>
                       <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${task.urgent ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300'}`}>Due: {task.due}</span>
                     </div>
                   </div>
                 ))}
               </div>
               <button className="w-full mt-6 py-2.5 bg-white text-slate-900 font-bold rounded-xl text-sm hover:bg-slate-100 transition-colors">
                 View All Tasks
               </button>
             </div>

           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
