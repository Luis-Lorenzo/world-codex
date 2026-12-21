import React from 'react';
import {
  BookOpen,
  Users,
  Swords,
  Map,
  Sun,
  Shield,
  Skull,
  Sparkles,
  User,
  Compass,
  Globe,
} from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Users,
  Swords,
  Map,
  Sun,
  Shield,
  Skull,
  Sparkles,
  User,
  Compass,
  Globe,
};

export function CodexIcon({ name, size = 18, className = '' }) {
  const Icon = ICON_MAP[name] || Compass;
  return <Icon size={size} className={className} aria-hidden="true" />;
}
