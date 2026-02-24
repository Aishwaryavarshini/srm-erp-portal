import React from 'react';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { CircularProgress } from '../components/CircularProgress';
import { UpdatePanel } from '../components/UpdatePanel';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  Award,
  Calendar,
  Video,
  Mail,
  MoreVertical
} from 'lucide-react';
import staffData from '../data/staff.json';
import studentsData from '../data/students.json';

export const StaffDashboard: React.FC = () => {
  const userId = localStorage.getItem('user_id') || '';
  const staff = staffData.find(s => s.id === userId) || staffData[0];

  const academicUpdates = [
    { id: '1', title: 'Faculty Meeting: Curriculum Review', date: '15.06.2024', icon: <Users className="w-5 h-5" />, iconBg: 'bg-indigo-500' },
    { id: '2', title: 'Research Grant Applications', date: '10.06.2024', icon: <BookOpen className="w-5 h-5" />, iconBg: 'bg-indigo-500' },
  ];

  const departmentUpdates = [
    { id: '1', title: 'Placement Drive: Phase 2', date: '05.06.2024', icon: <Award className="w-5 h-5" />, iconBg: 'bg-emerald-500' },
    { id: '2', title: 'Industrial Visit: Power Grid', date: '28.05.2024', icon: <Video className="w-5 h-5" />, iconBg: 'bg-emerald-500' },
  ];

  return (
    <DashboardLayout role="staff" title="Dashboard">
      {/* Top Section - Circular Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
        <CircularProgress 
          percentage={staff.performance} 
          label="Overall Performance" 
          color="#10B981" 
          icon={<Award className="w-8 h-8" />}
        />
        <CircularProgress 
          percentage={88} 
          label="Avg. Attendance" 
          color="#3B82F6" 
          icon={<Calendar className="w-8 h-8" />}
          onAddClick={() => alert('Add Attendance Record')}
        />
        <CircularProgress 
          percentage={75} 
          label="Syllabus Coverage" 
          color="#F59E0B" 
          icon={<BookOpen className="w-8 h-8" />}
          onAddClick={() => alert('Update Syllabus Progress')}
        />
        <CircularProgress 
          percentage={92} 
          label="Placement Rate" 
          color="#8B5CF6" 
          icon={<TrendingUp className="w-8 h-8" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          <section className="bg-white rounded-[24px] p-8 soft-shadow border border-white">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-slate-800">Student Overview</h2>
              <button className="text-sm font-bold text-royal-blue hover:underline">View All Students</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-slate-50">
                    <th className="pb-4 font-bold text-slate-400 text-xs uppercase tracking-widest">Student Name</th>
                    <th className="pb-4 font-bold text-slate-400 text-xs uppercase tracking-widest">ID</th>
                    <th className="pb-4 font-bold text-slate-400 text-xs uppercase tracking-widest">Attendance</th>
                    <th className="pb-4 font-bold text-slate-400 text-xs uppercase tracking-widest">GPA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {studentsData.slice(0, 5).map((student) => (
                    <tr key={student.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                            {student.name.charAt(0)}
                          </div>
                          <span className="font-bold text-slate-700">{student.name}</span>
                        </div>
                      </td>
                      <td className="py-4 text-sm font-medium text-slate-400">{student.id}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 w-20 bg-slate-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-emerald-500 rounded-full" 
                              style={{ width: `${student.attendance}%` }}
                            />
                          </div>
                          <span className="text-xs font-bold text-slate-600">{student.attendance}%</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 text-xs font-bold">
                          {student.gpa}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* Sidebar Content Area */}
        <div className="lg:col-span-4 space-y-8">
          <UpdatePanel title="Academic Updates" updates={academicUpdates} />
          <UpdatePanel title="Department Updates" updates={departmentUpdates} />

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
