import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Flame } from 'lucide-react';

const RoastCard = ({ roast, personalityType, dangerLevel }) => {
  const [typedText, setTypedText] = useState('');

  // Character Typewriter Logic
  useEffect(() => {
    if (!roast) return;
    
    let index = 0;
    setTypedText('');
    
    const speed = Math.max(10, Math.min(25, Math.floor(1200 / roast.length))); // Speed scaling based on length
    
    const interval = setInterval(() => {
      setTypedText((prev) => prev + roast.charAt(index));
      index += 1;
      if (index >= roast.length) {
        clearInterval(interval);
      }
    }, speed);

    return () => clearInterval(interval);
  }, [roast]);

  // Determine Danger Badge colors
  let dangerClass = 'text-neon-green bg-neon-green/10 border-neon-green/30';
  if (dangerLevel === 'Terminal' || dangerLevel === 'Compromised') {
    dangerClass = 'text-neon-pink bg-neon-pink/10 border-neon-pink/30 animate-pulse';
  } else if (dangerLevel === 'High') {
    dangerClass = 'text-neon-purple bg-neon-purple/10 border-neon-purple/30';
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.5 }}
      className="glass-card p-6 md:p-8 w-full border border-white/10 relative overflow-hidden"
    >
      {/* Visual cyber glow decoration */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-neon-purple/10 rounded-full blur-[50px] pointer-events-none" />

      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4 select-none">
        <div className="flex items-center space-x-2 text-neon-blue font-mono">
          <Terminal className="w-5 h-5 animate-pulse" />
          <span className="text-xs md:text-sm font-bold tracking-widest">AI_CRITICAL_DIAGNOSIS</span>
        </div>
        <div className={`flex items-center space-x-1.5 px-3 py-1 border rounded-full text-[10px] font-mono font-black uppercase tracking-widest ${dangerClass}`}>
          <Flame className="w-3.5 h-3.5" />
          <span>{dangerLevel}</span>
        </div>
      </div>

      {/* Archetype Registry Block */}
      <div className="mb-6">
        <span className="text-[10px] text-gray-500 font-mono uppercase tracking-widest block mb-1">
          Assigned Archetype
        </span>
        <h3 className="text-xl md:text-3xl font-black font-mono tracking-tight text-white uppercase glow-text-blue">
          {personalityType}
        </h3>
      </div>

      {/* AI Roast Terminal Content */}
      <div className="bg-black/75 border border-white/5 rounded-xl p-5 md:p-6 relative overflow-hidden cyber-scanner shadow-inner">
        <div className="absolute top-0 left-0 w-[3px] h-full bg-gradient-to-b from-neon-purple to-neon-blue rounded-l-xl" />
        
        {/* Terminal Line */}
        <p className="text-gray-300 font-mono text-sm md:text-base leading-relaxed pl-2 select-text">
          <span className="text-neon-pink mr-1 font-bold select-none">&gt;</span>
          "{typedText}"
          <span className="inline-block w-2.5 h-4 ml-1 bg-neon-blue animate-pulse select-none align-middle" />
        </p>
      </div>

      {/* Diagnostic Footer Details */}
      <div className="flex justify-between items-center mt-5 font-mono text-[9px] text-gray-600 select-none">
        <span>STAMP: {new Date().toISOString().substring(0, 19).replace('T', ' ')}</span>
        <span>SYS_STATUS: ROASTED</span>
      </div>
    </motion.div>
  );
};

export default RoastCard;
