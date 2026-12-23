import React, { useEffect, useState } from 'react';
import {
  API_BASE,
  type AppRoute,
  type MotorIntent,
  type PublicRoute,
  type RoutePath,
} from './data/neurokeyData';
import { PublicHeader } from './components/public/PublicHeader';
import { PublicFooter } from './components/public/PublicFooter';
import { HomePage } from './components/public/HomePage';
import { ResearchPages } from './components/public/ResearchPages';
import { AppShell } from './components/app/AppShell';
import { AppOverview } from './components/app/AppOverview';
import { SignalLabView } from './components/app/SignalLabView';
import { ModelWorkspaceView } from './components/app/ModelWorkspaceView';
import { InteractionWorkspaceView } from './components/app/InteractionWorkspaceView';
import { CalibrationLabView } from './components/app/CalibrationLabView';
import { ResearchLibraryView } from './components/app/ResearchLibraryView';
import { PrivacyConsentView } from './components/app/PrivacyConsentView';

const PUBLIC_ROUTES: PublicRoute[] = [
  '/',
  '/about',
  '/neurokey',
  '/technology',
  '/research',
  '/brain-computer-interface',
  '/neural-signals',
  '/thought-to-text',
  '/assistive-technology',
  '/accessibility',
  '/privacy',
  '/roadmap',
  '/contact',
];

const APP_ROUTES: AppRoute[] = [
  '/app',
  '/app/signal-lab',
  '/app/models',
  '/app/workspace',
  '/app/calibration',
  '/app/library',
  '/app/privacy',
];

function resolveRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (PUBLIC_ROUTES.includes(clean as PublicRoute)) return clean as PublicRoute;
  if (APP_ROUTES.includes(clean as AppRoute)) return clean as AppRoute;
  if (clean.startsWith('/app')) return '/app';
  return '/';
}

export function App() {
  const [route, setRoute] = useState<RoutePath>(() => resolveRoute(window.location.pathname));
  const [isStreaming, setIsStreaming] = useState(true);
  const [currentIntent, setCurrentIntent] = useState<MotorIntent>('LEFT_HAND');
  const [backendOnline, setBackendOnline] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const onPop = () => setRoute(resolveRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Probe FastAPI backend health once on load
  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then((r) => setBackendOnline(r.ok))
      .catch(() => setBackendOnline(false));
  }, []);

  const navigate = (path: RoutePath) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const isAppRoute = route.startsWith('/app');

  return (
    <div className={reducedMotion ? 'reduced-motion' : ''}>
      {isAppRoute ? (
        <AppShell
          currentRoute={route as AppRoute}
          onNavigate={navigate}
          isStreaming={isStreaming}
          onToggleStreaming={() => setIsStreaming((s) => !s)}
          backendOnline={backendOnline}
          reducedMotion={reducedMotion}
          onToggleReducedMotion={() => setReducedMotion((m) => !m)}
        >
          {route === '/app' && (
            <AppOverview
              onNavigate={navigate}
              reducedMotion={reducedMotion}
              isStreaming={isStreaming}
              backendOnline={backendOnline}
            />
          )}
          {route === '/app/signal-lab' && (
            <SignalLabView
              isStreaming={isStreaming}
              currentIntent={currentIntent}
              onSelectIntent={setCurrentIntent}
              backendOnline={backendOnline}
            />
          )}
          {route === '/app/models' && <ModelWorkspaceView />}
          {route === '/app/workspace' && (
            <InteractionWorkspaceView
              currentIntent={currentIntent}
              backendOnline={backendOnline}
            />
          )}
          {route === '/app/calibration' && <CalibrationLabView backendOnline={backendOnline} />}
          {route === '/app/library' && <ResearchLibraryView />}
          {route === '/app/privacy' && <PrivacyConsentView backendOnline={backendOnline} />}
        </AppShell>
      ) : (
        <div className="min-h-screen flex flex-col bg-[#F7F8F7] text-[#101B2D]">
          <PublicHeader
            currentPath={route}
            onNavigate={navigate}
            reducedMotion={reducedMotion}
            onToggleReducedMotion={() => setReducedMotion((m) => !m)}
            isStreaming={isStreaming}
          />
          <main className="flex-1">
            {route === '/' ? (
              <HomePage onNavigate={navigate} reducedMotion={reducedMotion} />
            ) : (
              <ResearchPages
                route={route as Exclude<PublicRoute, '/'>}
                onNavigate={navigate}
                reducedMotion={reducedMotion}
              />
            )}
          </main>
          <PublicFooter onNavigate={navigate} />
        </div>
      )}
    </div>
  );
}

export default App;
