import DashboardLayout from '../../layouts/DashboardLayout';
import { FileText, Download } from 'lucide-react';

export default function ParentBilling() {
  const invoices = [
    { id: 'INV-2024-004', desc: 'Fall Semester Fall Tuition - Installment 2', date: 'Oct 01, 2024', amount: '$2,500.00', status: 'upcoming' },
    { id: 'INV-2024-003', desc: 'Fall Semester Fall Tuition - Installment 1', date: 'Sep 01, 2024', amount: '$2,500.00', status: 'paid' },
    { id: 'INV-2024-002', desc: 'Lab & Material Fees - Fall', date: 'Aug 15, 2024', amount: '$450.00', status: 'paid' },
    { id: 'INV-2024-001', desc: 'Annual Registration Fee', date: 'Aug 01, 2024', amount: '$150.00', status: 'paid' },
  ];

  return (
    <DashboardLayout role="parent">
      <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm min-h-[calc(100vh-8rem)]">
        <h1 className="text-3xl font-bold text-slate-900 mb-8 flex items-center gap-3">
          <FileText className="h-8 w-8 text-indigo-500" /> Billing & Fees
        </h1>

        <div className="bg-gradient-to-r from-slate-900 to-indigo-900 text-white rounded-2xl p-8 mb-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
          <div>
            <p className="text-indigo-200 mb-1">Current Balance Due</p>
            <h2 className="text-4xl font-bold">$2,500.00</h2>
            <p className="text-sm text-indigo-300 mt-2">Due by Oct 15, 2024 for Alex Turner</p>
          </div>
          <button className="w-full md:w-auto px-8 py-3 bg-white text-indigo-900 font-bold rounded-xl shadow-sm hover:bg-slate-100 transition-colors">
            Pay Now
          </button>
        </div>

        <h3 className="text-xl font-bold text-slate-900 mb-4">Billing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200">
                <th className="p-4 font-bold text-slate-700">Invoice ID</th>
                <th className="p-4 font-bold text-slate-700">Description</th>
                <th className="p-4 font-bold text-slate-700">Date Issued</th>
                <th className="p-4 font-bold text-slate-700">Amount</th>
                <th className="p-4 font-bold text-slate-700">Status</th>
                <th className="p-4 font-bold text-slate-700">Receipt</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((inv, i) => (
                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                  <td className="p-4 font-mono text-sm text-slate-600">{inv.id}</td>
                  <td className="p-4 font-medium text-slate-900">{inv.desc}</td>
                  <td className="p-4 text-slate-600">{inv.date}</td>
                  <td className="p-4 font-bold text-slate-800">{inv.amount}</td>
                  <td className="p-4">
                    {inv.status === 'paid' ? (
                      <span className="px-2.5 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">Paid</span>
                    ) : (
                      <span className="px-2.5 py-1 bg-amber-100 text-amber-700 text-xs font-bold rounded-full">Upcoming</span>
                    )}
                  </td>
                  <td className="p-4">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors">
                      <Download className="h-5 w-5" />
                    </button>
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
