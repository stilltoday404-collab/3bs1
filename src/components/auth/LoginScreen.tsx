import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ChevronRight } from 'lucide-react';
import { Logo } from '../common/Logo';

interface LoginScreenProps {
  onLoginSuccess: (email: string) => void;
  onNavigateToSignup: () => void;
  onNavigateToForgotPassword: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLoginSuccess,
  onNavigateToSignup,
  onNavigateToForgotPassword,
}) => {
  const [email, setEmail] = useState('ashifk@email.com');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please fill in both email and password.');
      return;
    }
    onLoginSuccess(email);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between px-6 py-10 max-w-md mx-auto text-stone-900">
      <div className="w-full">
        {/* Logo */}
        <div className="flex justify-center mt-6 mb-8">
          <Logo size="lg" />
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            Welcome Back!
          </h1>
          <p className="text-xs text-stone-500 mt-1.5 font-normal">
            Login to continue to your account
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1.5">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="login-email-input"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-4 py-3.5 text-xs font-normal border border-stone-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-all"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1.5">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="login-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-11 py-3.5 text-xs font-normal border border-stone-300 focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-none transition-all"
              />
              <button
                type="button"
                id="login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4 stroke-[2]" />
                ) : (
                  <Eye className="w-4 h-4 stroke-[2]" />
                )}
              </button>
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end pt-0.5">
            <button
              type="button"
              id="login-forgot-password-link"
              onClick={onNavigateToForgotPassword}
              className="text-xs font-semibold text-stone-700 hover:text-amber-600 transition-colors"
            >
              Forgot password?
            </button>
          </div>

          {/* Login CTA Button */}
          <div className="pt-2">
            <button
              type="submit"
              id="login-submit-button"
              className="w-full bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-stone-950 font-extrabold text-sm py-3.5 rounded-xl shadow-xs transition-all uppercase tracking-wide cursor-pointer"
            >
              Login
            </button>
          </div>
        </form>

        {/* OR Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200"></div>
          </div>
          <span className="relative px-3 bg-white text-[11px] font-bold text-stone-400 uppercase tracking-wider">
            OR
          </span>
        </div>

        {/* Create Account Box */}
        <div
          id="login-signup-box"
          onClick={onNavigateToSignup}
          className="border border-stone-200 rounded-2xl p-4 text-center cursor-pointer hover:border-amber-300 hover:bg-stone-50/50 transition-all"
        >
          <p className="text-xs text-stone-800 font-medium">Create an account</p>
          <button
            type="button"
            className="text-xs font-bold text-amber-500 hover:text-amber-600 inline-flex items-center gap-1 mt-1"
          >
            <span>Signup now</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>

      <div className="text-center pt-4 text-[11px] text-stone-400">
        3BS Bags • Official Customer Portal
      </div>
    </div>
  );
};
