import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  UserCircle, 
  Calendar, 
  BookOpen, 
  Bell, 
  Settings, 
  LogOut,
  Users,
  ClipboardList
} from 'lucide-react';
import { cn } from '../utils/cn';

interface SidebarProps {
  role: 'student' | 'staff';
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ role, onClose }) => {
  const location = useLocation();

  const studentLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/student-dashboard' },
    { name: 'Profile', icon: UserCircle, path: '/student/profile' },
    { name: 'Attendance', icon: Calendar, path: '/student/attendance' },
    { name: 'Courses', icon: BookOpen, path: '/student/courses' },
    { name: 'Announcements', icon: Bell, path: '/student/announcements' },
  ];

  const staffLinks = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/staff-dashboard' },
    { name: 'Students', icon: Users, path: '/staff/students' },
    { name: 'Attendance', icon: ClipboardList, path: '/staff/attendance' },
    { name: 'Announcements', icon: Bell, path: '/staff/announcements' },
  ];

  const links = role === 'student' ? studentLinks : staffLinks;

  return (
    <aside className="w-64 bg-primary-gradient h-screen flex flex-col shadow-2xl">
      <div className="p-8">
        <div 
          onClick={onClose}
          className="flex items-center gap-3 font-bold text-xl text-white cursor-pointer hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-white/20 overflow-hidden p-1">
            <img 
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk5l_212gVQt1XRlRL0J4NyUOAt5Q4yuQzaA&s" 
              alt="Logo" 
              className="w-full h-full object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="tracking-tight">SRM TRP ERP</span>
        </div>
      </div>

      <nav className="flex-1 px-6 space-y-2 mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group",
                isActive 
                  ? "bg-white text-royal-blue shadow-lg shadow-black/10" 
                  : "text-white/60 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-royal-blue" : "text-white/60 group-hover:text-white")} />
              <span className="font-bold text-sm">{link.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-6 border-t border-white/10">
        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = '/';
          }}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-white/60 hover:bg-white/10 hover:text-white transition-all duration-300"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-bold text-sm">Logout</span>
        </button>
      </div>
    </aside>
  );
};
