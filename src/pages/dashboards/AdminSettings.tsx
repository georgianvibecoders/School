import React from 'react';
import DashboardLayout from '../../layouts/DashboardLayout';
import { Settings, Bell, Lock, Database } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminSettings() {
  const settingsItems = [
    { icon: Bell, title: 'Notifications', description: 'Manage system notifications' },
    { icon: Lock, title: 'Security', description: 'Configure security settings' },
    { icon: Database, title: 'Database', description: 'Database maintenance options' },
    { icon: Settings, title: 'General', description: 'General system settings' }
  ];

  return (
    <DashboardLayout role="admin">
      <div className="space-y-8">
        <div className="flex items-center gap-3">
          <Settings className="h-8 w-8 text-primary-600" />
          <h1 className="text-3xl font-bold text-slate-900">Admin Settings</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
              >
                <Icon className="h-8 w-8 text-primary-600 mb-3" />
                <h3 className="font-semibold text-slate-900 mb-1">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
