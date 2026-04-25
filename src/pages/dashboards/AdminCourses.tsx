import DashboardLayout from '../../layouts/DashboardLayout';
import { BookOpen, Search, Plus } from 'lucide-react';

export default function AdminCourses() {
  const courses = [
    { code: 'MAT301', name: 'Advanced Mathematics', instructor: 'Dr. Sarah Johnson', students: 145, term: 'Fall 2024' },
    { code: 'CS101', name: 'Introduction to Computer Science', instructor: 'Prof. Michael Lee', students: 230, term: 'Fall 2024' },
    { code: 'HIS202', name: 'Global History', instructor: 'Dr. Elena Martinez', students: 110, term: 'Fall 2024' },
    { code: 'PHY101', name: 'Physics I', instructor: 'Dr. Robert Chen', students: 180, term: 'Fall 2024' },
  ];

  return (
    <DashboardLayout role="admin">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-primary-500" /> Course Settings
          </h1>
          <button className="flex items-center justify-center gap-2 px-5 py-2.5 bg-primary-600 text-white font-bold rounded-xl hover:bg-primary-700 transition-colors">
            <Plus className="h-5 w-5" /> New Course
          </button>
        </div>

        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
            <input type="text" placeholder="Search courses..." className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500" />
          </div>
          <select className="px-4 py-2 border border-slate-200 bg-slate-50 text-slate-700 rounded-xl font-medium outline-none hidden sm:block">
            <option>Fall 2024</option>
            <option>Spring 2024</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200">
                <th className="p-4 font-bold text-slate-700">Code</th>
                <th className="p-4 font-bold text-slate-700">Course Name</th>
                <th className="p-4 font-bold text-slate-700">Instructor</th>
                <th className="p-4 font-bold text-slate-700">Students</th>
                <th className="p-4 font-bold text-slate-700">Term</th>
                <th className="p-4 font-bold text-slate-700"></th>
              </tr>
            </thead>
            <tbody>
              {courses.map((course, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono text-sm font-bold text-slate-600">{course.code}</td>
                  <td className="p-4 font-bold text-slate-900">{course.name}</td>
                  <td className="p-4 text-slate-600">{course.instructor}</td>
                  <td className="p-4 font-bold text-slate-800">{course.students}</td>
                  <td className="p-4 text-slate-500 text-sm">{course.term}</td>
                  <td className="p-4 text-right">
                     <button className="text-primary-600 font-semibold hover:underline text-sm">Manage</button>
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
