import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Layout, Zap, Share2 } from 'lucide-react';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white font-sans">
      
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
                <span className="font-bold text-xl tracking-tight text-gray-900">SuperLink</span>
            </div>
            <div className="flex gap-4">
                <button onClick={() => navigate('/dashboard')} className="text-sm font-medium text-gray-600 hover:text-gray-900">Log in</button>
                <button onClick={() => navigate('/signup')} className="text-sm font-medium bg-brand-600 text-white px-4 py-2 rounded-full hover:bg-brand-700 transition-colors">Start for Free</button>
            </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
                The complete <br/> <span className="text-brand-600">creator toolkit</span> to grow.
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                Join 25M+ people using SuperLink to grow their audience and build their creator business. Set up your profile and start selling in under 10 minutes.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 max-w-lg mx-auto mb-16">
                <button 
                    onClick={() => navigate('/signup')}
                    className="w-full sm:w-auto px-12 py-4 bg-brand-600 text-white rounded-full font-bold text-lg hover:bg-brand-700 transition-all hover:scale-105 shadow-xl shadow-brand-200"
                >
                    Get Started
                </button>
                <p className="text-sm text-gray-400">No credit card required</p>
            </div>

            {/* Fake Mockup */}
            <div className="relative mx-auto w-full max-w-4xl h-[400px] bg-brand-50 rounded-t-[3rem] border-t border-x border-gray-200 overflow-hidden flex items-end justify-center">
                <div className="absolute top-10 left-0 right-0 text-center">
                   <p className="text-brand-900/40 font-bold uppercase tracking-widest text-sm">Preview</p>
                </div>
                <div className="w-[280px] h-full bg-white rounded-t-[2.5rem] shadow-2xl border-t-[12px] border-x-[12px] border-gray-800 relative -bottom-10 transform hover:-translate-y-4 transition-transform duration-500">
                     <div className="w-full h-full bg-gray-800 p-4 pt-10 flex flex-col items-center gap-3">
                        <div className="w-16 h-16 bg-gradient-to-tr from-yellow-400 to-pink-500 rounded-full mb-2"></div>
                        <div className="w-32 h-3 bg-white/20 rounded-full"></div>
                        <div className="w-full h-10 bg-white/10 rounded-lg mt-4"></div>
                        <div className="w-full h-10 bg-white/10 rounded-lg"></div>
                        <div className="w-full h-10 bg-white/10 rounded-lg"></div>
                     </div>
                </div>
            </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-3 gap-12">
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mb-6">
                        <Layout size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Customizable Themes</h3>
                    <p className="text-gray-600 leading-relaxed">Choose from dozens of professionally designed themes or create your own to match your brand perfectly.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                        <Zap size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">AI Powered</h3>
                    <p className="text-gray-600 leading-relaxed">Let our Gemini AI write your bio and suggest the best layout for your links to maximize engagement.</p>
                </div>
                <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                        <Share2 size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-3">Share Anywhere</h3>
                    <p className="text-gray-600 leading-relaxed">Add your unique SuperLink URL to all your social profiles and connect your audience to your entire online world.</p>
                </div>
            </div>
        </div>
      </section>

      <footer className="bg-white py-12 border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-6 text-center text-gray-400 text-sm">
              <p>&copy; 2024 SuperLink Bio Clone. Built with React, Tailwind & Gemini.</p>
          </div>
      </footer>
    </div>
  );
};
