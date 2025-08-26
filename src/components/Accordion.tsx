import React, { useState } from 'react';

interface AccordionProps {
  title: string;
  content: React.ReactNode;
}

const Accordion: React.FC<AccordionProps> = ({ title, content }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="border-b">
      <button
        onClick={toggleAccordion}
        className="w-full text-left p-4 focus:outline-none"
        aria-expanded={isOpen}
        aria-controls="accordion-content"
      >
        <span className="font-semibold">{title}</span>
      </button>
      {isOpen && (
        <div id="accordion-content" className="p-4">
          {content}
        </div>
      )}
    </div>
  );
};

export default Accordion;