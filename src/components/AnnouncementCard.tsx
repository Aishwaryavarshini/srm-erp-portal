import React from 'react';
import { Calendar, Tag } from 'lucide-react';

interface Announcement {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
}

export const AnnouncementCard: React.FC<{ announcement: Announcement }> = ({ announcement }) => {
  return (
    <div className="p-4 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors group">
      <div className="flex items-center justify-between mb-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-royal-blue/10 text-royal-blue">
          <Tag className="w-3 h-3" />
          {announcement.category}
        </span>
        <span className="flex items-center gap-1 text-xs text-slate-400">
          <Calendar className="w-3 h-3" />
          {announcement.date}
        </span>
      </div>
      <h4 className="font-semibold text-slate-800 group-hover:text-royal-blue transition-colors mb-1">
        {announcement.title}
      </h4>
      <p className="text-sm text-slate-500 line-clamp-2">
        {announcement.content}
      </p>
    </div>
  );
};
