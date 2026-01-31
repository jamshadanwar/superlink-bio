import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProfileData, DEFAULT_PROFILE } from '../types';
import { Sparkles, ArrowRight, Link as LinkIcon, ShoppingBag, MessageSquare, Zap, Gift, Settings, Crown, BarChart2, Wallet } from 'lucide-react';
import { analyzeProfile } from '../services/geminiService';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [tip, setTip] = useState<string>('');
  const [loadingTip, setLoadingTip] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('superlink_profile');
    if (stored) {
        const parsed = JSON.parse(stored);
        setProfile(parsed);
        // Load AI tip
        setLoadingTip(true);
        analyzeProfile(parsed).then(res => {
            setTip(res);
            setLoadingTip(false);
        });
    } else {
        // Redirect to landing if no profile found
        navigate('/');
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-20">
        {/* Top Bar */}
        <div className="bg-white px-6 py-4 flex items-center justify-between sticky top-0 z-10 border-b border-gray-100">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 font-bold text-lg">
                    {profile.displayName.charAt(0)}
                </div>
                <div>
                    <h1 className="font-bold text-gray-900 leading-tight">Hello, {profile.displayName.split(' ')[0]}!</h1>
                    <div className="flex items-center gap-1">
                         <span className="w-2 h-2 rounded-full bg-green-500"></span>
                         <span className="text-xs text-gray-500 font-medium capitalize">{profile.plan} Plan</span>
                         {profile.plan === 'free' && <a href="#" className="text-xs text-brand-600 font-bold ml-1">Upgrade</a>}
                    </div>
                </div>
            </div>
            <button className="p-2 text-gray-400 hover:text-gray-900 bg-gray-50 rounded-full">
                <Settings size={20} />
            </button>
        </div>

        <div className="p-6 space-y-6 max-w-lg mx-auto">
            
            {/* Roadmap Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-bold text-gray-900">Roadmap to making $$$</h2>
                    <span className="text-xs font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-md">1/3 completed</span>
                </div>
                
                <div className="space-y-4">
                    <div className="flex items-start gap-3 opacity-50">
                        <div className="mt-1 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                            <CheckCircle2 size={12} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900 line-through">Create your account</h3>
                            <p className="text-xs text-gray-500">You're all set!</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start gap-3">
                        <div className="mt-1 w-5 h-5 rounded-full border-2 border-brand-500"></div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900">Setup Link-in-Bio</h3>
                            <p className="text-xs text-gray-500 mb-2">Add your links and customize design</p>
                            <button onClick={() => navigate('/editor')} className="px-4 py-1.5 bg-brand-600 text-white text-xs font-bold rounded-lg">Launch</button>
                        </div>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="mt-1 w-5 h-5 rounded-full border-2 border-gray-200"></div>
                        <div>
                            <h3 className="text-sm font-bold text-gray-900">Setup AutoDM</h3>
                            <p className="text-xs text-gray-500">Turn engagement into leads</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* AI Tip */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200 relative overflow-hidden">
                <Sparkles className="absolute top-4 right-4 text-white/20" size={60} />
                <div className="relative z-10">
                    <h3 className="font-bold mb-1 flex items-center gap-2"><Zap size={16} /> AI Insight</h3>
                    <p className="text-sm text-indigo-100 leading-relaxed mb-3">
                        {loadingTip ? "Analyzing your profile data..." : (tip || "Add at least 3 links to boost your click-through rate by 25%.")}
                    </p>
                </div>
            </div>

            {/* Quick Apps Grid */}
            <div>
                <h2 className="font-bold text-gray-900 mb-3">Explore Apps</h2>
                <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => navigate('/editor')} className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-all group">
                        <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <LinkIcon size={20} />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">SuperLinks</h3>
                        <p className="text-xs text-gray-500">Edit your bio page</p>
                    </button>

                    <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-all group">
                        <div className="w-10 h-10 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <ShoppingBag size={20} />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">Digital Store</h3>
                        <p className="text-xs text-gray-500">Sell products</p>
                    </button>
                    
                    <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-all group">
                        <div className="w-10 h-10 rounded-lg bg-pink-50 text-pink-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <MessageSquare size={20} />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">AutoDM</h3>
                        <p className="text-xs text-gray-500">Automate chat</p>
                    </button>

                    <button className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm text-left hover:shadow-md transition-all group">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Gift size={20} />
                        </div>
                        <h3 className="font-bold text-gray-900 text-sm">Referrals</h3>
                        <p className="text-xs text-gray-500">Earn money</p>
                    </button>
                </div>
            </div>
        </div>

        {/* Bottom Nav */}
        <div className="fixed bottom-0 w-full bg-white border-t border-gray-200 py-3 px-6 flex justify-between items-center text-gray-400 z-50">
            <button className="flex flex-col items-center gap-1 text-brand-600">
                <Crown size={22} />
                <span className="text-[10px] font-medium">Home</span>
            </button>
            <button className="flex flex-col items-center gap-1 hover:text-gray-900">
                <BarChart2 size={22} />
                <span className="text-[10px] font-medium">Analytics</span>
            </button>
            <div className="w-12 h-12 -mt-8 bg-brand-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-brand-200 cursor-pointer hover:scale-105 transition-transform" onClick={() => navigate('/editor')}>
                <LinkIcon size={24} />
            </div>
            <button className="flex flex-col items-center gap-1 hover:text-gray-900">
                <Wallet size={22} />
                <span className="text-[10px] font-medium">Wallet</span>
            </button>
            <button className="flex flex-col items-center gap-1 hover:text-gray-900">
                <Settings size={22} />
                <span className="text-[10px] font-medium">Settings</span>
            </button>
        </div>
    </div>
  );
};

// Helper for check icon
const CheckCircle2 = ({size}: {size: number}) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6L9 17l-5-5"/>
    </svg>
)
