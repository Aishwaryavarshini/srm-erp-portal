import React from 'react';
import { ExternalLink, Calendar } from 'lucide-react';

interface UpdateItem {
  id: string;
  title: string;
  date: string;
  icon: React.ReactNode;
  iconBg: string;
}

interface UpdatePanelProps {
  title: string;
  updates: UpdateItem[];
}

export const UpdatePanel: React.FC<UpdatePanelProps> = ({ title, updates }) => {
  return (
    <div className="bg-white rounded-[24px] p-6 soft-shadow border border-white">
      <h2 className="text-lg font-bold text-slate-800 mb-6">{title}</h2>
      <div className="space-y-4">
        {updates.map((update) => (
          <div key={update.id} className="flex items-center gap-4 group cursor-pointer">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md ${update.iconBg}`}>
              {update.icon}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-bold text-slate-800 text-sm truncate group-hover:text-royal-blue transition-colors">
                {update.title}
              </h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3 h-3 text-slate-300" />
                <span className="text-[11px] font-medium text-slate-400">{update.date}</span>
              </div>
            </div>
            <ExternalLink className="w-4 h-4 text-slate-300 group-hover:text-royal-blue transition-colors" />
          </div>
        ))}
      </div>
      <button className="w-full mt-6 py-3 text-xs font-bold text-royal-blue bg-royal-blue/5 rounded-xl hover:bg-royal-blue/10 transition-colors">
        View All
      </button>
    </div>
  );
};
