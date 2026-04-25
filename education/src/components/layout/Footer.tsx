import { Link } from 'react-router-dom';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="bg-white/10 rounded-xl p-2 rounded-xl">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-white">Edu<span className="text-primary-400">School</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Empowering the next generation of thinkers, creators, and leaders through innovative education and a supportive community.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="h-10 w-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:bg-primary-600 hover:text-white transition-all">
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Explore</h3>
            <ul className="space-y-4">
              <li><Link to="/about" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Our Courses</Link></li>
              <li><Link to="/news" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Latest News</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Admissions</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Contact Support</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Programs</h3>
            <ul className="space-y-4">
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Science & Technology</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Arts & Humanities</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Business & Economics</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Language Arts</Link></li>
              <li><Link to="/courses" className="text-slate-400 hover:text-primary-400 transition-colors text-sm">Athletics</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400 text-sm">
                <MapPin className="h-5 w-5 text-primary-400 shrink-0 mt-0.5" />
                <span>123 Education Drive, Academic City, AC 12345</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Phone className="h-5 w-5 text-primary-400 shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400 text-sm">
                <Mail className="h-5 w-5 text-primary-400 shrink-0" />
                <span>info@eduschool.edu</span>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} EduSchool. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link to="#" className="hover:text-primary-400 transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-primary-400 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
