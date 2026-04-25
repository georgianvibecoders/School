import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { Target, TrendingUp, Trophy } from 'lucide-react';
import { motion } from 'motion/react';

export default function StudentGrades() {
  const grades = [
    { code: 'MAT301', name: 'Advanced Mathematics', instructor: 'Dr. Smith', credits: 4, letter: 'A-', score: 92 },
    { code: 'CS101', name: 'Introduction to Computer Science', instructor: 'Prof. Johnson', credits: 4, letter: 'B+', score: 88 },
    { code: 'HIS202', name: 'Global History & Politics', instructor: 'Dr. Martinez', credits: 3, letter: 'A', score: 96 },
    { code: 'ENG105', name: 'Literature & Composition', instructor: 'Mr. Davis', credits: 3, letter: 'A-', score: 90 },
    { code: 'PHY201', name: 'Physics Labs', instructor: 'Prof. Miller', credits: 2, letter: 'B', score: 85 },
  ];

  return (
    <DashboardLayout role="student">
      <div className="pb-10">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
           <div>
             <h1 className="text-3xl font-bold text-slate-900 mb-2">My Grades</h1>
             <p className="text-slate-600 text-lg">Fall Semester 2024 Academic Record</p>
           </div>
           <button className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2">
              <TrendingUp className="h-5 w-5" /> Download Transcript
           </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-primary-900 text-white p-6 rounded-3xl border border-primary-800 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-primary-800 rounded-2xl">
                <Trophy className="h-8 w-8 text-primary-300" />
              </div>
              <div>
                <p className="text-sm font-medium text-primary-200 mb-1">Term GPA</p>
                <h3 className="text-3xl font-bold text-white">3.84</h3>
              </div>
            </div>
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-emerald-50 rounded-2xl">
                <Target className="h-8 w-8 text-emerald-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">Total Credits Earned</p>
                <h3 className="text-3xl font-bold text-slate-900">16</h3>
              </div>
            </div>
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
              <div className="p-4 bg-indigo-50 rounded-2xl">
                <TrendingUp className="h-8 w-8 text-indigo-500" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-500 mb-1">Cumulative GPA</p>
                <h3 className="text-3xl font-bold text-slate-900">3.92</h3>
              </div>
            </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-sm">
                  <th className="p-5 font-bold text-slate-900">Course Name</th>
                  <th className="p-5 font-bold text-slate-900">Course Code</th>
                  <th className="p-5 font-bold text-slate-900">Credits</th>
                  <th className="p-5 font-bold text-slate-900 hidden sm:table-cell">Instructor</th>
                  <th className="p-5 font-bold text-slate-900 text-right">Grade</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {grades.map((grade, i) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="hover:bg-slate-50 transition-colors"
                  >
                    <td className="p-5">
                      <p className="font-bold text-slate-900">{grade.name}</p>
                    </td>
                    <td className="p-5">
                      <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded-md">{grade.code}</span>
                    </td>
                    <td className="p-5 text-slate-600 font-medium">{grade.credits}</td>
                    <td className="p-5 text-slate-600 hidden sm:table-cell">{grade.instructor}</td>
                    <td className="p-5 text-right">
                       <span className="text-lg font-bold text-slate-900">{grade.letter}</span>
                       <span className="text-xs text-slate-500 block">{grade.score}%</span>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
