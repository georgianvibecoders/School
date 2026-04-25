import DashboardLayout from '../../layouts/DashboardLayout';
import { Users, Search, Plus } from 'lucide-react';

export default function AdminUsers() {
  const users = [
    { name: 'Alex Turner', role: 'Student', email: 'alex.t@student.edu', lastActive: '2 mins ago', status: 'Active' },
    { name: 'Dr. Sarah Johnson', role: 'Teacher', email: 's.johnson@eduschool.edu', lastActive: '1 hr ago', status: 'Active' },
    { name: 'Michael Chen', role: 'Student', email: 'm.chen@student.edu', lastActive: '3 hrs ago', status: 'Inactive' },
    { name: 'Laura Turner', role: 'Parent', email: 'laura.t@gmail.com', lastActive: '1 day ago', status: 'Active' },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Users className="h-8 w-8 text-primary-500" /> User Directory
          </h1>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors">
            <Plus className="h-5 w-5" /> Add User
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input type="text" placeholder="Search by name or email..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <select className="px-4 py-2 border border-slate-200 bg-slate-50 text-slate-700 rounded-xl font-medium outline-none">
            <option>All Roles</option>
            <option>Students</option>
            <option>Teachers</option>
            <option>Parents</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200">
                <th className="p-4 font-bold text-slate-700">Name</th>
                <th className="p-4 font-bold text-slate-700">Role</th>
                <th className="p-4 font-bold text-slate-700">Email</th>
                <th className="p-4 font-bold text-slate-700">Last Active</th>
                <th className="p-4 font-bold text-slate-700">Status</th>
                <th className="p-4 font-bold text-slate-700"></th>
              </tr>
            </thead>
            <tbody>
              {users.map((user, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-bold text-slate-900">{user.name}</td>
                  <td className="p-4">
                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold 
                      \${user.role === 'Admin' ? 'bg-purple-100 text-purple-700' :
                        user.role === 'Teacher' ? 'bg-primary-100 text-primary-700' :
                        user.role === 'Student' ? 'bg-sky-100 text-sky-700' :
                        'bg-orange-100 text-orange-700'}`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="p-4 text-slate-600 font-medium">{user.email}</td>
                  <td className="p-4 text-slate-500 text-sm">{user.lastActive}</td>
                  <td className="p-4">
                    {user.status === 'Active' ? (
                      <span className="flex items-center gap-1.5 text-emerald-600 text-sm font-semibold"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Active</span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-slate-400 text-sm font-semibold"><div className="w-2 h-2 rounded-full bg-slate-300"></div> Inactive</span>
                    )}
                  </td>
                  <td className="p-4 text-right">
                    <button className="text-primary-600 font-semibold hover:underline text-sm">Edit</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
