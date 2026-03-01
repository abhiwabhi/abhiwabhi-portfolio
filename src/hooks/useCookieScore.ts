import { useEffect, useState } from "react";

const STORAGE_KEY = "abhi_cookie_score";

export function useCookieScore() {
  const [score, setScore] = useState<number>(0);

  // Load score on first render
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setScore(parseInt(stored, 10));
    }
  }, []);

  // Add cookie points
  const addCookie = (points: number = 1) => {
    setScore(prev => {
      const next = prev + points;
      localStorage.setItem(STORAGE_KEY, next.toString());
      return next;
    });
  };

  return { score, addCookie };
}