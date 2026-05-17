import React, { useState } from 'react';
import { Mail, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/Button';
import './LoginPage.css';

export const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent, role: 'u1' | 'u2') => {
    e.preventDefault();
    login(role);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="login-title">Login</h1>

        <form className="login-form">
          <div className="form-group">
            <label className="form-label">Email</label>
            <div className="input-wrapper">
              <Mail className="input-icon leading" size={20} />
              <input
                type="email"
                className="form-input"
                placeholder="Example@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div className="input-wrapper">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                className="input-icon trailing"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="login-actions">
            <Button
              fullWidth
              onClick={(e) => handleSubmit(e, 'u1')}
              className="mb-sm"
            >
              Login as User 1 (Empty State)
            </Button>
            <Button
              fullWidth
              variant="secondary"
              onClick={(e) => handleSubmit(e, 'u2')}
            >
              Login as User 2 (Active State)
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
