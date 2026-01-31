import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ProfileData, DEFAULT_PROFILE, ThemeType } from '../types';
import { ExternalLink, Github, Instagram, Linkedin, Twitter, Youtube, AlertCircle } from 'lucide-react';

const ThemeStyles: Record<ThemeType, string> = {
  [ThemeType.Clean]: 'bg-white text-slate-900',
  [ThemeType.Dark]: 'bg-slate-950 text-white',
  [ThemeType.Gradient]: 'bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white',
  [ThemeType.Playful]: 'bg-yellow-50 text-slate-900 pattern-grid',
  [ThemeType.Elegant]: 'bg-stone-950 text-stone-200',
};

const ButtonStyles: Record<ThemeType, string> = {
  [ThemeType.Clean]: 'bg-gray-50 hover:bg-gray-100 text-slate-900 shadow-sm border border-gray-200 hover:scale-[1.01]',
  [ThemeType.Dark]: 'bg-slate-900 hover:bg-slate-800 text-white border border-slate-800 hover:scale-[1.01] shadow-lg shadow-slate-900/50',
  [ThemeType.Gradient]: 'bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 hover:scale-[1.01] shadow-xl',
  [ThemeType.Playful]: 'bg-white border-2 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all',
  [ThemeType.Elegant]: 'bg-stone-900 border border-stone-700 hover:bg-stone-800 text-stone-100 hover:border-stone-500 transition-colors',
};

export const PublicProfile: React.FC = () => {
  const { username } = useParams<{ username: string }>();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching from backend
    setLoading(true);
    const stored = localStorage.getItem('superlink_profile');
    
    setTimeout(() => {
        if (stored) {
            const parsed = JSON.parse(stored);
            // In a real app, we would query by username. 
            // Here, we just check if the stored profile matches the URL username or if it's a demo.
            if (parsed.username === username || username === 'demo') {
                setProfile(parsed);
            } else {
                // If not found locally, show default for demo purposes if username is 'guest'
                if(username === 'guest') setProfile(DEFAULT_PROFILE);
                else setProfile(null); // Not found
            }
        } else {
             if(username === 'guest') setProfile(DEFAULT_PROFILE);
             else setProfile(null);
        }
        setLoading(false);
    }, 600); // Fake network delay
  }, [username]);

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-600"></div>
        </div>
    );
  }

  if (!profile) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
            <AlertCircle size={48} className="text-gray-400 mb-4" />
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Profile Not Found</h1>
            <p className="text-gray-500 mb-6">The user @{username} does not exist or has not published their profile yet.</p>
            <Link to="/" className="px-6 py-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700 font-medium transition-colors">
                Claim this username
            </Link>
        </div>
    );
  }

  const themeClass = ThemeStyles[profile.theme];
  const btnClass = ButtonStyles[profile.theme];

  return (
    <div className={`min-h-screen w-full py-12 px-4 sm:px-6 flex flex-col items-center ${themeClass}`}>
      
      <div className="w-full max-w-md flex flex-col items-center animate-fadeIn">
        {/* Avatar */}
        <div className="mb-6 relative group">
          <div className="absolute inset-0 bg-black/5 rounded-full blur-xl transform group-hover:scale-110 transition-transform duration-500"></div>
          <img 
            src={profile.avatarUrl} 
            alt={profile.displayName} 
            className={`relative w-32 h-32 rounded-full object-cover shadow-2xl ${profile.theme === ThemeType.Playful ? 'border-4 border-black' : ''}`}
          />
        </div>

        {/* Header */}
        <h1 className="text-2xl font-bold text-center mb-2 tracking-tight">{profile.displayName}</h1>
        <p className="opacity-70 font-medium mb-4">@{profile.username}</p>
        <p className="text-center opacity-90 mb-10 leading-relaxed max-w-sm whitespace-pre-wrap">{profile.bio}</p>

        {/* Links */}
        <div className="w-full space-y-4 mb-12">
          {profile.links.filter(l => l.isActive).map(link => (
            <a 
              key={link.id} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`block w-full py-4 px-6 rounded-2xl text-center font-semibold transition-all duration-300 flex items-center justify-center relative group ${btnClass}`}
            >
              <span>{link.title}</span>
              <ExternalLink size={16} className="absolute right-5 opacity-0 group-hover:opacity-60 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0" />
            </a>
          ))}
        </div>

        {/* Footer Socials */}
        <div className="flex gap-6 mt-auto">
            {profile.socials.twitter && 
                <a href={profile.socials.twitter} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform opacity-80 hover:opacity-100">
                    <Twitter size={24} />
                </a>
            }
            {profile.socials.instagram && 
                <a href={profile.socials.instagram} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform opacity-80 hover:opacity-100">
                    <Instagram size={24} />
                </a>
            }
            {profile.socials.linkedin && 
                <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform opacity-80 hover:opacity-100">
                    <Linkedin size={24} />
                </a>
            }
             {profile.socials.github && 
                <a href={profile.socials.github} target="_blank" rel="noreferrer" className="hover:scale-110 transition-transform opacity-80 hover:opacity-100">
                    <Github size={24} />
                </a>
            }
        </div>

        <Link to="/" className="mt-16 text-xs font-bold opacity-40 uppercase tracking-widest hover:opacity-100 transition-opacity">
            Create your SuperLink
        </Link>
      </div>

    </div>
  );
};
