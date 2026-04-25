import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowRight, Filter, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { coursesData } from '../data/mockData';

export default function Courses() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...Array.from(new Set(coursesData.map(c => c.category)))];

  const filteredCourses = coursesData.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          course.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === 'All' || course.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Academic Programs</h1>
            <p className="text-lg text-slate-600">
              Explore our wide range of courses designed to challenge, inspire, and prepare you for future success.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Controls */}
          <div className="flex flex-col md:flex-row gap-6 justify-between items-center mb-12 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
            {/* Search */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="text" 
                placeholder="Search courses..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all bg-slate-50"
              />
            </div>

            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-hide">
              <Filter className="h-5 w-5 text-slate-400 hidden md:block mr-2" />
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    activeCategory === cat 
                      ? 'bg-primary-600 text-white shadow-md shadow-primary-500/20' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredCourses.map((course) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={course.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10" />
                    <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary-700 text-xs font-semibold px-3 py-1 rounded-full z-20 shadow-sm">
                      {course.category}
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-display text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-600 transition-colors">{course.title}</h3>
                    <p className="text-slate-600 text-sm mb-6 flex-grow">{course.description}</p>
                    <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
                      <span className="text-sm font-semibold text-slate-500 bg-slate-50 px-3 py-1 rounded-lg">
                        {course.duration}
                      </span>
                      <button className="text-primary-600 font-semibold text-sm hover:text-primary-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                        Learn More <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredCourses.length === 0 && (
            <div className="text-center py-20">
              <p className="text-slate-500 text-lg">No courses found matching your criteria.</p>
              <button 
                onClick={() => {setSearchTerm(''); setActiveCategory('All');}}
                className="mt-4 text-primary-600 font-medium hover:underline"
              >
                Clear filters
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Student Outcomes CTA */}
      <section className="bg-slate-900 border-t border-slate-800 py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center justify-center p-3 bg-white/10 rounded-2xl mb-6">
                <Users className="h-6 w-6 text-primary-400" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">See Where Our Courses Take You</h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                The true measure of our programs lies in the success of our students. 
                Explore their profiles, read their testimonials, and see the incredible 
                achievements they have accomplished while studying at EduSchool.
              </p>
              <Link 
                to="/students" 
                className="inline-flex items-center gap-2 bg-gradient-primary text-white px-8 py-4 rounded-full font-medium shadow-lg hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5 transition-all duration-300"
              >
                Explore Student Profiles
                <ArrowRight className="h-5 w-5" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="hidden md:block w-full max-w-md relative"
            >
              <div className="absolute inset-0 bg-primary-500 blur-3xl opacity-20 rounded-full"></div>
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Student 1" className="rounded-2xl shrink-0 -translate-y-8 object-cover aspect-square shadow-lg" />
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80" alt="Student 2" className="rounded-2xl shrink-0 translate-y-8 object-cover aspect-square shadow-lg border-4 border-slate-900" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
