import React, { useState } from 'react';
import {
  LayoutDashboard,
  Activity,
  BrainCircuit,
  MessageSquareText,
  SlidersHorizontal,
  BookOpen,
  ShieldCheck,
  ArrowLeft,
  Menu,
  X,
  Play,
  Pause,
  Eye,
} from 'lucide-react';
import type { AppRoute, RoutePath } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface AppShellProps {
  currentRoute: AppRoute;
  onNavigate: (path: RoutePath) => void;
  isStreaming: boolean;
  onToggleStreaming: () => void;
  backendOnline: boolean;
  reducedMotion: boolean;
  onToggleReducedMotion: () => void;
  children: React.ReactNode;
}

const APP_NAV: { route: AppRoute; label: string; icon: React.ReactNode; tone?: 'dark' | 'light' }[] = [
  { route: '/app', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
  { route: '/app/signal-lab', label: 'Signal Laboratory', icon: <Activity className="w-4 h-4" />, tone: 'dark' },
  { route: '/app/models', label: 'Model Workspace', icon: <BrainCircuit className="w-4 h-4" /> },
  { route: '/app/workspace', label: 'Interaction & T2T', icon: <MessageSquareText className="w-4 h-4" /> },
  { route: '/app/calibration', label: 'Calibration', icon: <SlidersHorizontal className="w-4 h-4" /> },
  { route: '/app/library', label: 'Research Library', icon: <BookOpen className="w-4 h-4" /> },
  { route: '/app/privacy', label: 'Privacy & Consent', icon: <ShieldCheck className="w-4 h-4" /> },
];

export const AppShell: React.FC<AppShellProps> = ({
  currentRoute,
  onNavigate,
  isStreaming,
  onToggleStreaming,
  backendOnline,
  reducedMotion,
  onToggleReducedMotion,
  children,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const isDarkView = currentRoute === '/app/signal-lab';

  return (
    <div
      className={`min-h-screen flex ${
        isDarkView ? 'bg-[#0B1320] text-[#F7F8F7]' : 'bg-[#F7F8F7] text-[#101B2D]'
      }`}
    >
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 flex-col border-r border-[#D8E0E5]/15 bg-[#101B2D] text-[#D8E0E5]">
        <div className="flex h-16 items-center gap-3 px-5 border-b border-[#D8E0E5]/12">
          <div className="flex h-8 w-8 items-center justify-center rounded-md border border-[#3C9B91]/50 bg-[#0B1320]">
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
            <div className="font-mono-tech text-[9px] uppercase tracking-[0.2em] text-[#3C9B91]">
              ASTROPIC
            </div>
            <div className="font-display text-sm font-semibold text-[#F7F8F7]">NeuroKey Lab</div>
          </div>
        </div>

        <nav aria-label="Application sections" className="flex-1 p-3 space-y-1">
          {APP_NAV.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`w-full flex items-center gap-2.5 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-[#3C9B91]/20 text-[#96DED6] border border-[#3C9B91]/40'
                    : 'text-[#D8E0E5]/80 hover:bg-white/6 hover:text-[#F7F8F7] border border-transparent'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#D8E0E5]/12 space-y-3">
          <div className="rounded-lg border border-[#D8E0E5]/15 bg-[#0B1320] p-3 space-y-1.5">
            <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[#69B9C8]">
              Input Provenance
            </div>
            <StatusBadge kind="SIMULATED" label="MOCK ADAPTER" dark />
            <p className="text-[11px] text-[#D8E0E5]/70 leading-snug">
              Backend: {backendOnline ? 'ONLINE (port 8000)' : 'CLIENT SIM FALLBACK'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="w-full flex items-center justify-center gap-1.5 rounded-md border border-[#D8E0E5]/20 px-3 py-2 text-xs text-[#D8E0E5] hover:border-[#69B9C8] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Public Website
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Persistent Recording & Telemetry Bar */}
        <header
          className={`sticky top-0 z-40 h-16 flex items-center justify-between gap-3 px-4 sm:px-6 border-b ${
            isDarkView
              ? 'nk-nav-dark border-[#D8E0E5]/15 text-[#F7F8F7]'
              : 'nk-nav-light border-[#D8E0E5] text-[#101B2D]'
          }`}
        >
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen((s) => !s)}
              className="lg:hidden rounded-md border border-current/20 p-1.5"
              aria-label="Toggle application navigation"
            >
              {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] opacity-75">
                {APP_NAV.find((n) => n.route === currentRoute)?.label ?? 'Overview'}
              </span>
              <StatusBadge kind="SIMULATED" dark={isDarkView} />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleReducedMotion}
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[11px] font-mono-tech transition-colors ${
                reducedMotion
                  ? 'border-[#3C9B91] bg-[#3C9B91]/18 text-[#3C9B91]'
                  : isDarkView
                    ? 'border-[#D8E0E5]/20 text-[#D8E0E5] hover:border-[#69B9C8]'
                    : 'border-[#D8E0E5] text-[#303A46] hover:border-[#101B2D]'
              }`}
              aria-pressed={reducedMotion}
            >
              <Eye className="w-3.5 h-3.5" />
              {reducedMotion ? 'Motion Off' : 'Motion On'}
            </button>

            <button
              type="button"
              onClick={onToggleStreaming}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-mono-tech font-medium transition-colors ${
                isStreaming
                  ? 'bg-[#3C9B91] text-white hover:bg-[#32857C]'
                  : 'bg-[#D4A45F] text-[#101B2D] hover:bg-[#c6954f]'
              }`}
            >
              {isStreaming ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isStreaming ? 'STREAMING (SIM)' : 'PAUSED'}</span>
            </button>
          </div>
        </header>

        {/* Mobile Drawer */}
        {sidebarOpen && (
          <div className="lg:hidden border-b border-[#D8E0E5]/20 bg-[#101B2D] text-[#D8E0E5] p-3 grid grid-cols-2 gap-1.5">
            {APP_NAV.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => {
                  onNavigate(item.route);
                  setSidebarOpen(false);
                }}
                className={`flex items-center gap-2 rounded-md px-3 py-2 text-xs ${
                  currentRoute === item.route
                    ? 'bg-[#3C9B91] text-white'
                    : 'hover:bg-white/10'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                onNavigate('/');
                setSidebarOpen(false);
              }}
              className="flex items-center gap-2 rounded-md border border-[#D8E0E5]/20 px-3 py-2 text-xs"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Public Site
            </button>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">{children}</main>
      </div>
    </div>
  );
};
