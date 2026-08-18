import React, { useState } from 'react';
import { ArrowLeft, User, Mail, Phone, Lock, Eye, EyeOff, CheckCircle2, ChevronDown, ChevronRight } from 'lucide-react';
import { Logo } from '../common/Logo';

interface SignupScreenProps {
  onSignupSuccess: (user: { name: string; email: string; phone: string }) => void;
  onNavigateToLogin: () => void;
  onBack: () => void;
}

export const SignupScreen: React.FC<SignupScreenProps> = ({
  onSignupSuccess,
  onNavigateToLogin,
  onBack,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    onSignupSuccess({ name, email, phone: `+91 ${phone}` });
  };

  const handleGoogleSignup = () => {
    onSignupSuccess({
      name: 'Google User',
      email: 'user@gmail.com',
      phone: '+91 98765 43210'
    });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between px-6 py-6 max-w-md mx-auto text-stone-900">
      <div className="w-full">
        {/* Back Button */}
        <div className="flex items-center justify-between">
          <button
            id="signup-back-button"
            onClick={onBack}
            className="p-1 -ml-1 text-stone-900 hover:text-amber-500 transition-colors"
            aria-label="Back"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2.2]" />
          </button>
        </div>

        {/* Logo */}
        <div className="flex justify-center mt-2 mb-4">
          <Logo size="lg" />
        </div>

        {/* Title */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            Create an account
          </h1>
          <p className="text-xs text-stone-500 mt-1 font-normal">
            Sign up to get started with 3BS Bags
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {error && (
            <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-200">
              {error}
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Full Name
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="signup-name-input"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-4 py-3 text-xs border border-stone-300 focus:border-amber-400 outline-none transition-all"
              />
            </div>
          </div>

          {/* Email Address */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="signup-email-input"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-4 py-3 text-xs border border-stone-300 focus:border-amber-400 outline-none transition-all"
              />
            </div>
          </div>

          {/* Phone Number with +91 Country Code */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Phone Number
            </label>
            <div className="relative flex items-center border border-stone-300 rounded-xl bg-white overflow-hidden focus-within:border-amber-400">
              <div className="flex items-center gap-1 pl-3 pr-2 py-3 text-xs text-stone-800 font-semibold border-r border-stone-200 bg-stone-50/60 shrink-0">
                <Phone className="w-3.5 h-3.5 text-stone-400 stroke-[2]" />
                <span>+91</span>
                <ChevronDown className="w-3 h-3 text-stone-400" />
              </div>
              <input
                id="signup-phone-input"
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 px-3 py-3 text-xs outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="signup-password-input"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-11 py-3 text-xs border border-stone-300 focus:border-amber-400 outline-none transition-all"
              />
              <button
                type="button"
                id="signup-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {/* Password Hint */}
            <div className="flex items-center justify-between mt-1 text-[11px]">
              <span className="text-stone-500">Password must be at least 6 characters</span>
              {password.length >= 6 && (
                <span className="text-emerald-600 font-semibold flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3" /> Strong
                </span>
              )}
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-stone-900 mb-1">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
              <input
                id="signup-confirm-password-input"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-11 py-3 text-xs border border-stone-300 focus:border-amber-400 outline-none transition-all"
              />
              <button
                type="button"
                id="signup-confirm-password-toggle"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Create an Account Button */}
          <div className="pt-2">
            <button
              type="submit"
              id="signup-submit-button"
              className="w-full bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-stone-950 font-extrabold text-sm py-3.5 rounded-xl shadow-xs transition-all tracking-wide cursor-pointer"
            >
              Create an account
            </button>
          </div>
        </form>

        {/* OR Divider */}
        <div className="relative my-4 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200"></div>
          </div>
          <span className="relative px-3 bg-white text-[11px] font-bold text-stone-400 uppercase tracking-wider">
            OR
          </span>
        </div>

        {/* Sign up with Google */}
        <button
          type="button"
          id="google-signup-button"
          onClick={handleGoogleSignup}
          className="w-full bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-2.5 transition-colors shadow-2xs"
        >
          {/* Google G SVG */}
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Sign up with Google</span>
        </button>

        {/* Already have an account? Login > */}
        <div className="text-center mt-5">
          <span className="text-xs text-stone-600">Already have an account? </span>
          <button
            id="signup-to-login-link"
            onClick={onNavigateToLogin}
            className="text-xs font-bold text-amber-500 hover:text-amber-600 inline-flex items-center gap-0.5"
          >
            <span>Login</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>
    </div>
  );
};
