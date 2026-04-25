import { motion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import { newsData } from '../data/mockData';

export default function News() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <section className="bg-white py-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Latest Updates</h1>
            <p className="text-lg text-slate-600">
              Stay informed about campus events, student achievements, and exciting announcements.
            </p>
          </div>
        </div>
      </section>

      {/* Featured News (First item) */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 group cursor-pointer"
          >
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-64 lg:h-full overflow-hidden">
                <img 
                  src={newsData[0].image} 
                  alt={newsData[0].title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
              <div className="p-8 md:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-primary-600 font-medium mb-4">
                  <Calendar className="h-5 w-5" />
                  <span>{newsData[0].date}</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4 group-hover:text-primary-600 transition-colors">
                  {newsData[0].title}
                </h2>
                <p className="text-slate-600 leading-relaxed mb-8">
                  {newsData[0].description} Read more about how our students continue to push the boundaries of excellence...
                </p>
                <div className="mt-auto">
                  <button className="bg-slate-900 text-white px-6 py-3 rounded-full font-medium hover:bg-primary-600 transition-colors flex items-center gap-2 w-fit">
                    Read Full Article <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other News Grid */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-2xl font-bold text-slate-900 mb-8">More Stories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newsData.slice(1).map((news, index) => (
              <motion.div
                key={news.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 border border-slate-100 group cursor-pointer flex flex-col"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={news.image} alt={news.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center gap-2 text-sm text-slate-500 mb-3 font-medium">
                    <Calendar className="h-4 w-4" />
                    <span>{news.date}</span>
                  </div>
                  <h4 className="font-display text-xl font-semibold mb-3 text-slate-900 group-hover:text-primary-600 transition-colors">
                    {news.title}
                  </h4>
                  <p className="text-slate-600 text-sm mb-6 flex-grow">{news.description}</p>
                  <button className="text-primary-600 font-semibold text-sm hover:text-primary-700 flex items-center gap-1 group-hover:translate-x-1 transition-transform mt-auto w-fit">
                    Read Article <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
