import { useState, useEffect } from 'react';

export function useTypewriter(text: string, speed: number = 80, trigger: boolean) {
  const [displayed, setDisplayed] = useState("");
  const [complete, setComplete] = useState(false);

  useEffect(() => {
    if (!trigger) {
      setDisplayed("");
      setComplete(false);
      return;
    }
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayed(text.slice(0, i + 1));
        i++;
      } else {
        setComplete(true);
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [trigger, text, speed]);

  return { displayed, complete };
}
