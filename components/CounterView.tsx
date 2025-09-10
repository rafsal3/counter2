import React, { useCallback } from 'react';
import type { Counter, AppSettings } from '../types';
import { useKeyPress } from '../hooks/useKeyPress';
import { useVolumeKeys } from '../hooks/useVolumeKeys';
import { SOUNDS } from '../constants';
import CounterDisplay from './CounterDisplay';
import MinusIcon from './icons/MinusIcon';
import PlusIcon from './icons/PlusIcon';
import SettingsIcon from './icons/SettingsIcon';
import TrashIcon from './icons/TrashIcon';

interface CounterViewProps {
  counter: Counter;
  onUpdate: (id: string, updates: Partial<Counter>) => void;
  onDelete: (id: string) => void;
  onEditSettings: (id: string) => void;
  settings: AppSettings;
  isActive: boolean;
}

const CounterView: React.FC<CounterViewProps> = ({ counter, onUpdate, onDelete, onEditSettings, settings, isActive }) => {

  const playSoundAndVibrate = () => {
    if (settings.sound !== 'none') {
      const sound = SOUNDS[settings.sound];
      sound.currentTime = 0;
      sound.play().catch(e => console.error("Error playing sound:", e));
    }
    if (settings.vibration && 'vibrate' in navigator) {
      navigator.vibrate(50);
    }
  };

  const changeValue = useCallback((delta: number) => {
    const newValue = counter.value + delta;
    if (newValue >= 0 && newValue <= counter.maxValue) {
      onUpdate(counter.id, { value: newValue });
      playSoundAndVibrate();
    }
  }, [counter, onUpdate, settings]);

  const handleIncrement = useCallback(() => changeValue(counter.step), [changeValue, counter.step]);
  const handleDecrement = useCallback(() => changeValue(-counter.step), [changeValue, counter.step]);

  if (isActive) {
    useKeyPress(['ArrowUp', '+', '='], handleIncrement);
    useKeyPress(['ArrowDown', '-'], handleDecrement);
    useVolumeKeys(direction => {
      if (direction === 'up') handleIncrement();
      else handleDecrement();
    });
  }
  
  return (
    <div className="flex flex-col items-center justify-between text-center w-full h-full">
      <div className="flex items-center space-x-4">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{counter.name}</h1>
          <button onClick={() => onEditSettings(counter.id)} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Counter settings">
            <SettingsIcon className="w-6 h-6"/>
          </button>
          <button onClick={() => onDelete(counter.id)} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Delete counter">
            <TrashIcon className="w-6 h-6 text-red-500"/>
          </button>
      </div>

      <div className="flex-1 flex items-center justify-center my-4">
        <CounterDisplay value={counter.value} digits={counter.digits} />
      </div>

      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
        <button 
            onClick={handleDecrement}
            className="select-none text-light-text dark:text-dark-text bg-light-surface dark:bg-dark-surface rounded-2xl p-8 shadow-lg active:shadow-inner"
            aria-label="Decrement"
        >
            <MinusIcon className="w-12 h-12 md:w-16 md:h-16 mx-auto"/>
        </button>
        <button 
            onClick={handleIncrement}
            className="select-none text-light-text dark:text-dark-text bg-light-surface dark:bg-dark-surface rounded-2xl p-8 shadow-lg active:shadow-inner"
            aria-label="Increment"
        >
            <PlusIcon className="w-12 h-12 md:w-16 md:h-16 mx-auto"/>
        </button>
      </div>
    </div>
  );
};

export default CounterView;
