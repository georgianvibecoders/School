import DashboardLayout from '../../layouts/DashboardLayout';
import { FileText, CheckCircle } from 'lucide-react';

export default function TeacherAssignments() {
  const assignments = [
    { title: 'Project 1: Data Structures', course: 'CS201', dueDate: 'Tomorrow', submitted: 35, total: 38 },
    { title: 'Midterm Essay', course: 'HIS202', dueDate: 'Next Week', submitted: 12, total: 45 },
    { title: 'Lab 4 Results', course: 'PHY101', dueDate: 'Today', submitted: 42, total: 42, readyToGrade: true },
  ];

  return (
    <DashboardLayout role="teacher">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <FileText className="h-8 w-8 text-primary-500" /> Manage Assignments
        </h1>
        
        <div className="mb-6 flex justify-between items-center">
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-primary-500 text-white rounded-lg font-medium text-sm">All</button>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm">To Grade</button>
            <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm">Active</button>
          </div>
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium">Create New</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200">
                <th className="p-4 font-bold text-slate-700">Title</th>
                <th className="p-4 font-bold text-slate-700">Course</th>
                <th className="p-4 font-bold text-slate-700">Due Date</th>
                <th className="p-4 font-bold text-slate-700">Status</th>
                <th className="p-4 font-bold text-slate-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((assignment, index) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-medium text-slate-900">{assignment.title}</td>
                  <td className="p-4 text-slate-600 font-mono text-sm">{assignment.course}</td>
                  <td className="p-4 text-slate-600">{assignment.dueDate}</td>
                  <td className="p-4">
                    <span className="text-sm font-semibold">
                      {assignment.submitted} / {assignment.total} <span className="text-slate-500 font-normal">submitted</span>
                    </span>
                  </td>
                  <td className="p-4">
                    {assignment.readyToGrade ? (
                      <button className="px-3 py-1.5 bg-emerald-100 text-emerald-700 font-bold rounded-lg text-xs flex items-center gap-1 hover:bg-emerald-200 transition-colors">
                        <CheckCircle className="h-3.5 w-3.5" /> Grade Now
                      </button>
                    ) : (
                      <button className="px-3 py-1.5 bg-slate-100 text-slate-700 font-medium rounded-lg text-xs hover:bg-slate-200 transition-colors">
                        Review
                      </button>
                    )}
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
