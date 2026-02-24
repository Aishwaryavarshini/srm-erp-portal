import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export const Login: React.FC = () => {
  const [userId, setUserId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId.trim()) return;

    // Logic: If numeric only -> Student, else -> Staff
    const isNumericOnly = /^\d+$/.test(userId.trim());
    
    // Store in localStorage for Header display
    localStorage.setItem('user_id', userId.trim());
    localStorage.setItem('user_role', isNumericOnly ? 'student' : 'staff');

    if (isNumericOnly) {
      navigate('/student-dashboard');
    } else {
      navigate('/staff-dashboard');
    }
  };

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Background Image with Blur */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://careerinitiative.in/assets/images/blog/SRM%20TRP%20Engineering%20College.jpg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[3px]"></div>
      </div>

      {/* College Header */}
      <div className="relative z-10 text-center mb-20">
        <h1 className="text-2xl md:text-4xl font-bold tracking-tight drop-shadow-2xl bg-primary-gradient bg-clip-text text-transparent">
          SRM TRP ENGINEERING COLLEGE
        </h1>
      </div>

      {/* Login Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-[440px]"
      >
        {/* Overlapping Logo */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 z-20">
          <div className="w-32 h-32 bg-white rounded-full p-4 shadow-2xl flex items-center justify-center border-4 border-white/20">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk5l_212gVQt1XRlRL0J4NyUOAt5Q4yuQzaA&s" 
              alt="SRM Logo" 
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-[40px] shadow-2xl p-8 pt-20 md:p-12 md:pt-20 border border-white/20">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h2>
            <p className="text-slate-500 text-sm">Please enter your credentials to access your portal</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Institutional Email / ID</label>
              <div className="relative">
                <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="e.g. 814723105033 or faculty"
                  className="w-full pl-12 pr-4 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue/20 focus:border-royal-blue transition-all text-slate-700"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 ml-1">Password</label>
              <div className="relative">
                <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-12 pr-12 py-3.5 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-royal-blue/20 focus:border-royal-blue transition-all text-slate-700"
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between px-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-royal-blue focus:ring-royal-blue" />
                <span className="text-sm text-slate-600 group-hover:text-slate-900 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-sm font-bold text-royal-blue hover:underline">Forgot Password?</a>
            </div>

            <button 
              type="submit"
              className="w-full bg-primary-gradient hover:opacity-90 text-white font-bold py-4 rounded-2xl shadow-lg shadow-royal-blue/20 transition-all flex items-center justify-center gap-3 group mt-4"
            >
              <ArrowRight className="w-5 h-5 order-last group-hover:translate-x-1 transition-transform" />
              Sign In
            </button>
          </form>

          <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
            <ShieldCheck className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">Secure Enterprise Connection</span>
          </div>
        </div>
      </motion.div>

      {/* Scrolling Announcements */}
      <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-md border-t border-white/10 py-3 overflow-hidden z-10">
        <div className="relative flex items-center">
          <div className="whitespace-nowrap animate-marquee hover:[animation-play-state:paused] flex gap-12 text-white/90 font-medium text-sm cursor-default">
            <span>📢 Internals released - Check your dashboard for details</span>
            <span>📢 Cultural Fest 2026 registrations are now open</span>
            <span>📢 Holiday Notice: University closed on March 1st</span>
            <span>📢 End Semester Exams starting from March 15th</span>
            {/* Duplicate for seamless loop */}
            <span>📢 Internals released - Check your dashboard for details</span>
            <span>📢 Cultural Fest 2026 registrations are now open</span>
            <span>📢 Holiday Notice: University closed on March 1st</span>
            <span>📢 End Semester Exams starting from March 15th</span>
          </div>
        </div>
      </div>
    </div>
  );
};
