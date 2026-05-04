import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Award, Zap, Users, BookOpen, ChevronRight, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Mon', score: 65 },
  { name: 'Tue', score: 72 },
  { name: 'Wed', score: 68 },
  { name: 'Thu', score: 85 },
  { name: 'Fri', score: 90 },
];

const StudentDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const profileRes = await axios.get(`http://localhost:8000/api/students/${user.profileId}`);
        setProfile(profileRes.data);
        
        const matchesRes = await axios.get(`http://localhost:8000/api/students/${user.profileId}/matches`);
        setMatches(matchesRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, [user.profileId]);

  return (
    <div className="space-y-6 sm:space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Hello, {user.name}! 👋</h1>
          <p className="text-text-muted mt-1">Ready to learn something new today?</p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <div className="glass-card flex-1 sm:flex-none py-2 px-4 flex items-center justify-center gap-2">
            <Zap className="text-warning" size={18} />
            <span className="font-bold text-warning">{profile?.points || 0} pts</span>
          </div>
          <div className="glass-card flex-1 sm:flex-none py-2 px-4 flex items-center justify-center gap-2">
            <Award className="text-secondary" size={18} />
            <span className="font-bold text-secondary">Level 4</span>
          </div>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card bg-gradient-to-br from-primary/10 to-transparent">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <Users size={24} />
            </div>
            <span className="text-success text-sm flex items-center gap-1">
              <TrendingUp size={14} /> +12%
            </span>
          </div>
          <h3 className="text-text-muted text-sm font-medium">Peer Connections</h3>
          <p className="text-3xl font-bold mt-1">{matches.length}</p>
        </div>
        
        <div className="glass-card bg-gradient-to-br from-secondary/10 to-transparent">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-secondary/20 text-secondary">
              <BookOpen size={24} />
            </div>
          </div>
          <h3 className="text-text-muted text-sm font-medium">Quizzes Completed</h3>
          <p className="text-3xl font-bold mt-1">{profile?.quizResponses?.length || 0}</p>
        </div>

        <div className="glass-card bg-gradient-to-br from-success/10 to-transparent">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-success/20 text-success">
              <Zap size={24} />
            </div>
          </div>
          <h3 className="text-text-muted text-sm font-medium">Avg. Engagement</h3>
          <p className="text-3xl font-bold mt-1">{(profile?.engagementScore * 100)?.toFixed(0) || 0}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Progress Chart */}
        <div className="glass-card">
          <h3 className="text-xl font-bold mb-6">Learning Progress</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#00000005" />
                <XAxis dataKey="name" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #10b98120', borderRadius: '16px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}
                />
                <Area type="monotone" dataKey="score" stroke="#10b981" fillOpacity={1} fill="url(#colorScore)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Matches */}
        <div className="glass-card">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold">AI Peer Matches</h3>
            <button className="text-primary text-sm font-semibold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {matches.length > 0 ? matches.map((match, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/5 flex items-center justify-between hover:bg-white/10 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-secondary to-accent flex items-center justify-center text-lg font-bold">
                    {match.mentorId === user.profileId ? match.mentee.user.name[0] : match.mentor.user.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold">{match.mentorId === user.profileId ? match.mentee.user.name : match.mentor.user.name}</p>
                    <p className="text-xs text-text-muted">{match.subject} • {match.mentorId === user.profileId ? 'Mentee' : 'Mentor'}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-text-muted" />
              </div>
            )) : (
              <div className="text-center py-8">
                <p className="text-text-muted">No matches yet. Take a quiz to get matched!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
