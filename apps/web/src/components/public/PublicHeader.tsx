import React, { useState } from 'react';
import { Menu, X, Eye, ArrowUpRight, Radio } from 'lucide-react';
import type { PublicRoute, RoutePath } from '../../data/neurokeyData';

interface PublicHeaderProps {
  currentPath: RoutePath;
  onNavigate: (path: RoutePath) => void;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  isStreaming: boolean;
}

const NAV_LINKS: { label: string; path: PublicRoute }[] = [
  { label: 'NeuroKey', path: '/neurokey' },
  { label: 'Technology', path: '/technology' },
  { label: 'Research', path: '/research' },
  { label: 'Thought-to-Text', path: '/thought-to-text' },
  { label: 'Accessibility', path: '/accessibility' },
  { label: 'Privacy', path: '/privacy' },
  { label: 'Roadmap', path: '/roadmap' },
];

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  currentPath,
  onNavigate,
  reducedMotion,
  onToggleReducedMotion,
  isStreaming,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isHeroDark = currentPath === '/';

  const handleNav = (path: RoutePath) => {
    onNavigate(path);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors ${
        isHeroDark
          ? 'nk-nav-dark border-[#D8E0E5]/15 text-[#F7F8F7]'
          : 'nk-nav-light border-[#D8E0E5] text-[#101B2D]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Brand Mark */}
          <button
            type="button"
            onClick={() => handleNav('/')}
            className="flex items-center gap-3 text-left shrink-0"
            aria-label="ASTROPIC NeuroKey Home"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#3C9B91]/50 bg-[#101B2D]">
              <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M3 12 C6 6, 9 6, 12 12 C15 18, 18 18, 21 12"
                  fill="none"
                  stroke="#3C9B91"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="12" cy="12" r="2" fill="#69B9C8" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="flex items-baseline gap-1.5">
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#3C9B91]">
                  ASTROPIC
                </span>
                <span className="font-display text-base font-semibold tracking-tight">
                  NeuroKey
                </span>
              </div>
              <div
                className={`font-mono-tech text-[9px] uppercase tracking-[0.14em] ${
                  isHeroDark ? 'text-[#D8E0E5]/70' : 'text-[#303A46]/70'
                }`}
              >
                BCI Research Platform
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((item) => {
              const active = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  type="button"
                  onClick={() => handleNav(item.path)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? isHeroDark
                        ? 'bg-[#3C9B91]/20 text-[#96DED6]'
                        : 'bg-[#101B2D] text-[#F7F8F7]'
                      : isHeroDark
                        ? 'text-[#D8E0E5] hover:bg-white/10 hover:text-white'
                        : 'text-[#303A46] hover:bg-[#101B2D]/8 hover:text-[#101B2D]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden xl:inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono-tech text-[10px] uppercase tracking-wider ${
                isHeroDark
                  ? 'border-[#D4A45F]/40 bg-[#D4A45F]/15 text-[#F0D2A2]'
                  : 'border-[#D4A45F]/50 bg-[#D4A45F]/12 text-[#7A541D]'
              }`}
              title="All active neural waveforms are deterministically simulated via MockSignalAdapter"
            >
              <Radio className="h-3 w-3" aria-hidden="true" />
              {isStreaming ? 'SIM STREAM ON' : 'SIM PAUSED'}
            </span>

            <button
              type="button"
              onClick={onToggleReducedMotion}
              className={`hidden sm:inline-flex items-center gap-1 rounded-md border px-2 py-1.5 text-[11px] font-mono-tech transition-colors ${
                reducedMotion
                  ? 'border-[#3C9B91] bg-[#3C9B91]/20 text-[#3C9B91]'
                  : isHeroDark
                    ? 'border-[#D8E0E5]/20 text-[#D8E0E5] hover:border-[#69B9C8]'
                    : 'border-[#D8E0E5] text-[#303A46] hover:border-[#101B2D]'
              }`}
              aria-pressed={reducedMotion}
              title="Toggle reduced motion"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden md:inline">{reducedMotion ? 'Motion Off' : 'Motion'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNav('/app')}
              className="inline-flex items-center gap-1 rounded-md bg-[#3C9B91] px-3 py-1.5 text-xs font-medium text-[#F7F8F7] hover:bg-[#32857C] transition-colors whitespace-nowrap"
            >
              <span>Open App</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="lg:hidden rounded-md border border-current/20 p-1.5"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className={`lg:hidden border-t px-4 py-4 space-y-2 ${
            isHeroDark
              ? 'border-[#D8E0E5]/15 bg-[#101B2D] text-[#F7F8F7]'
              : 'border-[#D8E0E5] bg-[#F7F8F7] text-[#101B2D]'
          }`}
        >
          <div className="grid grid-cols-2 gap-1.5">
            {([
              { label: 'Home', path: '/' as PublicRoute },
              { label: 'About', path: '/about' as PublicRoute },
              ...NAV_LINKS,
              { label: 'BCI Overview', path: '/brain-computer-interface' as PublicRoute },
              { label: 'Neural Signals', path: '/neural-signals' as PublicRoute },
              { label: 'Assistive Tech', path: '/assistive-technology' as PublicRoute },
              { label: 'Contact', path: '/contact' as PublicRoute },
            ]).map((item) => (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNav(item.path)}
                className={`rounded-md px-3 py-2 text-left text-xs font-medium ${
                  currentPath === item.path
                    ? 'bg-[#3C9B91] text-white'
                    : 'hover:bg-current/10'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
