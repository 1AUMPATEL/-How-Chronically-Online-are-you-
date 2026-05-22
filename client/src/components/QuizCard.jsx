import { motion } from 'framer-motion';
import { AlertTriangle, ChevronRight } from 'lucide-react';

const QuizCard = ({ question, onAnswer, selectedValue }) => {
  // Option Stagger Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card w-full max-w-2xl p-8 bg-black/45 border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] relative overflow-hidden"
    >
      {/* Visual cyber borders */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-neon-purple/5 rounded-full blur-[40px] pointer-events-none" />

      {/* Cyber Tag Header */}
      <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4 select-none">
        <div className="flex items-center space-x-2 text-neon-pink">
          <AlertTriangle className="w-4 h-4 animate-pulse text-neon-pink" />
          <span className="text-[10px] md:text-xs font-mono font-bold uppercase tracking-widest">
            {question.category}_ANALYSIS_MODULE
          </span>
        </div>
        <div className="text-[10px] font-mono text-gray-500 uppercase">
          LOG LEVEL: SECURE
        </div>
      </div>

      {/* Question Text */}
      <h2 className="text-xl md:text-2xl lg:text-3xl font-black mb-8 leading-snug tracking-tight text-white select-none">
        {question.text}
      </h2>

      {/* Staggered Options List */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {question.options.map((option, index) => {
          const isSelected = selectedValue === option.value;
          return (
            <motion.button
              key={index}
              variants={itemVariants}
              onClick={() => onAnswer(option.value)}
              whileHover={{ scale: 1.015, x: 5 }}
              whileTap={{ scale: 0.985 }}
              className={`w-full text-left p-4 rounded-xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                isSelected 
                  ? 'bg-neon-purple/15 border-neon-purple/70 shadow-[0_0_20px_rgba(176,38,255,0.25)] text-white' 
                  : 'bg-white/5 border-white/10 text-gray-300 hover:border-white/20 hover:bg-white/10 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-4">
                {/* Custom Radio Button */}
                <div className={`w-5.5 h-5.5 rounded-full border flex items-center justify-center transition-colors ${
                  isSelected ? 'border-neon-purple bg-neon-purple/20' : 'border-gray-500'
                }`}>
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-neon-purple animate-pulse" />}
                </div>
                <span className={`font-mono text-xs md:text-sm transition-colors ${
                  isSelected ? 'font-bold' : ''
                }`}>
                  {option.text}
                </span>
              </div>
              <ChevronRight className={`w-4 h-4 opacity-0 group-hover:opacity-100 transition-all duration-300 ${
                isSelected ? 'text-neon-purple opacity-100 translate-x-1' : 'text-gray-500'
              }`} />
            </motion.button>
          );
        })}
      </motion.div>
    </motion.div>
  );
};

export default QuizCard;
