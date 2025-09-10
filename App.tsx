import React, { useState, useEffect, useMemo } from 'react';
import useLocalStorage from './hooks/useLocalStorage';
import { AppSettings, Counter } from './types';
import { DEFAULT_COUNTER, DEFAULT_SETTINGS } from './constants';
import CounterView from './components/CounterView';
import SettingsModal from './components/SettingsModal';
import SettingsIcon from './components/icons/SettingsIcon';
import PlusIcon from './components/icons/PlusIcon';

const App: React.FC = () => {
  const [settings, setSettings] = useLocalStorage<AppSettings>('app-settings', DEFAULT_SETTINGS);
  const [counters, setCounters] = useLocalStorage<Counter[]>('counters', []);
  const [activeCounterId, setActiveCounterId] = useState<string | null>(null);
  const [isSettingsModalOpen, setSettingsModalOpen] = useState(false);
  const [editingCounterId, setEditingCounterId] = useState<string | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(settings.theme === 'dark' ? 'light' : 'dark');
    root.classList.add(settings.theme);
  }, [settings.theme]);

  useEffect(() => {
    if (counters.length > 0 && !counters.some(c => c.id === activeCounterId)) {
      setActiveCounterId(counters[0].id);
    } else if (counters.length === 0) {
      setActiveCounterId(null);
    }
  }, [counters, activeCounterId]);

  const activeCounter = useMemo(() => counters.find(c => c.id === activeCounterId), [counters, activeCounterId]);
  const editingCounter = useMemo(() => counters.find(c => c.id === editingCounterId), [counters, editingCounterId]);

  const addCounter = () => {
    const name = prompt("Enter a name for the new counter:", `Counter ${counters.length + 1}`);
    if (name) {
      const newCounter: Counter = {
        id: Date.now().toString(),
        name,
        ...DEFAULT_COUNTER,
      };
      setCounters(prev => [...prev, newCounter]);
      setActiveCounterId(newCounter.id);
    }
  };

  const updateCounter = (id: string, updates: Partial<Omit<Counter, 'id'>>) => {
    setCounters(prev => prev.map(c => c.id === id ? { ...c, ...updates } : c));
  };
  
  const handleCounterSettingsChange = (updatedCounter: Counter) => {
    setCounters(prev => prev.map(c => c.id === updatedCounter.id ? updatedCounter : c));
  };

  const deleteCounter = (id: string) => {
    if (window.confirm("Are you sure you want to delete this counter?")) {
      setCounters(prev => prev.filter(c => c.id !== id));
    }
  };
  
  const openSettings = (id: string | null) => {
    setEditingCounterId(id);
    setSettingsModalOpen(true);
  }

  return (
    <div className="bg-light-bg dark:bg-dark-bg text-light-text dark:text-dark-text min-h-screen flex flex-col antialiased">
      <header className="p-2 bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-sm sticky top-0 z-10 shadow-md">
        <div className="flex items-center space-x-2">
          <div className="flex-1 flex items-center space-x-2 overflow-x-auto">
             {counters.map(counter => (
              <button
                key={counter.id}
                onClick={() => setActiveCounterId(counter.id)}
                className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                  activeCounterId === counter.id
                    ? 'bg-light-primary text-white dark:bg-dark-primary dark:text-dark-bg'
                    : 'bg-transparent hover:bg-black/10 dark:hover:bg-white/10'
                }`}
              >
                {counter.name}
              </button>
            ))}
          </div>
          <button onClick={addCounter} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Add new counter">
            <PlusIcon className="w-6 h-6"/>
          </button>
          <button onClick={() => openSettings(null)} className="p-2 rounded-full hover:bg-black/10 dark:hover:bg-white/10" aria-label="Open application settings">
            <SettingsIcon className="w-6 h-6"/>
          </button>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center p-4">
        {activeCounter ? (
          <CounterView
            key={activeCounter.id}
            counter={activeCounter}
            onUpdate={updateCounter}
            onDelete={deleteCounter}
            onEditSettings={() => openSettings(activeCounter.id)}
            settings={settings}
            isActive={true}
          />
        ) : (
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Welcome!</h1>
            <p className="text-lg mb-8 text-gray-600 dark:text-gray-400">You don't have any counters yet.</p>
            <button onClick={addCounter} className="flex items-center mx-auto px-6 py-3 bg-light-primary dark:bg-dark-primary text-white dark:text-dark-bg font-semibold rounded-lg shadow-lg hover:opacity-90 transition-opacity">
              <PlusIcon className="w-5 h-5 mr-2" />
              Add Your First Counter
            </button>
          </div>
        )}
      </main>
      
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        settings={settings}
        onSettingsChange={setSettings}
        counter={editingCounter}
        onCounterChange={handleCounterSettingsChange}
      />
    </div>
  );
};

export default App;
