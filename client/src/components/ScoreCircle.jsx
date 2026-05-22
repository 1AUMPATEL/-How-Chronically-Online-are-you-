import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ScoreCircle = ({ score }) => {
  const [displayScore, setDisplayScore] = useState(0);

  // Determine colors and glows based on score metrics
  let colorHex = '#39ff14'; // Neon Green
  let glowClass = 'shadow-[0_0_30px_rgba(57,255,20,0.35)]';
  let labelText = 'SAFE_ENTITY';
  let labelColor = 'text-neon-green';

  if (score >= 80) {
    colorHex = '#ff00aa'; // Neon Pink/Red
    glowClass = 'shadow-[0_0_30px_rgba(255,0,170,0.5)]';
    labelText = 'CRITICAL_DAMAGE';
    labelColor = 'text-neon-pink glow-text-pink';
  } else if (score >= 50) {
    colorHex = '#b026ff'; // Neon Purple
    glowClass = 'shadow-[0_0_30px_rgba(176,38,255,0.4)]';
    labelText = 'WARNING_DAMAGE';
    labelColor = 'text-neon-purple glow-text-purple';
  }

  // Count up animation logic
  useEffect(() => {
    let start = 0;
    const end = score;
    if (end === 0) return;

    const duration = 1500; // 1.5 seconds total
    const incrementTime = Math.max(Math.floor(duration / end), 12);

    const timer = setInterval(() => {
      start += 1;
      setDisplayScore(start);
      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [score]);

  // SVG Radial Gauge Metrics
  const radius = 80;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (displayScore / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center justify-center w-full my-8 select-none">
      {/* SVG Radial Gauge */}
      <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full flex flex-col items-center justify-center bg-black/40 backdrop-blur-lg z-10 border border-white/5 ${glowClass}`}>
        
        {/* SVG Wrapper */}
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          {/* Base track ring */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Glowing animated progress ring */}
          <circle
            cx="50%"
            cy="50%"
            r={radius}
            stroke={colorHex}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: 'stroke-dashoffset 0.1s linear',
              filter: `drop-shadow(0 0 6px ${colorHex})`
            }}
          />
        </svg>

        {/* Text values inside circle */}
        <span className={`text-[10px] md:text-xs font-mono mb-1 uppercase tracking-widest ${labelColor}`}>
          {labelText}
        </span>
        
        <div className="flex items-end">
          <motion.span 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-5xl md:text-6xl font-black font-mono tracking-tighter"
            style={{ color: colorHex }}
          >
            {displayScore}
          </motion.span>
          <span className="text-lg text-gray-500 mb-1 font-mono">/100</span>
        </div>
      </div>
      
      {/* Background ambient ring animation */}
      <motion.div
        animate={{ 
          scale: [1, 1.15, 1], 
          opacity: [0.3, 0.05, 0.3],
          borderColor: [colorHex, 'rgba(255,255,255,0.05)', colorHex]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 md:w-56 md:h-56 rounded-full border -z-0 pointer-events-none"
      />
    </div>
  );
};

export default ScoreCircle;
