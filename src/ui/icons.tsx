// Свои иконки «от руки»: толстый контур и пара цветных пятен.
import type { JSX } from 'react';

const R = '#c2382f', G = '#1f7a52', Y = '#e8b23f', B = '#4b82b8', W = '#fff';

const ICONS: Record<string, JSX.Element> = {
  tree: <><path d="M12 2 5 11h3l-5 7h18l-5-7h3z" fill={G} /><path d="M12 18v4" /><circle cx="10" cy="13" r="1.3" fill={R} /><circle cx="14" cy="9" r="1.3" fill={Y} /></>,
  garland: <><path d="M2 6c5 8 15 8 20 0" fill="none" /><circle cx="6" cy="12" r="2.5" fill={R} /><circle cx="12" cy="15" r="2.5" fill={Y} /><circle cx="18" cy="12" r="2.5" fill={B} /></>,
  salad: <><path d="M3 20 15 8c3-3 6-4 6-4s0 7-5 9l-8 2z" fill={W} /><path d="m3 20 5-5" strokeWidth="4" /></>,
  stir: <><path d="M3 11h18c0 6-4 9-9 9s-9-3-9-9z" fill={B} /><path d="M9 11c0-3 2-4 4-3M13 9l6-6" fill="none" /></>,
  cook: <><ellipse cx="10" cy="11" rx="8" ry="6" fill={Y} transform="rotate(35 10 11)" /><path d="m15 15 5 5M18 21l3-3" /></>,
  litter: <><path d="M3 10h18l-2 10H5z" fill={B} /><path d="M7 10c1-5 4-5 5 0 1-3 4-3 5 0" fill={Y} /></>,
  clutter: <><path d="M9 2h7v10l-5 8c-3 3-8-1-5-5l3-4z" fill={R} /><path d="M9 6h7" /></>,
  trash: <><path d="M5 7h14l-1.5 14h-11z" fill="#9aa0a6" /><path d="M3 7h18M9 7V3h6v4M10 11v6M14 11v6" fill="none" /></>,
  dust: <><rect x="3" y="12" width="18" height="8" rx="3" fill={Y} /><path d="M6 8V5M12 9V3M18 8V5" /></>,
  table: <><path d="M9 3h6l-1 6v2l3 4v7H7v-7l3-4V9z" fill={G} /><rect x="8" y="15" width="8" height="4" fill={W} /></>,
  dishes: <><circle cx="12" cy="12" r="9" fill={W} /><circle cx="12" cy="12" r="4.5" fill="none" /></>,
  eat: <><circle cx="12" cy="14" r="8" fill="#f08a24" /><path d="M12 6c0-3 3-4 5-3-1 3-3 4-5 3z" fill={G} /></>,
  toilet: <><path d="M5 3h5v9h10c0 5-4 7-7 7l1 3H7l1-4c-3-2-3-4-3-7z" fill={W} /></>,
  tiktok: <><rect x="7" y="2" width="10" height="20" rx="2" fill={B} /><path d="m10.5 9 5 3-5 3z" fill={W} /></>,
  phone: <><path d="M6 17V11a6 6 0 0 1 12 0v6l2 2H4z" fill={Y} /><path d="M10 21h4" /></>,
  mirrorwipe: <><ellipse cx="12" cy="11" rx="7" ry="9" fill="#bfe0ee" /><path d="M9 8c1-2 2-3 4-3M12 20v2M8 22h8" fill="none" /></>,
  lights: <><path d="M9 10h6v11H9z" fill={W} /><path d="M12 2c3 3 3 6 0 6s-3-3 0-6z" fill={Y} /></>,
  music: <><path d="M9 18V5l11-2v13" fill="none" /><circle cx="6.5" cy="18" r="3" fill={R} /><circle cx="17.5" cy="16" r="3" fill={R} /></>,
  floor: <><path d="M4 16c0-5 6-3 8-8 2 5 9 3 9 8 0 6-17 6-17 0z" fill={B} /></>,
  neighborSorry: <><path d="M7 8h10l3 9c0 6-16 6-16 0z" fill="#555a66" /><path d="m9 8-2-5 5 3 5-3-2 5" fill="#555a66" /></>,
  catHug: <><path d="M4 3l5 4h6l5-4v10c0 11-16 11-16 0z" fill="#e08a3a" /><path d="M9 12v1M15 12v1M10 17l2 1 2-1" fill="none" /></>,
};

export const Icon = ({ id }: { id: string }) => (
  <svg className="icon" viewBox="0 0 24 24" stroke="#2b211c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">{ICONS[id]}</svg>
);
