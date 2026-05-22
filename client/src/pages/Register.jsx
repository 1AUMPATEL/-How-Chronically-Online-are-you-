import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Loader2, ShieldAlert } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/useAuthStore';
import PageTransition from '../components/PageTransition';

const Register = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const register = useAuthStore((state) => state.register);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await register(username, email, password);
      toast.success('Registration Complete');
      navigate('/dashboard');
    } catch (error) {
      setIsSubmitting(false);
    }
  };

  return (
    <PageTransition>
      <div className="flex-grow flex items-center justify-center px-4 py-12 select-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card w-full max-w-md p-8 relative bg-black/45 border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
        >
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neon-pink to-neon-purple" />
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-purple/5 rounded-full blur-[40px] pointer-events-none" />

          {/* Title Header */}
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2.5 text-neon-pink font-mono">
              <UserPlus className="text-neon-pink w-6 h-6 animate-pulse" />
              <span className="text-sm font-bold tracking-widest">SYS_REGISTRATION</span>
            </div>
            <ShieldAlert className="w-4 h-4 text-neon-pink" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 font-bold">
                Entity Identifier Name
              </label>
              <input 
                type="text" 
                required
                minLength={3}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="input-field" 
                placeholder="e.g. DoomscrollLord"
                disabled={isSubmitting}
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 font-bold">
                Identity Mail Link
              </label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field" 
                placeholder="identity@void.net"
                disabled={isSubmitting}
              />
            </div>
            
            <div>
              <label className="block text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 font-bold">
                Access Code Key
              </label>
              <input 
                type="password" 
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field" 
                placeholder="•••••••• (Min 6 chars)"
                disabled={isSubmitting}
              />
            </div>

            <button 
              type="submit" 
              className="btn-primary w-full flex items-center justify-center py-3.5 uppercase font-mono tracking-widest text-xs !from-neon-pink !to-neon-purple hover:!shadow-[0_0_20px_rgba(255,0,170,0.5)]"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                'INITIALIZE PROTOCOL'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-mono text-gray-500 uppercase tracking-wide">
            Already registered?{' '}
            <Link to="/login" className="text-neon-blue hover:text-white transition-colors font-bold hover:underline">
              Authenticate Entity
            </Link>
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Register;
