import React, { useState } from 'react';
import { ArrowLeft, Mail, CheckCircle2, Lock, Send } from 'lucide-react';
import { Logo } from '../common/Logo';

interface ForgotPasswordScreenProps {
  onNavigateToLogin: () => void;
  onBack: () => void;
}

export const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({
  onNavigateToLogin,
  onBack,
}) => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between px-6 py-6 max-w-md mx-auto text-stone-900">
      <div className="w-full">
        {/* Back Arrow */}
        <div className="flex items-center">
          <button
            id="forgot-password-back"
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

        {/* Heading */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold text-stone-900 tracking-tight">
            Forgot Password?
          </h1>
          <p className="text-xs text-stone-500 mt-1.5 leading-relaxed max-w-xs mx-auto font-normal">
            Don't worry! Enter your email address and we'll send you a link to reset your password.
          </p>
        </div>

        {/* Illustration: Envelope + Padlock + Send */}
        <div className="flex justify-center my-6">
          <div className="relative w-44 h-36 flex items-center justify-center">
            {/* Background subtle circle */}
            <div className="absolute inset-0 bg-stone-50 rounded-full scale-90 border border-stone-100"></div>

            {/* Paper Airplane in background */}
            <div className="absolute top-2 right-4 text-stone-300 transform rotate-12">
              <svg className="w-8 h-8 fill-stone-200 text-stone-300" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
            </div>

            {/* Envelope & Lock graphic */}
            <div className="relative z-10 w-32 h-24 bg-amber-400 rounded-xl shadow-md border border-amber-300 flex flex-col items-center justify-end overflow-visible">
              {/* White card sliding out */}
              <div className="absolute -top-6 w-24 h-20 bg-white rounded-lg border border-stone-200 shadow-xs flex flex-col items-center justify-center p-1.5">
                <div className="w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 mb-1">
                  <Lock className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div className="w-12 h-1 bg-stone-200 rounded-full mb-1"></div>
                <div className="w-8 h-1 bg-stone-200 rounded-full"></div>
              </div>

              {/* Envelope flap lines */}
              <div className="w-full h-12 bg-amber-400 rounded-b-xl border-t border-amber-300/60 relative z-20 flex items-center justify-center">
                {/* Yellow circle paper airplane button */}
                <div className="w-10 h-10 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-md border-2 border-white translate-y-1">
                  <Send className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {submitted ? (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-5 text-center my-4 animate-fade-in">
            <CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-green-900">Reset Link Sent!</h3>
            <p className="text-xs text-green-700 mt-1 leading-relaxed">
              We've emailed a password reset link to <span className="font-semibold">{email}</span>. Please check your inbox.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <label className="block text-xs font-semibold text-stone-900 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 stroke-[2]" />
                <input
                  id="forgot-email-input"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-white text-stone-900 placeholder:text-stone-400 rounded-xl pl-10 pr-4 py-3.5 text-xs border border-stone-300 focus:border-amber-400 outline-none transition-all"
                />
              </div>
            </div>

            {/* Send Reset Link CTA */}
            <div>
              <button
                type="submit"
                id="send-reset-link-button"
                className="w-full bg-amber-400 hover:bg-amber-500 active:scale-[0.99] text-stone-950 font-extrabold text-xs py-3.5 rounded-xl shadow-xs transition-all tracking-wide cursor-pointer"
              >
                Send Reset Link
              </button>
            </div>
          </form>
        )}

        {/* OR Divider */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-stone-200"></div>
          </div>
          <span className="relative px-3 bg-white text-[11px] font-bold text-stone-400 uppercase tracking-wider">
            OR
          </span>
        </div>

        {/* Back to Login Button */}
        <button
          type="button"
          id="back-to-login-button"
          onClick={onNavigateToLogin}
          className="w-full bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 font-bold text-xs py-3.5 rounded-xl flex items-center justify-center gap-2 transition-colors shadow-2xs"
        >
          <ArrowLeft className="w-4 h-4 stroke-[2]" />
          <span>Back to Login</span>
        </button>
      </div>

      <div className="text-center pt-4 text-[11px] text-stone-400">
        Need assistance? support@3bsbags.com
      </div>
    </div>
  );
};
