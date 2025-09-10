
import { useEffect, useRef, useCallback } from 'react';

type VolumeKeyDirection = 'up' | 'down';
type VolumeKeyCallback = (direction: VolumeKeyDirection) => void;

export const useVolumeKeys = (callback: VolumeKeyCallback) => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const lastLatencyRef = useRef<number>(0);
  const callbackRef = useRef(callback);

  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  const checkVolume = useCallback(() => {
    if (audioContextRef.current) {
      const currentLatency = audioContextRef.current.outputLatency;
      if (lastLatencyRef.current !== 0 && lastLatencyRef.current !== currentLatency) {
        if (currentLatency > lastLatencyRef.current) {
          callbackRef.current('up');
        } else {
          callbackRef.current('down');
        }
      }
      lastLatencyRef.current = currentLatency;
    }
  }, []);

  useEffect(() => {
    let intervalId: number;

    const setupAudioContext = () => {
        try {
            if (!audioContextRef.current) {
                audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
                lastLatencyRef.current = audioContextRef.current.outputLatency;
            }
             // We need to "unmute" the context on user interaction.
            if (audioContextRef.current.state === 'suspended') {
                audioContextRef.current.resume();
            }
            intervalId = window.setInterval(checkVolume, 200);
        } catch (e) {
            console.warn("Could not create AudioContext for volume key detection.", e);
        }
    };
    
    // AudioContext must be created after a user gesture.
    document.addEventListener('click', setupAudioContext, { once: true });
    document.addEventListener('keydown', setupAudioContext, { once: true });

    return () => {
      clearInterval(intervalId);
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
      document.removeEventListener('click', setupAudioContext);
      document.removeEventListener('keydown', setupAudioContext);
    };
  }, [checkVolume]);
};
