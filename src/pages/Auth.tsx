import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, User, LogIn, ArrowRight, GraduationCap, Info } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const fillTestCredentials = (role: string) => {
    setEmail(`${role}@eduschool.edu`);
    setPassword(`${role}2024!`);
  };

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    // Mock routing based on email prefix
    if (email.startsWith('teacher')) navigate('/dashboard/teacher');
    else if (email.startsWith('admin')) navigate('/dashboard/admin');
    else if (email.startsWith('parent')) navigate('/dashboard/parent');
    else navigate('/dashboard/student');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden"
      >
        <div className="p-8 md:p-10">
          <div className="flex justify-center mb-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="bg-primary-100 rounded-xl p-2">
                <GraduationCap className="h-6 w-6 text-primary-600" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight text-slate-900">Edu<span className="text-primary-600">School</span></span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create an Account'}
            </h2>
            <p className="text-slate-500 text-sm">
              {isLogin ? 'Sign in to access your dashboard' : 'Join our community of learners today'}
            </p>
          </div>

          {isLogin && (
            <div className="mb-6 bg-blue-50 border border-blue-100 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-blue-900 mb-1">სატესტო ანგარიშები (Test Accounts)</p>
                  <p className="text-xs text-blue-700 mb-2">Click to fill credentials</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button 
                  onClick={() => fillTestCredentials('student')}
                  className="text-xs bg-white text-blue-700 px-2 py-2 rounded-lg font-bold border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm"
                >
                  Student
                </button>
                <button 
                  onClick={() => fillTestCredentials('teacher')}
                  className="text-xs bg-white text-blue-700 px-2 py-2 rounded-lg font-bold border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm"
                >
                  Teacher
                </button>
                <button 
                  onClick={() => fillTestCredentials('parent')}
                  className="text-xs bg-white text-blue-700 px-2 py-2 rounded-lg font-bold border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm"
                >
                  Parent
                </button>
                <button 
                  onClick={() => fillTestCredentials('admin')}
                  className="text-xs bg-white text-blue-700 px-2 py-2 rounded-lg font-bold border border-blue-200 hover:bg-blue-100 transition-colors shadow-sm"
                >
                  Admin
                </button>
              </div>
            </div>
          )}

          <form className="space-y-5" onSubmit={handleLogin}>
            
            {/* Conditional Name Field for Register */}
            {!isLogin && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                  />
                </div>
              </motion.div>
            )}

            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400"
              />
            </div>

            {isLogin && (
              <div className="flex justify-end">
                <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">
                  Forgot password?
                </a>
              </div>
            )}

            <button 
              type="submit" 
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-medium hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/25 transition-all duration-300 flex items-center justify-center gap-2 group mt-2"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
              {isLogin ? <LogIn className="h-5 w-5" /> : <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-500">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <button 
                onClick={() => setIsLogin(!isLogin)}
                className="font-medium text-primary-600 hover:text-primary-700 hover:underline transition-all"
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
