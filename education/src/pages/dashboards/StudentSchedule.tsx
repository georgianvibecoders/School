import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { Calendar, Clock, MapPin, Users } from 'lucide-react';

export default function StudentSchedule() {
  const schedule = [
    { day: 'Monday', classes: [
      { time: '09:00 - 10:30', name: 'Advanced Mathematics', instructor: 'Dr. Smith', room: 'Room 302', type: 'Lecture' },
      { time: '11:00 - 12:30', name: 'Physics Labs', instructor: 'Prof. Miller', room: 'Lab 2', type: 'Lab' },
    ]},
    { day: 'Tuesday', classes: [
      { time: '10:00 - 11:30', name: 'Computer Science 101', instructor: 'Prof. Johnson', room: 'Lab 4', type: 'Lab' },
      { time: '13:00 - 14:30', name: 'Global History', instructor: 'Dr. Martinez', room: 'Hall B', type: 'Seminar' },
    ]},
    { day: 'Wednesday', classes: [
      { time: '09:00 - 10:30', name: 'Literature', instructor: 'Mr. Davis', room: 'Room 105', type: 'Lecture' },
      { time: '14:00 - 16:00', name: 'Art & Design', instructor: 'Ms. Taylor', room: 'Studio 1', type: 'Studio' },
    ]},
    { day: 'Thursday', classes: [
      { time: '10:00 - 11:30', name: 'Advanced Mathematics', instructor: 'Dr. Smith', room: 'Room 302', type: 'Lecture' },
      { time: '13:00 - 14:30', name: 'Physical Education', instructor: 'Coach Brown', room: 'Gym', type: 'Activity' },
    ]},
    { day: 'Friday', classes: [
      { time: '09:00 - 11:00', name: 'Computer Science 101', instructor: 'Prof. Johnson', room: 'Lab 4', type: 'Lab' },
      { time: '11:30 - 13:00', name: 'Study Hall', instructor: 'N/A', room: 'Library', type: 'Self Study' },
    ]},
  ];

  return (
    <DashboardLayout role="student">
      <div className="pb-10">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
           <div>
             <h1 className="text-3xl font-bold text-slate-900 mb-2">My Schedule</h1>
             <p className="text-slate-600 text-lg">Fall Semester 2024</p>
           </div>
           <button className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl shadow-sm transition-colors flex items-center gap-2">
              <Calendar className="h-5 w-5" /> Sync Calendar
           </button>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {schedule.map((dayData, i) => (
            <div key={i} className="flex flex-col gap-4">
               <h3 className="font-bold text-lg text-slate-900 border-b border-slate-200 pb-2">{dayData.day}</h3>
               {dayData.classes.map((cls, j) => (
                 <div key={j} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:border-primary-300 transition-colors cursor-default">
                    <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2.5 py-1 rounded-md inline-block mb-3">
                      {cls.time}
                    </span>
                    <h4 className="font-bold text-slate-900 mb-2">{cls.name}</h4>
                    <div className="space-y-1.5">
                      <p className="text-xs text-slate-500 flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> {cls.room}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {cls.instructor}</p>
                    </div>
                 </div>
               ))}
               {dayData.classes.length === 0 && (
                 <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-sm text-center text-slate-500 text-sm font-medium">
                   No classes scheduled
                 </div>
               )}
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
