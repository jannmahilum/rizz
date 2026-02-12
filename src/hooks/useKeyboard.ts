import { useEffect, useRef, useCallback, useState } from 'react';

interface KeyState {
  left: boolean;
  right: boolean;
  jump: boolean;
  pause: boolean;
}

export const useKeyboard = () => {
  const keysRef = useRef<KeyState>({
    left: false,
    right: false,
    jump: false,
    pause: false,
  });

  const [pauseToggle, setPauseToggle] = useState(false);

  const getKeys = useCallback(() => ({ ...keysRef.current, pause: pauseToggle }), [pauseToggle]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const code = e.code;
      
      if (code === 'ArrowLeft' || code === 'KeyA') {
        keysRef.current.left = true;
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        keysRef.current.right = true;
      }
      if (code === 'ArrowUp' || code === 'Space' || code === 'KeyW') {
        e.preventDefault();
        e.stopPropagation();
        keysRef.current.jump = true;
        console.log('Jump key pressed!');
      }
      if (code === 'Escape' || code === 'KeyP') {
        setPauseToggle(prev => !prev);
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const code = e.code;
      
      if (code === 'ArrowLeft' || code === 'KeyA') {
        keysRef.current.left = false;
      }
      if (code === 'ArrowRight' || code === 'KeyD') {
        keysRef.current.right = false;
      }
      if (code === 'ArrowUp' || code === 'Space' || code === 'KeyW') {
        keysRef.current.jump = false;
      }
    };

    document.addEventListener('keydown', handleKeyDown, { capture: true });
    document.addEventListener('keyup', handleKeyUp, { capture: true });

    return () => {
      document.removeEventListener('keydown', handleKeyDown, { capture: true });
      document.removeEventListener('keyup', handleKeyUp, { capture: true });
    };
  }, []);

  return { keysRef, getKeys, pauseToggle };
};
