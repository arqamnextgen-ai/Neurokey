import React, { useState } from 'react';
import { MotionGraphicsBackground } from './components/MotionGraphicsBackground';
import { HeaderNav, NavTab } from './components/HeaderNav';
import { HeroSection } from './components/HeroSection';
import { DashboardModule } from './components/DashboardModule';
import { LiveSignalVisualizer } from './components/LiveSignalVisualizer';
import { IntentDecoderModule } from './components/IntentDecoderModule';
import { CommunicationWorkspace } from './components/CommunicationWorkspace';
import { CalibrationModule } from './components/CalibrationModule';
import { ModelLabModule } from './components/ModelLabModule';
import { ConsentPrivacyModule } from './components/ConsentPrivacyModule';
import { IntegrationsModule } from './components/IntegrationsModule';
import { DocumentationModule } from './components/DocumentationModule';
import { AdminAuditModule } from './components/AdminAuditModule';
import { SessionHistoryModule } from './components/SessionHistoryModule';

export function App() {
  const [currentTab, setCurrentTab] = useState<NavTab>('overview');
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [currentIntent, setCurrentIntent] = useState<string>('LEFT_HAND');
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const toggleStreaming = () => {
    setIsStreaming(prev => !prev);
  };

  return (
    <div className="min-h-screen bg-[#fbfbf9] text-[#0f172a] relative selection:bg-[#8b0000] selection:text-white flex flex-col font-sans">
      
      {/* 4D/5D Kinetic Canvas & Video Motion Graphics Background */}
      <MotionGraphicsBackground reducedMotion={reducedMotion} />

      {/* Astropic Editorial Sticky Glassmorphism Header */}
      <HeaderNav
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        isStreaming={isStreaming}
        onToggleStreaming={toggleStreaming}
      />

      {/* Main Viewport Content */}
      <main className="flex-1 relative z-10">
        {currentTab === 'overview' && (
          <>
            <HeroSection onNavigate={setCurrentTab} />
            <div className="silk-border-t bg-white/40 backdrop-blur-xs">
              <DashboardModule
                onNavigate={setCurrentTab}
                isStreaming={isStreaming}
                currentIntent={currentIntent}
              />
            </div>
          </>
        )}

        {currentTab === 'dashboard' && (
          <DashboardModule
            onNavigate={setCurrentTab}
            isStreaming={isStreaming}
            currentIntent={currentIntent}
          />
        )}

        {currentTab === 'live_session' && (
          <LiveSignalVisualizer
            isStreaming={isStreaming}
            onToggleStreaming={toggleStreaming}
            currentIntent={currentIntent}
            onSelectIntent={setCurrentIntent}
          />
        )}

        {currentTab === 'calibration' && (
          <CalibrationModule />
        )}

        {currentTab === 'intent_decoder' && (
          <IntentDecoderModule
            currentIntent={currentIntent}
            isStreaming={isStreaming}
          />
        )}

        {currentTab === 'communication' && (
          <CommunicationWorkspace
            currentIntent={currentIntent}
          />
        )}

        {currentTab === 'model_lab' && (
          <ModelLabModule />
        )}

        {currentTab === 'history' && (
          <SessionHistoryModule />
        )}

        {currentTab === 'consent' && (
          <ConsentPrivacyModule />
        )}

        {currentTab === 'integrations' && (
          <IntegrationsModule />
        )}

        {currentTab === 'documentation' && (
          <DocumentationModule />
        )}

        {currentTab === 'admin' && (
          <AdminAuditModule />
        )}
      </main>

      {/* Astropic Editorial Luxury Footer */}
      <footer className="silk-border-t bg-[#fbfbf9] py-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded bg-gradient-to-tr from-[#8b0000] to-[#0284c7] p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#fbfbf9] rounded-[3px] flex items-center justify-center">
                  <span className="font-serif-headline text-[#8b0000] font-bold text-xs leading-none">NK</span>
                </div>
              </div>
              <span className="font-serif-headline text-sm font-semibold tracking-wide text-[#0f172a]">
                NEUROKEY BCI RESEARCH PLATFORM
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-[#0f172a]/70 font-mono-telemetry">
              <button onClick={() => setCurrentTab('documentation')} className="hover:text-[#8b0000] transition-colors">
                Scientific Limits
              </button>
              <button onClick={() => setCurrentTab('consent')} className="hover:text-[#8b0000] transition-colors">
                Participant Consent
              </button>
              <button onClick={() => setCurrentTab('model_lab')} className="hover:text-[#8b0000] transition-colors">
                Model Cards
              </button>
              <button onClick={() => setReducedMotion(!reducedMotion)} className="hover:text-[#0284c7] transition-colors">
                {reducedMotion ? 'Enable Motion' : 'Reduced Motion'}
              </button>
            </div>

            <span className="text-[11px] text-[#0f172a]/50 font-mono-telemetry">
              &copy; 2026 Astropic Research Labs. All rights reserved.
            </span>
          </div>

          <div className="mt-8 pt-6 silk-border-t text-center text-[10px] text-[#0f172a]/50 max-w-3xl mx-auto leading-normal font-sans">
            NeuroKey is designed strictly for investigative electrophysiological interaction research and assistive communication protocols. EEG signals reflect synchronous cortical surface potentials and do not provide an unrestricted transcript of thoughts. Real hardware connections remain an extension point; this deployment runs deterministic high-fidelity simulation.
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
