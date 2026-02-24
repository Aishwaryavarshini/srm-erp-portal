import React, { useState } from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { CircularProgress } from '../components/CircularProgress';
import { AcademicCalendar } from '../components/AcademicCalendar';
import { SubjectCard } from '../components/SubjectCard';
import { UpdatePanel } from '../components/UpdatePanel';
import { 
  BookOpen, 
  Calendar, 
  GraduationCap, 
  Clock,
  ChevronRight,
  FileText,
  MessageSquare,
  Mail,
  Video,
  Users,
  Award
} from 'lucide-react';
import announcementsData from '../data/announcements.json';
import attendanceData from '../data/attendance.json';

import { TodaySchedule } from '../components/TodaySchedule';
import { RecentAssignments } from '../components/RecentAssignments';

export const StudentDashboard: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(23); // Default to Feb 23rd
  const currentAttendance = attendanceData.studentStats[attendanceData.studentStats.length - 1].percentage;

  const academicUpdates = [
    { id: '1', title: 'Webinar: AI and Big Data', date: '14.06.2024', icon: <Video className="w-5 h-5" />, iconBg: 'bg-indigo-500' },
    { id: '2', title: 'Conference: Future of Tech', date: '12.06.2024', icon: <Users className="w-5 h-5" />, iconBg: 'bg-indigo-500' },
  ];

  const extracurricularUpdates = [
    { id: '1', title: 'Webinar: Quiz competition', date: '06.06.2024', icon: <Award className="w-5 h-5" />, iconBg: 'bg-emerald-500' },
    { id: '2', title: 'Sports Meet Registration', date: '12.05.2024', icon: <Award className="w-5 h-5" />, iconBg: 'bg-emerald-500' },
  ];

  const subjects = [
    { name: 'Protection & Switchgear', code: 'EE3601', progress: 45, type: 'Core' as const, icon: 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png', color: '#4B0082' },
    { name: 'Power System Operational and Control', code: 'EE3602', progress: 40, type: 'Core' as const, icon: 'https://cdn-icons-png.flaticon.com/512/2991/2991148.png', color: '#002366' },
    { name: 'Smart System Automation', code: 'EE3020', progress: 20, type: 'Hybrid' as const, icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', color: '#F59E0B' },
    { name: 'Iot Concepts and Applications', code: 'OCS352', progress: 20, type: 'Hybrid' as const, icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', color: '#F59E0B' },
    { name: 'MultiLevel Power Converter', code: 'EE303', progress: 20, type: 'Hybrid' as const, icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', color: '#F59E0B' },
    { name: 'Industrial Safety', code: 'EE303', progress: 20, type: 'Hybrid' as const, icon: 'https://cdn-icons-png.flaticon.com/512/2103/2103633.png', color: '#F59E0B' },
  ];

  return (
    <DashboardLayout role="student" title="Dashboard">
      {/* Top Section - Circular Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <CircularProgress 
          percentage={currentAttendance} 
          label="Attendance" 
          color="#10B981" 
        />
        <CircularProgress 
          percentage={60} 
          label="MCQ Feedback" 
          color="#3B82F6" 
          badgeCount={3}
          icon={<MessageSquare className="w-8 h-8" />}
        />
        <CircularProgress 
          percentage={100} 
          label="Fee Status" 
          color="#10B981" 
          isPaid={true}
        />
        <CircularProgress 
          percentage={82} 
          label="CGPA" 
          color="#F59E0B" 
          valueDisplay="7.6/10"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (70%) */}
        <div className="lg:col-span-8 space-y-8">
          <TodaySchedule selectedDate={selectedDate} />
          <RecentAssignments />
          
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-800">My Subjects</h2>
              <button className="text-sm font-bold text-royal-blue hover:underline">View More</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {subjects.map((subject, idx) => (
                <SubjectCard key={idx} {...subject} />
              ))}
            </div>
          </section>
        </div>

        {/* Right Column (30%) */}
        <div className="lg:col-span-4 space-y-8">
          <AcademicCalendar selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          <UpdatePanel title="Academic Updates" updates={academicUpdates} />
          <UpdatePanel title="Extracurricular Updates" updates={extracurricularUpdates} />
          
          {/* Support Card */}
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-4 border border-white soft-shadow flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-royal-blue/10 flex items-center justify-center text-royal-blue">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-700">Support</h4>
              <p className="text-xs font-medium text-slate-400">support@srmtrp.edu.in</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
