import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
<<<<<<< HEAD
import { Settings } from 'lucide-react';
=======
import { Settings, Tool } from 'lucide-react';
>>>>>>> 03a355fbe7feb16e6efe8b9a038e50c09b35be11
import { motion } from 'motion/react';

interface Props {
  role: 'student' | 'teacher' | 'parent' | 'admin';
  title: string;
}

export default function GenericDashboardPage({ role, title }: Props) {
  return (
    <DashboardLayout role={role}>
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-12 rounded-3xl border border-slate-200 shadow-sm max-w-lg w-full"
        >
          <div className="mx-auto w-20 h-20 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mb-6">
            <Settings className="h-10 w-10 animate-[spin_4s_linear_infinite]" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-4">{title}</h1>
          <p className="text-slate-600 text-lg mb-8">
            This module is currently in development. Check back later for updates.
          </p>
          <button 
            onClick={() => window.history.back()}
            className="px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition-colors"
          >
            Go Back
          </button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
