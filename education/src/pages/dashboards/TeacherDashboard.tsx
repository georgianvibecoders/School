import { motion } from 'motion/react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { Users, BookOpen, Clock, Calendar, CheckSquare, MessageSquare, BarChart, AlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const performanceData = [
  { week: 'W1', avg: 72 },
  { week: 'W2', avg: 75 },
  { week: 'W3', avg: 78 },
  { week: 'W4', avg: 76 },
  { week: 'W5', avg: 82 },
  { week: 'W6', avg: 85 },
];

export default function TeacherDashboard() {
  return (
    <DashboardLayout role="teacher">
      <div className="flex flex-col gap-8 pb-10">
        
        {/* Welcome Section */}
        <div className="flex flex-col md:flex-row items-center justify-between bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
           <div className="relative z-10 mb-6 md:mb-0">
             <h1 className="text-3xl font-bold text-slate-900 mb-2">Morning, Prof. Johnson! ☕</h1>
             <p className="text-slate-600 text-lg max-w-xl">You have 3 classes today and 45 assignments waiting to be graded. Average class attendance is looking great at 94%.</p>
           </div>
           <div className="relative z-10 flex gap-3 text-sm">
             <button className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2">
               <CheckSquare className="h-4 w-4" /> Start Grading
             </button>
           </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Students', value: '142', icon: Users, trend: '+4 this semester', color: 'text-indigo-600', bg: 'bg-indigo-100' },
            { label: 'Avg Attendance', value: '94%', icon: Clock, trend: '+2% vs last week', color: 'text-emerald-600', bg: 'bg-emerald-100' },
            { label: 'Submissions', value: '45', icon: BookOpen, trend: 'To review', color: 'text-rose-600', bg: 'bg-rose-100' },
            { label: 'Class Average', value: 'B+', icon: BarChart, trend: 'Stable', color: 'text-amber-600', bg: 'bg-amber-100' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-3xl font-bold text-slate-900 mb-2">{stat.value}</h3>
                <span className="text-xs font-semibold text-slate-500 inline-block">{stat.trend}</span>
              </div>
              <div className={`p-3 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
           
           {/* Main Column */}
           <div className="xl:col-span-2 space-y-8">
             
             {/* Classes Performance Chart */}
             <div className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200 shadow-sm">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-slate-900">Overall Class Performance</h3>
                </div>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorAvg" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                      <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                      <YAxis domain={[0, 100]} axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                      <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}/>
                      <Area type="monotone" dataKey="avg" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#colorAvg)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
             </div>
           </div>

           {/* Sidebar Column */}
           <div className="space-y-8">
             
             {/* Today's Schedule */}
             <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-lg">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-primary-500" /> Today's Schedule
                  </h3>
                </div>
                <div className="space-y-4">
                  {[
                    { time: '09:00 AM - 10:30 AM', name: 'Computer Science 101', room: 'Lecture Hall A', students: 45 },
                    { time: '11:00 AM - 12:30 PM', name: 'Advanced Algorithms', room: 'Lab 3', students: 25 },
                  ].map((cls, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-slate-700 bg-slate-800/50 hover:bg-slate-800 transition-colors">
                      <div className="flex justify-between items-start mb-2">
                         <h4 className="font-bold text-sm">{cls.name}</h4>
                         <span className="text-xs font-semibold text-primary-400 bg-primary-400/10 px-2 py-0.5 rounded-md">{cls.room}</span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-slate-400">
                         <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {cls.time}</span>
                         <span className="flex items-center gap-1"><Users className="h-3.5 w-3.5" /> {cls.students}</span>
                      </div>
                    </div>
                  ))}
                </div>
             </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
