import DashboardLayout from '../../layouts/DashboardLayout';
import { Users, Search } from 'lucide-react';

export default function TeacherClasses() {
  const classes = [
    { name: 'Computer Science 101', code: 'CS101', students: 45, average: 'B+', schedule: 'Mon, Wed 11:00 AM' },
    { name: 'Advanced Algorithms', code: 'CS301', students: 25, average: 'A-', schedule: 'Tue, Thu 09:00 AM' },
    { name: 'Data Structures', code: 'CS201', students: 38, average: 'B', schedule: 'Mon, Wed 02:00 PM' },
  ];

  return (
    <DashboardLayout role="teacher">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Users className="h-8 w-8 text-primary-500" /> My Classes
          </h1>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input type="text" placeholder="Search classes..." className="w-full pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((cls, i) => (
            <div key={i} className="border border-slate-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{cls.name}</h3>
                  <p className="text-sm font-mono text-slate-500">{cls.code}</p>
                </div>
                <span className="bg-primary-50 text-primary-600 px-2.5 py-1 rounded-md text-xs font-bold">{cls.students} students</span>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Class Average</span>
                  <span className="font-bold text-slate-900">{cls.average}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Schedule</span>
                  <span className="font-medium text-slate-900">{cls.schedule}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white font-medium py-2 rounded-xl transition-colors">Manage</button>
                <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 rounded-xl transition-colors">Gradebook</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
