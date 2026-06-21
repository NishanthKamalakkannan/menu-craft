import { Leaf, Flame, WheatOff, MilkOff, TreePine } from 'lucide-react';
import type { DietaryTag } from '../data/menu';

const dietaryConfig: Record<DietaryTag, { icon: typeof Leaf; label: string; color: string; bg: string }> = {
  vegetarian: {
    icon: Leaf,
    label: 'Vegetarian',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  vegan: {
    icon: Leaf,
    label: 'Vegan',
    color: 'text-green-600',
    bg: 'bg-green-50',
  },
  'gluten-free': {
    icon: WheatOff,
    label: 'Gluten-Free',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  spicy: {
    icon: Flame,
    label: 'Spicy',
    color: 'text-red-600',
    bg: 'bg-red-50',
  },
  'dairy-free': {
    icon: MilkOff,
    label: 'Dairy-Free',
    color: 'text-sky-600',
    bg: 'bg-sky-50',
  },
  'nut-free': {
    icon: TreePine,
    label: 'Nut-Free',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
};

interface DietaryBadgeProps {
  tag: DietaryTag;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

export function DietaryBadge({ tag, showLabel = false, size = 'sm' }: DietaryBadgeProps) {
  const config = dietaryConfig[tag];
  const Icon = config.icon;
  const iconSize = size === 'sm' ? 12 : 14;

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full ${config.bg} ${config.color} ${
        showLabel ? 'px-2 py-1 text-xs font-medium' : 'p-1'
      }`}
      title={config.label}
    >
      <Icon size={iconSize} />
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

export function DietaryBadgeGroup({
  tags,
  showLabels = false,
  size = 'sm',
}: {
  tags: DietaryTag[];
  showLabels?: boolean;
  size?: 'sm' | 'md';
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag) => (
        <DietaryBadge key={tag} tag={tag} showLabel={showLabels} size={size} />
      ))}
    </div>
  );
}
