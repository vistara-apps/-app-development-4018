import React from 'react';
import { X } from 'lucide-react';

function Modal({ isOpen, onClose, title, children, size = 'default' }) {
  if (!isOpen) return null;

  const sizeClasses = {
    default: 'max-w-md',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    fullScreen: 'max-w-full h-full'
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div 
          className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75"
          onClick={onClose}
        />

        <div className={clsx(
          'inline-block w-full overflow-hidden text-left align-bottom transition-all transform bg-white rounded-lg shadow-modal sm:my-8 sm:align-middle sm:w-full',
          sizeClasses[size]
        )}>
          <div className="px-6 pt-6 pb-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-medium text-text-primary">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="text-text-secondary hover:text-text-primary"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
          <div className="px-6 pb-6">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;