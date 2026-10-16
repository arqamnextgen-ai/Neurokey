import React, { useState } from 'react';
import { 
  Activity, 
  Menu, 
  X, 
  Terminal, 
  Layers, 
  Sliders, 
  ShieldCheck, 
  BookOpen, 
  MessageSquare, 
  FlaskConical, 
  History, 
  Compass,
  Lock,
  ChevronRight,
  Sparkles
} from 'lucide-react';

export type NavTab = 
  | 'overview' 
  | 'dashboard' 
  | 'live_session' 
  | 'calibration' 
  | 'intent_decoder' 
  | 'communication' 
  | 'model_lab' 
  | 'history' 
  | 'consent' 
  | 'integrations' 
  | 'settings' 
  | 'documentation' 
  | 'admin';

interface HeaderNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isStreaming: boolean;
  onToggleStreaming: () => void;
}

export const HeaderNav: React.FC<HeaderNavProps> = ({
  currentTab,
  onSelectTab,
  isStreaming,
  onToggleStreaming
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: NavTab; label: string; icon: React.ReactNode; isDev?: boolean }[] = [
    { id: 'overview', label: 'Platform', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'dashboard', label: 'Telemetry', icon: <Activity className="w-3.5 h-3.5" /> },
    { id: 'live_session', label: 'Live Signal', icon: <Layers className="w-3.5 h-3.5" /> },
    { id: 'calibration', label: 'Calibration', icon: <Sliders className="w-3.5 h-3.5" /> },
    { id: 'intent_decoder', label: 'Decoder', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { id: 'communication', label: 'Workspace', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    { id: 'model_lab', label: 'Model Lab', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'history', label: 'History', icon: <History className="w-3.5 h-3.5" /> },
    { id: 'consent', label: 'Privacy', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
    { id: 'integrations', label: 'Agent Bridge', icon: <Terminal className="w-3.5 h-3.5" />, isDev: true },
    { id: 'documentation', label: 'Docs', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'admin', label: 'Admin', icon: <Lock className="w-3.5 h-3.5" /> }
  ];

  return (
    <header className="sticky top-0 z-50 w-full glass-nav-header silk-border-b transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo Area & Baseline Alignment */}
          <div className="flex items-center gap-3 cursor-pointer select-none" onClick={() => onSelectTab('overview')}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#8b0000] via-[#0f172a] to-[#0284c7] p-[1.5px] shadow-sm flex items-center justify-center">
              <div className="w-full h-full bg-[#fbfbf9] rounded-[7px] flex items-center justify-center">
                <span className="font-serif-headline text-[#8b0000] font-bold text-lg leading-none">NK</span>
              </div>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif-headline text-lg tracking-wider font-semibold text-[#0f172a]">NEUROKEY</span>
                <span className="text-[10px] tracking-widest uppercase font-mono-telemetry bg-[#0284c7]/10 text-[#0284c7] px-1.5 py-0.5 rounded font-medium">v1.0</span>
              </div>
              <span className="text-[10px] tracking-wide text-[#0f172a]/60 uppercase font-sans">Research BCI Gateway</span>
            </div>
          </div>

          {/* Desktop Navigation Links along uniform baseline */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => {
              const active = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelectTab(item.id)}
                  className={`action-btn-standard px-3 gap-1.5 transition-colors ${
                    active
                      ? 'text-[#8b0000] font-semibold bg-[#8b0000]/5 silk-border'
                      : 'text-[#0f172a]/75 hover:text-[#0f172a] hover:bg-[#0f172a]/5'
                  }`}
                >
                  <span className={active ? 'text-[#8b0000]' : item.isDev ? 'text-[#0284c7]' : 'text-[#0f172a]/50'}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Desktop Standardized 36px Action Buttons */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Secondary Developer Action */}
            <button
              onClick={() => onSelectTab('integrations')}
              className="action-btn-standard px-3.5 silk-border bg-white/70 hover:bg-white text-[#0f172a] gap-1.5 shadow-2xs hover:shadow-xs"
            >
              <Terminal className="w-3.5 h-3.5 text-[#0284c7]" />
              <span className="font-mono-telemetry text-xs">API Specs</span>
            </button>

            {/* Primary Action Button */}
            <button
              onClick={() => {
                if (currentTab === 'overview') {
                  onSelectTab('live_session');
                } else {
                  onToggleStreaming();
                }
              }}
              className={`action-btn-standard px-4 gap-1.5 font-medium transition-all shadow-xs ${
                isStreaming
                  ? 'bg-[#8b0000] text-white hover:bg-[#720000]'
                  : 'bg-[#0f172a] text-[#fbfbf9] hover:bg-[#1e293b]'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${isStreaming ? 'bg-emerald-400 animate-ping' : 'bg-amber-400'}`} />
              <span>{isStreaming ? 'Stream Active' : 'Get Access'}</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => onSelectTab('live_session')}
              className="action-btn-standard px-2.5 text-xs bg-[#0f172a] text-white"
            >
              Live
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="action-btn-standard w-9 p-0 silk-border bg-white text-[#0f172a] hover:bg-[#0f172a]/5"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Accessible Full-Width Slide-Down Drawer Menu for Mobile */}
      {mobileMenuOpen && (
        <div className="xl:hidden silk-border-t bg-[#fbfbf9]/98 backdrop-blur-xl px-4 py-4 shadow-lg transition-all">
          <div className="grid grid-cols-2 gap-2 mb-4">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onSelectTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-2 p-2.5 rounded-md text-xs font-medium text-left transition-colors ${
                  currentTab === item.id
                    ? 'bg-[#8b0000]/10 text-[#8b0000] font-semibold'
                    : 'text-[#0f172a]/80 hover:bg-[#0f172a]/5'
                }`}
              >
                <span className={item.isDev ? 'text-[#0284c7]' : 'text-[#8b0000]'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2 pt-3 silk-border-t">
            <button
              onClick={() => {
                onSelectTab('integrations');
                setMobileMenuOpen(false);
              }}
              className="action-btn-standard w-full silk-border bg-white text-[#0f172a] gap-2"
            >
              <Terminal className="w-4 h-4 text-[#0284c7]" />
              <span>Read API Documentation</span>
            </button>
            <button
              onClick={() => {
                onSelectTab('live_session');
                setMobileMenuOpen(false);
              }}
              className="action-btn-standard w-full bg-[#8b0000] text-white gap-2 font-medium"
            >
              <span>Launch Live Telemetry</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
