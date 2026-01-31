import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProfileData, DEFAULT_PROFILE, LinkItem, ThemeType } from '../types';
import { MobilePreview } from '../components/MobilePreview';
import { generateBio, analyzeProfile } from '../services/geminiService';
import { 
    Plus, Trash2, GripVertical, Settings, Sparkles, LogOut, 
    Layout, Palette, UserCircle, ExternalLink, Share2, Eye
} from 'lucide-react';

export const Admin: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [activeTab, setActiveTab] = useState<'links' | 'appearance' | 'settings'>('links');
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem('superlink_profile');
    if (stored) {
      setProfile(JSON.parse(stored));
    }
  }, []);

  // Save to local storage whenever profile changes
  useEffect(() => {
    localStorage.setItem('superlink_profile', JSON.stringify(profile));
  }, [profile]);

  const handleLinkChange = (id: string, field: keyof LinkItem, value: any) => {
    setProfile(prev => ({
      ...prev,
      links: prev.links.map(l => l.id === id ? { ...l, [field]: value } : l)
    }));
  };

  const addLink = () => {
    const newLink: LinkItem = {
      id: Date.now().toString(),
      title: 'New Link',
      url: 'https://',
      isActive: true
    };
    setProfile(prev => ({ ...prev, links: [newLink, ...prev.links] }));
  };

  const deleteLink = (id: string) => {
    setProfile(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
  };

  const moveLink = (index: number, direction: 'up' | 'down') => {
    const newLinks = [...profile.links];
    if (direction === 'up' && index > 0) {
        [newLinks[index], newLinks[index - 1]] = [newLinks[index - 1], newLinks[index]];
    } else if (direction === 'down' && index < newLinks.length - 1) {
        [newLinks[index], newLinks[index + 1]] = [newLinks[index + 1], newLinks[index]];
    }
    setProfile(prev => ({ ...prev, links: newLinks }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, avatarUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAIBio = async () => {
    setIsGeneratingBio(true);
    try {
      const newBio = await generateBio(profile.displayName, "General creator/professional context", profile.bio);
      setProfile(prev => ({ ...prev, bio: newBio }));
    } catch (err) {
      alert("Failed to generate bio. Please check your API key.");
    } finally {
      setIsGeneratingBio(false);
    }
  };

  const handleAIAnalysis = async () => {
      setIsAnalyzing(true);
      const advice = await analyzeProfile(profile);
      setAiAnalysis(advice);
      setIsAnalyzing(false);
  }

  const copyToClipboard = () => {
      const url = `${window.location.origin}/#/u/${profile.username}`;
      navigator.clipboard.writeText(url);
      alert("Profile URL copied!");
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* Sidebar */}
      <aside className="w-20 lg:w-64 bg-white border-r border-gray-200 flex flex-col items-center lg:items-stretch py-6 z-20">
        <div className="mb-8 px-0 lg:px-6 flex justify-center lg:justify-start">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center shadow-lg shadow-brand-200">
                <span className="text-white font-bold text-xl">S</span>
            </div>
            <span className="hidden lg:block ml-3 text-xl font-bold tracking-tight text-gray-900">SuperLink</span>
        </div>

        <nav className="flex-1 w-full space-y-2 px-2 lg:px-4">
            <button 
                onClick={() => setActiveTab('links')}
                className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${activeTab === 'links' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
            >
                <Layout size={22} className="lg:mr-3" />
                <span className="hidden lg:inline">Links</span>
            </button>
            <button 
                onClick={() => setActiveTab('appearance')}
                className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${activeTab === 'appearance' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
            >
                <Palette size={22} className="lg:mr-3" />
                <span className="hidden lg:inline">Appearance</span>
            </button>
            <button 
                onClick={() => setActiveTab('settings')}
                className={`w-full flex items-center p-3 rounded-xl transition-all duration-200 ${activeTab === 'settings' ? 'bg-brand-50 text-brand-700 font-semibold' : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'}`}
            >
                <Settings size={22} className="lg:mr-3" />
                <span className="hidden lg:inline">Settings</span>
            </button>
        </nav>

        <div className="mt-auto px-2 lg:px-4">
             <Link to="/" className="w-full flex items-center p-3 rounded-xl text-gray-500 hover:text-red-600 hover:bg-red-50 transition-colors">
                <LogOut size={22} className="lg:mr-3" />
                <span className="hidden lg:inline">Log Out</span>
            </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-10 shrink-0 z-10">
            <div className="flex items-center text-sm breadcrumbs">
                <span className="text-gray-400">Admin</span>
                <span className="mx-2 text-gray-300">/</span>
                <span className="font-semibold text-gray-800 capitalize">{activeTab}</span>
            </div>
            
            <div className="flex items-center gap-3">
                <button onClick={copyToClipboard} className="hidden sm:flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                    <Share2 size={16} className="mr-2" /> Share
                </button>
                <Link to={`/u/${profile.username}`} target="_blank" className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors shadow-sm shadow-brand-200">
                    <Eye size={16} className="mr-2" /> View Live
                </Link>
            </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6 lg:p-10 flex flex-col lg:flex-row gap-8">
            
            {/* Editor Panel (Left) */}
            <div className="flex-1 w-full max-w-2xl mx-auto lg:mx-0 pb-20">
                
                {activeTab === 'links' && (
                    <div className="space-y-6 animate-fadeIn">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-gray-900">Your Links</h2>
                            <button onClick={addLink} className="flex items-center px-5 py-2.5 bg-brand-600 text-white rounded-full font-semibold hover:bg-brand-700 transition-all hover:shadow-lg shadow-brand-500/30">
                                <Plus size={18} className="mr-1" /> Add Link
                            </button>
                        </div>

                        {/* AI Tip */}
                        <div className="bg-gradient-to-r from-purple-50 to-indigo-50 border border-purple-100 rounded-xl p-4 flex items-start gap-3 mb-6">
                           <Sparkles className="text-purple-600 mt-1 shrink-0" size={20} />
                           <div>
                               <h4 className="text-sm font-bold text-purple-900 mb-1">AI Insight</h4>
                               <p className="text-sm text-purple-800">{aiAnalysis || "Get personalized tips for your profile."}</p>
                               {!aiAnalysis && (
                                   <button 
                                     onClick={handleAIAnalysis}
                                     disabled={isAnalyzing}
                                     className="text-xs font-bold text-purple-700 underline mt-2 hover:text-purple-900"
                                   >
                                     {isAnalyzing ? "Analyzing..." : "Analyze my profile"}
                                   </button>
                               )}
                           </div>
                        </div>

                        <div className="space-y-4">
                            {profile.links.length === 0 && (
                                <div className="text-center py-12 bg-white rounded-2xl border-2 border-dashed border-gray-200">
                                    <p className="text-gray-400">No links yet. Click "Add Link" to get started.</p>
                                </div>
                            )}
                            {profile.links.map((link, index) => (
                                <div key={link.id} className="bg-white rounded-2xl p-5 border border-gray-200 shadow-sm transition-all hover:shadow-md group">
                                    <div className="flex items-start gap-4">
                                        <div className="flex flex-col gap-1 mt-2 text-gray-300">
                                            <button onClick={() => moveLink(index, 'up')} className="hover:text-gray-600 disabled:opacity-30" disabled={index===0}>▲</button>
                                            <GripVertical size={20} className="cursor-grab" />
                                            <button onClick={() => moveLink(index, 'down')} className="hover:text-gray-600 disabled:opacity-30" disabled={index===profile.links.length-1}>▼</button>
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <div className="flex gap-4">
                                                <div className="flex-1">
                                                    <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">Title</label>
                                                    <input 
                                                        type="text" 
                                                        value={link.title} 
                                                        onChange={(e) => handleLinkChange(link.id, 'title', e.target.value)}
                                                        className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all font-medium"
                                                        placeholder="e.g. My Portfolio"
                                                    />
                                                </div>
                                                <div className="pt-7">
                                                     <label className="relative inline-flex items-center cursor-pointer">
                                                        <input type="checkbox" checked={link.isActive} onChange={(e) => handleLinkChange(link.id, 'isActive', e.target.checked)} className="sr-only peer" />
                                                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-brand-600"></div>
                                                    </label>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase tracking-wider">URL</label>
                                                <input 
                                                    type="text" 
                                                    value={link.url} 
                                                    onChange={(e) => handleLinkChange(link.id, 'url', e.target.value)}
                                                    className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none transition-all text-sm text-gray-600"
                                                    placeholder="https://..."
                                                />
                                            </div>
                                        </div>
                                        <button 
                                            onClick={() => deleteLink(link.id)}
                                            className="p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors mt-1"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'appearance' && (
                    <div className="space-y-8 animate-fadeIn">
                        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Profile</h3>
                            <div className="flex items-center gap-6 mb-8">
                                <div className="relative group cursor-pointer">
                                    <img src={profile.avatarUrl} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-gray-50 shadow-md group-hover:opacity-75 transition-all" />
                                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <span className="text-xs font-bold text-white bg-black/50 px-2 py-1 rounded">Change</span>
                                    </div>
                                    <input type="file" accept="image/*" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleImageUpload} />
                                </div>
                                <div className="flex-1 space-y-4">
                                     <div>
                                        <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Profile Title</label>
                                        <input 
                                            type="text" 
                                            value={profile.displayName} 
                                            onChange={(e) => setProfile(p => ({...p, displayName: e.target.value}))}
                                            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:border-brand-500 outline-none font-medium"
                                        />
                                    </div>
                                </div>
                            </div>
                            
                            <div>
                                <div className="flex justify-between items-end mb-2">
                                     <label className="block text-xs font-semibold text-gray-500 uppercase">Bio</label>
                                     <button 
                                        onClick={handleAIBio} 
                                        disabled={isGeneratingBio}
                                        className="flex items-center gap-1 text-xs font-bold text-brand-600 hover:text-brand-700 bg-brand-50 px-2 py-1 rounded-md transition-colors"
                                    >
                                        <Sparkles size={12} />
                                        {isGeneratingBio ? 'Writing...' : 'Auto-Write with AI'}
                                     </button>
                                </div>
                                <textarea 
                                    value={profile.bio} 
                                    onChange={(e) => setProfile(p => ({...p, bio: e.target.value}))}
                                    className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-500 focus:ring-2 focus:ring-brand-100 outline-none min-h-[100px] text-sm leading-relaxed resize-none"
                                    placeholder="Tell the world about yourself..."
                                />
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
                            <h3 className="text-lg font-bold text-gray-900 mb-6">Themes</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                {Object.values(ThemeType).map(theme => (
                                    <button 
                                        key={theme}
                                        onClick={() => setProfile(p => ({...p, theme}))}
                                        className={`relative group rounded-xl overflow-hidden aspect-[3/4] border-2 transition-all ${profile.theme === theme ? 'border-brand-600 ring-2 ring-brand-200 ring-offset-2' : 'border-transparent hover:border-gray-300'}`}
                                    >
                                        <div className={`w-full h-full ${
                                            theme === ThemeType.Clean ? 'bg-white' : 
                                            theme === ThemeType.Dark ? 'bg-slate-900' :
                                            theme === ThemeType.Gradient ? 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500' :
                                            theme === ThemeType.Playful ? 'bg-yellow-50' : 
                                            'bg-stone-900'
                                        }`}>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
                                                <div className={`w-8 h-8 rounded-full mb-2 ${theme === ThemeType.Dark || theme === ThemeType.Gradient || theme === ThemeType.Elegant ? 'bg-white/20' : 'bg-black/10'}`}></div>
                                                <div className={`w-16 h-2 rounded mb-1 ${theme === ThemeType.Dark || theme === ThemeType.Gradient || theme === ThemeType.Elegant ? 'bg-white/20' : 'bg-black/10'}`}></div>
                                                <div className={`w-10 h-2 rounded ${theme === ThemeType.Dark || theme === ThemeType.Gradient || theme === ThemeType.Elegant ? 'bg-white/20' : 'bg-black/10'}`}></div>
                                            </div>
                                        </div>
                                        <div className="absolute bottom-0 inset-x-0 bg-white/90 p-2 text-center text-xs font-semibold capitalize backdrop-blur-sm">
                                            {theme}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'settings' && (
                     <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm animate-fadeIn">
                        <h3 className="text-lg font-bold text-gray-900 mb-6">Account Settings</h3>
                        <div className="space-y-4">
                             <div>
                                <label className="block text-xs font-semibold text-gray-500 mb-1 uppercase">Username</label>
                                <div className="flex">
                                    <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-200 bg-gray-50 text-gray-500 text-sm">superlink.bio/</span>
                                    <input 
                                        type="text" 
                                        value={profile.username} 
                                        onChange={(e) => setProfile(p => ({...p, username: e.target.value.toLowerCase().replace(/[^a-z0-9-_]/g, '')}))}
                                        className="flex-1 px-4 py-2 rounded-r-lg border border-gray-200 focus:border-brand-500 outline-none font-medium text-gray-900"
                                    />
                                </div>
                            </div>
                            
                            <hr className="my-6 border-gray-100" />
                            
                            <div>
                                <h4 className="font-semibold text-gray-900 mb-3">Social Icons</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                     <input 
                                        type="text" 
                                        placeholder="Twitter URL"
                                        value={profile.socials.twitter || ''}
                                        onChange={(e) => setProfile(p => ({...p, socials: {...p.socials, twitter: e.target.value}}))}
                                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                                    />
                                    <input 
                                        type="text" 
                                        placeholder="Instagram URL"
                                        value={profile.socials.instagram || ''}
                                        onChange={(e) => setProfile(p => ({...p, socials: {...p.socials, instagram: e.target.value}}))}
                                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                                    />
                                     <input 
                                        type="text" 
                                        placeholder="LinkedIn URL"
                                        value={profile.socials.linkedin || ''}
                                        onChange={(e) => setProfile(p => ({...p, socials: {...p.socials, linkedin: e.target.value}}))}
                                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                                    />
                                     <input 
                                        type="text" 
                                        placeholder="GitHub URL"
                                        value={profile.socials.github || ''}
                                        onChange={(e) => setProfile(p => ({...p, socials: {...p.socials, github: e.target.value}}))}
                                        className="px-4 py-2 rounded-lg border border-gray-200 text-sm"
                                    />
                                </div>
                            </div>
                        </div>
                     </div>
                )}
            </div>

            {/* Preview Panel (Right) - Sticky */}
            <div className="hidden lg:flex w-[400px] flex-col items-center justify-start sticky top-10 h-[calc(100vh-100px)]">
                <div className="text-center mb-4">
                     <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Live Preview</span>
                </div>
                <div className="scale-90 origin-top">
                     <MobilePreview profile={profile} />
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};
