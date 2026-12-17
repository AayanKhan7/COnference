import {
  Atom,
  Bot,
  BrainCircuit,
  Building2,
  Cog,
  Cpu,
  Database,
  Layers,
  Leaf,
  Radio,
  ScanEye,
  ShieldCheck,
} from 'lucide-react';
import type { TrackIconKey } from '../types/conference';

interface TrackIconProps {
  name: TrackIconKey;
  className?: string;
}

export function TrackIcon({ name, className = 'w-5 h-5' }: TrackIconProps) {
  switch (name) {
    case 'brain':
      return <BrainCircuit className={className} aria-hidden="true" />;
    case 'database':
      return <Database className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'eye':
      return <ScanEye className={className} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={className} aria-hidden="true" />;
    case 'radio':
      return <Radio className={className} aria-hidden="true" />;
    case 'bot':
      return <Bot className={className} aria-hidden="true" />;
    case 'cog':
      return <Cog className={className} aria-hidden="true" />;
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'leaf':
      return <Leaf className={className} aria-hidden="true" />;
    case 'atom':
      return <Atom className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
  }
}
