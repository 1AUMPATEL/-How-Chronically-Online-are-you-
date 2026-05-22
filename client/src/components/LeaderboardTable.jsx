import { motion } from 'framer-motion';
import { Skull } from 'lucide-react';

const LeaderboardTable = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="w-full glass-card p-12 text-center select-none font-mono">
        <p className="text-gray-400">No compromised entities found in database logs.</p>
      </div>
    );
  }

  // Trophies / Medals Vector SVGs
  const GoldTrophy = () => (
    <svg className="w-6 h-6 mx-auto filter drop-shadow-[0_0_8px_rgba(234,179,8,0.6)] animate-pulse" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 9H4.5C3.67 9 3 9.67 3 10.5V11.5C3 12.33 3.67 13 4.5 13H6V9ZM18 9H19.5C20.33 9 21 9.67 21 10.5V11.5C21 12.33 20.33 13 19.5 13H18V9ZM16 5H8V7H16V5ZM16.5 7.5C16.5 11.5 13.5 14.5 9.5 14.5C10.66 16.33 12.28 17.5 14.28 17.82L15 21H9L9.72 17.82C11.72 17.5 13.34 16.33 14.5 14.5C10.5 14.5 7.5 11.5 7.5 7.5H16.5Z" fill="#eab308" />
    </svg>
  );

  const SilverMedal = () => (
    <svg className="w-6 h-6 mx-auto filter drop-shadow-[0_0_6px_rgba(156,163,175,0.5)]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8" stroke="#9ca3af" strokeWidth="2.5" fill="rgba(156, 163, 175, 0.1)" />
      <circle cx="12" cy="12" r="4" fill="#9ca3af" />
    </svg>
  );

  const BronzeMedal = () => (
    <svg className="w-6 h-6 mx-auto filter drop-shadow-[0_0_6px_rgba(217,119,6,0.5)]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="8" stroke="#d97706" strokeWidth="2.5" fill="rgba(217, 119, 6, 0.1)" />
      <path d="M12 9V15M10 11H14" stroke="#d97706" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  // Stagger Container Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <div className="w-full glass-card overflow-hidden bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl select-none">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse font-mono">
          <thead>
            <tr className="bg-white/5 border-b border-white/10 text-xs uppercase tracking-widest text-gray-500 select-none">
              <th className="p-5 text-center w-20">Rank</th>
              <th className="p-5">Entity Name</th>
              <th className="p-5 hidden md:table-cell">Archetype</th>
              <th className="p-5 text-right w-36">Damage Score</th>
            </tr>
          </thead>
          <motion.tbody
            variants={containerVariants}
            initial="hidden"
            animate="show"
          >
            {data.map((user, index) => {
              const rank = index + 1;
              
              // Top 3 distinct glows
              let rowStyle = 'border-b border-white/5 hover:bg-white/5 transition-colors';
              let scoreColor = 'text-neon-green glow-text-green';
              
              if (rank === 1) {
                rowStyle = 'border-b border-neon-purple/20 bg-neon-purple/5 hover:bg-neon-purple/10 transition-colors shadow-[inset_0_0_15px_rgba(176,38,255,0.05)]';
                scoreColor = 'text-neon-pink glow-text-pink font-black';
              } else if (rank === 2) {
                rowStyle = 'border-b border-neon-blue/20 bg-neon-blue/5 hover:bg-neon-blue/10 transition-colors';
                scoreColor = 'text-neon-blue glow-text-blue font-bold';
              } else if (rank === 3) {
                rowStyle = 'border-b border-neon-pink/20 bg-neon-pink/5 hover:bg-neon-pink/10 transition-colors';
                scoreColor = 'text-neon-purple glow-text-purple font-bold';
              }

              return (
                <motion.tr 
                  variants={rowVariants}
                  key={index} 
                  className={rowStyle}
                >
                  {/* Rank Column */}
                  <td className="p-5 text-center">
                    {rank === 1 ? <GoldTrophy /> :
                     rank === 2 ? <SilverMedal /> :
                     rank === 3 ? <BronzeMedal /> :
                     <span className="font-mono text-xs font-bold text-gray-500">#{rank}</span>}
                  </td>
                  
                  {/* Username Column */}
                  <td className="p-5 font-bold text-white tracking-wide">
                    <div className="flex items-center space-x-2">
                      <span className="uppercase">{user.name}</span>
                      {rank === 1 && (
                        <Skull className="w-3.5 h-3.5 text-neon-pink animate-pulse" />
                      )}
                    </div>
                  </td>
                  
                  {/* Archetype Column */}
                  <td className="p-5 text-gray-400 hidden md:table-cell text-xs tracking-wider uppercase">
                    {user.title || 'UNCLASSIFIED'}
                  </td>
                  
                  {/* Score Column */}
                  <td className={`p-5 text-right font-black text-sm md:text-base ${scoreColor}`}>
                    {user.score}
                  </td>
                </motion.tr>
              );
            })}
          </motion.tbody>
        </table>
      </div>
    </div>
  );
};

export default LeaderboardTable;
