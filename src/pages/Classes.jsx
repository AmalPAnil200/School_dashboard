import React from 'react';
import { Users, Clock, MapPin, MoreHorizontal } from 'lucide-react';

const classesData = [
  { id: 1, name: 'Advanced Mathematics', grade: '10th Grade', teacher: 'Robert Anderson', time: '09:00 AM - 10:30 AM', room: 'Room 101', students: 32, progress: 85, color: '#6366f1' },
  { id: 2, name: 'Quantum Physics', grade: '12th Grade', teacher: 'Sarah Williams', time: '11:00 AM - 12:30 PM', room: 'Lab 3', students: 24, progress: 60, color: '#8b5cf6' },
  { id: 3, name: 'World History', grade: '9th Grade', teacher: 'Jessica Martin', time: '01:30 PM - 03:00 PM', room: 'Room 112', students: 28, progress: 45, color: '#f59e0b' },
  { id: 4, name: 'Computer Science 101', grade: '11th Grade', teacher: 'Daniel Taylor', time: '08:30 AM - 10:00 AM', room: 'Lab 1', students: 30, progress: 70, color: '#10b981' },
  { id: 5, name: 'Creative Writing', grade: '10th Grade', teacher: 'David Clark', time: '10:45 AM - 12:15 PM', room: 'Room 205', students: 20, progress: 30, color: '#ec4899' },
  { id: 6, name: 'Advanced Biology', grade: '12th Grade', teacher: 'Lisa Garcia', time: '02:00 PM - 03:30 PM', room: 'Lab 2', students: 25, progress: 95, color: '#06b6d4' },
];

const ClassCard = ({ classInfo }) => (
  <div className="glass-panel p-6 rounded-2xl relative group overflow-hidden">
    {/* Decorative Color Line */}
    <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: classInfo.color }}></div>
    
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{classInfo.name}</h3>
        <span className="text-sm font-medium text-slate-400">{classInfo.grade}</span>
      </div>
      <button className="p-2 -mr-2 -mt-2 text-slate-500 hover:text-white rounded-lg transition-colors">
        <MoreHorizontal size={20} />
      </button>
    </div>

    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-3 text-sm text-slate-300">
        <Users size={16} style={{ color: classInfo.color }} />
        <span className="font-medium">{classInfo.teacher}</span>
      </div>
      <div className="flex items-center justify-between text-sm text-slate-400 bg-slate-800/30 p-2.5 rounded-lg border border-slate-700/50">
        <div className="flex items-center gap-2">
          <Clock size={16} className="text-slate-500" />
          <span>{classInfo.time}</span>
        </div>
        <div className="w-px h-4 bg-slate-700"></div>
        <div className="flex items-center gap-2">
          <MapPin size={16} className="text-slate-500" />
          <span>{classInfo.room}</span>
        </div>
      </div>
    </div>

    <div className="mt-auto">
      <div className="flex justify-between text-xs mb-2">
        <span className="text-slate-400 font-medium">Syllabus Progress</span>
        <span className="text-white font-bold">{classInfo.progress}%</span>
      </div>
      <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-in-out"
          style={{ width: `${classInfo.progress}%`, backgroundColor: classInfo.color }}
        />
      </div>
      <div className="flex justify-between items-center mt-4">
        <div className="flex -space-x-2">
           {[...Array(3)].map((_, i) => (
             <div key={i} className="w-8 h-8 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-[10px] text-white">
               User
             </div>
           ))}
           <div className="w-8 h-8 rounded-full border-2 border-slate-800 bg-indigo-500/20 text-indigo-400 flex items-center justify-center text-[10px] font-bold">
             +{classInfo.students - 3}
           </div>
        </div>
        <button className="text-sm font-semibold text-indigo-400 hover:text-indigo-300 transition-colors">
          View Class
        </button>
      </div>
    </div>
  </div>
);

const Classes = () => {
  return (
    <div className="p-4 lg:p-8 max-w-[1600px] mx-auto h-full">
      <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Classes Overview</h1>
          <p className="text-slate-400 text-sm">Monitor ongoing courses, syllabus progress, and student enrollment.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
          <span>Create New Class</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classesData.map(cls => (
          <ClassCard key={cls.id} classInfo={cls} />
        ))}
      </div>
    </div>
  );
};

export default Classes;
