import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  FlaskConical,
  Layers,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';

export type BadgeKind =
  | 'SIMULATED'
  | 'IMPLEMENTED'
  | 'EXPERIMENTAL'
  | 'ILLUSTRATIVE'
  | 'PROPOSED'
  | 'GOOD'
  | 'FAIR'
  | 'POOR'
  | 'ABSTAIN'
  | 'APPROVAL';

interface StatusBadgeProps {
  kind: BadgeKind;
  label?: string;
  dark?: boolean;
  className?: string;
}

/**
 * Accessible status indicator.
 * ALWAYS pairs colour with an icon AND explicit text label (never colour alone).
 */
export const StatusBadge: React.FC<StatusBadgeProps> = ({
  kind,
  label,
  dark = false,
  className = '',
}) => {
  const configs: Record<
    BadgeKind,
    { text: string; lightCls: string; darkCls: string; icon: React.ReactNode }
  > = {
    SIMULATED: {
      text: 'SIMULATED SIGNAL',
      lightCls: 'bg-[#D4A45F]/15 text-[#7A541D] border-[#D4A45F]/45',
      darkCls: 'bg-[#D4A45F]/18 text-[#F0D2A2] border-[#D4A45F]/45',
      icon: <FlaskConical className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    IMPLEMENTED: {
      text: 'IMPLEMENTED',
      lightCls: 'bg-[#3C9B91]/12 text-[#1E5F58] border-[#3C9B91]/40',
      darkCls: 'bg-[#3C9B91]/20 text-[#96DED6] border-[#3C9B91]/45',
      icon: <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    GOOD: {
      text: 'QUALITY: GOOD',
      lightCls: 'bg-[#8AA397]/18 text-[#364F44] border-[#8AA397]/50',
      darkCls: 'bg-[#8AA397]/22 text-[#C8DDD2] border-[#8AA397]/50',
      icon: <CheckCircle2 className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    FAIR: {
      text: 'QUALITY: FAIR',
      lightCls: 'bg-[#D4A45F]/18 text-[#7A541D] border-[#D4A45F]/50',
      darkCls: 'bg-[#D4A45F]/20 text-[#F0D2A2] border-[#D4A45F]/50',
      icon: <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    POOR: {
      text: 'QUALITY: POOR',
      lightCls: 'bg-[#C96C72]/15 text-[#7F2D33] border-[#C96C72]/45',
      darkCls: 'bg-[#C96C72]/22 text-[#F1B6BA] border-[#C96C72]/50',
      icon: <XCircle className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    ABSTAIN: {
      text: 'ABSTAIN / UNCERTAIN',
      lightCls: 'bg-[#D4A45F]/20 text-[#7A541D] border-[#D4A45F]/55',
      darkCls: 'bg-[#D4A45F]/22 text-[#F2D6A7] border-[#D4A45F]/55',
      icon: <AlertTriangle className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    APPROVAL: {
      text: 'HUMAN APPROVAL REQUIRED',
      lightCls: 'bg-[#C96C72]/15 text-[#7F2D33] border-[#C96C72]/45',
      darkCls: 'bg-[#C96C72]/22 text-[#F3BCC0] border-[#C96C72]/50',
      icon: <ShieldAlert className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    EXPERIMENTAL: {
      text: 'EXPERIMENTAL',
      lightCls: 'bg-[#8277B5]/14 text-[#4A4175] border-[#8277B5]/40',
      darkCls: 'bg-[#8277B5]/24 text-[#D2CBF0] border-[#8277B5]/45',
      icon: <Sparkles className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    ILLUSTRATIVE: {
      text: 'ILLUSTRATIVE REF',
      lightCls: 'bg-[#8277B5]/12 text-[#4A4175] border-[#8277B5]/35',
      darkCls: 'bg-[#8277B5]/22 text-[#CEC7EB] border-[#8277B5]/40',
      icon: <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
    PROPOSED: {
      text: 'PROPOSED',
      lightCls: 'bg-[#303A46]/10 text-[#303A46] border-[#303A46]/30',
      darkCls: 'bg-[#D8E0E5]/12 text-[#D8E0E5] border-[#D8E0E5]/28',
      icon: <Layers className="w-3 h-3 shrink-0" aria-hidden="true" />,
    },
  };

  const cfg = configs[kind];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-mono-tech font-medium uppercase tracking-[0.08em] whitespace-nowrap ${
        dark ? cfg.darkCls : cfg.lightCls
      } ${className}`}
    >
      {cfg.icon}
      <span>{label ?? cfg.text}</span>
    </span>
  );
};
