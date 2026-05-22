import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Terminal, Loader2, ShieldCheck } from 'lucide-react';
import toast from 'react-hot-toast';
import useAuthStore from '../store/useAuthStore';
import PageTransition from '../components/PageTransition';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await login(email, password);
      toast.success('Authentication Successful');
      navigate(from, { replace: true });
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
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue" />
          <div className="absolute top-0 right-0 w-24 h-24 bg-neon-blue/5 rounded-full blur-[40px] pointer-events-none" />

          {/* Header Title */}
          <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2.5 text-neon-blue font-mono">
              <Terminal className="text-neon-blue w-6 h-6 animate-pulse" />
              <span className="text-sm font-bold tracking-widest">SYS_AUTHENTICATION</span>
            </div>
            <ShieldCheck className="w-4 h-4 text-neon-green" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
    Password Key
  </label>

  <input 
    type="password" 
    required
    value={password}
    onChange={(e) => setPassword(e.target.value)}
    className="input-field" 
    placeholder="••••••••"
    disabled={isSubmitting}
  />
</div>

            <button 
              type="submit" 
              className="btn-primary w-full flex items-center justify-center py-3.5 uppercase font-mono tracking-widest text-xs"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <Loader2 className="w-4 h-4 animate-spin text-white" />
              ) : (
                'CONNECT ENTITY'
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-xs font-mono text-gray-500 uppercase tracking-wide">
            Unregistered Entity?{' '}
            <Link to="/register" className="text-neon-purple hover:text-neon-pink hover:underline transition-colors font-bold">
              Initialize System
            </Link>
          </p>
        </motion.div>
      </div>
    </PageTransition>
  );
};

export default Login;
