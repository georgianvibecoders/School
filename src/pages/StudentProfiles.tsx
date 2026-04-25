import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Award, Quote, GraduationCap, Twitter, Linkedin, Filter, Star, Trophy, Medal } from 'lucide-react';
import { studentProfilesData, schoolAwardsData } from '../data/mockData';

export default function StudentProfiles() {
  const [filterYear, setFilterYear] = useState('All');
  const uniqueYears = ['All', ...Array.from(new Set(studentProfilesData.map(s => s.year)))];

  const filteredStudents = studentProfilesData.filter(
    s => filterYear === 'All' || s.year === filterYear
  );

  const getAwardIcon = (type: string) => {
    switch (type) {
      case 'star': return <Star className="h-6 w-6" />;
      case 'trophy': return <Trophy className="h-6 w-6" />;
      default: return <Medal className="h-6 w-6" />;
    }
  };

  const handleShare = (platform: string, name: string) => {
    // Simulated share functionality
    console.log(`Sharing ${name}'s profile on ${platform}`);
    alert(`Ready to share ${name}'s profile on ${platform}! (Simulation)`);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24">
      {/* Header */}
      <section className="bg-slate-900 border-b border-slate-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center justify-center p-3 bg-white/10 rounded-2xl mb-6"
          >
            <GraduationCap className="h-8 w-8 text-primary-400" />
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            Student Spotlight
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Meet the exceptional individuals who make up our diverse community. Discover their achievements, goals, and experiences at EduSchool.
          </motion.p>
        </div>
      </section>

      {/* Profiles Grid */}
      <section className="pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Filter Bar */}
          <div className="flex justify-end mb-10">
            <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl shadow-sm border border-slate-200">
              <Filter className="h-5 w-5 text-slate-400" />
              <select
                value={filterYear}
                onChange={(e) => setFilterYear(e.target.value)}
                className="bg-transparent text-slate-700 text-sm font-medium focus:outline-none cursor-pointer"
              >
                {uniqueYears.map(year => (
                  <option key={year} value={year}>
                    {year === 'All' ? 'All Academic Years' : year}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <AnimatePresence>
              {filteredStudents.map((student, idx) => (
                <motion.div
                  key={student.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  whileHover={{ 
                    scale: 1.02, 
                    y: -5,
                    boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)'
                  }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 flex flex-col group"
                >
                  <div className="flex flex-col sm:flex-row gap-6 p-8 border-b border-slate-100 items-center sm:items-start text-center sm:text-left">
                    <div className="relative shrink-0 w-32 h-32 rounded-2xl overflow-hidden border-4 border-primary-50 shadow-md">
                      <img 
                        src={student.avatar} 
                        alt={student.name} 
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                      />
                    </div>
                    <div className="flex-1 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">
                            {student.name}
                          </h3>
                          <p className="text-primary-600 font-medium mb-3">{student.program}</p>
                          <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-sm font-semibold rounded-lg">
                            {student.year}
                          </span>
                        </div>
                        
                        {/* Social Share Buttons */}
                        <div className="flex items-center justify-center gap-2">
                          <button 
                            onClick={() => handleShare('Twitter', student.name)}
                            className="p-2.5 text-slate-400 bg-slate-50 hover:text-[#1DA1F2] hover:bg-[#1DA1F2]/10 rounded-full transition-colors" 
                            title="Share on Twitter"
                            aria-label="Share on Twitter"
                          >
                            <Twitter className="h-4 w-4" />
                          </button>
                          <button 
                            onClick={() => handleShare('LinkedIn', student.name)}
                            className="p-2.5 text-slate-400 bg-slate-50 hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 rounded-full transition-colors" 
                            title="Share on LinkedIn"
                            aria-label="Share on LinkedIn"
                          >
                            <Linkedin className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-8 grow flex flex-col">
                    <div className="mb-8">
                      <div className="flex items-center gap-2 mb-5">
                        <Award className="h-5 w-5 text-primary-500" />
                        <h4 className="font-semibold text-slate-900 text-lg">Academic Achievements</h4>
                      </div>
                      <div className="space-y-4">
                        {student.achievements.map((achievement, i) => {
                          // Calculate a mock prominence/completion value based on index
                          const prominence = Math.max(75, 100 - (i * 12)); 
                          return (
                            <div key={i} className="space-y-1.5">
                              <div className="flex justify-between items-center text-sm">
                                <span className="font-medium text-slate-700 leading-tight">{achievement}</span>
                                <span className="text-primary-600 font-bold text-xs">{prominence}%</span>
                              </div>
                              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                                <motion.div 
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${prominence}%` }}
                                  viewport={{ once: true }}
                                  transition={{ duration: 1, delay: 0.1 + (i * 0.1), ease: "easeOut" }}
                                  className="h-full bg-gradient-primary rounded-full relative"
                                >
                                  <div className="absolute inset-0 bg-white/20 w-full h-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)' }}></div>
                                </motion.div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-auto bg-gradient-to-br from-primary-50 to-white p-7 rounded-2xl relative shadow-sm border border-primary-100 overflow-hidden">
                      <Quote className="absolute top-4 right-4 h-24 w-24 text-primary-500/10 rotate-180 -z-0" />
                      <Quote className="h-6 w-6 text-primary-400 mb-3 relative z-10" />
                      <p className="text-slate-700 italic relative z-10 text-[15px] leading-relaxed font-medium">
                        "{student.testimonial}"
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredStudents.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No students found matching your criteria.</p>
              <button 
                onClick={() => setFilterYear('All')}
                className="mt-4 text-primary-600 font-medium hover:underline"
              >
                Clear filter
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Notable Alumni Achievements Section */}
      <section className="py-20 bg-white mt-20 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Notable Achievements & Records</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Celebrating the outstanding milestones and recognitions earned by our institution and our alumni community.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {schoolAwardsData.map((award, idx) => (
              <motion.div
                key={award.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  {getAwardIcon(award.icon)}
                </div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-sm font-bold text-slate-500 tracking-wider uppercase">{award.year}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{award.title}</h3>
                <p className="text-slate-600 leading-relaxed">{award.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
