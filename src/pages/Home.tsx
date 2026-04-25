import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy } from 'lucide-react';
import { coursesData, newsData, testimonialsData } from '../data/mockData';

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 overflow-hidden bg-white">
        <div className="absolute inset-0 bg-primary-50/50 skew-y-3 origin-top-left -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-2xl"
            >
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-slate-900 mb-6 leading-tight">
                Shape Your Future with <span className="text-gradient">EduSchool</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Experience world-class education with innovative programs, dedicated faculty, and a vibrant community designed to help you excel in the modern world.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/courses" className="bg-gradient-primary text-white px-8 py-3.5 rounded-full font-medium shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/40 hover:-translate-y-0.5 transition-all duration-300 flex items-center gap-2">
                  Explore Programs
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link to="/about" className="bg-white text-slate-700 hover:text-primary-600 border border-slate-200 px-8 py-3.5 rounded-full font-medium shadow-sm hover:border-primary-200 hover:bg-primary-50 transition-all duration-300">
                  Learn More
                </Link>
              </div>
              
              {/* Quick Stats */}
              <div className="mt-12 grid grid-cols-3 gap-6 pt-8 border-t border-slate-100">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <BookOpen className="h-5 w-5 text-primary-500" />
                    <span className="font-bold text-2xl text-slate-900">50+</span>
                  </div>
                  <span className="text-sm text-slate-500 font-medium">Courses</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Users className="h-5 w-5 text-primary-500" />
                    <span className="font-bold text-2xl text-slate-900">2k+</span>
                  </div>
                  <span className="text-sm text-slate-500 font-medium">Students</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Trophy className="h-5 w-5 text-primary-500" />
                    <span className="font-bold text-2xl text-slate-900">98%</span>
                  </div>
                  <span className="text-sm text-slate-500 font-medium">Success Rate</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="absolute inset-0 bg-gradient-primary rounded-[2.5rem] rotate-3 opacity-20 blur-lg"></div>
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Students studying" 
<<<<<<< HEAD
                className="relative rounded-[2.5rem] shadow-2xl object-cover h-150 w-full"
=======
                className="relative rounded-[2.5rem] shadow-2xl object-cover h-[600px] w-full"
>>>>>>> 03a355fbe7feb16e6efe8b9a038e50c09b35be11
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Featured Programs</h2>
            <p className="text-slate-600">Discover our most popular courses designed to prepare you for the challenges of tomorrow.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coursesData.slice(0, 3).map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group"
              >
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute inset-0 bg-slate-900/10 group-hover:bg-transparent transition-colors z-10" />
                  <img src={course.image} alt={course.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur text-primary-700 text-xs font-semibold px-3 py-1 rounded-full z-20">
                    {course.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-slate-900 mb-2 group-hover:text-primary-600 transition-colors">{course.title}</h3>
                  <p className="text-slate-600 text-sm mb-6 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-sm font-medium text-slate-500">{course.duration}</span>
                    <Link to={`/courses`} className="text-primary-600 font-medium text-sm hover:text-primary-700 flex items-center gap-1">
                      Learn More <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/courses" className="inline-flex items-center gap-2 text-slate-600 font-medium hover:text-primary-600 transition-colors">
              View All Programs <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">What Our Community Says</h2>
            <p className="text-slate-600">Hear from our students, alumni, and parents about their EduSchool experience.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-slate-50 p-8 rounded-3xl"
              >
                <div className="flex gap-1 text-primary-500 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="h-5 w-5 fill-current" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 italic mb-8">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={testimonial.avatar} alt={testimonial.name} className="h-12 w-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-semibold text-slate-900">{testimonial.name}</h4>
                    <p className="text-sm text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Campus News</h2>
              <p className="text-slate-400">Stay up to date with the latest events, achievements, and announcements from EduSchool.</p>
            </div>
            <Link to="/news" className="shrink-0 bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-full font-medium transition-colors">
              View All News
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsData.slice(0, 3).map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-60 rounded-2xl overflow-hidden mb-6">
                  <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors z-10" />
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex items-center gap-4 text-sm text-primary-400 mb-3">
                  <span>{news.date}</span>
                </div>
                <h3 className="font-display text-xl font-semibold mb-3 group-hover:text-primary-400 transition-colors">{news.title}</h3>
                <p className="text-slate-400 text-sm line-clamp-2">{news.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
