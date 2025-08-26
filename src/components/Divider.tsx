import React from 'react';

type DividerProps = {
  orientation?: 'horizontal' | 'vertical';
};

const Divider: React.FC<DividerProps> = ({ orientation = 'horizontal' }) => {
  return (
    <div
      role="separator"
      className={
        orientation === 'horizontal'
          ? 'border-t border-gray-300'
          : 'border-l border-gray-300 h-full'
      }
    />
  );
};

export default Divider;
