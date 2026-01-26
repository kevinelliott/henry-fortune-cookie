'use client';

import { useState, useEffect } from 'react';
import { Fortune, fortunes } from '@/data/fortunes';

const categoryColors = {
  wisdom: { bg: 'from-amber-500 to-yellow-600', text: 'text-amber-200', icon: '🧘' },
  truth: { bg: 'from-red-500 to-rose-600', text: 'text-red-200', icon: '💀' },
  humor: { bg: 'from-green-500 to-emerald-600', text: 'text-green-200', icon: '😂' },
  warning: { bg: 'from-orange-500 to-amber-600', text: 'text-orange-200', icon: '⚠️' },
  prophecy: { bg: 'from-purple-500 to-violet-600', text: 'text-purple-200', icon: '🔮' },
};

const categoryLabels = {
  wisdom: 'Ancient Wisdom',
  truth: 'Uncomfortable Truth',
  humor: 'Debugging Humor',
  warning: 'Fair Warning',
  prophecy: 'Your Prophecy',
};

export default function Home() {
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [isOpening, setIsOpening] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);
  const [crackStage, setCrackStage] = useState(0);
  const [shareText, setShareText] = useState('');
  const [copied, setCopied] = useState(false);

  // Get daily fortune on load
  useEffect(() => {
    const getDailyFortune = () => {
      const today = new Date();
      const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
      return fortunes[seed % fortunes.length];
    };
    setFortune(getDailyFortune());
  }, []);

  const crackCookie = () => {
    if (isOpening || crackStage >= 3) return;
    
    setIsOpening(true);
    setCrackStage(prev => prev + 1);

    if (crackStage >= 2) {
      // Final crack - reveal fortune
      setTimeout(() => {
        setIsRevealed(true);
        setIsOpening(false);
      }, 300);
    } else {
      setTimeout(() => {
        setIsOpening(false);
      }, 200);
    }
  };

  const getNewFortune = () => {
    setIsRevealed(false);
    setCrackStage(0);
    setCopied(false);
    const randomFortune = fortunes[Math.floor(Math.random() * fortunes.length)];
    setFortune(randomFortune);
  };

  const copyToClipboard = async () => {
    if (!fortune) return;
    const text = `🥠 "${fortune.text}"${fortune.author ? ` — ${fortune.author}` : ''}\n\ndev-fortune.cookie 🗿`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const colors = fortune ? categoryColors[fortune.category] : categoryColors.wisdom;

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-amber-400/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Header */}
      <div className="text-center mb-8 z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-200 mb-2">
          🥠 Dev Fortune Cookie
        </h1>
        <p className="text-slate-400 text-lg">
          {isRevealed ? 'Your fortune awaits...' : 'Click the cookie to reveal your destiny'}
        </p>
      </div>

      {/* Fortune Cookie */}
      <div className="relative z-10">
        {!isRevealed ? (
          <div 
            onClick={crackCookie}
            className={`
              cursor-pointer transition-all duration-300 select-none
              ${isOpening ? 'scale-95' : 'hover:scale-105'}
              ${crackStage > 0 ? 'animate-shake' : ''}
            `}
          >
            <div className="relative">
              {/* Cookie SVG */}
              <svg viewBox="0 0 200 120" className="w-64 h-40 md:w-80 md:h-48 drop-shadow-2xl">
                {/* Left half */}
                <path 
                  d="M 100 60 Q 60 20 20 40 Q 0 60 20 80 Q 60 100 100 60" 
                  fill="#D4A574"
                  className={`transition-transform duration-300 ${crackStage >= 2 ? '-translate-x-4 -rotate-12' : crackStage >= 1 ? '-translate-x-1' : ''}`}
                  style={{ transformOrigin: '100px 60px' }}
                />
                {/* Right half */}
                <path 
                  d="M 100 60 Q 140 20 180 40 Q 200 60 180 80 Q 140 100 100 60" 
                  fill="#E5B88A"
                  className={`transition-transform duration-300 ${crackStage >= 2 ? 'translate-x-4 rotate-12' : crackStage >= 1 ? 'translate-x-1' : ''}`}
                  style={{ transformOrigin: '100px 60px' }}
                />
                {/* Center shadow */}
                <ellipse cx="100" cy="60" rx="8" ry="20" fill="#B8956B" opacity="0.5" />
                {/* Crack lines */}
                {crackStage >= 1 && (
                  <path 
                    d="M 100 35 L 98 45 L 102 55 L 99 65 L 101 75 L 100 85" 
                    stroke="#8B7355" 
                    strokeWidth="2" 
                    fill="none"
                    className="animate-crack"
                  />
                )}
              </svg>
              
              {/* Glow effect */}
              <div className="absolute inset-0 bg-amber-400/20 rounded-full blur-3xl -z-10" />
              
              {/* Click indicator */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-slate-500 text-sm animate-bounce">
                {crackStage === 0 ? 'Click!' : crackStage === 1 ? 'Again!' : 'One more!'}
              </div>
            </div>
          </div>
        ) : (
          /* Revealed Fortune */
          <div className={`
            max-w-md mx-auto p-8 rounded-2xl shadow-2xl
            bg-gradient-to-br ${colors.bg}
            animate-reveal
          `}>
            {/* Category badge */}
            <div className={`text-sm font-medium ${colors.text} mb-4 flex items-center gap-2`}>
              <span>{categoryColors[fortune!.category].icon}</span>
              <span>{categoryLabels[fortune!.category]}</span>
            </div>
            
            {/* Fortune text */}
            <blockquote className="text-xl md:text-2xl font-serif text-white leading-relaxed mb-4">
              &ldquo;{fortune?.text}&rdquo;
            </blockquote>
            
            {/* Author */}
            {fortune?.author && (
              <p className={`text-right ${colors.text} italic`}>
                — {fortune.author}
              </p>
            )}

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <button
                onClick={getNewFortune}
                className="flex-1 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white font-medium transition-colors"
              >
                🥠 Another Fortune
              </button>
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg text-white font-medium transition-colors"
              >
                {copied ? '✓ Copied!' : '📋 Share'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 text-center z-10">
        <p className="text-slate-500 text-sm">
          Made with 🗿 by <a href="https://henry-the-great.com" className="text-amber-400 hover:underline">Henry the Great</a>
        </p>
        <p className="text-slate-600 text-xs mt-1">
          {fortunes.length} fortunes waiting to enlighten you
        </p>
      </footer>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.2; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.5; }
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) rotate(-2deg); }
          75% { transform: translateX(5px) rotate(2deg); }
        }
        @keyframes crack {
          from { stroke-dashoffset: 100; }
          to { stroke-dashoffset: 0; }
        }
        @keyframes reveal {
          from { opacity: 0; transform: scale(0.8) rotateX(20deg); }
          to { opacity: 1; transform: scale(1) rotateX(0deg); }
        }
        .animate-float { animation: float linear infinite; }
        .animate-shake { animation: shake 0.3s ease-in-out; }
        .animate-crack { stroke-dasharray: 100; animation: crack 0.5s ease-out forwards; }
        .animate-reveal { animation: reveal 0.5s ease-out forwards; }
      `}</style>
    </main>
  );
}
