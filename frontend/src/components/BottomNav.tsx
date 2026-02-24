import { useRouter, useLocation } from '@tanstack/react-router';
import { Home, Map, BookOpen, Flame, AlertTriangle, Timer } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/kingdom/reproduction', icon: Map, label: 'Kingdoms' },
  { path: '/prediction', icon: BookOpen, label: 'Exam' },
  { path: '/streak', icon: Flame, label: 'Streak' },
  { path: '/mistakes', icon: AlertTriangle, label: 'Mistakes' },
  { path: '/timer', icon: Timer, label: 'Timer' },
];

export default function BottomNav() {
  const router = useRouter();
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path.startsWith('/kingdom/')) return location.pathname.startsWith('/kingdom/');
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-arena-border"
      style={{ background: 'oklch(0.13 0.018 265 / 0.97)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center justify-around px-1 py-2 max-w-lg mx-auto">
        {navItems.map(({ path, icon: Icon, label }) => {
          const active = isActive(path);
          return (
            <button
              key={path}
              onClick={() => router.navigate({ to: path })}
              className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-all duration-200 min-w-0"
              style={{
                color: active ? 'oklch(0.78 0.18 85)' : 'oklch(0.55 0.02 265)',
              }}
            >
              <Icon
                size={20}
                style={{
                  filter: active ? 'drop-shadow(0 0 6px oklch(0.78 0.18 85 / 0.8))' : 'none',
                }}
              />
              <span className="text-xs font-body font-semibold truncate" style={{ fontSize: '10px' }}>
                {label}
              </span>
              {active && (
                <div
                  className="w-1 h-1 rounded-full"
                  style={{ background: 'oklch(0.78 0.18 85)' }}
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
