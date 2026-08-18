import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  User,
  Mail,
  Phone,
  Camera,
  Check,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Upload,
  Trash2,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../../types';

interface EditProfileModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onSave: (updatedUser: Partial<UserProfile>) => void;
}

export const EditProfileModal: React.FC<EditProfileModalProps> = ({
  isOpen,
  user,
  onClose,
  onSave,
}) => {
  // Parse first and last names
  const initialFirstName = user.firstName || user.name.split(' ')[0] || '';
  const initialLastName =
    user.lastName || (user.name.split(' ').length > 1 ? user.name.split(' ').slice(1).join(' ') : '');

  const [firstName, setFirstName] = useState(initialFirstName);
  const [lastName, setLastName] = useState(initialLastName);
  const [gender, setGender] = useState<'Men' | 'Women' | 'Other'>(user.gender || 'Men');
  const [email, setEmail] = useState(user.email);
  const [isEmailVerified, setIsEmailVerified] = useState(user.isEmailVerified ?? true);
  const [phone, setPhone] = useState(user.phone.replace(/[^0-9]/g, '').slice(-10) || '8123456789');
  const [isPhoneVerified, setIsPhoneVerified] = useState(user.isPhoneVerified ?? true);
  const [avatarUrl, setAvatarUrl] = useState<string>(
    user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
  );

  // Verification UI state
  const [isVerifyingPhone, setIsVerifyingPhone] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState('');
  const [phoneTimer, setPhoneTimer] = useState(30);

  const [isVerifyingEmail, setIsVerifyingEmail] = useState(false);
  const [emailOtp, setEmailOtp] = useState('');
  const [emailTimer, setEmailTimer] = useState(30);

  const [saved, setSaved] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      const fName = user.firstName || user.name.split(' ')[0] || '';
      const lName =
        user.lastName || (user.name.split(' ').length > 1 ? user.name.split(' ').slice(1).join(' ') : '');
      setFirstName(fName);
      setLastName(lName);
      setGender(user.gender || 'Men');
      setEmail(user.email);
      setIsEmailVerified(user.isEmailVerified ?? true);
      setPhone(user.phone.replace(/[^0-9]/g, '').slice(-10) || '8123456789');
      setIsPhoneVerified(user.isPhoneVerified ?? true);
      setAvatarUrl(
        user.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80'
      );
      setIsVerifyingPhone(false);
      setIsVerifyingEmail(false);
      setSaved(false);
      setErrorMsg('');
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  // Handle Photo Upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrorMsg('Image file size must be less than 5MB');
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setAvatarUrl(event.target.result as string);
          setErrorMsg('');
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Preset Avatars
  const presetAvatars = [
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80',
  ];

  // Mobile Verification Handlers
  const handleStartPhoneVerify = () => {
    setIsVerifyingPhone(true);
    setPhoneOtp('');
    setPhoneTimer(30);
  };

  const handleConfirmPhoneOtp = () => {
    if (phoneOtp.trim() === '4591' || phoneOtp.length === 4) {
      setIsPhoneVerified(true);
      setIsVerifyingPhone(false);
      setErrorMsg('');
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch (e) {}
    } else {
      setErrorMsg('Please enter valid 4-digit code (Use demo: 4591)');
    }
  };

  // Email Verification Handlers
  const handleStartEmailVerify = () => {
    setIsVerifyingEmail(true);
    setEmailOtp('');
    setEmailTimer(30);
  };

  const handleConfirmEmailOtp = () => {
    if (emailOtp.trim() === '8240' || emailOtp.length === 4) {
      setIsEmailVerified(true);
      setIsVerifyingEmail(false);
      setErrorMsg('');
      try {
        confetti({ particleCount: 30, spread: 50, origin: { y: 0.6 } });
      } catch (e) {}
    } else {
      setErrorMsg('Please enter valid 4-digit code (Use demo: 8240)');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim() || 'User';

    onSave({
      name: fullName,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      gender,
      email: email.trim(),
      isEmailVerified,
      phone: phone.trim(),
      isPhoneVerified,
      avatarUrl,
    });

    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 900);
  };

  return (
    <div
      id="edit-profile-modal-overlay"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl max-w-md w-full p-6 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto animate-slide-up relative">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-stone-100 pb-3 mb-4">
          <div>
            <h2 className="text-base font-extrabold text-stone-900">Edit Profile</h2>
            <p className="text-xs text-stone-500">Update photo, name, gender & verify details</p>
          </div>
          <button
            id="close-edit-profile-btn"
            onClick={onClose}
            className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5 stroke-[2]" />
          </button>
        </div>

        {saved ? (
          <div className="text-center py-10 animate-scale-up">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <Check className="w-8 h-8 stroke-[2.5]" />
            </div>
            <h3 className="text-base font-extrabold text-stone-900">Profile Updated Successfully!</h3>
            <p className="text-xs text-stone-500 mt-1">Your personal details have been saved.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Profile Image Upload & Live Preview Stage */}
            <div className="flex flex-col items-center justify-center p-3 bg-amber-50/40 border border-amber-200/80 rounded-2xl">
              <div className="relative group">
                <div className="w-20 h-20 rounded-full ring-3 ring-amber-400/80 overflow-hidden bg-stone-100 shadow-md flex items-center justify-center">
                  {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Profile Avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-xl font-black text-amber-700">
                      {firstName.slice(0, 1) || '3BS'}
                    </span>
                  )}
                </div>

                {/* Hidden File Input */}
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageChange}
                  accept="image/*"
                  className="hidden"
                />

                {/* Camera Overlay Button */}
                <button
                  type="button"
                  id="profile-upload-camera-btn"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute bottom-0 right-0 w-7 h-7 bg-amber-500 hover:bg-amber-600 text-stone-950 rounded-full flex items-center justify-center shadow-md border-2 border-white transition-all transform hover:scale-105 cursor-pointer"
                  title="Upload profile photo"
                >
                  <Camera className="w-3.5 h-3.5 stroke-[2.4]" />
                </button>
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  id="profile-upload-new-photo-btn"
                  onClick={() => fileInputRef.current?.click()}
                  className="text-xs font-extrabold text-stone-900 hover:text-amber-600 bg-white border border-stone-200 px-3 py-1.5 rounded-lg shadow-2xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                </button>

                {avatarUrl && (
                  <button
                    type="button"
                    onClick={() => setAvatarUrl('')}
                    className="text-xs font-semibold text-stone-500 hover:text-red-600 p-1.5 rounded-lg hover:bg-red-50 transition-colors cursor-pointer"
                    title="Remove Photo"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Sample Quick Avatars */}
              <div className="mt-2 flex items-center gap-2">
                <span className="text-[10px] font-bold text-stone-500">Presets:</span>
                {presetAvatars.map((url, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatarUrl(url)}
                    className={`w-6 h-6 rounded-full overflow-hidden border transition-all cursor-pointer ${
                      avatarUrl === url ? 'ring-2 ring-amber-500 border-white' : 'border-stone-200 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={url} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Gender Option: Men or Women Button Type */}
            <div>
              <label className="block text-xs font-extrabold text-stone-900 mb-1.5">
                Gender <span className="text-amber-600">*</span>
              </label>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  id="profile-gender-men-btn"
                  onClick={() => setGender('Men')}
                  className={`py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-extrabold transition-all cursor-pointer ${
                    gender === 'Men'
                      ? 'bg-amber-400 border-amber-400 text-stone-950 shadow-xs ring-1 ring-amber-400'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-sm">👨</span>
                  <span>Men</span>
                  {gender === 'Men' && <Check className="w-3.5 h-3.5 stroke-[3] ml-1" />}
                </button>

                <button
                  type="button"
                  id="profile-gender-women-btn"
                  onClick={() => setGender('Women')}
                  className={`py-2.5 px-4 rounded-xl border flex items-center justify-center gap-2 text-xs font-extrabold transition-all cursor-pointer ${
                    gender === 'Women'
                      ? 'bg-amber-400 border-amber-400 text-stone-950 shadow-xs ring-1 ring-amber-400'
                      : 'bg-stone-50 border-stone-200 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span className="text-sm">👩</span>
                  <span>Women</span>
                  {gender === 'Women' && <Check className="w-3.5 h-3.5 stroke-[3] ml-1" />}
                </button>
              </div>
            </div>

            {/* First Name and Last Name */}
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-bold text-stone-900 mb-1">
                  First Name <span className="text-amber-600">*</span>
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="profile-first-name-input"
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="e.g. Ashif"
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl pl-8 pr-3 py-2.5 text-xs font-medium text-stone-900 outline-none focus:border-amber-400 focus:bg-white transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-900 mb-1">
                  Last Name
                </label>
                <input
                  id="profile-last-name-input"
                  type="text"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="e.g. K"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl px-3 py-2.5 text-xs font-medium text-stone-900 outline-none focus:border-amber-400 focus:bg-white transition-all"
                />
              </div>
            </div>

            {/* Mobile Number & Verification Section */}
            <div className="bg-stone-50/80 p-3 rounded-2xl border border-stone-200/90 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-stone-600" />
                  <span>Mobile Number</span>
                </label>

                {isPhoneVerified ? (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                    <span>Verified</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    id="start-verify-phone-btn"
                    onClick={handleStartPhoneVerify}
                    className="text-[11px] font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-0.5 rounded-md transition-colors cursor-pointer"
                  >
                    Verify Now
                  </button>
                )}
              </div>

              <div className="flex gap-2">
                <div className="flex items-center bg-white border border-stone-200 rounded-xl px-2.5 py-2 text-xs font-bold text-stone-700 shrink-0">
                  🇮🇳 +91
                </div>
                <input
                  id="profile-phone-input"
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => {
                    const cleaned = e.target.value.replace(/[^0-9]/g, '');
                    setPhone(cleaned);
                    if (cleaned !== user.phone.replace(/[^0-9]/g, '').slice(-10)) {
                      setIsPhoneVerified(false);
                    }
                  }}
                  placeholder="10-digit mobile number"
                  className="w-full bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-bold text-stone-900 outline-none focus:border-amber-400 transition-all"
                  required
                />
              </div>

              {/* Mobile OTP Verification Prompt */}
              {isVerifyingPhone && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 animate-fade-in space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-stone-800">
                      Enter 4-digit code sent to +91 {phone}
                    </span>
                    <button
                      type="button"
                      onClick={() => setPhoneOtp('4591')}
                      className="text-amber-700 font-extrabold underline cursor-pointer"
                    >
                      Demo OTP: 4591
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      id="phone-otp-input"
                      type="text"
                      maxLength={4}
                      value={phoneOtp}
                      onChange={(e) => setPhoneOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="4591"
                      className="w-28 text-center tracking-widest text-sm font-black bg-white border border-amber-300 rounded-xl py-1.5 outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      type="button"
                      id="confirm-phone-otp-btn"
                      onClick={handleConfirmPhoneOtp}
                      className="flex-1 bg-stone-950 hover:bg-stone-800 text-white text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Verify OTP
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVerifyingPhone(false)}
                      className="text-stone-400 hover:text-stone-600 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Email Address & Verification Section */}
            <div className="bg-stone-50/80 p-3 rounded-2xl border border-stone-200/90 space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-stone-600" />
                  <span>Email Address</span>
                </label>

                {isEmailVerified ? (
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3 h-3 stroke-[2.5]" />
                    <span>Verified</span>
                  </span>
                ) : (
                  <button
                    type="button"
                    id="start-verify-email-btn"
                    onClick={handleStartEmailVerify}
                    className="text-[11px] font-bold text-amber-700 bg-amber-100 hover:bg-amber-200 px-2.5 py-0.5 rounded-md transition-colors cursor-pointer"
                  >
                    Verify Now
                  </button>
                )}
              </div>

              <input
                id="profile-email-input"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (e.target.value !== user.email) {
                    setIsEmailVerified(false);
                  }
                }}
                placeholder="your.email@example.com"
                className="w-full bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs font-medium text-stone-900 outline-none focus:border-amber-400 transition-all"
                required
              />

              {/* Email OTP Verification Prompt */}
              {isVerifyingEmail && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 animate-fade-in space-y-2">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-bold text-stone-800">
                      Enter 4-digit code sent to {email}
                    </span>
                    <button
                      type="button"
                      onClick={() => setEmailOtp('8240')}
                      className="text-amber-700 font-extrabold underline cursor-pointer"
                    >
                      Demo OTP: 8240
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      id="email-otp-input"
                      type="text"
                      maxLength={4}
                      value={emailOtp}
                      onChange={(e) => setEmailOtp(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="8240"
                      className="w-28 text-center tracking-widest text-sm font-black bg-white border border-amber-300 rounded-xl py-1.5 outline-none focus:ring-1 focus:ring-amber-500"
                    />
                    <button
                      type="button"
                      id="confirm-email-otp-btn"
                      onClick={handleConfirmEmailOtp}
                      className="flex-1 bg-stone-950 hover:bg-stone-800 text-white text-xs font-bold py-2 px-3 rounded-xl transition-colors cursor-pointer"
                    >
                      Verify Email
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsVerifyingEmail(false)}
                      className="text-stone-400 hover:text-stone-600 p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Save Button */}
            <div className="pt-2">
              <button
                type="submit"
                id="save-profile-btn"
                className="w-full bg-amber-400 hover:bg-amber-500 text-stone-950 font-black text-xs py-3.5 rounded-xl shadow-xs uppercase tracking-wider transition-all cursor-pointer"
              >
                Save Profile
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
