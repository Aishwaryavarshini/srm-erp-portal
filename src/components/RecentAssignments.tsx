import React from 'react';

interface Assignment {
  name: string;
  course: string;
  deadline: string;
  status: 'Pending' | 'Submitted';
}

export const RecentAssignments: React.FC = () => {
  const assignments: Assignment[] = [
    { name: 'Algorithm Analysis', course: 'CS201', deadline: 'Oct 25', status: 'Pending' },
    { name: 'Quantum Mechanics', course: 'PH102', deadline: 'Oct 28', status: 'Submitted' },
    { name: 'Linear Algebra', course: 'MA301', deadline: 'Nov 02', status: 'Pending' },
  ];

  return (
    <div className="bg-white rounded-xl p-5 soft-shadow border border-white">
      <h2 className="text-[18px] font-bold text-slate-800 mb-5">Recent Assignments</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-slate-50">
              <th className="pb-4 text-[13px] font-bold text-slate-300 uppercase tracking-wider">Assignment Name</th>
              <th className="pb-4 text-[13px] font-bold text-slate-300 uppercase tracking-wider">Course</th>
              <th className="pb-4 text-[13px] font-bold text-slate-300 uppercase tracking-wider">Deadline</th>
              <th className="pb-4 text-[13px] font-bold text-slate-300 uppercase tracking-wider">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {assignments.map((item, idx) => (
              <tr key={idx} className="group hover:bg-slate-50/50 transition-colors">
                <td className="py-4 text-[15px] font-bold text-slate-700">{item.name}</td>
                <td className="py-4 text-[14px] font-medium text-slate-400">{item.course}</td>
                <td className="py-4 text-[14px] font-medium text-slate-400">{item.deadline}</td>
                <td className="py-4">
                  <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider ${
                    item.status === 'Submitted' 
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                      : 'bg-amber-50 text-amber-600 border border-amber-100'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
