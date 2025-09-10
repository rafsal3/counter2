
import { useState, useEffect, useCallback } from 'react';

export const useKeyPress = (targetKeys: string[], callback: (key: string) => void) => {
  const [keyPressed, setKeyPressed] = useState<string | null>(null);

  const downHandler = useCallback(({ key }: KeyboardEvent) => {
    if (targetKeys.includes(key) && key !== keyPressed) {
      setKeyPressed(key);
      callback(key);
    }
  }, [targetKeys, callback, keyPressed]);

  const upHandler = useCallback(({ key }: KeyboardEvent) => {
    if (targetKeys.includes(key)) {
      setKeyPressed(null);
    }
  }, [targetKeys]);

  useEffect(() => {
    window.addEventListener('keydown', downHandler);
    window.addEventListener('keyup', upHandler);

    return () => {
      window.removeEventListener('keydown', downHandler);
      window.removeEventListener('keyup', upHandler);
    };
  }, [downHandler, upHandler]);

  return keyPressed;
};
