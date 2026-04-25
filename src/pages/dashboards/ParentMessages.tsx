import DashboardLayout from '../../layouts/DashboardLayout';
import { MessageSquare, Search } from 'lucide-react';

export default function ParentMessages() {
  const messages = [
    { sender: 'Mr. Smith (Math)', date: 'Today, 10:30 AM', subject: 'Calculus Mid-term update', snippet: 'Alex did exceptionally well on the calculus mid-term exam! Keep up the good work...', unread: true },
    { sender: 'School Admin', date: 'Yesterday', subject: 'Upcoming Parent-Teacher Conference', snippet: 'Reminder: Upcoming parent-teacher conference next Thursday. Please book your slots.', unread: false },
    { sender: 'Coach Davis', date: 'Oct 12', subject: 'Basketball Team Practice', snippet: 'Practice has been moved to 4 PM this Friday due to the assembly.', unread: false },
  ];

  return (
    <DashboardLayout role="parent">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <MessageSquare className="h-8 w-8 text-indigo-500" /> Messages
          </h1>
          <button className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-bold hover:bg-indigo-700 transition-colors">
            New Message
          </button>
        </div>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input type="text" placeholder="Search messages..." className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        </div>

        <div className="space-y-4">
          {messages.map((msg, i) => (
            <div key={i} className={`p-4 rounded-2xl border transition-colors cursor-pointer flex gap-4 \${msg.unread ? 'bg-indigo-50 border-indigo-100 hover:bg-indigo-100' : 'bg-white border-slate-200 hover:bg-slate-50'}`}>
              <div className="h-12 w-12 rounded-full bg-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-lg shrink-0">
                {msg.sender.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className={`font-bold truncate \${msg.unread ? 'text-indigo-900' : 'text-slate-900'}`}>{msg.sender}</h3>
                  <span className={`text-xs whitespace-nowrap ml-2 \${msg.unread ? 'text-indigo-600 font-bold' : 'text-slate-500'}`}>{msg.date}</span>
                </div>
                <h4 className="text-sm font-semibold text-slate-800 mb-1 truncate">{msg.subject}</h4>
                <p className="text-sm text-slate-500 truncate">{msg.snippet}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
