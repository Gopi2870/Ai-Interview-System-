import { useEffect } from 'react';

export function useKeyboardShortcut(key: string, callback: () => void, enabled: boolean = true) {
  useEffect(() => {
    if (!enabled) return;
    const handler = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === key.toLowerCase() && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        callback();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [key, callback, enabled]);
}
