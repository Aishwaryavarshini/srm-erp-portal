import React from 'react';
import { ChevronRight, Calendar } from 'lucide-react';

interface ScheduleItem {
  time: string;
  subject: string;
  room: string;
  type: string;
}

interface TodayScheduleProps {
  selectedDate: number;
}

export const TodaySchedule: React.FC<TodayScheduleProps> = ({ selectedDate }) => {
  const getScheduleForDate = (date: number): ScheduleItem[] => {
    // Holidays (Sundays and alternate Saturdays)
    const holidays = [1, 8, 14, 15, 22, 28];
    if (holidays.includes(date)) return [];

    // Different schedules for different days
    if (date % 2 === 0) {
      return [
        { time: '09:00 AM', subject: 'Power System Operational and Control', room: 'Room 401', type: 'Lecture' },
        { time: '11:30 AM', subject: 'Smart System Automation', room: 'Lab 2', type: 'Practical' },
        { time: '02:00 PM', subject: 'Industrial Safety', room: 'Room 202', type: 'Lecture' },
      ];
    }
    
    return [
      { time: '09:00 AM', subject: 'Protection & Switchgear', room: 'Room 302', type: 'Lecture' },
      { time: '11:30 AM', subject: 'Iot Concepts and Applications', room: 'Lab 1', type: 'Practical' },
      { time: '02:00 PM', subject: 'MultiLevel Power Converter', room: 'Room 105', type: 'Lecture' },
    ];
  };

  const schedule = getScheduleForDate(selectedDate);

  return (
    <div className="bg-white rounded-xl p-5 soft-shadow border border-white">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[18px] font-bold text-slate-800">
          {selectedDate === 23 ? "Today's Schedule" : `Schedule for Feb ${selectedDate}`}
        </h2>
        <button className="text-[14px] font-bold text-royal-blue hover:underline flex items-center gap-1">
          View Full Schedule <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-3">
        {schedule.length > 0 ? (
          schedule.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/80 border border-slate-100 group hover:border-royal-blue/20 transition-all">
              <div className="flex items-center gap-6">
                <div className="text-[15px] font-bold text-royal-blue w-20">{item.time}</div>
                <div>
                  <h4 className="text-[15px] font-bold text-slate-800 leading-tight">{item.subject}</h4>
                  <p className="text-[13px] font-medium text-slate-400 mt-0.5">{item.room} • {item.type}</p>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-white border border-slate-200 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                Upcoming
              </div>
            </div>
          ))
        ) : (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 bg-slate-50/50 rounded-xl border border-dashed border-slate-200">
            <Calendar className="w-12 h-12 mb-3 opacity-20" />
            <p className="text-sm font-bold uppercase tracking-widest">Holiday - No Classes</p>
          </div>
        )}
      </div>
    </div>
  );
};
