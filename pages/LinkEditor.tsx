import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ProfileData, DEFAULT_PROFILE, LinkItem, ThemeType } from '../types';
import { MobilePreview } from '../components/MobilePreview';
import { generateBio, analyzeProfile } from '../services/geminiService';
import { 
    Plus, Trash2, GripVertical, Settings, Sparkles, ArrowLeft, 
    Layout, Palette, Eye, Share2, Save
} from 'lucide-react';

export const LinkEditor: React.FC = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<ProfileData>(DEFAULT_PROFILE);
  const [activeTab, setActiveTab] = useState<'links' | 'appearance'>('links');
  const [isGeneratingBio, setIsGeneratingBio] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving'>('saved');

  // Load from local storage
  useEffect(() => {
    const stored = localStorage.getItem('superlink_profile');
    if (stored) {
      setProfile(JSON.parse(stored));
    } else {
        navigate('/');
    }
  }, [navigate]);

  // Auto-save
  useEffect(() => {
    setSaveStatus('saving');
    const timeout = setTimeout(() => {
        localStorage.setItem('superlink_profile', JSON.stringify(profile));
        setSaveStatus('saved');
    }, 1000);
    return () => clearTimeout(timeout);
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

  const handleAIBio = async () => {
    setIsGeneratingBio(true);
    try {
      const newBio = await generateBio(profile.displayName, profile.category || "General", profile.bio);
      setProfile(prev => ({ ...prev, bio: newBio }));
    } catch (err) {
      alert("Failed to generate bio.");
    } finally {
      setIsGeneratingBio(false);
    }
  };

  const copyToClipboard = () => {
      const url = `${window.location.origin}/#/u/${profile.username}`;
      navigator.clipboard.writeText(url);
      alert("Profile URL copied!");
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      
      {/* Editor Main */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 z-10">
            <div className="flex items-center gap-4">
                <button onClick={() => navigate('/dashboard')} className="p-2 hover:bg-gray-100 rounded-full text-gray-500">
                    <ArrowLeft size={20} />
                </button>
                <div className="flex flex-col">
                    <span className="font-bold text-gray-900">Link Editor</span>
                    <span className="text-xs text-gray-500">{saveStatus === 'saving' ? 'Saving...' : 'All changes saved'}</span>
                </div>
            </div>
            
            <div className="flex items-center gap-2">
                 <button onClick={copyToClipboard} className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    <Share2 size={20} />
                 </button>
                 <Link to={`/u/${profile.username}`} target="_blank" className="flex items-center px-4 py-2 bg-brand-50 text-brand-700 rounded-lg text-sm font-bold hover:bg-brand-100 transition-colors">
                    <Eye size={16} className="mr-2" /> Preview
                </Link>
            </div>
        </header>

        {/* Tab Nav */}
        <div className="bg-white border-b border-gray-200 px-6 flex gap-6">
            <button 
                onClick={() => setActiveTab('links')}
                className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'links' ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
                Links
            </button>
            <button 
                onClick={() => setActiveTab('appearance')}
                className={`py-3 text-sm font-bold border-b-2 transition-colors ${activeTab === 'appearance' ? 'border-brand-600 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
            >
                Appearance
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-gray-50 p-6 flex justify-center">
            <div className="w-full max-w-xl pb-20">
                
                {activeTab === 'links' && (
                    <div className="space-y-6 animate-fadeIn">
                        <button onClick={addLink} className="w-full py-3 bg-brand-600 text-white rounded-xl font-bold hover:bg-brand-700 transition-all shadow-lg shadow-brand-200 flex items-center justify-center gap-2">
                            <Plus size={20} /> Add New Link
                        </button>

                        <div className="space-y-4">
                            {profile.links.length === 0 && (
                                <div className="text-center py-12 text-gray-400">
                                    No links yet.
                                </div>
                            )}
                            {profile.links.map((link, index) => (
                                <div key={link.id} className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm group">
                                    <div className="flex items-start gap-4">
                                        <div className="flex flex-col gap-1 mt-2 text-gray-300">
                                            <GripVertical size={20} className="cursor-grab" />
                                        </div>
                                        <div className="flex-1 space-y-3">
                                            <div className="flex gap-4">
                                                <div className="flex-1">
                                                    <input 
                                                        type="text" 
                                                        value={link.title} 
                                                        onChange={(e) => handleLinkChange(link.id, 'title', e.target.value)}
                                                        className="w-full font-bold text-gray-900 placeholder-gray-400 outline-none"
                                                        placeholder="Title"
                                                    />
                                                    <input 
                                                        type="text" 
                                                        value={link.url} 
                                                        onChange={(e) => handleLinkChange(link.id, 'url', e.target.value)}
                                                        className="w-full text-sm text-gray-500 placeholder-gray-300 outline-none mt-1"
                                                        placeholder="http://url..."
                                                    />
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <label className="relative inline-flex items-center cursor-pointer">
                                                        <input type="checkbox" checked={link.isActive} onChange={(e) => handleLinkChange(link.id, 'isActive', e.target.checked)} className="sr-only peer" />
                                                        <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-green-500"></div>
                                                    </label>
                                                    <button 
                                                        onClick={() => deleteLink(link.id)}
                                                        className="p-2 text-gray-300 hover:text-red-500 transition-colors"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            </div>
                                            
                                            <div className="flex gap-2">
                                                <button onClick={() => moveLink(index, 'up')} disabled={index===0} className="text-xs px-2 py-1 bg-gray-50 rounded hover:bg-gray-100 disabled:opacity-30">Move Up</button>
                                                <button onClick={() => moveLink(index, 'down')} disabled={index===profile.links.length-1} className="text-xs px-2 py-1 bg-gray-50 rounded hover:bg-gray-100 disabled:opacity-30">Move Down</button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'appearance' && (
                    <div className="space-y-6 animate-fadeIn">
                        {/* Profile Section */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                             <div className="flex items-center gap-4 mb-6">
                                <img src={profile.avatarUrl} alt="" className="w-20 h-20 rounded-full object-cover border border-gray-100" />
                                <div className="flex-1">
                                    <button className="bg-gray-900 text-white text-xs font-bold px-4 py-2 rounded-full mb-2">Pick an image</button>
                                    <button className="block text-xs text-gray-500 hover:text-red-500">Remove</button>
                                </div>
                             </div>
                             
                             <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-gray-500 mb-1 uppercase">Profile Title</label>
                                    <input 
                                        type="text" 
                                        value={profile.displayName} 
                                        onChange={(e) => setProfile(p => ({...p, displayName: e.target.value}))}
                                        className="w-full p-3 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-brand-100"
                                    />
                                </div>
                                <div>
                                    <div className="flex justify-between mb-1">
                                        <label className="block text-xs font-bold text-gray-500 uppercase">Bio</label>
                                        <button onClick={handleAIBio} className="text-xs font-bold text-brand-600 flex items-center gap-1">
                                            <Sparkles size={10} /> Auto-write
                                        </button>
                                    </div>
                                    <textarea 
                                        value={profile.bio} 
                                        onChange={(e) => setProfile(p => ({...p, bio: e.target.value}))}
                                        className="w-full p-3 bg-gray-50 rounded-lg outline-none focus:ring-2 focus:ring-brand-100 min-h-[80px]"
                                    />
                                </div>
                             </div>
                        </div>

                        {/* Themes */}
                        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                             <h3 className="font-bold text-gray-900 mb-4">Themes</h3>
                             <div className="grid grid-cols-3 gap-3">
                                {Object.values(ThemeType).map(theme => (
                                    <button 
                                        key={theme}
                                        onClick={() => setProfile(p => ({...p, theme}))}
                                        className={`aspect-[3/4] rounded-lg border-2 transition-all overflow-hidden relative ${profile.theme === theme ? 'border-brand-600 ring-2 ring-brand-100' : 'border-transparent hover:border-gray-200'}`}
                                    >
                                        <div className={`w-full h-full ${
                                            theme === ThemeType.Clean ? 'bg-white' : 
                                            theme === ThemeType.Dark ? 'bg-slate-900' :
                                            theme === ThemeType.Gradient ? 'bg-gradient-to-br from-indigo-500 to-pink-500' :
                                            theme === ThemeType.Playful ? 'bg-yellow-50' : 
                                            'bg-stone-900'
                                        }`}></div>
                                        <div className="absolute bottom-0 w-full bg-white/90 text-[10px] font-bold py-1 text-center capitalize">{theme}</div>
                                    </button>
                                ))}
                             </div>
                        </div>
                    </div>
                )}
            </div>
        </div>

        {/* Live Preview Sidebar (Desktop Only) */}
        <div className="hidden lg:block absolute right-0 top-16 bottom-0 w-[400px] border-l border-gray-200 bg-gray-50 flex items-center justify-center">
             <div className="scale-[0.85]">
                <MobilePreview profile={profile} />
             </div>
        </div>

      </div>
    </div>
  );
};
