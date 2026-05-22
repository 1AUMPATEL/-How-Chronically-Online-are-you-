import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Skull } from 'lucide-react';
import api from '../utils/api';
import LeaderboardTable from '../components/LeaderboardTable';
import LoadingSpinner from '../components/LoadingSpinner';
import PageTransition from '../components/PageTransition';

const Leaderboard = () => {
  const [leaderboardData, setLeaderboardData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await api.get('/leaderboard');
        setLeaderboardData(response.data.data);
      } catch (error) {
        console.error('Failed to fetch leaderboard');
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  return (
    <PageTransition>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 select-none flex-grow flex flex-col justify-center">
        
        {/* Banner header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 120, damping: 12 }}
            className="w-16 h-16 bg-neon-pink/20 rounded-full flex items-center justify-center mx-auto mb-5 border border-neon-pink shadow-[0_0_20px_rgba(255,0,170,0.4)]"
          >
            <Skull className="w-8 h-8 text-neon-pink" />
          </motion.div>
          <h1 className="text-3xl md:text-5xl font-black font-mono mb-4 text-transparent bg-clip-text bg-gradient-to-r from-neon-pink to-neon-purple tracking-tight uppercase">
            GLOBAL_CASUALTIES
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto font-mono text-xs uppercase tracking-wider leading-relaxed px-4">
            The most hopelessly addicted digital entities logged in our core databases.
          </p>
        </div>

        {isLoading ? (
          <div className="py-20 flex-grow flex items-center justify-center">
            <LoadingSpinner text="Retrieving global casualties... Sorting rankings..." />
          </div>
        ) : (
          <LeaderboardTable data={leaderboardData} />
        )}
      </div>
    </PageTransition>
  );
};

export default Leaderboard;
