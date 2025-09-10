import React from 'react';

interface DigitProps {
  digit: number;
}

const Digit: React.FC<DigitProps> = ({ digit }) => {
  return (
    <div className="h-[1em] overflow-hidden" aria-hidden="true">
      <div
        className="transition-transform duration-300 ease-in-out"
        style={{ transform: `translateY(-${digit}em)` }}
      >
        {[...Array(10)].map((_, i) => (
          <div key={i} className="leading-none h-[1em] flex items-center justify-center">
            {i}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Digit;
