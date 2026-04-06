import React from 'react';
import { 
  Users, 
  GraduationCap, 
  Wallet, 
  TrendingUp,
  MoreVertical,
  Calendar as CalendarIcon
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';

const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
  { name: 'Jul', value: 7000 },
];

const attendanceData = [
  { name: 'Mon', present: 95, absent: 5 },
  { name: 'Tue', present: 92, absent: 8 },
  { name: 'Wed', present: 98, absent: 2 },
  { name: 'Thu', present: 90, absent: 10 },
  { name: 'Fri', present: 96, absent: 4 },
];

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
  <div className="glass-panel p-6 rounded-2xl relative overflow-hidden group">
    {/* Background glow effect */}
    <div className={`absolute -right-6 -top-6 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity`} style={{ backgroundColor: color }}></div>
    
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 rounded-xl" style={{ backgroundColor: `${color}20`, color: color }}>
        <Icon size={24} />
      </div>
      <div className={`flex items-center gap-1 text-sm font-medium ${trend >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
        <TrendingUp size={16} className={trend < 0 ? 'rotate-180' : ''} />
        {trend > 0 ? '+' : ''}{trend}%
      </div>
    </div>
    
    <div>
      <h3 className="text-slate-400 text-sm font-medium mb-1">{title}</h3>
      <div className="text-3xl font-bold text-slate-100">{value}</div>
    </div>
  </div>
);

const Dashboard = () => {
  return (
    <div className="p-4 lg:p-8 space-y-6 max-w-[1600px] mx-auto">
      <div className="flex sm:items-center justify-between flex-col sm:flex-row gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">Dashboard Overview</h1>
          <p className="text-slate-400 text-sm">Welcome back, here's what's happening at school today.</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-lg shadow-indigo-500/20">
          <CalendarIcon size={18} />
          <span>Academic Calendar</span>
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        <StatCard title="Total Students" value="2,450" icon={Users} trend={4.5} color="#6366f1" />
        <StatCard title="Total Teachers" value="142" icon={GraduationCap} trend={1.2} color="#8b5cf6" />
        <StatCard title="Average Attendance" value="94.2%" icon={CalendarIcon} trend={-0.4} color="#10b981" />
        <StatCard title="Total Revenue" value="$45,231" icon={Wallet} trend={8.3} color="#f59e0b" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-bold text-white">Revenue Analytics</h2>
              <p className="text-sm text-slate-400">Monthly income overview</p>
            </div>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px', color: '#f8fafc' }}
                  itemStyle={{ color: '#818cf8' }}
                />
                <Area type="monotone" dataKey="value" stroke="#818cf8" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-white">Attendance Weekly</h2>
            <button className="p-2 text-slate-400 hover:text-white transition-colors">
              <MoreVertical size={20} />
            </button>
          </div>
          <div className="flex-1 h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', borderRadius: '8px' }}
                  cursor={{ fill: '#334155', opacity: 0.4 }}
                />
                <Bar dataKey="present" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-2xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-white">Upcoming Events</h2>
            <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">View All</a>
          </div>
          <div className="space-y-4">
            {[
              { title: 'Science Fair 2026', date: 'April 12, 09:00 AM', color: 'indigo' },
              { title: 'Parent-Teacher Meeting', date: 'April 15, 02:00 PM', color: 'emerald' },
              { title: 'Annual Sports Day', date: 'April 20, 08:30 AM', color: 'fuchsia' }
            ].map((event, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 transition-colors border border-slate-700/30">
                <div className={`w-12 h-12 rounded-lg bg-${event.color}-500/20 text-${event.color}-400 flex items-center justify-center shrink-0`}>
                  <CalendarIcon size={20} />
                </div>
                <div>
                  <h4 className="text-white font-medium">{event.title}</h4>
                  <p className="text-sm text-slate-400">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-2xl">
           <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-white">Recent Students</h2>
            <a href="#" className="text-sm text-indigo-400 hover:text-indigo-300">View All</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-slate-400 border-b border-slate-700/50 text-sm">
                  <th className="pb-3 font-medium">Name</th>
                  <th className="pb-3 font-medium">ID</th>
                  <th className="pb-3 font-medium">Class</th>
                  <th className="pb-3 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { name: 'Alex Johnson', id: '#ST-001', cls: '10th Grade A', status: 'Active' },
                  { name: 'Samantha Lee', id: '#ST-002', cls: '11th Grade B', status: 'Active' },
                  { name: 'Michael Chen', id: '#ST-003', cls: '9th Grade A', status: 'Pending' },
                  { name: 'Emily Davis', id: '#ST-004', cls: '12th Grade C', status: 'Active' },
                ].map((student, i) => (
                  <tr key={i} className="border-b border-slate-700/20 last:border-0">
                    <td className="py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-700 flex shrink-0 items-center justify-center text-xs font-bold text-slate-300">
                        {student.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <span className="text-slate-200 font-medium whitespace-nowrap">{student.name}</span>
                    </td>
                    <td className="py-3 text-slate-400">{student.id}</td>
                    <td className="py-3 text-slate-400">{student.cls}</td>
                    <td className="py-3 text-right">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        student.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
