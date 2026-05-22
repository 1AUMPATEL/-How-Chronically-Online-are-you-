import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';
import PageTransition from '../components/PageTransition';

const NotFound = () => {
  return (
    <PageTransition>
      <div className="flex-grow flex flex-col items-center justify-center text-center px-4 py-16 select-none font-mono">
        <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-neon-purple to-transparent opacity-30 select-none tracking-widest animate-pulse">
          404
        </h1>
        <div className="-mt-8 md:-mt-12 relative z-10 glass-card p-6 md:p-8 max-w-md bg-black/45 border border-white/10">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-neon-pink glow-text-pink uppercase tracking-widest">SYSTEM_404_VOID</h2>
          <p className="text-xs md:text-sm text-gray-400 mb-8 uppercase tracking-wide leading-relaxed">
            The database coordinate you are searching for has been deleted or never existed. You have strayed too far from the standard pipeline.
          </p>
          <Link to="/" className="btn-primary inline-flex items-center space-x-2 py-3 px-6 uppercase tracking-wider text-xs font-bold">
            <Home className="w-4 h-4 text-white" />
            <span>Return to Reality</span>
          </Link>
        </div>
      </div>
    </PageTransition>
  );
};

export default NotFound;
