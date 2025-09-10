import React from 'react';
import Digit from './Digit';

interface CounterDisplayProps {
  value: number;
  digits: number;
}

const CounterDisplay: React.FC<CounterDisplayProps> = ({ value, digits }) => {
  const formattedValue = value.toString().padStart(digits, '0');

  return (
    <div 
      className="flex font-mono text-8xl md:text-9xl lg:text-[10rem] tracking-tighter"
      role="status"
      aria-live="polite"
      aria-label={`Current value: ${value}`}
    >
      <span className="sr-only">{value}</span>
      <div className="flex" aria-hidden="true">
        {formattedValue.split('').map((d, i) => (
            <Digit key={`${i}-${d}`} digit={parseInt(d, 10)} />
        ))}
      </div>
    </div>
  );
};

export default CounterDisplay;
