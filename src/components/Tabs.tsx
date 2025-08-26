import React, { useState, ReactNode } from 'react';
import classNames from 'classnames';

interface TabProps {
  label: string;
  children: ReactNode;
}

interface TabsProps {
  children: React.ReactElement<TabProps>[];
  className?: string;
}

export const Tab: React.FC<TabProps> = ({ children }) => <>{children}</>;

const Tabs: React.FC<TabsProps> = ({ children, className }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={classNames('tabs', className)}>
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex">
          {children.map((tab, index) => (
            <button
              key={index}
              className={classNames(
                'whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm',
                {
                  'border-blue-500 text-blue-600': index === activeIndex,
                  'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300':
                    index !== activeIndex
                }
              )}
              onClick={() => setActiveIndex(index)}
              aria-selected={index === activeIndex}
              role="tab"
            >
              {tab.props.label}
            </button>
          ))}
        </nav>
      </div>
      <div className="mt-4">
        {children[activeIndex]}
      </div>
    </div>
  );
};

export default Tabs;
