import React from 'react';
import { motion } from 'motion/react';

interface CircularProgressProps {
  percentage: number;
  label: string;
  color: string;
  size?: number;
  strokeWidth?: number;
  valueDisplay?: string;
  badgeCount?: number;
  icon?: React.ReactNode;
  isPaid?: boolean;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  label,
  color,
  size = 140,
  strokeWidth = 12,
  valueDisplay,
  badgeCount,
  icon,
  isPaid
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4 group">
      <div className="relative" style={{ width: size, height: size }}>
        {/* Shadow/Glow Effect */}
        <div 
          className="absolute inset-0 rounded-full blur-xl opacity-20 transition-opacity group-hover:opacity-40"
          style={{ backgroundColor: color }}
        ></div>
        
        <svg width={size} height={size} className="rotate-[-90deg] relative z-10">
          {/* Background Circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#F1F5F9"
            strokeWidth={strokeWidth}
            fill="white"
          />
          {/* Progress Circle */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Inner Content */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <span className="text-2xl font-bold text-slate-700">
            {isPaid ? "Paid" : (valueDisplay || `${percentage}%`)}
          </span>
        </div>

        {/* Badge */}
        {badgeCount !== undefined && badgeCount > 0 && (
          <div className="absolute -top-1 -right-1 w-7 h-7 bg-rose-500 text-white rounded-full flex items-center justify-center text-xs font-bold border-4 border-white z-30 shadow-lg">
            {badgeCount}
          </div>
        )}
      </div>
      <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">{label}</span>
    </div>
  );
};
