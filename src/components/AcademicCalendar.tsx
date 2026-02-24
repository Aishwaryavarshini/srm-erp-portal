import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AcademicCalendarProps {
  selectedDate: number;
  onDateSelect: (date: number) => void;
}

export const AcademicCalendar: React.FC<AcademicCalendarProps> = ({ selectedDate, onDateSelect }) => {
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dates = Array.from({ length: 28 }, (_, i) => i + 1);
  
  // February 2026 starts on Sunday
  const calendarDays = [...dates];

  const holidays = [1, 8, 14, 15, 22, 28]; // Sundays and alternate Saturdays
  const today = 23;

  return (
    <div className="bg-white rounded-[24px] p-6 soft-shadow border border-white">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">Academic Calendar</h2>
          <p className="text-sm font-medium text-slate-400">February 2026</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ChevronLeft className="w-5 h-5 text-slate-400" />
          </button>
          <button className="p-2 hover:bg-slate-50 rounded-full transition-colors">
            <ChevronRight className="w-5 h-5 text-slate-400" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2 mb-2">
        {days.map(day => (
          <div key={day} className="text-center text-xs font-bold text-slate-300 uppercase tracking-wider py-2">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((date, idx) => {
          if (date === null) return <div key={`pad-${idx}`} />;
          
          const isHoliday = holidays.includes(date);
          const isToday = date === today;
          const isSelected = date === selectedDate;
          
          return (
            <div 
              key={date}
              onClick={() => onDateSelect(date)}
              className={`
                aspect-square flex items-center justify-center rounded-xl text-sm font-bold transition-all cursor-pointer
                ${isSelected ? 'bg-royal-blue text-white shadow-lg shadow-royal-blue/30 scale-110 z-10' : ''}
                ${isToday && !isSelected ? 'border-2 border-royal-blue text-royal-blue' : ''}
                ${isHoliday && !isSelected && !isToday ? 'text-rose-500 bg-rose-50/50' : ''}
                ${!isHoliday && !isSelected && !isToday ? 'text-slate-600 hover:bg-slate-50' : ''}
              `}
            >
              {date}
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="flex items-center gap-4 text-xs font-bold">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-rose-500" />
            <span className="text-slate-400">Holiday</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-royal-blue" />
            <span className="text-slate-400">Today</span>
          </div>
        </div>
        <p className="text-[11px] font-bold text-rose-500/70 uppercase tracking-wider italic">
          * every sunday and alternate saturday is a holiday
        </p>
      </div>
    </div>
  );
};
