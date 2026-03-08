
import React, { useState } from 'react';
import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
import { AuthUser } from '../types';

interface AuthPageProps {
  onAuthSuccess: (user: AuthUser) => void;
  onBack: () => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess, onBack }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 800));

    try {
      if (isLogin) {
        // Simple mock login logic
        const storedUsers = JSON.parse(localStorage.getItem('da_users') || '[]');
        const user = storedUsers.find((u: any) => u.email === formData.email && u.password === formData.password);
        
        if (user) {
          onAuthSuccess({ name: user.name, email: user.email });
        } else {
          setError('Invalid email or password.');
        }
      } else {
        // Simple mock register logic
        if (!formData.name || !formData.email || !formData.password) {
          setError('All fields are required.');
          setIsLoading(false);
          return;
        }
        
        const storedUsers = JSON.parse(localStorage.getItem('da_users') || '[]');
        if (storedUsers.some((u: any) => u.email === formData.email)) {
          setError('User already exists.');
        } else {
          const newUser = { name: formData.name, email: formData.email, password: formData.password };
          storedUsers.push(newUser);
          localStorage.setItem('da_users', JSON.stringify(storedUsers));
          onAuthSuccess({ name: newUser.name, email: newUser.email });
        }
      }
    } catch (e) {
      setError('An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-3xl shadow-xl border border-slate-100 animate-slideUp">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          {isLogin ? 'Welcome Back' : 'Join the Community'}
        </h2>
        <p className="text-slate-500">
          {isLogin ? 'Log in to track your digital well-being.' : 'Create an account to save your progress.'}
        </p>
      </div>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {!isLogin && (
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        )}

        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="password"
            placeholder="Password"
            required
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold text-lg hover:bg-blue-700 transition-all flex items-center justify-center gap-3 shadow-lg disabled:opacity-70"
        >
          {isLoading ? <Loader2 className="animate-spin" /> : (
            <>
              {isLogin ? 'Log In' : 'Create Account'}
              <ArrowRight size={20} />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 text-center">
        <button
          onClick={() => {
            setIsLogin(!isLogin);
            setError('');
          }}
          className="text-blue-600 font-medium hover:underline"
        >
          {isLogin ? "Don't have an account? Sign Up" : 'Already have an account? Log In'}
        </button>
      </div>

      <button
        onClick={onBack}
        className="mt-6 w-full text-slate-400 text-sm hover:text-slate-600 font-medium"
      >
        Go Back to Landing
      </button>
    </div>
  );
};

export default AuthPage;
