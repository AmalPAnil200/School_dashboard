import React from 'react';
import { Mail, Phone, BookOpen, MapPin, MoreVertical } from 'lucide-react';

const teachersData = [
  { id: 1, name: 'Robert Anderson', subject: 'Mathematics', role: 'Head of Dept', email: 'robert@school.edu', phone: '+1 234 567 890', room: 'Room 101', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Robert&backgroundColor=6366f1' },
  { id: 2, name: 'Sarah Williams', subject: 'Physics', role: 'Senior Teacher', email: 'sarah@school.edu', phone: '+1 234 567 891', room: 'Lab 3', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Sarah&backgroundColor=8b5cf6' },
  { id: 3, name: 'David Clark', subject: 'Literature', role: 'Teacher', email: 'david@school.edu', phone: '+1 234 567 892', room: 'Room 205', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=David&backgroundColor=10b981' },
  { id: 4, name: 'Jessica Martin', subject: 'History', role: 'Teacher', email: 'jessica@school.edu', phone: '+1 234 567 893', room: 'Room 112', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Jessica&backgroundColor=f59e0b' },
  { id: 5, name: 'Daniel Taylor', subject: 'Computer Science', role: 'Tech Lead', email: 'daniel@school.edu', phone: '+1 234 567 894', room: 'Lab 1', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Daniel&backgroundColor=ec4899' },
  { id: 6, name: 'Lisa Garcia', subject: 'Biology', role: 'Teacher', email: 'lisa@school.edu', phone: '+1 234 567 895', room: 'Lab 2', avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Lisa&backgroundColor=06b6d4' },
];

const TeacherCard = ({ teacher }) => (
  <div className="glass-panel p-6 rounded-2xl relative group">
    <button className="absolute top-4 right-4 p-2 text-slate-500 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
      <MoreVertical size={18} />
    </button>
    
    <div className="flex flex-col items-center mb-4">
      <div className="w-24 h-24 rounded-full border-4 border-indigo-500/20 mb-4 overflow-hidden bg-slate-800">
        <img src={teacher.avatar} alt={teacher.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
      </div>
      <h3 className="text-xl font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">{teacher.name}</h3>
      <span className="text-xs font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
        {teacher.subject}
      </span>
    </div>

    <div className="space-y-3 mb-6">
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <BookOpen size={16} className="text-slate-500" />
        <span>{teacher.role}</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <Mail size={16} className="text-slate-500" />
        <a href={`mailto:${teacher.email}`} className="hover:text-indigo-400 transition-colors">{teacher.email}</a>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <Phone size={16} className="text-slate-500" />
        <span>{teacher.phone}</span>
      </div>
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <MapPin size={16} className="text-slate-500" />
        <span>{teacher.room}</span>
      </div>
    </div>

    <div className="flex gap-3 mt-auto">
      <button className="flex-1 bg-indigo-500 hover:bg-indigo-400 text-white py-2 rounded-xl text-sm font-semibold transition-colors shadow-lg shadow-indigo-500/20">
        Message
      </button>
      <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white py-2 rounded-xl text-sm font-semibold transition-colors border border-slate-600">
        Profile
      </button>
    </div>
  </div>
);

const Teachers = () => {
  return (
    <div className="p-4 lg:p-8 max-w-[1600px] mx-auto h-full">
      <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Faculty & Teachers</h1>
          <p className="text-slate-400 text-sm">Manage teaching staff profiles and contact information.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
          <span>Add Teacher</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {teachersData.map(teacher => (
          <TeacherCard key={teacher.id} teacher={teacher} />
        ))}
      </div>
    </div>
  );
};

export default Teachers;
