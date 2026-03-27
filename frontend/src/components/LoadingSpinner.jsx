import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ className = "h-8 w-8 text-blue-600" }) => {
  return (
    <div className="flex justify-center items-center">
      <Loader2 className={`animate-spin ${className}`} />
    </div>
  );
};

export default LoadingSpinner;
