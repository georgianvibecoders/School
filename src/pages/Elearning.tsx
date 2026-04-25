import { motion } from 'motion/react';
import DashboardLayout from '../layouts/DashboardLayout';
import { BookOpen, Calendar, Clock, Download, PlayCircle, Library, Video, CheckCircle, ChevronRight, FileText, Settings } from 'lucide-react';

export default function Elearning() {
  const modules = [
    { title: 'Module 1: Introduction to Advanced Logic', duration: '45 min', active: true, completed: false },
    { title: 'Module 2: Propositional Calculus', duration: '1h 15m', active: false, completed: false },
    { title: 'Module 3: Predicate Logic Fundamentals', duration: '55 min', active: false, completed: false },
    { title: 'Module 4: Formal Proofs and Systems', duration: '2h', active: false, completed: false },
  ];

  return (
    <DashboardLayout role="student">
      <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-8rem)]">
        
        {/* Main Content Area: Video & Materials */}
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto pr-2 pb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-900 rounded-3xl overflow-hidden shadow-lg border border-slate-800 relative aspect-video flex-shrink-0 group flex items-center justify-center">
             <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Video thumbnail" className="absolute inset-0 w-full h-full object-cover opacity-50" />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
             
             {/* Play Button */}
             <button className="relative z-10 w-20 h-20 bg-primary-600/90 hover:bg-primary-500 text-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-transform hover:scale-110">
               <PlayCircle className="h-10 w-10 ml-1" />
             </button>

             {/* Video overlay controls */}
             <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-white hidden group-hover:flex">
               <div className="flex items-center gap-3">
                 <button><PlayCircle className="h-6 w-6" /></button>
                 <span className="text-sm font-medium">12:34 / 45:00</span>
               </div>
               <div className="h-1.5 flex-1 mx-4 bg-white/30 rounded-full overflow-hidden cursor-pointer">
                 <div className="h-full bg-primary-500 w-1/3"></div>
               </div>
               <button><Settings className="h-5 w-5" /></button>
             </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-slate-200">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="text-primary-600 font-semibold mb-2 text-sm tracking-wide uppercase">Computer Science 101</div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Module 1: Introduction to Advanced Logic</h1>
                <p className="text-slate-600 leading-relaxed max-w-3xl">This module covers the basic structural foundations necessary for evaluating solid arguments. You will learn about logical connectives, truth tables, and basic semantic equivalences.</p>
              </div>
              <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium rounded-lg transition-colors shrink-0">
                <CheckCircle className="h-5 w-5" /> Mark Completed
              </button>
            </div>

            <div className="border-t border-slate-100 pt-6">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Library className="h-5 w-5 text-primary-500" />
                Additional Materials
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 {[
                   { type: 'PDF', name: 'Lecture Slides - Week 1', size: '2.4 MB', icon: FileText },
                   { type: 'DOCX', name: 'Practice Worksheet 1A', size: '1.1 MB', icon: FileText },
                   { type: 'VIDEO', name: 'Supplementary: Truth Tables', size: '12 Min', icon: Video },
                   { type: 'LINK', name: 'Stanford Encyclopedia of Philosophy', size: 'External', icon: BookOpen },
                 ].map((file, i) => (
                   <div key={i} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-200 hover:border-primary-300 hover:bg-primary-50 transition-colors group cursor-pointer">
                     <div className="p-3 bg-slate-100 group-hover:bg-primary-100 text-slate-500 group-hover:text-primary-600 rounded-xl transition-colors">
                       <file.icon className="h-5 w-5" />
                     </div>
                     <div className="flex-1 min-w-0">
                       <h4 className="text-sm font-bold text-slate-900 truncate mb-0.5">{file.name}</h4>
                       <p className="text-xs text-slate-500">{file.type} • {file.size}</p>
                     </div>
                     <button className="text-slate-400 group-hover:text-primary-600">
                       <Download className="h-5 w-5" />
                     </button>
                   </div>
                 ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Sidebar: Modules List */}
        <div className="w-full lg:w-80 flex flex-col shrink-0">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 sticky top-0">
            <h2 className="text-xl font-bold text-slate-900 mb-2">Course Content</h2>
            
            <div className="flex items-center gap-3 mb-6 bg-slate-50 p-3 rounded-xl border border-slate-100">
               <div className="flex-1">
                 <div className="flex justify-between text-xs font-semibold mb-1">
                   <span className="text-slate-600">Course Progress</span>
                   <span className="text-primary-600">25%</span>
                 </div>
                 <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                   <div className="h-full bg-primary-500 w-1/4 rounded-full"></div>
                 </div>
               </div>
            </div>

            <div className="space-y-3">
              {modules.map((mod, i) => (
                <div 
                  key={i} 
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex gap-4 ${mod.active ? 'border-primary-500 bg-primary-50 shadow-[0_4px_20px_-10px_rgba(37,99,235,0.3)]' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
                >
                  <div className="mt-0.5">
                    {mod.completed ? (
                      <CheckCircle className="h-5 w-5 text-green-500" />
                    ) : mod.active ? (
                      <div className="h-5 w-5 rounded-full border-2 border-primary-500 flex items-center justify-center">
                        <div className="h-2.5 w-2.5 bg-primary-500 rounded-full"></div>
                      </div>
                    ) : (
                      <div className="h-5 w-5 rounded-full border-2 border-slate-300"></div>
                    )}
                  </div>
                  <div>
                    <h4 className={`text-sm font-bold leading-snug mb-1 ${mod.active ? 'text-primary-900' : 'text-slate-700'}`}>{mod.title}</h4>
                    <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      {mod.duration}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-full mt-6 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2">
              Next Module <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
