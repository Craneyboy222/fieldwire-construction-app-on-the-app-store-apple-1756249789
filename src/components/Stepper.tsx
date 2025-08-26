import React from 'react';
import classNames from 'classnames';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className="relative">
            {index < steps.length - 1 && (
              <div className="absolute inset-0 flex items-center" aria-hidden="true">
                <div className="h-0.5 w-full bg-gray-300"></div>
              </div>
            )}
            <button
              className={classNames(
                'relative w-8 h-8 flex items-center justify-center rounded-full',
                index <= currentStep ? 'bg-blue-600' : 'bg-gray-300'
              )}
            >
              <span className="text-white">{index + 1}</span>
              <span className="sr-only">{step}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;