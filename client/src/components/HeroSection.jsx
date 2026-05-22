import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { BrainCircuit, Activity, ChevronRight } from 'lucide-react';

const HeroSection = () => {
  // Stagger Container Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      }
    }
  };

  // Item variants
  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="relative overflow-hidden pt-12 pb-24 flex flex-col items-center justify-center min-h-[82vh] cyber-grid">
      {/* Background neon ambient gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] md:w-[900px] h-[600px] md:h-[900px] bg-neon-purple/10 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute top-1/3 right-1/4 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-neon-blue/10 rounded-full blur-[110px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-neon-pink/5 rounded-full blur-[90px] pointer-events-none -z-10" />

      {/* Futuristic Grid Line Decor */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-dark/40 to-neon-dark pointer-events-none -z-10" />

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center max-w-4xl px-4 flex flex-col items-center"
      >
        {/* System Status Pill */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 bg-black/40 border border-neon-purple/30 rounded-full px-4.5 py-1.5 mb-8 shadow-[0_0_15px_rgba(176,38,255,0.1)]"
        >
          <span className="flex h-2.5 w-2.5 rounded-full bg-neon-green animate-pulse"></span>
          <span className="text-[10px] md:text-xs font-mono text-neon-green uppercase tracking-widest font-bold">
            diagnostic_module_active_v2.0
          </span>
        </motion.div>

        {/* Cinematic Glowing Header */}
        <motion.h1 
          variants={itemVariants}
          className="text-4xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight leading-tight select-none"
        >
          DIAGNOSE YOUR <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue glow-text-purple font-mono uppercase glitch-text">
            BRAINROT
          </span>
        </motion.h1>
        
        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="text-base md:text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light leading-relaxed px-2 select-none"
        >
          Is your dopamine circuitry completely fried? Upload your habits to our digital registry. 
          We'll analyze screen statistics, doomscroll behaviors, and meme culture indexes to run a complete diagnostic.
        </motion.p>

        {/* Futuristic CTA Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-5 w-full sm:w-auto px-4"
        >
          <Link 
            to="/quiz" 
            className="btn-primary w-full sm:w-auto flex items-center justify-center space-x-3 text-base md:text-lg group"
          >
            <BrainCircuit className="w-5.5 h-5.5 text-white group-hover:rotate-12 transition-transform duration-300" />
            <span>INITIALIZE ANALYSIS</span>
            <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link 
            to="/leaderboard" 
            className="btn-outline w-full sm:w-auto flex items-center justify-center space-x-2.5 text-base md:text-lg"
          >
            <Activity className="w-5 h-5 text-neon-purple" />
            <span>GLOBAL CASUALTIES</span>
          </Link>
        </motion.div>

        {/* F1 telemetry visual decorations */}
        <motion.div
          variants={itemVariants}
          className="hidden md:flex justify-between w-full max-w-2xl mt-16 pt-8 border-t border-white/5 font-mono text-[10px] text-gray-500 uppercase"
        >
          <div className="flex flex-col items-start">
            <span className="text-gray-400">Registry Count</span>
            <span className="text-neon-blue font-bold mt-1 text-xs">982,541 ENTITIES</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-gray-400">Core Network</span>
            <span className="text-neon-purple font-bold mt-1 text-xs">CONNECTED_SECURE</span>
          </div>
          <div className="flex flex-col items-end">
            <span className="text-gray-400">Average Damage</span>
            <span className="text-neon-pink font-bold mt-1 text-xs">74.2 / 100 [CRITICAL]</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default HeroSection;
