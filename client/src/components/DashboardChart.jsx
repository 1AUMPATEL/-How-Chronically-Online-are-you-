import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const DashboardChart = ({ data }) => {
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-3 border border-neon-blue/60 bg-black/80 font-mono text-xs shadow-[0_0_15px_rgba(0,243,255,0.25)] select-none">
          <p className="text-white font-bold mb-1 uppercase tracking-wide">Timestamp: {label}</p>
          <p className="text-neon-pink font-bold">{`Damage: ${payload[0].value} / 100`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 w-full h-[380px] bg-black/45 backdrop-blur-md border border-white/10 relative overflow-hidden flex flex-col justify-between"
    >
      {/* Telemetry Tag decor */}
      <div className="absolute top-3 right-6 text-[9px] font-mono text-gray-600 select-none">
        PLT.GRAPH_ACTIVE // DOM_FREQ_HIST
      </div>

      <h3 className="text-xs md:text-sm font-mono text-gray-400 mb-6 uppercase tracking-widest flex items-center space-x-1.5 select-none">
        <span className="flex h-2 w-2 rounded-full bg-neon-blue animate-pulse" />
        <span>BRAINROT_PROGRESSION_ANALYTICS</span>
      </h3>
      
      <div className="flex-grow w-full select-none">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: -25 }}>
            {/* Gradients */}
            <defs>
              <linearGradient id="chartNeonGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00f3ff" stopOpacity={0.4}/>
                <stop offset="95%" stopColor="#b026ff" stopOpacity={0.0}/>
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="4 4" stroke="rgba(255,255,255,0.06)" vertical={false} />
            
            <XAxis 
              dataKey="date" 
              stroke="rgba(255,255,255,0.3)" 
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10, fontFamily: 'Fira Code, monospace' }}
              dy={12}
              axisLine={false}
              tickLine={false}
            />
            
            <YAxis 
              stroke="rgba(255,255,255,0.3)" 
              tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 10, fontFamily: 'Fira Code, monospace' }}
              domain={[0, 100]}
              axisLine={false}
              tickLine={false}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(0, 243, 255, 0.25)', strokeWidth: 1.5 }} />
            
            <Area 
              type="monotone" 
              dataKey="score" 
              stroke="#00f3ff" 
              strokeWidth={3}
              fill="url(#chartNeonGlow)"
              dot={{ r: 4, fill: '#0a0a0f', stroke: '#00f3ff', strokeWidth: 2, filter: 'drop-shadow(0 0 3px #00f3ff)' }}
              activeDot={{ r: 6, fill: '#ff00aa', stroke: '#fff', strokeWidth: 2, filter: 'drop-shadow(0 0 5px #ff00aa)' }}
              animationDuration={1500}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

export default DashboardChart;
