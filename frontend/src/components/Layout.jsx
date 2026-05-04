import React from 'react';
import { Outlet, useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Users, LogOut, Award, Settings } from 'lucide-react';

const Layout = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const navItems = user.role === 'STUDENT' ? [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/student' },
    { icon: <BookOpen size={20} />, label: 'Quizzes', path: '/student' },
    { icon: <Users size={20} />, label: 'Peer Match', path: '/student' },
    { icon: <Award size={20} />, label: 'Achievements', path: '/student' },
  ] : [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', path: '/teacher' },
    { icon: <Users size={20} />, label: 'Class Insights', path: '/teacher' },
    { icon: <Settings size={20} />, label: 'Grouping Tools', path: '/teacher' },
  ];

  return (
    <div className="app-container">
      {/* Mobile Top Bar */}
      <div className="lg:hidden sidebar flex row justify-between items-center px-6 py-4">
        <h2 className="gradient-text text-xl font-bold">PeerMatch AI</h2>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent flex items-center justify-center text-white font-bold">
          {user.name[0]}
        </div>
      </div>

      <aside className="hidden lg:flex sidebar shadow-xl">
        <div className="logo mb-12">
          <h2 className="gradient-text text-3xl font-bold">PeerMatch AI</h2>
          <p className="text-xs text-primary font-semibold tracking-widest uppercase">Intelligent Learning</p>
        </div>
        
        <nav className="flex flex-col gap-3">
          {navItems.map((item, idx) => (
            <Link 
              key={idx} 
              to={item.path} 
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-primary/10 transition-all text-text-muted hover:text-primary font-medium group"
            >
              <div className="group-hover:scale-110 transition-transform">{item.icon}</div>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-8 left-6 right-6">
          <div className="flex items-center gap-3 p-4 mb-4 rounded-2xl bg-surface-light border border-primary/5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primary to-accent shadow-lg shadow-primary/20 flex items-center justify-center text-white font-bold text-xl">
              {user.name[0]}
            </div>
            <div>
              <p className="text-sm font-bold text-text">{user.name}</p>
              <p className="text-xs text-text-muted capitalize">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 p-3 rounded-xl text-error hover:bg-error/10 transition-colors"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-glass-border px-4 py-3 flex justify-between items-center z-50">
        {navItems.map((item, idx) => (
          <Link 
            key={idx} 
            to={item.path} 
            className="flex flex-col items-center gap-1 text-text-muted hover:text-primary transition-colors flex-1"
          >
            {item.icon}
            <span className="text-[10px] font-medium uppercase tracking-tighter">{item.label}</span>
          </Link>
        ))}
        <button onClick={handleLogout} className="flex flex-col items-center gap-1 text-error hover:bg-error/5 transition-colors flex-1">
          <LogOut size={20} />
          <span className="text-[10px] font-medium uppercase tracking-tighter">Logout</span>
        </button>
      </nav>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
