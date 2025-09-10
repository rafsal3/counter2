import React, { useEffect, useState } from 'react';
import type { AppSettings, Counter } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onSettingsChange: React.Dispatch<React.SetStateAction<AppSettings>>;
  counter: Counter | null;
  onCounterChange: (counter: Counter) => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
  counter,
  onCounterChange,
}) => {
  const [localCounter, setLocalCounter] = useState<Counter | null>(counter);

  useEffect(() => {
    setLocalCounter(counter);
  }, [counter]);

  if (!isOpen) return null;

  const handleCounterFieldChange = (field: keyof Counter, value: string | number) => {
    if (localCounter) {
        const updatedCounter = {...localCounter, [field]: value};
        setLocalCounter(updatedCounter);
        onCounterChange(updatedCounter);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-light-surface dark:bg-dark-surface rounded-lg shadow-xl w-full max-w-md p-6 space-y-6 text-light-text dark:text-dark-text"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">{counter ? `Editing '${counter.name}'` : 'App Settings'}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-200">&times;</button>
        </div>

        {/* Counter-specific settings */}
        {localCounter && (
          <fieldset className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <legend className="text-lg font-semibold mb-2">Counter Settings</legend>
             <div className="space-y-4">
                <label className="block">
                    <span className="font-medium">Name</span>
                    <input type="text" value={localCounter.name} onChange={e => handleCounterFieldChange('name', e.target.value)} className="mt-1 block w-full bg-white/10 rounded-md border-gray-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 p-2" />
                </label>
                <label className="block">
                    <span className="font-medium">Increment/Decrement Step</span>
                    <input type="number" value={localCounter.step} onChange={e => handleCounterFieldChange('step', parseInt(e.target.value, 10) || 1)} className="mt-1 block w-full bg-white/10 rounded-md border-gray-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 p-2" />
                </label>
                <label className="block">
                    <span className="font-medium">Maximum Value</span>
                    <input type="number" value={localCounter.maxValue} onChange={e => handleCounterFieldChange('maxValue', parseInt(e.target.value, 10) || 0)} className="mt-1 block w-full bg-white/10 rounded-md border-gray-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 p-2" />
                </label>
                <label className="block">
                    <span className="font-medium">Number of Digits (3-8)</span>
                    <input type="number" min="3" max="8" value={localCounter.digits} onChange={e => handleCounterFieldChange('digits', Math.max(3, Math.min(8, parseInt(e.target.value, 10) || 3)))} className="mt-1 block w-full bg-white/10 rounded-md border-gray-600 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 p-2" />
                </label>
            </div>
          </fieldset>
        )}

        {/* App settings */}
        <fieldset className="border-t border-gray-200 dark:border-gray-700 pt-4">
          <legend className="text-lg font-semibold mb-2">Global Settings</legend>
          <div className="space-y-4">
              <div className="flex justify-between items-center">
                  <span className="font-medium">Theme</span>
                  <select value={settings.theme} onChange={e => onSettingsChange(s => ({...s, theme: e.target.value as 'dark'|'light'}))} className="mt-1 bg-white/10 rounded-md border-gray-600 shadow-sm p-2">
                    <option value="dark">Dark</option>
                    <option value="light">Light</option>
                  </select>
              </div>
              <div className="flex justify-between items-center">
                  <span className="font-medium">Sound Effect</span>
                   <select value={settings.sound} onChange={e => onSettingsChange(s => ({...s, sound: e.target.value as any}))} className="mt-1 bg-white/10 rounded-md border-gray-600 shadow-sm p-2">
                    <option value="none">None</option>
                    <option value="tick">Tick</option>
                    <option value="beep">Beep</option>
                  </select>
              </div>
              <div className="flex justify-between items-center">
                  <span className="font-medium">Vibration on Change</span>
                  <label htmlFor="vibration-toggle" className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" id="vibration-toggle" className="sr-only peer" checked={settings.vibration} onChange={e => onSettingsChange(s => ({...s, vibration: e.target.checked}))} />
                    <div className="w-11 h-6 bg-gray-600 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
              </div>
          </div>
        </fieldset>

        <button onClick={onClose} className="mt-6 w-full bg-light-primary dark:bg-dark-primary text-white dark:text-dark-bg font-bold py-2 px-4 rounded-lg hover:opacity-90 transition-opacity">
          Done
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;
