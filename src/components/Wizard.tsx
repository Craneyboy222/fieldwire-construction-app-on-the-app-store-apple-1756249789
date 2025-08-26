import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: string[];
  children: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps, children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  const prev = () => setCurrentStep((prev) => Math.max(prev - 1, 0));

  return (
    <div>
      <Stepper steps={steps} currentStep={currentStep} />
      <div className="mt-4">
        {children[currentStep]}
      </div>
      <div className="flex justify-between mt-4">
        <button onClick={prev} disabled={currentStep === 0} className="btn">
          Previous
        </button>
        <button onClick={next} disabled={currentStep === steps.length - 1} className="btn">
          Next
        </button>
      </div>
    </div>
  );
};

export default Wizard;