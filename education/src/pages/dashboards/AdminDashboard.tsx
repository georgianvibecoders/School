import { motion } from 'motion/react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { Users, GraduationCap, AlertTriangle, ShieldCheck, DollarSign } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <DashboardLayout role="admin">
      <div className="flex flex-col gap-8 pb-10">
        
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm">
           <h1 className="text-3xl font-bold text-slate-900 mb-2">School Administration Overview</h1>
           <p className="text-slate-600 text-lg">Manage users, academic settings, and view high-level system metrics.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Active Users', value: '2,845', icon: Users, color: 'text-indigo-600', bg: 'bg-indigo-100' },
            { label: 'Total Revenue', value: '$1.2M', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-100' },
            { label: 'System Alerts', value: '3', icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-100' },
            { label: 'System Health', value: '99.9%', icon: ShieldCheck, color: 'text-primary-600', bg: 'bg-primary-100' },
          ].map((stat, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="h-8 w-8" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">{stat.label}</p>
                <h3 className="text-2xl font-bold text-slate-900">{stat.value}</h3>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
           <h3 className="text-xl font-bold text-slate-900 mb-6">Quick Actions</h3>
           <div className="flex flex-wrap gap-4">
             <button className="px-5 py-3 bg-slate-900 text-white font-bold rounded-xl shadow-sm hover:bg-slate-800 transition-colors">Add New User</button>
             <button className="px-5 py-3 bg-primary-50 text-primary-600 font-bold rounded-xl shadow-sm hover:bg-primary-100 transition-colors">View Financial Reports</button>
             <button className="px-5 py-3 bg-slate-50 text-slate-700 font-bold rounded-xl shadow-sm hover:bg-slate-100 transition-colors">System Settings</button>
           </div>
        </div>

      </div>
    </DashboardLayout>
  );
}
