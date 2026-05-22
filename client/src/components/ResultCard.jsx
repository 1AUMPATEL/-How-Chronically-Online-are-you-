import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, Share2, AlertTriangle, ShieldAlert } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';
import ScoreCircle from './ScoreCircle';
import RadarAnalytics from './RadarAnalytics';
import RoastCard from './RoastCard';
import toast from 'react-hot-toast';

const ResultCard = ({ result }) => {
  const cardRef = useRef(null);
  const { user } = useAuthStore();

  // Instant HTML5 Canvas Cyber ID Card Exporter
  const handleDownload = () => {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 480;
      const ctx = canvas.getContext('2d');
      
      const username = user?.username || 'LOGGED_ENTITY';
      const score = result.score;
      const archetype = result.personalityType || 'INSUFFICIENT_DATA';
      const danger = result.dangerLevel || 'MODERATE';
      const meme = result.memeIQ || 50;
      const advice = result.advice || 'Touch grass immediately.';
      
      // Determine neon colors
      const neonColor = score >= 80 ? '#ff00aa' : score >= 50 ? '#b026ff' : '#00f3ff';
      const secondaryColor = '#00f3ff';

      // 1. Sleek Cyber Background Gradient
      const grad = ctx.createLinearGradient(0, 0, 800, 480);
      grad.addColorStop(0, '#0d0d18');
      grad.addColorStop(1, '#050508');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 800, 480);
      
      // 2. Cyber Mesh Overlay Grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = 40;
      for (let x = 0; x < 800; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 480);
        ctx.stroke();
      }
      for (let y = 0; y < 480; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(800, y);
        ctx.stroke();
      }
      
      // 3. Glowing Cyber Borders
      ctx.strokeStyle = neonColor;
      ctx.lineWidth = 4;
      ctx.shadowBlur = 15;
      ctx.shadowColor = neonColor;
      ctx.strokeRect(10, 10, 780, 460);
      ctx.shadowBlur = 0; // Reset blur for text
      
      // 4. Branding & Header
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 22px Courier New';
      ctx.fillText('CHRONICALLY ONLINE REGISTRY', 40, 52);
      
      ctx.fillStyle = neonColor;
      ctx.font = 'bold 11px Courier New';
      ctx.fillText('CITIZEN BRAINROT IDENTIFICATION CARD // SYS_V2.0', 40, 72);
      
      // Top Right Fake Barcode Decor
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      for (let i = 0; i < 35; i++) {
        const barWidth = Math.random() * 4 + 1;
        const xPos = 580 + i * 5;
        ctx.fillRect(xPos, 34, barWidth, 42);
      }
      
      // Grid Divider Line
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(40, 95);
      ctx.lineTo(760, 95);
      ctx.stroke();
      
      // 5. Drawing Info Columns
      // Subject Name
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = 'bold 9px Courier New';
      ctx.fillText('REGISTERED ENTITY', 40, 130);
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 19px Courier New';
      ctx.fillText(username.toUpperCase(), 40, 152);
      
      // Personality Archetype
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = 'bold 9px Courier New';
      ctx.fillText('INTERNET personalidad ARCHETYPE', 40, 202);
      ctx.fillStyle = neonColor;
      ctx.font = 'bold 17px Courier New';
      ctx.fillText(archetype.toUpperCase(), 40, 224);
      
      // AI System Advice
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = 'bold 9px Courier New';
      ctx.fillText('SYSTEM TREATMENT ADVICE LOG', 40, 274);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.font = 'italic 12px Courier New';
      
      // Simple text wrap logic for advice
      const firstLine = advice.length > 52 ? advice.substring(0, 52) + '-' : advice;
      const secondLine = advice.length > 52 ? advice.substring(52) : '';
      ctx.fillText(`"${firstLine}"`, 40, 296);
      if (secondLine) {
        ctx.fillText(` ${secondLine}"`, 40, 314);
      }
      
      // 6. Draw Score circular telemetry meter on right
      const cx = 600;
      const cy = 250;
      
      // Track Ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.arc(cx, cy, 70, 0, Math.PI * 2);
      ctx.stroke();
      
      // Active Radial Gauge
      ctx.strokeStyle = neonColor;
      ctx.lineWidth = 10;
      ctx.shadowBlur = 10;
      ctx.shadowColor = neonColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 70, -Math.PI / 2, -Math.PI / 2 + (score / 100) * (Math.PI * 2));
      ctx.stroke();
      ctx.shadowBlur = 0;
      
      // Center Numbers
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 45px Courier New';
      ctx.textAlign = 'center';
      ctx.fillText(score.toString(), cx, cy + 8);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.font = 'bold 10px Courier New';
      ctx.fillText('DAMAGE', cx, cy + 26);
      ctx.textAlign = 'left'; // Reset alignment
      
      // 7. Banners
      // Danger Status
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = 'bold 9px Courier New';
      ctx.fillText('DIAGNOSTIC STATUS', 40, 360);
      ctx.fillStyle = score >= 80 ? '#ff00aa' : score >= 50 ? '#b026ff' : '#39ff14';
      ctx.font = 'bold 15px Courier New';
      ctx.fillText(danger.toUpperCase(), 40, 380);
      
      // Meme IQ Index
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.font = 'bold 9px Courier New';
      ctx.fillText('MEME CULTURE IQ', 230, 360);
      ctx.fillStyle = secondaryColor;
      ctx.font = 'bold 15px Courier New';
      ctx.fillText(`${meme} IQ`, 230, 380);
      
      // Bottom fake barcode lines
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      for (let i = 0; i < 90; i++) {
        const lineW = Math.random() * 2 + 1;
        const xPos = 40 + i * 4;
        ctx.fillRect(xPos, 420, lineW, 25);
      }
      
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.font = 'bold 8px Courier New';
      ctx.fillText('SYS.ID: ' + Math.random().toString(36).substring(7).toUpperCase() + ' // REGISTRY_SECURE', 420, 435);

      // Trigger instant browser download trigger
      const link = document.createElement('a');
      link.download = `BRAINROT_ID_${username}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
      toast.success('System Identification PNG saved');
    } catch (e) {
      console.error(e);
      toast.error('Failed to generate PNG Card exporter');
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Result link copied to console clipboard!');
  };

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center px-2 md:px-4 select-none">
      <motion.div 
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full glass-card border border-white/10 p-6 md:p-10 mb-8 relative bg-black/45 backdrop-blur-xl shadow-2xl"
      >
        {/* Futuristic Card Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/10 pb-6 mb-8 gap-4 font-mono">
          <div>
            <h2 className="text-lg md:text-xl font-bold tracking-widest text-white flex items-center space-x-2">
              <ShieldAlert className="w-5 h-5 text-neon-pink animate-pulse" />
              <span>INTERNET_DAMAGE_REPORT</span>
            </h2>
            <p className="text-neon-blue text-xs mt-1 font-bold">REGISTRY: SECURE_DATA_FEED</p>
          </div>
          <div className="text-left sm:text-right text-[10px] text-gray-500 uppercase space-y-1">
            <p>DATE: {new Date().toLocaleDateString()}</p>
            <p>DIAGNOSTIC: <span className="text-neon-pink font-bold">COMPROMISED</span></p>
          </div>
        </div>

        {/* Score & Radar Charts section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center border-b border-white/10 pb-8 mb-8">
          <div className="flex flex-col items-center justify-center">
            <ScoreCircle score={result.score} />
            <div className="mt-4 flex space-x-12 text-center font-mono">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Meme Literacy</p>
                <p className="text-2xl font-bold text-neon-blue glow-text-blue">{result.memeIQ} IQ</p>
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-1">Danger rating</p>
                <p className="text-2xl font-bold text-neon-pink glow-text-pink uppercase">{result.dangerLevel}</p>
              </div>
            </div>
          </div>
          
          <div className="flex flex-col items-center justify-center">
            <h3 className="text-xs font-mono text-gray-500 uppercase tracking-widest text-center mb-4">BRAINROT_RADAR_ANALYSIS</h3>
            <RadarAnalytics data={result.categoryScores} />
          </div>
        </div>

        {/* Premium Cyber Danger Linear Scale */}
        <div className="mb-8 font-mono bg-black/30 border border-white/5 rounded-xl p-5 relative">
          <h3 className="text-xs text-gray-500 uppercase tracking-widest mb-4 flex items-center space-x-1.5">
            <AlertTriangle className="w-4 h-4 text-neon-pink" />
            <span>DAMAGE_DANGER_TELEMETRY</span>
          </h3>
          
          {/* Bar scale */}
          <div className="relative h-4 bg-white/5 rounded-full overflow-visible border border-white/10 flex">
            <div className="w-[20%] h-full bg-neon-green/30 rounded-l-full border-r border-black" />
            <div className="w-[30%] h-full bg-neon-blue/30 border-r border-black" />
            <div className="w-[30%] h-full bg-neon-purple/30 border-r border-black" />
            <div className="w-[20%] h-full bg-neon-pink/30 rounded-r-full" />
            
            {/* Sliding neon cursor needle */}
            <motion.div 
              initial={{ left: '0%' }}
              animate={{ left: `${result.score}%` }}
              transition={{ delay: 0.6, duration: 1.2, ease: 'easeOut' }}
              className="absolute -top-1.5 w-4 h-7 -translate-x-1/2 flex flex-col items-center pointer-events-none"
            >
              <div className="w-1 h-5 bg-white border border-neon-blue shadow-[0_0_8px_#00f3ff] rounded-full z-10" />
              <div className="w-2.5 h-2.5 bg-neon-blue rounded-full absolute -bottom-0.5 animate-ping" />
            </motion.div>
          </div>
          
          {/* Scale Markers */}
          <div className="flex justify-between text-[9px] text-gray-500 mt-2 uppercase tracking-wide px-1 select-none">
            <span className="text-neon-green">Safe</span>
            <span className="text-neon-blue">Moderate</span>
            <span className="text-neon-purple">High</span>
            <span className="text-neon-pink">Terminal</span>
          </div>
        </div>

        {/* Real-time typed Roast Block */}
        <div>
          <RoastCard 
            roast={result.roast} 
            personalityType={result.personalityType}
            dangerLevel={result.dangerLevel}
          />
        </div>
      </motion.div>

      {/* Exporter Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md px-4">
        <button 
          onClick={handleDownload} 
          className="btn-primary flex-1 flex items-center justify-center space-x-2 text-sm uppercase py-3.5"
        >
          <Download className="w-4 h-4" />
          <span>Save ID Card PNG</span>
        </button>
        <button 
          onClick={handleShare} 
          className="btn-outline flex items-center justify-center px-6 py-3.5"
          aria-label="Share Link"
        >
          <Share2 className="w-5 h-5 text-neon-purple group-hover:text-white" />
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
