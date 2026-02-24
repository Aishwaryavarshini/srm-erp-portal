import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';

interface SubjectCardProps {
  name: string;
  code: string;
  progress: number;
  type: 'Core' | 'Hybrid';
  icon: string;
  color: string;
}

export const SubjectCard: React.FC<SubjectCardProps> = ({
  name,
  code,
  progress,
  type,
  icon,
  color
}) => {
  return (
    <div className="bg-white rounded-[24px] p-5 soft-shadow border border-white group hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg text-xl font-bold uppercase`} style={{ backgroundColor: color }}>
            {name.charAt(0)}
          </div>
          <div>
            <h4 className="font-bold text-slate-800 leading-tight">{name}</h4>
            <p className="text-xs font-medium text-slate-400 uppercase tracking-wider">{code}</p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
          type === 'Core' ? 'bg-royal-blue/10 text-royal-blue' : 'bg-amber-100 text-amber-700'
        }`}>
          {type}
        </span>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs font-bold">
          <span className="text-slate-400">Progress</span>
          <span className="text-slate-700">{progress}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="h-full rounded-full"
            style={{ backgroundColor: color }}
          />
        </div>
      </div>
    </div>
  );
};
