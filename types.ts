
export interface Counter {
  id: string;
  name: string;
  value: number;
  step: number;
  maxValue: number;
  digits: number;
}

export type SoundMode = 'none' | 'tick' | 'beep';

export interface AppSettings {
  theme: 'dark' | 'light';
  sound: SoundMode;
  vibration: boolean;
}
