import DashboardLayout from '../../layouts/DashboardLayout';
import { BarChart, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const gpaData = [
  { term: 'Fall 2023', gpa: 3.4 },
  { term: 'Spring 2024', gpa: 3.55 },
  { term: 'Fall 2024', gpa: 3.8 },
  { term: 'Current', gpa: 3.92 },
];

export default function ParentProgress() {
  return (
    <DashboardLayout role="parent">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between mb-8">
           <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
             <BarChart className="h-8 w-8 text-indigo-500" /> Children's Progress
           </h1>
           <select className="border border-slate-200 bg-slate-50 text-slate-700 rounded-lg px-4 py-2 font-medium">
             <option>Alex Turner</option>
           </select>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
             <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
               <TrendingUp className="h-6 w-6 text-indigo-500" /> Academic Growth (GPA)
             </h3>
             <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={gpaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorGpa" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                    <XAxis dataKey="term" axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} dy={10} />
                    <YAxis domain={[2.0, 4.0]} axisLine={false} tickLine={false} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}/>
                    <Area type="monotone" dataKey="gpa" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorGpa)" />
                  </AreaChart>
                </ResponsiveContainer>
             </div>
          </div>
          
          <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
            <h3 className="text-xl font-bold text-slate-900 mb-6">Recent Grades</h3>
            <div className="space-y-4">
              {[
                { subject: 'Advanced Mathematics', target: 'Midterm Exam', grade: '95', classAvg: '82' },
                { subject: 'Computer Science 101', target: 'Project 2', grade: '92', classAvg: '88' },
                { subject: 'Global History', target: 'Quiz 4', grade: '88', classAvg: '75' },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm">
                  <div>
                    <h4 className="font-bold text-slate-800">{item.subject}</h4>
                    <p className="text-xs text-slate-500">{item.target}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-indigo-600">{item.grade}%</p>
                    <p className="text-xs text-slate-400">Class Avg: {item.classAvg}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
