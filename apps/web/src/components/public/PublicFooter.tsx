import React from 'react';
import type { RoutePath } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

interface PublicFooterProps {
  onNavigate: (path: RoutePath) => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#101B2D] text-[#D8E0E5] border-t border-[#D8E0E5]/15">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 lg:col-span-2">
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#3C9B91]">
                ASTROPIC
              </span>
              <span className="font-display text-xl font-semibold text-[#F7F8F7]">
                NeuroKey
              </span>
            </div>
            <p className="font-editorial text-sm text-[#D8E0E5]/85 max-w-md">
              “Bridging Human Intent and Digital Interaction.” An exploratory brain–computer
              interface research and assistive human–computer interaction platform.
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              <StatusBadge kind="SIMULATED" label="SIMULATION ACTIVE" dark />
              <StatusBadge kind="PROPOSED" label="NOT A MEDICAL DEVICE" dark />
            </div>
          </div>

          <div>
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#69B9C8] mb-3">
              Research Site
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'About ASTROPIC', path: '/about' as RoutePath },
                { label: 'NeuroKey Overview', path: '/neurokey' as RoutePath },
                { label: 'Technology Pipeline', path: '/technology' as RoutePath },
                { label: 'Research Methodology', path: '/research' as RoutePath },
                { label: 'Brain–Computer Interface', path: '/brain-computer-interface' as RoutePath },
                { label: 'Neural Signals', path: '/neural-signals' as RoutePath },
              ].map((l) => (
                <li key={l.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(l.path)}
                    className="hover:text-[#F7F8F7] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#69B9C8] mb-3">
              Governance &amp; App
            </h3>
            <ul className="space-y-2 text-xs">
              {[
                { label: 'Thought-to-Text Research', path: '/thought-to-text' as RoutePath },
                { label: 'Assistive Technology', path: '/assistive-technology' as RoutePath },
                { label: 'Accessibility', path: '/accessibility' as RoutePath },
                { label: 'Privacy & Consent', path: '/privacy' as RoutePath },
                { label: 'Roadmap', path: '/roadmap' as RoutePath },
                { label: 'Contact', path: '/contact' as RoutePath },
                { label: 'Open Signal Laboratory', path: '/app/signal-lab' as RoutePath },
              ].map((l) => (
                <li key={l.path}>
                  <button
                    type="button"
                    onClick={() => onNavigate(l.path)}
                    className="hover:text-[#F7F8F7] transition-colors"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D8E0E5]/12 flex flex-col sm:flex-row justify-between gap-3 text-[11px] font-mono-tech text-[#D8E0E5]/65">
          <span>
            © 2026 ASTROPIC NeuroKey Research Initiative. Not clinically validated or certified as a medical device.
          </span>
          <span>
            Does not decode unrestricted thoughts or private inner speech.
          </span>
        </div>
      </div>
    </footer>
  );
};
