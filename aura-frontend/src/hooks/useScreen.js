import { useState, useCallback } from 'react';

export function useScreen(initial = 'splash') {
  const [screen, setScreen] = useState(initial);
  const goTo = useCallback((id) => setScreen(id), []);
  return { screen, goTo };
}