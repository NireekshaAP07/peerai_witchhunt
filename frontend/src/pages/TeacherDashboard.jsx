import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Users, TrendingUp, AlertCircle, Sparkles, Filter, MoreVertical } from 'lucide-react';

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await axios.get('http://localhost:8000/api/teachers/insights');
        setStudents(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStudents();
  }, []);

  const handleSmartGroup = async () => {
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/api/teachers/cluster-students');
      alert(`AI has generated groups: ${JSON.stringify(res.data.clusters)}`);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8 animate-in slide-in-from-bottom duration-500">
      <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold gradient-text">Classroom Insights</h1>
          <p className="text-text-muted mt-1">Real-time performance and AI-driven grouping.</p>
        </div>
        <div className="flex gap-3 w-full lg:w-auto">
          <button className="secondary flex-1 lg:flex-none flex items-center justify-center gap-2">
            <Filter size={18} /> Filter
          </button>
          <button 
            onClick={handleSmartGroup}
            disabled={loading}
            className="primary flex-1 lg:flex-none flex items-center justify-center gap-2 shadow-lg shadow-primary/20"
          >
            <Sparkles size={18} /> {loading ? '...' : 'Smart Grouping'}
          </button>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
        <div className="glass-card">
          <p className="text-text-muted text-sm font-medium">Total Students</p>
          <p className="text-3xl font-bold mt-1">{students.length}</p>
        </div>
        <div className="glass-card border-l-4 border-success">
          <p className="text-text-muted text-sm font-medium">Class Avg Score</p>
          <p className="text-3xl font-bold mt-1 text-success">
            {students.length > 0 ? (students.reduce((a, b) => a + b.avgScore, 0) / students.length).toFixed(1) : 0}%
          </p>
        </div>
        <div className="glass-card border-l-4 border-warning">
          <p className="text-text-muted text-sm font-medium">At Risk Students</p>
          <p className="text-3xl font-bold mt-1 text-warning">
            {students.filter(s => s.avgScore < 50).length}
          </p>
        </div>
        <div className="glass-card border-l-4 border-primary">
          <p className="text-text-muted text-sm font-medium">High Engagement</p>
          <p className="text-3xl font-bold mt-1 text-primary">
            {students.filter(s => s.engagement > 0.7).length}
          </p>
        </div>
      </div>

      {/* Student List */}
      <div className="glass-card overflow-hidden p-0">
        <div className="p-6 border-b border-white/5 flex justify-between items-center">
          <h3 className="text-xl font-bold">Student Performance List</h3>
          <AlertCircle className="text-text-muted" size={20} />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-primary/5 text-primary text-sm uppercase tracking-wider">
                <th className="px-6 py-4 font-bold">Student</th>
                <th className="px-6 py-4 font-bold">Performance</th>
                <th className="px-6 py-4 font-bold">Engagement</th>
                <th className="px-6 py-4 font-bold">Points</th>
                <th className="px-6 py-4 font-bold">Status</th>
                <th className="px-6 py-4 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {students.map((student, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-light flex items-center justify-center text-xs font-bold">
                        {student.name[0]}
                      </div>
                      <span className="font-medium">{student.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-24 h-2 bg-surface-light rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${student.avgScore > 70 ? 'bg-success' : student.avgScore > 40 ? 'bg-warning' : 'bg-error'}`}
                          style={{ width: `${student.avgScore}%` }}
                        />
                      </div>
                      <span className="text-sm">{student.avgScore.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge badge-success">{(student.engagement * 100).toFixed(0)}%</span>
                  </td>
                  <td className="px-6 py-4 font-mono">{student.points}</td>
                  <td className="px-6 py-4">
                    {student.avgScore > 60 ? (
                      <span className="flex items-center gap-1 text-success text-sm">
                        <TrendingUp size={14} /> Improving
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-error text-sm">
                        <AlertCircle size={14} /> Attention
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-white/10 rounded-lg text-text-muted">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
