import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { History, Activity, AlertTriangle, ShieldCheck, Cpu, Database, Eye } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import api from '../utils/api';
import DashboardChart from '../components/DashboardChart';
import LoadingSpinner from '../components/LoadingSpinner';
import PageTransition from '../components/PageTransition';

const Dashboard = () => {
  const { user } = useAuthStore();
  const [stats, setStats] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats');
        setStats(response.data.data);
      } catch (error) {
        console.error('Failed to fetch dashboard stats');
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-[82vh] flex items-center justify-center">
        <LoadingSpinner text="Querying user database... Compiling F1 telemetry logs..." />
      </div>
    );
  }

  const hasData = stats && stats.recentLogs && stats.recentLogs.length > 0;

  // Stagger variants for logs
  const listVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: 'easeOut' } }
  };

  return (
    <PageTransition>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 select-none flex-grow flex flex-col">
        
        {/* Futuristic Dashboard Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-white/10 pb-6 mb-8 gap-4 font-mono">
          <div>
            <h1 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-tight flex items-center space-x-2">
              <Cpu className="w-7 h-7 text-neon-blue animate-spin" style={{ animationDuration: '6s' }} />
              <span>USER_ANALYTICS_DASHBOARD</span>
            </h1>
            <p className="text-gray-500 text-xs md:text-sm">
              REGISTRY ACTIVE // LOGGED_AS: <span className="text-neon-blue font-bold uppercase">{user?.username || 'ENTITY'}</span>
            </p>
          </div>
          <Link 
            to="/quiz" 
            className="btn-primary py-2 px-5 text-xs tracking-wider uppercase font-bold flex items-center space-x-2 shadow-[0_0_15px_rgba(0,243,255,0.3)] hover:shadow-[0_0_20px_#00f3ff] w-full sm:w-auto text-center justify-center cursor-pointer"
          >
            <Activity className="w-4 h-4 animate-pulse" />
            <span>INITIALIZE DIAGNOSTIC</span>
          </Link>
        </div>

        {!hasData ? (
          /* Sleek Custom Empty State Panel */
          <div className="glass-card p-12 text-center border-2 border-dashed border-white/10 max-w-2xl mx-auto my-auto flex flex-col items-center">
            <div className="p-4 bg-neon-pink/10 border border-neon-pink/30 rounded-full mb-6 animate-pulse">
              <AlertTriangle className="w-12 h-12 text-neon-pink" />
            </div>
            <h2 className="text-2xl font-bold font-mono text-white mb-3 uppercase tracking-wider">NO TELEMETRY FOUND</h2>
            <p className="text-gray-400 font-light text-sm mb-8 leading-relaxed max-w-sm">
              The database does not contain any brainrot logs for this entity. You must complete a diagnostic analysis to feed active telemetry values into this terminal dashboard.
            </p>
            <Link to="/quiz" className="btn-primary px-8 uppercase font-mono tracking-widest text-sm py-3.5">
              Begin Diagnostic Registry
            </Link>
          </div>
        ) : (
          <div className="space-y-8 flex-grow flex flex-col justify-between">
            {/* Top Telemetry Panel Columns (Spotify Wrapped + F1 Dashboard Vibe) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono">
              {/* Telemetry panel 1 */}
              <div className="glass-card p-5 border border-white/10 bg-gradient-to-br from-neon-purple/5 to-transparent relative overflow-hidden flex flex-col justify-between h-36">
                <div className="absolute top-0 right-0 w-20 h-20 bg-neon-purple/10 blur-[30px] rounded-full pointer-events-none" />
                <div className="flex justify-between items-start text-xs text-gray-500 uppercase tracking-widest">
                  <span>Dopamine Exhaustion</span>
                  <span className="text-neon-purple font-bold">SEC_01</span>
                </div>
                <div className="mt-2">
                  <span className="text-3xl font-black text-white glow-text-purple">
                    {stats.chartData[stats.chartData.length - 1]?.score || 0}%
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-1 uppercase">BRAINROT_DECAY_RATING</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${stats.chartData[stats.chartData.length - 1]?.score || 0}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className="h-full bg-neon-purple"
                  />
                </div>
              </div>

              {/* Telemetry panel 2 */}
              <div className="glass-card p-5 border border-white/10 bg-gradient-to-br from-neon-blue/5 to-transparent relative overflow-hidden flex flex-col justify-between h-36">
                <div className="absolute top-0 right-0 w-20 h-20 bg-neon-blue/10 blur-[30px] rounded-full pointer-events-none" />
                <div className="flex justify-between items-start text-xs text-gray-500 uppercase tracking-widest">
                  <span>Doomscroll G-Force</span>
                  <span className="text-neon-blue font-bold">SEC_02</span>
                </div>
                <div className="mt-2">
                  <span className="text-3xl font-black text-white glow-text-blue">
                    {stats.currentStatus ? Math.min(100, stats.chartData[stats.chartData.length - 1]?.score + 12) : 50} GHz
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-1 uppercase">SCROLL_FREQUENCY_INDEX</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: stats.currentStatus ? `${Math.min(100, stats.chartData[stats.chartData.length - 1]?.score + 12)}%` : '50%' }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.1 }}
                    className="h-full bg-neon-blue"
                  />
                </div>
              </div>

              {/* Telemetry panel 3 */}
              <div className="glass-card p-5 border border-white/10 bg-gradient-to-br from-neon-pink/5 to-transparent relative overflow-hidden flex flex-col justify-between h-36">
                <div className="absolute top-0 right-0 w-20 h-20 bg-neon-pink/10 blur-[30px] rounded-full pointer-events-none" />
                <div className="flex justify-between items-start text-xs text-gray-500 uppercase tracking-widest">
                  <span>System Memory Leaks</span>
                  <span className="text-neon-pink font-bold">SEC_03</span>
                </div>
                <div className="mt-2">
                  <span className="text-3xl font-black text-white glow-text-pink uppercase">
                    {stats.chartData.length * 4} LEAKS
                  </span>
                  <span className="text-[10px] text-gray-500 block mt-1 uppercase">COGNITIVE_OVERLOADS_LOGGED</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: '80%' }}
                    transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
                    className="h-full bg-neon-pink"
                  />
                </div>
              </div>
            </div>

            {/* Graphs & Timeline Logs split */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch flex-grow">
              
              {/* Telemetry Progression AreaChart */}
              <div className="lg:col-span-2 flex flex-col">
                <DashboardChart data={stats.chartData} />
              </div>
              
              {/* Timeline list logs & Diagnosis advise panel */}
              <div className="space-y-6 flex flex-col justify-between">
                
                {/* Active logs history card */}
                <div className="glass-card p-6 border-t-2 border-t-neon-pink flex-grow bg-black/40 backdrop-blur-md">
                  <h3 className="text-base font-mono text-white mb-5 flex items-center space-x-2 border-b border-white/10 pb-3">
                    <History className="w-4.5 h-4.5 text-neon-pink" />
                    <span className="tracking-widest uppercase text-xs">REGISTRY_TIMELINE_LOGS</span>
                  </h3>
                  
                  {/* Staggered dynamic logs list */}
                  <motion.div 
                    variants={listVariants}
                    initial="hidden"
                    animate="show"
                    className="space-y-3 overflow-y-auto max-h-56 pr-1.5"
                  >
                    {stats.recentLogs.map((log, i) => (
                      <motion.div 
                        key={i} 
                        variants={itemVariants}
                        whileHover={{ x: 4 }}
                        className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5 hover:border-neon-purple/30 transition-all duration-300 font-mono"
                      >
                        <div className="space-y-0.5">
                          <p className="text-xs text-gray-300 font-bold">{log.date}</p>
                          <p className="text-[9px] text-gray-500 uppercase">{log.type}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-base font-black text-neon-blue glow-text-blue">{log.score}</span>
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
                
                {/* AI Advice & Status card */}
                {stats.currentStatus && (
                  <div className="glass-card p-6 bg-gradient-to-br from-neon-purple/10 to-transparent border border-white/10 relative overflow-hidden flex flex-col justify-between h-44">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-neon-pink/15 blur-[35px] rounded-full pointer-events-none" />
                    
                    <div className="font-mono">
                      <span className="text-[10px] text-gray-500 uppercase tracking-widest block mb-1">SYSTEM_HEALTH_STATUS</span>
                      <p className="text-xl font-black text-neon-pink uppercase tracking-tight glow-text-pink mb-0.5">
                        {stats.currentStatus.dangerLevel}
                      </p>
                      <p className="text-[10px] font-bold text-neon-blue uppercase tracking-widest block font-mono">
                        {stats.currentStatus.personalityType}
                      </p>
                    </div>
                    
                    <p className="text-xs text-gray-400 italic leading-relaxed border-t border-white/5 pt-3 select-text select-none">
                      "{stats.currentStatus.advice}"
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </PageTransition>
  );
};

export default Dashboard;
