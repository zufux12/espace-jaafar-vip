import React, { useState, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, MapPin, Volume2, VolumeX } from 'lucide-react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const location = useLocation();

  const navLinks = [
    { name: 'الرئيسية', path: '/' },
    { name: 'القائمة', path: '/menu' },
    { name: 'حجز طاولة', path: '/reservation' },
    { name: 'تواصل معنا', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleSound = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      // Interaction is required to play audio
      audioRef.current.play().catch(err => console.error("Audio play failed:", err));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-emerald-100">
      {/* Ambient Sound Audio Element */}
      <audio ref={audioRef} loop preload="auto">
        <source src="https://assets.mixkit.co/sfx/preview/mixkit-forest-birds-ambience-1210.mp3" type="audio/mpeg" />
      </audio>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-full flex items-center justify-center text-white">
              <MapPin size={20} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-emerald-900 serif-font leading-none">واحة تييوت</h1>
              <p className="text-xs text-emerald-600">Tiout Oasis Restaurant</p>
            </div>
          </div>

          {/* Desktop Actions (Nav + Sound) */}
          <div className="hidden md:flex items-center space-x-8 space-x-reverse">
            <nav className="flex space-x-6 space-x-reverse">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? 'text-emerald-700 bg-emerald-50'
                      : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            
            <div className="h-6 w-px bg-gray-200 mx-4"></div>

            <button
              onClick={toggleSound}
              className={`p-2 rounded-full transition-all duration-300 flex items-center gap-2 text-sm font-medium border ${
                isPlaying 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700 shadow-sm' 
                  : 'bg-white border-gray-200 text-gray-500 hover:text-emerald-600 hover:border-emerald-200'
              }`}
              title={isPlaying ? "إيقاف أصوات الطبيعة" : "تشغيل أصوات الطبيعة"}
            >
              {isPlaying ? <Volume2 size={18} /> : <VolumeX size={18} />}
              <span className="hidden lg:inline">{isPlaying ? 'أصوات الواحة' : 'أصوات الواحة'}</span>
            </button>
          </div>

          {/* Mobile Actions (Sound + Menu) */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleSound}
              className={`p-2 rounded-full transition-colors border ${
                isPlaying 
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-700' 
                  : 'bg-white border-transparent text-gray-500 hover:text-emerald-600'
              }`}
            >
              {isPlaying ? <Volume2 size={22} /> : <VolumeX size={22} />}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-emerald-600 focus:outline-none p-1"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-emerald-700 bg-emerald-50'
                    : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}