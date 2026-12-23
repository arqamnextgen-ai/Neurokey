import React from 'react';
import { FileText } from 'lucide-react';
import { RESEARCH_DOCUMENTS, VERIFIED_CAPABILITIES } from '../../data/neurokeyData';
import { StatusBadge } from '../ui/StatusBadge';

export const ResearchLibraryView: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#3C9B91]">
            Research Library &amp; Documentation
          </span>
          <StatusBadge kind="IMPLEMENTED" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-medium text-[#101B2D]">
          Datasets, Model Cards &amp; Governance Specs
        </h1>
        <p className="text-sm text-[#303A46] max-w-3xl">
          Every markdown artifact below lives inside the repository under <span className="font-mono-tech">docs/</span>.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {RESEARCH_DOCUMENTS.map((doc) => (
          <article key={doc.id} className="rounded-xl border border-[#D8E0E5] bg-white p-5 space-y-2.5">
            <div className="flex items-center gap-2 text-[#3C9B91]">
              <FileText className="w-4 h-4" />
              <span className="font-mono-tech text-[10px] uppercase tracking-wider">
                {doc.category}
              </span>
            </div>
            <h2 className="font-display text-base font-semibold text-[#101B2D]">{doc.title}</h2>
            <p className="text-xs text-[#303A46] leading-relaxed">{doc.summary}</p>
            <div className="pt-1 font-mono-tech text-[11px] text-[#3C9B91]">{doc.path}</div>
          </article>
        ))}
      </div>

      <div className="rounded-xl border border-[#D8E0E5] bg-white overflow-hidden">
        <div className="border-b border-[#D8E0E5] px-5 py-3 bg-[#F7F8F7] font-display text-sm font-semibold text-[#101B2D]">
          Capability Truthfulness Ledger
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#D8E0E5] font-mono-tech text-[10px] uppercase tracking-wider text-[#303A46]">
              <tr>
                <th className="px-5 py-3">Component</th>
                <th className="px-5 py-3">Classification</th>
                <th className="px-5 py-3">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D8E0E5]">
              {VERIFIED_CAPABILITIES.map((c) => (
                <tr key={c.area}>
                  <td className="px-5 py-2.5 font-medium text-[#101B2D]">{c.area}</td>
                  <td className="px-5 py-2.5">
                    <StatusBadge
                      kind={
                        c.status === 'IMPLEMENTED'
                          ? 'IMPLEMENTED'
                          : c.status === 'ILLUSTRATIVE'
                            ? 'ILLUSTRATIVE'
                            : c.status === 'EXPERIMENTAL'
                              ? 'EXPERIMENTAL'
                              : 'PROPOSED'
                      }
                    />
                  </td>
                  <td className="px-5 py-2.5 text-[#303A46]">{c.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
