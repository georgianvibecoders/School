import { motion } from 'motion/react';
import { Target, Lightbulb, Users, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-slate-50 py-20 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-slate-900 mb-6"
          >
            About <span className="text-primary-600">EduSchool</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            A legacy of excellence in education, nurturing minds and shaping the leaders of tomorrow since 1995.
          </motion.p>
        </div>
      </section>

      {/* History & Story */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <h2 className="text-3xl font-bold text-slate-900 mb-6">Our History</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Founded in 1995, EduSchool began with a simple yet powerful vision: to create an educational environment that fosters creativity, critical thinking, and character development.
                </p>
                <p>
                  Over the past three decades, we have grown from a small institution of 150 students to a comprehensive learning center serving thousands. Our campus has expanded, our technology has evolved, but our core commitment to student success remains unchanged.
                </p>
                <p>
                  Today, EduSchool is recognized as a leader in innovative educational practices, preparing students not just for college, but for lifelong learning in a rapidly changing world.
                </p>
              </div>
            </motion.div>
            <motion.div
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               className="relative"
            >
              <div className="absolute -inset-4 bg-primary-50 rounded-[2.5rem] -z-10 transform rotate-3"></div>
              <img 
                src="https://images.unsplash.com/photo-1577896851231-70ef18881754?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="School campus" 
                className="rounded-[2.5rem] shadow-xl w-full h-[400px] object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="bg-white/5 p-10 rounded-3xl backdrop-blur-sm border border-white/10"
            >
              <Target className="h-12 w-12 text-primary-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-slate-300 leading-relaxed">
                To provide a dynamic and inclusive learning environment that empowers students to reach their full potential academically, socially, and emotionally, equipping them with the skills to thrive in a global society.
              </p>
            </motion.div>
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: 0.2 }}
               className="bg-white/5 p-10 rounded-3xl backdrop-blur-sm border border-white/10"
            >
              <Lightbulb className="h-12 w-12 text-primary-400 mb-6" />
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-slate-300 leading-relaxed">
                To be a premier institution of learning that inspires continuous innovation, cultivates global citizenship, and champions the transformative power of education for all.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">The principles that guide our community and educational approach.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: <Award />, title: "Excellence", desc: "Striving for the highest standards in everything we do." },
              { icon: <Users />, title: "Community", desc: "Fostering respect, inclusion, and collaboration." },
              { icon: <Lightbulb />, title: "Innovation", desc: "Embracing new ideas and creative problem solving." },
              { icon: <Target />, title: "Integrity", desc: "Acting with honesty, fairness, and responsibility." },
            ].map((value, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:-translate-y-1 transition-transform"
              >
                <div className="mx-auto w-16 h-16 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  {value.icon}
                </div>
                <h4 className="text-xl font-semibold text-slate-900 mb-3">{value.title}</h4>
                <p className="text-slate-600 text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Staff */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Leadership Team</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Meet the dedicated professionals leading our institution forward.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Dr. Robert Matthews", role: "Principal", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Elizabeth Chen, Ph.D.", role: "Head of Academic Affairs", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
              { name: "Marcus Johnson", role: "Director of Student Life", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
            ].map((staff, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="relative mx-auto w-48 h-48 mb-6 rounded-full overflow-hidden border-4 border-white shadow-xl">
                  <img src={staff.image} alt={staff.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-primary-600 transition-colors">{staff.name}</h4>
                <p className="text-primary-600 font-medium">{staff.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Student Profiles CTA */}
      <section className="bg-primary-900 py-24 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-900 to-primary-800 z-0"></div>
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] [background-size:24px_24px] z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Meet Our Exceptional Students</h2>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed">
              Discover the diverse talents, achievements, and unique stories of the individuals who make up the EduSchool community.
            </p>
            <Link 
              to="/students" 
              className="inline-flex items-center gap-2 bg-white text-primary-900 px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              View Student Profiles
              <ArrowRight className="h-5 w-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
