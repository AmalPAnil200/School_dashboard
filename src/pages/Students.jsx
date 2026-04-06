import React, { useState } from 'react';
import { Search, Filter, Plus, MoreHorizontal, UserCheck, UserX } from 'lucide-react';

const studentsData = [
  { id: '#ST-001', name: 'Alex Johnson', grade: '10th Grade A', gpa: 3.8, status: 'Active', avatar: 'A' },
  { id: '#ST-002', name: 'Samantha Lee', grade: '11th Grade B', gpa: 4.0, status: 'Active', avatar: 'S' },
  { id: '#ST-003', name: 'Michael Chen', grade: '9th Grade A', gpa: 3.2, status: 'Suspended', avatar: 'M' },
  { id: '#ST-004', name: 'Emily Davis', grade: '12th Grade C', gpa: 3.9, status: 'Active', avatar: 'E' },
  { id: '#ST-005', name: 'William Smith', grade: '10th Grade B', gpa: 2.8, status: 'Active', avatar: 'W' },
  { id: '#ST-006', name: 'Olivia Martinez', grade: '11th Grade A', gpa: 3.5, status: 'Active', avatar: 'O' },
  { id: '#ST-007', name: 'James Wilson', grade: '9th Grade C', gpa: 3.1, status: 'Active', avatar: 'J' },
  { id: '#ST-008', name: 'Sophia Taylor', grade: '12th Grade A', gpa: 4.0, status: 'Active', avatar: 'S' },
];

const Students = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredStudents = studentsData.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    student.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-4 lg:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Students Directory</h1>
          <p className="text-slate-400 text-sm">Manage student records, grades, and statuses.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
          <Plus size={18} />
          <span>Add Student</span>
        </button>
      </div>

      <div className="glass-panel rounded-2xl flex-1 overflow-hidden flex flex-col">
        {/* Toolbar */}
        <div className="p-4 md:p-6 border-b border-slate-700/50 flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-800/20">
          <div className="relative w-full md:w-96">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900/50 border border-slate-700/50 rounded-xl py-2 pl-10 pr-4 text-slate-200 placeholder:text-slate-500 focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 outline-none transition-all"
            />
          </div>
          <button className="flex items-center justify-center gap-2 px-4 py-2 border border-slate-700 hover:bg-slate-800 rounded-xl text-slate-300 transition-colors w-full md:w-auto">
            <Filter size={18} />
            <span>Filter</span>
          </button>
        </div>

        {/* Table */}
        <div className="flex-1 overflow-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead className="bg-slate-800/50 sticky top-0 z-10">
              <tr className="text-slate-400 text-sm">
                <th className="py-4 px-6 font-medium">Student Name</th>
                <th className="py-4 px-6 font-medium">Student ID</th>
                <th className="py-4 px-6 font-medium">Grade & Class</th>
                <th className="py-4 px-6 font-medium">GPA</th>
                <th className="py-4 px-6 font-medium">Status</th>
                <th className="py-4 px-6 font-medium text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {filteredStudents.map((student, i) => (
                <tr key={i} className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-6 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-linear-to-tr from-indigo-500 to-purple-500 flex shrink-0 items-center justify-center text-sm font-bold text-white shadow-lg">
                      {student.avatar}
                    </div>
                    <div>
                      <span className="text-slate-200 font-semibold block">{student.name}</span>
                      <span className="text-slate-500 text-xs text-nowrap">Enrolled Aug 2024</span>
                    </div>
                  </td>
                  <td className="py-3 px-6 text-slate-400 font-medium">{student.id}</td>
                  <td className="py-3 px-6 text-slate-400">{student.grade}</td>
                  <td className="py-3 px-6">
                    <div className="flex items-center gap-2">
                       <span className="text-slate-200 font-semibold">{student.gpa.toFixed(1)}</span>
                       <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                         <div 
                           className={`h-full rounded-full ${student.gpa >= 3.5 ? 'bg-emerald-500' : student.gpa >= 3.0 ? 'bg-amber-500' : 'bg-rose-500'}`}
                           style={{ width: `${(student.gpa / 4) * 100}%` }}
                         />
                       </div>
                    </div>
                  </td>
                  <td className="py-3 px-6">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                      student.status === 'Active' 
                        ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' 
                        : 'bg-rose-500/10 text-rose-400 border-rose-500/20'
                    }`}>
                      {student.status === 'Active' ? <UserCheck size={12} /> : <UserX size={12} />}
                      {student.status}
                    </span>
                  </td>
                  <td className="py-3 px-6 text-center">
                    <button className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors">
                      <MoreHorizontal size={20} />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-500">
                    No students found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Students;
