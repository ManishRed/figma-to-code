import React from 'react';

export const Logo = ({ className = "" }) => {
  return (
    <div className={`flex items-center ${className}`}>
      <img
        src="https://api.builder.io/api/v1/image/assets/TEMP/d1ef241b5559fca10512b17ab49d532b489d5a02?width=424"
        alt="Travel Company Logo"
        className="w-[212px] h-20 shrink-0 aspect-[211.86/80.00] object-contain max-md:w-[150px] max-md:h-[57px] max-sm:w-[120px] max-sm:h-[46px]"
      />
    </div>
  );
};
