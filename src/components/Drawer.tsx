import React, { useState, ReactNode } from 'react';
import { Transition } from '@headlessui/react';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title: string;
}

const Drawer: React.FC<DrawerProps> = ({ isOpen, onClose, children, title }) => {
  return (
    <Transition show={isOpen}>
      <div className="fixed inset-0 bg-gray-600 bg-opacity-50 transition-opacity" aria-hidden="true"></div>
      <div className="fixed inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md">
          <div className="h-full flex flex-col py-6 bg-white shadow-xl overflow-y-scroll">
            <div className="px-4 sm:px-6">
              <h2 className="text-lg font-medium text-gray-900" id="slide-over-title">
                {title}
              </h2>
            </div>
            <div className="mt-6 relative flex-1 px-4 sm:px-6">
              {children}
            </div>
          </div>
        </div>
      </div>
    </Transition>
  );
};

export default Drawer;