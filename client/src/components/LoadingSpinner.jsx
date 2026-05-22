import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ text = "Processing data..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4">
      <div className="relative">
        <Loader2 className="w-12 h-12 text-neon-purple animate-spin" />
        <div className="absolute inset-0 border-2 border-neon-blue rounded-full opacity-20 animate-ping" />
      </div>
      <p className="text-neon-blue font-mono text-sm animate-pulse">{text}</p>
    </div>
  );
};

export default LoadingSpinner;
