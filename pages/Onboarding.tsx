import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfileData, DEFAULT_PROFILE, ThemeType } from '../types';
import { ArrowLeft, ArrowRight, Check, Instagram, Youtube, Twitter, Linkedin, Facebook, Globe, CheckCircle2, Diamond } from 'lucide-react';

export const Onboarding: React.FC = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<ProfileData>>({
    displayName: '',
    email: '',
    phone: '',
    category: '',
    primaryPlatform: 'Instagram',
    primaryHandle: '',
    goals: [],
    referralSource: '',
  });
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isAnnual, setIsAnnual] = useState(false);

  // Helper to update form data
  const updateData = (key: keyof ProfileData, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const finishOnboarding = (plan: 'free' | 'creator') => {
    // Generate a username from the handle or name
    const baseUsername = formData.primaryHandle?.replace(/[^a-zA-Z0-9]/g, '') || formData.displayName?.replace(/[^a-zA-Z0-9]/g, '') || 'user';
    const finalProfile: ProfileData = {
      ...DEFAULT_PROFILE,
      ...formData as any,
      username: baseUsername.toLowerCase(),
      bio: `Welcome to ${formData.displayName}'s official page.`,
      plan,
      isOnboarded: true,
      socials: {
        instagram: formData.primaryPlatform === 'Instagram' ? `https://instagram.com/${formData.primaryHandle}` : undefined,
        youtube: formData.primaryPlatform === 'YouTube' ? `https://youtube.com/@${formData.primaryHandle}` : undefined,
      }
    };
    
    localStorage.setItem('superlink_profile', JSON.stringify(finalProfile));
    navigate('/dashboard');
  };

  /* ------------------- STEP COMPONENTS ------------------- */

  // Step 1: Sign Up
  const renderStep1 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome to SuperLink</h2>
        <p className="text-gray-500 mb-8 text-center">Your complete toolkit to grow your audience and build your creator business</p>
        
        <div className="space-y-4">
            <input 
                type="text" 
                placeholder="Full Name" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                value={formData.displayName}
                onChange={e => updateData('displayName', e.target.value)}
            />
            <input 
                type="email" 
                placeholder="Email address" 
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                value={formData.email}
                onChange={e => updateData('email', e.target.value)}
            />
            <div className="flex">
                <select className="p-4 bg-gray-50 border border-gray-200 border-r-0 rounded-l-xl focus:ring-2 focus:ring-brand-500 outline-none text-gray-600">
                    <option>+1</option>
                    <option>+44</option>
                    <option>+91</option>
                </select>
                <input 
                    type="tel" 
                    placeholder="Phone number" 
                    className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded-r-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                    value={formData.phone}
                    onChange={e => updateData('phone', e.target.value)}
                />
            </div>
            
            <div className="flex items-start gap-3 mt-2">
                <input type="checkbox" className="mt-1 w-4 h-4 text-brand-600 rounded" defaultChecked />
                <p className="text-xs text-gray-500">I'd like to receive marketing updates and offers from SuperLink</p>
            </div>

            <button 
                onClick={handleNext}
                disabled={!formData.displayName || !formData.email}
                className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-black transition-all disabled:opacity-50 mt-4"
            >
                Start for Free
            </button>
            
            <p className="text-center text-sm text-gray-500 mt-4">
                Already have an account? <span className="text-brand-600 font-bold cursor-pointer" onClick={() => navigate('/dashboard')}>Sign in</span>
            </p>
        </div>
    </div>
  );

  // Step 2: OTP
  const renderStep2 = () => (
    <div className="max-w-md w-full mx-auto text-center animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify your email address</h2>
        <p className="text-gray-500 mb-8">We have sent a confirmation code to <br/> <span className="text-gray-900 font-medium border-b border-gray-300">{formData.email}</span></p>

        <div className="flex justify-center gap-2 mb-8">
            {otp.map((digit, idx) => (
                <input
                    key={idx}
                    type="text"
                    maxLength={1}
                    value={digit}
                    className="w-12 h-14 border border-gray-300 rounded-lg text-center text-xl font-bold focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none"
                    onChange={(e) => {
                        const newOtp = [...otp];
                        newOtp[idx] = e.target.value;
                        setOtp(newOtp);
                        if(e.target.value && idx < 5) {
                            const nextInput = document.querySelector(`input[name=otp-${idx+1}]`) as HTMLInputElement;
                            // Simple focus logic would go here in real app
                        }
                    }}
                />
            ))}
        </div>
        
        <button 
            onClick={handleNext}
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-black transition-all"
        >
            Confirm
        </button>
        <button onClick={handleBack} className="mt-4 text-sm text-gray-400">Back</button>
    </div>
  );

  // Step 3: Category
  const categories = [
    { icon: '💰', label: 'Finance & Trading' },
    { icon: '🔮', label: 'Astrology / Numerology' },
    { icon: '🎤', label: 'Coaching' },
    { icon: '📊', label: 'Digital Marketing' },
    { icon: '🏥', label: 'Medical' },
    { icon: '🎓', label: 'Education & Career' },
    { icon: '💪', label: 'Fitness & Nutrition' },
    { icon: '🎨', label: 'Design & Arts' },
    { icon: '💻', label: 'Technology & IT' },
    { icon: '⚖️', label: 'Law & Legal' },
    { icon: '💄', label: 'Beauty & Personal Care' },
    { icon: '🎬', label: 'Entertainment' },
  ];

  const renderStep3 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn">
         <h2 className="text-2xl font-bold text-gray-900 mb-2">Hi {formData.displayName?.split(' ')[0]}, what type of content do you create?</h2>
         <p className="text-gray-500 mb-6 text-sm">This will help us share relevant tools, inspiration, and examples from other creators in your niche.</p>

         <div className="grid grid-cols-2 gap-3 mb-8 h-[400px] overflow-y-auto no-scrollbar pr-2">
            {categories.map(cat => (
                <button
                    key={cat.label}
                    onClick={() => updateData('category', cat.label)}
                    className={`flex items-center gap-3 p-3 text-left rounded-xl border transition-all ${formData.category === cat.label ? 'border-brand-500 bg-brand-50 ring-1 ring-brand-500' : 'border-gray-200 hover:border-gray-300'}`}
                >
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{cat.label}</span>
                </button>
            ))}
         </div>

         <button 
            onClick={handleNext}
            disabled={!formData.category}
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-black transition-all disabled:opacity-50"
        >
            Next
        </button>
    </div>
  );

  // Step 4: Socials
  const platforms = [
    { name: 'Instagram', icon: <Instagram size={18} /> },
    { name: 'YouTube', icon: <Youtube size={18} /> },
    { name: 'TikTok', icon: <span className="font-bold text-xs">TT</span> },
    { name: 'Twitter', icon: <Twitter size={18} /> },
    { name: 'LinkedIn', icon: <Linkedin size={18} /> },
    { name: 'Website', icon: <Globe size={18} /> },
  ];

  const renderStep4 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">What's your primary social handle?</h2>
        
        <div className="space-y-2 mb-8">
            <label className="text-xs font-bold text-gray-500 uppercase">Platform</label>
            <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                {platforms.map(p => (
                    <button
                        key={p.name}
                        onClick={() => updateData('primaryPlatform', p.name)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-medium whitespace-nowrap transition-all ${formData.primaryPlatform === p.name ? 'bg-gray-900 text-white border-gray-900' : 'bg-white border-gray-200 text-gray-600'}`}
                    >
                        {p.icon} {p.name}
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-2 mb-8">
            <label className="text-xs font-bold text-gray-500 uppercase">Username / URL</label>
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">@</span>
                <input 
                    type="text" 
                    placeholder="username" 
                    className="w-full pl-8 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none transition-all"
                    value={formData.primaryHandle}
                    onChange={e => updateData('primaryHandle', e.target.value)}
                />
            </div>
            {formData.primaryHandle && (
                <p className="text-xs text-green-600 flex items-center gap-1 mt-2">
                    <CheckCircle2 size={12} /> Valid handle
                </p>
            )}
        </div>

        <button 
            onClick={handleNext}
            disabled={!formData.primaryHandle}
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-black transition-all disabled:opacity-50"
        >
            Next
        </button>
    </div>
  );

  // Step 5: Goals
  const goalsList = [
      { id: 'dm', title: 'Automate DMs', icon: '💬', desc: 'Auto-reply to comments & stories' },
      { id: 'leads', title: 'Generate Leads', icon: '🧲', desc: 'Collect emails & phone numbers' },
      { id: 'link', title: 'Build a Link-in-bio', icon: '🌐', desc: 'Share all your links in one place' },
      { id: 'sell', title: 'Sell Digital Products', icon: '📦', desc: 'Ebooks, courses, presets' },
      { id: 'webinar', title: 'Host Webinars', icon: '🎥', desc: 'Live events & workshops' },
  ];

  const toggleGoal = (id: string) => {
      const current = formData.goals || [];
      if (current.includes(id)) {
          updateData('goals', current.filter(g => g !== id));
      } else {
          updateData('goals', [...current, id]);
      }
  };

  const renderStep5 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Great! How do you plan to use SuperLink?</h2>
        <p className="text-gray-500 mb-6 text-sm">Helps us tailor your dashboard so everything you need is in one place.</p>

        <div className="space-y-3 mb-8">
            {goalsList.map(goal => (
                <button
                    key={goal.id}
                    onClick={() => toggleGoal(goal.id)}
                    className={`w-full flex items-center gap-4 p-4 text-left rounded-xl border transition-all ${formData.goals?.includes(goal.id) ? 'border-brand-500 bg-brand-50 shadow-sm' : 'border-gray-200 hover:border-gray-300'}`}
                >
                    <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-xl shadow-sm border border-gray-100">{goal.icon}</div>
                    <div>
                        <h4 className="font-bold text-gray-900 text-sm">{goal.title}</h4>
                        <p className="text-xs text-gray-500">{goal.desc}</p>
                    </div>
                    {formData.goals?.includes(goal.id) && <CheckCircle2 className="ml-auto text-brand-600" size={20} />}
                </button>
            ))}
        </div>

        <button 
            onClick={handleNext}
            className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold text-lg hover:bg-black transition-all"
        >
            Next
        </button>
    </div>
  );

  // Step 6: Referral
  const sources = [
      'I saw someone use SuperLink',
      "Through SuperLink's Social Media",
      'Found on Search Engine',
      'A friend told me',
      'Other'
  ];

  const renderStep6 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Lastly, how did you hear about us?</h2>
        
        <div className="space-y-3 mb-8">
            {sources.map(source => (
                <button
                    key={source}
                    onClick={() => { updateData('referralSource', source); handleNext(); }}
                    className="w-full p-4 text-left rounded-xl border border-gray-200 hover:border-brand-500 hover:bg-brand-50 font-medium text-gray-700 transition-all"
                >
                    {source}
                </button>
            ))}
        </div>
        <button onClick={handleNext} className="text-gray-400 font-medium text-sm">Skip</button>
    </div>
  );

  // Step 7: Paywall / Upsell
  const renderStep7 = () => (
    <div className="max-w-md w-full mx-auto animate-fadeIn text-center">
        <div className="w-16 h-16 mx-auto bg-gradient-to-br from-blue-400 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-blue-200">
            <Diamond className="text-white" size={32} />
        </div>
        
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Turn Your Audience Into Income</h2>
        <p className="text-gray-500 mb-8 text-sm">Start your 7-day free trial of the Creator Plan and unlock powerful tools to grow and monetize - fast.</p>

        <div className="flex justify-center items-center gap-3 mb-8 bg-gray-100 p-1 rounded-full w-fit mx-auto">
            <button 
                onClick={() => setIsAnnual(false)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${!isAnnual ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
            >
                Monthly
            </button>
            <button 
                onClick={() => setIsAnnual(true)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${isAnnual ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}
            >
                Annual <span className="text-[10px] text-green-600 font-bold ml-1">-20%</span>
            </button>
        </div>

        <div className="text-4xl font-black text-gray-900 mb-2">
            ${isAnnual ? '24' : '29'} <span className="text-lg font-medium text-gray-400">/ month</span>
        </div>

        <ul className="text-left space-y-3 mb-8 pl-4">
            <li className="flex items-center gap-2 text-sm text-gray-700"><Check className="text-brand-600 shrink-0" size={16} /> Unlimited AutoDM</li>
            <li className="flex items-center gap-2 text-sm text-gray-700"><Check className="text-brand-600 shrink-0" size={16} /> Unlimited Lead Magnets</li>
            <li className="flex items-center gap-2 text-sm text-gray-700"><Check className="text-brand-600 shrink-0" size={16} /> Sell Digital Products (0% fees)</li>
            <li className="flex items-center gap-2 text-sm text-gray-700"><Check className="text-brand-600 shrink-0" size={16} /> Remove SuperLink Branding</li>
        </ul>

        <button 
            onClick={() => finishOnboarding('creator')}
            className="w-full py-4 bg-brand-600 text-white rounded-xl font-bold text-lg hover:bg-brand-700 transition-all shadow-xl shadow-brand-200 mb-4"
        >
            Start your 7-day Free Trial
        </button>
        
        <button 
            onClick={() => finishOnboarding('free')}
            className="text-gray-400 font-medium text-sm hover:text-gray-600"
        >
            Continue with Free Plan
        </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col">
        {/* Simple Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
            {step > 1 ? (
                 <button onClick={handleBack} className="p-2 -ml-2 hover:bg-gray-50 rounded-full"><ArrowLeft size={20} className="text-gray-500" /></button>
            ) : <div />}
            <div className="flex gap-1">
                {[1,2,3,4,5,6,7].map(s => (
                    <div key={s} className={`h-1.5 w-8 rounded-full transition-all ${s <= step ? 'bg-brand-600' : 'bg-gray-100'}`} />
                ))}
            </div>
            <div className="w-8" />
        </div>

        <div className="flex-1 flex items-center justify-center p-6 pb-20">
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
            {step === 4 && renderStep4()}
            {step === 5 && renderStep5()}
            {step === 6 && renderStep6()}
            {step === 7 && renderStep7()}
        </div>
    </div>
  );
};
