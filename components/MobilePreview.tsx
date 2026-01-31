import React from 'react';
import { ProfileData, ThemeType } from '../types';
import { ExternalLink, Github, Instagram, Linkedin, Twitter, Youtube, Globe } from 'lucide-react';

interface MobilePreviewProps {
  profile: ProfileData;
  className?: string;
}

const ThemeStyles: Record<ThemeType, string> = {
  [ThemeType.Clean]: 'bg-white text-slate-900',
  [ThemeType.Dark]: 'bg-slate-900 text-white',
  [ThemeType.Gradient]: 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white',
  [ThemeType.Playful]: 'bg-yellow-50 text-slate-900',
  [ThemeType.Elegant]: 'bg-stone-900 text-stone-200 font-serif',
};

const ButtonStyles: Record<ThemeType, string> = {
  [ThemeType.Clean]: 'bg-gray-100 hover:bg-gray-200 text-slate-900 shadow-sm border border-gray-200',
  [ThemeType.Dark]: 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700',
  [ThemeType.Gradient]: 'bg-white/20 hover:bg-white/30 backdrop-blur-md text-white border border-white/30',
  [ThemeType.Playful]: 'bg-white border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all',
  [ThemeType.Elegant]: 'bg-stone-800 border border-stone-600 hover:bg-stone-700 text-stone-100',
};

export const MobilePreview: React.FC<MobilePreviewProps> = ({ profile, className = '' }) => {
  const themeClass = ThemeStyles[profile.theme];
  const btnClass = ButtonStyles[profile.theme];

  return (
    <div className={`relative mx-auto border-gray-800 bg-gray-800 border-[14px] rounded-[2.5rem] h-[600px] w-[300px] shadow-xl overflow-hidden ${className}`}>
      <div className="h-[32px] w-[3px] bg-gray-800 absolute -left-[17px] top-[72px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[124px] rounded-l-lg"></div>
      <div className="h-[46px] w-[3px] bg-gray-800 absolute -left-[17px] top-[178px] rounded-l-lg"></div>
      <div className="h-[64px] w-[3px] bg-gray-800 absolute -right-[17px] top-[142px] rounded-r-lg"></div>
      
      {/* Screen Content */}
      <div className={`w-full h-full overflow-y-auto no-scrollbar py-12 px-6 flex flex-col items-center ${themeClass}`}>
        
        {/* Avatar */}
        <div className="mb-4 relative">
          <img 
            src={profile.avatarUrl} 
            alt={profile.displayName} 
            className={`w-24 h-24 rounded-full object-cover shadow-lg ${profile.theme === ThemeType.Playful ? 'border-4 border-black' : ''}`}
          />
        </div>

        {/* Text Info */}
        <h2 className="text-xl font-bold text-center mb-1 leading-tight">{profile.displayName}</h2>
        <p className={`text-sm text-center mb-6 opacity-80 whitespace-pre-wrap`}>@{profile.username}</p>
        <p className={`text-sm text-center mb-8 opacity-90 leading-relaxed max-w-[90%]`}>{profile.bio}</p>

        {/* Links */}
        <div className="w-full space-y-3 mb-8">
          {profile.links.filter(l => l.isActive).map(link => (
            <a 
              key={link.id} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className={`block w-full py-3.5 px-4 rounded-xl text-center text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2 group ${btnClass}`}
            >
              <span>{link.title}</span>
              <ExternalLink size={14} className="opacity-0 group-hover:opacity-50 transition-opacity absolute right-4" />
            </a>
          ))}
          {profile.links.filter(l => l.isActive).length === 0 && (
             <div className="text-xs opacity-50 text-center py-4 border-2 border-dashed border-current rounded-lg">
                No active links
             </div>
          )}
        </div>

        {/* Social Icons (Footer) */}
        <div className="flex gap-4 mt-auto pb-6">
            {profile.socials.twitter && <Twitter size={20} className="hover:scale-110 transition-transform cursor-pointer" />}
            {profile.socials.instagram && <Instagram size={20} className="hover:scale-110 transition-transform cursor-pointer" />}
            {profile.socials.linkedin && <Linkedin size={20} className="hover:scale-110 transition-transform cursor-pointer" />}
            {profile.socials.github && <Github size={20} className="hover:scale-110 transition-transform cursor-pointer" />}
        </div>
        
        {/* Branding */}
        <div className="mt-4 mb-2">
            <a href="#" className="text-[10px] font-bold opacity-60 uppercase tracking-widest hover:opacity-100">SuperLink</a>
        </div>

      </div>
    </div>
  );
};
