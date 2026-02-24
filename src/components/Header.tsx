import React, { useEffect, useState } from 'react';
import { Bell, Search, User } from 'lucide-react';
import staffData from '../data/staff.json';

interface HeaderProps {
  title: string;
  userName?: string;
  onLogoClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ title, onLogoClick }) => {
  const [displayName, setDisplayName] = useState('');
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    const userId = localStorage.getItem('user_id') || '';
    const role = localStorage.getItem('user_role') || '';
    setUserRole(role);

    if (role === 'student') {
      setDisplayName(userId);
    } else if (role === 'staff') {
      const staff = staffData.find(s => s.id === userId) || staffData[0];
      setDisplayName(staff.name);
    }
  }, []);

  return (
    <header className="h-20 bg-primary-gradient px-8 flex items-center justify-between sticky top-0 z-30 shadow-lg shadow-royal-blue/20">
      <div className="flex items-center gap-4 w-1/4">
        <button 
          onClick={onLogoClick}
          className="w-14 h-14 rounded-full overflow-hidden flex items-center justify-center shadow-xl hover:scale-105 transition-transform border-2 border-white/30 bg-white"
        >
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTk5l_212gVQt1XRlRL0J4NyUOAt5Q4yuQzaA&s" 
            alt="Logo" 
            className="w-full h-full object-contain p-2"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>

      <div className="flex-1 text-center">
        <h1 className="text-xl font-bold tracking-widest text-white uppercase drop-shadow-md">
          SRM TRP ENGINEERING COLLEGE
        </h1>
      </div>

      <div className="flex items-center justify-end gap-6 w-1/4">
        <button className="relative p-2.5 text-white/80 hover:bg-white/10 rounded-full transition-all">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-royal-blue"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-white/20">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-white">{displayName}</p>
            <p className="text-[10px] font-bold text-white/60 uppercase tracking-widest">
              {userRole === 'student' ? 'Student Portal' : 'Staff Portal'}
            </p>
          </div>
          <div className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-royal-blue shadow-inner border border-white/20 overflow-hidden">
            <img 
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${displayName}&backgroundColor=ffffff&textColor=002366`} 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
};
