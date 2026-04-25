import DashboardLayout from '../../layouts/DashboardLayout';
import { User, Activity, FileText, Bell } from 'lucide-react';

export default function ParentDashboard() {
  return (
    <DashboardLayout role="parent">
      <div className="flex flex-col gap-8 pb-10">
        
        <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-3xl p-8 text-white shadow-lg relative overflow-hidden">
           <div className="relative z-10">
             <h1 className="text-3xl font-bold mb-2">Hello, Sarah! 👋</h1>
             <p className="text-indigo-100 text-lg max-w-2xl">Here is the latest progress report and attendance records for your children. Everything is looking good!</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           {/* Child 1 */}
           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8">
             <div className="flex items-center gap-4 mb-6">
               <div className="h-16 w-16 bg-slate-100 rounded-full flex items-center justify-center border-4 border-white shadow-sm overflow-hidden">
                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Alex" alt="Child 1" className="w-full h-full object-cover" />
               </div>
               <div>
                 <h2 className="text-2xl font-bold text-slate-900">Alex Turner</h2>
                 <p className="text-slate-500 font-medium">10th Grade • High School</p>
               </div>
             </div>
             
             <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-sm text-slate-500 font-medium mb-1">Current GPA</p>
                  <p className="text-2xl font-bold text-slate-900">3.8</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-sm text-slate-500 font-medium mb-1">Attendance</p>
                  <p className="text-2xl font-bold text-slate-900">96%</p>
                </div>
             </div>
             
             <button className="w-full py-3 border-2 border-indigo-100 text-indigo-600 hover:bg-indigo-50 font-bold rounded-xl transition-colors">View Detailed Report</button>
           </div>

           {/* Teacher Messages */}
           <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 md:p-8 flex flex-col">
             <div className="flex justify-between items-center mb-6">
               <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2"><Bell className="h-5 w-5 text-indigo-500" /> Recent Messages</h3>
             </div>
             <div className="space-y-4 flex-1">
               <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                 <h4 className="font-bold text-indigo-900 text-sm mb-1">Mr. Smith (Math)</h4>
                 <p className="text-sm text-indigo-800">Alex did exceptionally well on the calculus mid-term exam!</p>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                 <h4 className="font-bold text-slate-900 text-sm mb-1">School Admin</h4>
                 <p className="text-sm text-slate-600">Reminder: Upcoming parent-teacher conference next Thursday.</p>
               </div>
             </div>
           </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
