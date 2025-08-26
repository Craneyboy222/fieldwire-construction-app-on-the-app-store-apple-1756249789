import React, { useState, useRef, useEffect } from 'react';
import classNames from 'classnames';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
  position?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

const Tooltip: React.FC<TooltipProps> = ({ text, children, position = 'top', className }) => {
  const [visible, setVisible] = useState(false);
  const tooltipRef = useRef<HTMLDivElement>(null);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div
          ref={tooltipRef}
          className={classNames(
            'absolute z-10 p-2 text-sm bg-gray-800 text-white rounded',
            {
              'bottom-full left-1/2 transform -translate-x-1/2 mb-2': position === 'top',
              'top-full left-1/2 transform -translate-x-1/2 mt-2': position === 'bottom',
              'right-full top-1/2 transform -translate-y-1/2 mr-2': position === 'left',
              'left-full top-1/2 transform -translate-y-1/2 ml-2': position === 'right'
            },
            className
          )}
          role="tooltip"
        >
          {text}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
