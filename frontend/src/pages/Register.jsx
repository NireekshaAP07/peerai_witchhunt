import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, GraduationCap, Users } from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'STUDENT'
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8000/api/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.error || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-surface via-background to-background">
      <div className="glass-card w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 gradient-text">Get Started</h1>
          <p className="text-text-muted">Join PeerMatch AI today</p>
        </div>

        {error && <div className="p-3 mb-4 rounded-xl bg-error/10 text-error text-sm text-center">{error}</div>}

        <form onSubmit={handleRegister}>
          <div className="relative mb-4">
            <User className="absolute left-3 top-3 text-text-muted" size={20} />
            <input 
              type="text" 
              placeholder="Full Name" 
              className="pl-12"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
            />
          </div>
          <div className="relative mb-4">
            <Mail className="absolute left-3 top-3 text-text-muted" size={20} />
            <input 
              type="email" 
              placeholder="Email address" 
              className="pl-12"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="relative mb-4">
            <Lock className="absolute left-3 top-3 text-text-muted" size={20} />
            <input 
              type="password" 
              placeholder="Password" 
              className="pl-12"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <div className="flex gap-4 mb-8">
            <button 
              type="button"
              className={`flex-1 py-3 flex items-center justify-center gap-2 rounded-xl transition-all ${formData.role === 'STUDENT' ? 'bg-primary text-white' : 'bg-white/5 text-text-muted'}`}
              onClick={() => setFormData({...formData, role: 'STUDENT'})}
            >
              <GraduationCap size={18} /> Student
            </button>
            <button 
              type="button"
              className={`flex-1 py-3 flex items-center justify-center gap-2 rounded-xl transition-all ${formData.role === 'TEACHER' ? 'bg-secondary text-white' : 'bg-white/5 text-text-muted'}`}
              onClick={() => setFormData({...formData, role: 'TEACHER'})}
            >
              <Users size={18} /> Teacher
            </button>
          </div>

          <button type="submit" className="primary w-full py-4 flex items-center justify-center gap-2 mb-6">
            Create Account
          </button>
        </form>

        <p className="text-center text-text-muted">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
