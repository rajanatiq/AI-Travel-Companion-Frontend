import React from 'react';
import { ShieldCheck, Flame, Users, Sparkles, Utensils, Landmark, TreePine, Palette, Compass, ShoppingBag, Moon } from 'lucide-react';

export function CrowdBadge({ level }) {
  const lvl = (level || 'medium').toLowerCase();
  if (lvl === 'low') {
    return (
      <span className="badge badge-low">
        <Users size={12} />
        <span>Low Crowds</span>
      </span>
    );
  }
  if (lvl === 'high') {
    return (
      <span className="badge badge-high">
        <Flame size={12} />
        <span>Peak Crowds</span>
      </span>
    );
  }
  return (
    <span className="badge badge-medium">
      <Users size={12} />
      <span>Moderate Flow</span>
    </span>
  );
}

export function CategoryBadge({ category }) {
  const cat = (category || 'culture').toLowerCase();
  
  const getIcon = () => {
    if (cat.includes('food') || cat.includes('meal')) return <Utensils size={12} />;
    if (cat.includes('history')) return <Landmark size={12} />;
    if (cat.includes('nature')) return <TreePine size={12} />;
    if (cat.includes('art')) return <Palette size={12} />;
    if (cat.includes('adventure')) return <Compass size={12} />;
    if (cat.includes('shopping')) return <ShoppingBag size={12} />;
    if (cat.includes('nightlife')) return <Moon size={12} />;
    return <Sparkles size={12} />;
  };

  return (
    <span className="badge badge-category">
      {getIcon()}
      <span style={{ textTransform: 'capitalize' }}>{cat}</span>
    </span>
  );
}
