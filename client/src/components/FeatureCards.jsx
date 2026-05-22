import { motion } from 'framer-motion';
import { Skull, TrendingDown, Cpu, Sparkles } from 'lucide-react';

const features = [
  {
    icon: <Skull className="w-7 h-7 text-neon-pink" />,
    title: 'BRUTAL_ROASTS',
    description: 'Our custom neural model analyzes your online behavior and roasts your digital habits with zero restraint.',
    borderGlow: 'hover:border-neon-pink/40 hover:shadow-[0_0_20px_rgba(255,0,170,0.25)] hover:shadow-neon-pink/15'
  },
  {
    icon: <TrendingDown className="w-7 h-7 text-neon-blue" />,
    title: 'DOPAMINE_METRICS',
    description: 'Detailed analysis of your attention span decay. Find out exactly how scorched your receptors are.',
    borderGlow: 'hover:border-neon-blue/40 hover:shadow-[0_0_20px_rgba(0,243,255,0.25)] hover:shadow-neon-blue/15'
  },
  {
    icon: <Cpu className="w-7 h-7 text-neon-purple" />,
    title: 'ENTITY_ARCHETYPES',
    description: 'Are you a Terminally Online Goblin, an Edgelord, or a Casual Doomscroller? Discover your digital class.',
    borderGlow: 'hover:border-neon-purple/40 hover:shadow-[0_0_20px_rgba(176,38,255,0.25)] hover:shadow-neon-purple/15'
  },
  {
    icon: <Sparkles className="w-7 h-7 text-neon-green" />,
    title: 'SHAREABLE_ID_CARD',
    description: 'Instantly download a premium digital registry card to prove your brainrot score to your social mutuals.',
    borderGlow: 'hover:border-neon-green/40 hover:shadow-[0_0_20px_rgba(57,255,20,0.25)] hover:shadow-neon-green/15'
  }
];

const FeatureCards = () => {
  // Stagger Container Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  // Card Variants
  const cardVariants = {
    hidden: { opacity: 0, y: 35 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-4xl font-bold font-mono uppercase tracking-widest text-white">
            <span className="text-neon-blue">{"[ "}</span>SYSTEM_LOG_CAPABILITIES<span className="text-neon-blue">{" ]"}</span>
          </h2>
          <p className="text-gray-500 font-mono text-xs md:text-sm mt-3 uppercase tracking-wide">
            Detailed assessment modules running in the pipeline
          </p>
        </div>

        {/* Feature Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`glass-card p-7 flex flex-col items-start border border-white/5 bg-black/45 backdrop-blur-md rounded-2xl relative transition-all duration-300 group cursor-default ${feature.borderGlow}`}
            >
              {/* Corner Telemetry Tags */}
              <div className="absolute top-3 right-3 text-[9px] font-mono text-gray-600 group-hover:text-gray-400 select-none">
                MOD_0{index + 1}
              </div>

              {/* Glowing Icon Base */}
              <div className="p-3.5 bg-white/5 rounded-xl mb-6 group-hover:bg-white/10 group-hover:scale-110 transition-all duration-300 border border-white/10 group-hover:border-white/20">
                {feature.icon}
              </div>

              {/* Header */}
              <h3 className="text-lg font-mono font-bold mb-3 tracking-wide text-white/95">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* System telemetry background markers */}
        <div className="hidden lg:block absolute bottom-4 right-12 text-[10px] font-mono text-gray-700 select-none">
          SYS.MODULES.LOGGED_OK // SHIELD_ACTIVE_TRUE
        </div>
      </div>
    </div>
  );
};

export default FeatureCards;
