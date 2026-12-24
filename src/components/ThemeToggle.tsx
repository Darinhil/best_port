import { useState, type MouseEvent } from 'react';
import { flushSync } from 'react-dom';
import { Moon, Sun } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

// Read by the inline script in index.html, which restores a saved light choice before first paint (dark is the default)
const STORAGE_KEY = 'portfolio-theme';

interface ThemeToggleProps {
  toDarkLabel: string;
  toLightLabel: string;
}

/** Sun/moon switch; the new theme spreads out as a circle from the button where supported. */
export function ThemeToggle({ toDarkLabel, toLightLabel }: ThemeToggleProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  const applyTheme = (dark: boolean) => {
    document.documentElement.classList.toggle('dark', dark);
    // Keep the mobile browser bar (theme-color in index.html) the same color as the page
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0B0B0C' : '#FAFAFA');
    try {
      window.localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked (private mode); the choice just won't persist
    }
    setIsDark(dark);
  };

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = !isDark;
    if (shouldReduceMotion || !document.startViewTransition) {
      applyTheme(next);
      return;
    }

    // Keyboard activation reports 0,0, so start from the button's center instead
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX || rect.left + rect.width / 2;
    const y = event.clientY || rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    // flushSync so the snapshot of the new theme already includes the swapped icon
    const transition = document.startViewTransition(() => flushSync(() => applyTheme(next)));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`] },
        {
          duration: 650,
          easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  const label = isDark ? toLightLabel : toDarkLabel;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-line/90 bg-subtle/80 text-ink transition-colors duration-200 hover:bg-line focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ink"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? 'moon' : 'sun'}
          initial={{ y: 14, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -14, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="inline-flex"
        >
          {isDark ? (
            <Moon className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Sun className="h-4 w-4" aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
