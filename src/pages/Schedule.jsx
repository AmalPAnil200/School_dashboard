import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Clock, MapPin } from 'lucide-react';

const scheduleEvents = [
  { id: 1, title: 'Staff Meeting', time: '08:00 AM', duration: 1, type: 'Meeting', color: 'indigo', day: 1 },
  { id: 2, title: 'Advanced Math', time: '09:00 AM', duration: 1.5, type: 'Class', color: 'emerald', day: 1 },
  { id: 3, title: 'Physics Lab', time: '11:00 AM', duration: 2, type: 'Lab', color: 'purple', day: 2 },
  { id: 4, title: 'Lunch Break', time: '12:30 PM', duration: 1, type: 'Break', color: 'amber', day: 1 },
  { id: 5, title: 'History Class', time: '01:30 PM', duration: 1.5, type: 'Class', color: 'rose', day: 3 },
  { id: 6, title: 'Computer Science', time: '08:30 AM', duration: 1.5, type: 'Class', color: 'cyan', day: 4 },
  { id: 7, title: 'Parent Meeting', time: '03:00 PM', duration: 1, type: 'Meeting', color: 'fuchsia', day: 5 },
];

const daysStr = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const Schedule = () => {
  return (
    <div className="p-4 lg:p-8 max-w-[1600px] mx-auto h-full flex flex-col">
      <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Weekly Schedule</h1>
          <p className="text-slate-400 text-sm">View and manage your academic calendar.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-slate-800/50 rounded-lg p-1 border border-slate-700/50">
            <button className="p-2 text-slate-400 hover:text-white rounded-md transition-colors"><ChevronLeft size={20} /></button>
            <span className="text-white font-medium px-4">April 6 - April 10</span>
            <button className="p-2 text-slate-400 hover:text-white rounded-md transition-colors"><ChevronRight size={20} /></button>
          </div>
          <button className="bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
            Add Event
          </button>
        </div>
      </div>

      <div className="glass-panel flex-1 rounded-2xl overflow-x-auto min-h-[600px] w-full flex flex-col">
        {/* Calendar Header */}
        <div className="grid grid-cols-6 border-b border-slate-700/50 min-w-[900px]">
          <div className="p-4 flex items-center justify-center text-slate-500 font-medium border-r border-slate-700/50">
            Time
          </div>
          {daysStr.map((day, i) => (
            <div key={day} className="p-4 text-center border-r border-slate-700/50 last:border-0 relative">
              <h3 className="text-slate-200 font-semibold">{day}</h3>
              <p className="text-sm text-slate-500">April {6 + i}</p>
              {/* Highlight today (mock) */}
              {i === 0 && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500"></div>}
            </div>
          ))}
        </div>

        {/* Calendar Body */}
        <div className="flex-1 overflow-y-auto relative min-w-[900px]">
          {/* Time lines background */}
          <div className="absolute top-0 left-0 w-full h-[800px] grid grid-cols-6 z-0 pointer-events-none">
            <div className="border-r border-slate-700/30"></div>
            {[...Array(5)].map((_, i) => <div key={i} className="border-r border-slate-700/30 last:border-0"></div>)}
          </div>

          <div className="relative h-[800px] grid grid-cols-6 z-10">
            {/* Time labels */}
            <div className="flex flex-col border-r border-slate-700/50">
              {['08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'].map((timeStr) => (
                <div key={timeStr} className="h-[100px] border-b border-slate-700/20 p-2 text-xs text-slate-500 text-right pr-4 font-medium relative top-[-10px]">
                  {timeStr}
                </div>
              ))}
            </div>

            {/* Event slots placeholder columns */}
            {[...Array(5)].map((_, dayIndex) => (
               <div key={dayIndex} className="relative h-full flex-1 border-r border-slate-700/30 last:border-0 p-2">
                 {/* Render events for this day */}
                 {scheduleEvents.filter(e => e.day === dayIndex + 1).map((event) => {
                    // Logic to calculate position based on time (starts 8AM)
                    const hourMatch = event.time.match(/(\d+):(\d+) (AM|PM)/);
                    let hour = parseInt(hourMatch[1]);
                    if (hourMatch[3] === 'PM' && hour !== 12) hour += 12;
                    if (hourMatch[1] === '12' && hourMatch[3] === 'AM') hour = 0;
                    
                    const topPixels = (hour - 8 + parseInt(hourMatch[2])/60) * 100;
                    const heightPixels = event.duration * 100;

                    return (
                      <div 
                        key={event.id}
                        className={`absolute left-2 right-2 rounded-xl p-3 border group cursor-pointer transition-transform hover:scale-[1.02] hover:z-20 bg-${event.color}-500/10 border-${event.color}-500/30`}
                        style={{ top: `${topPixels}px`, height: `${heightPixels - 4}px` }}
                      >
                        <h4 className={`text-sm font-bold text-${event.color}-400 mb-1 leading-tight`}>{event.title}</h4>
                        <div className="flex items-center gap-1.5 text-xs text-slate-300">
                          <Clock size={12} style={{ color: `var(--color-${event.color}-400)` }} />
                          <span>{event.time}</span>
                        </div>
                      </div>
                    )
                 })}
               </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
