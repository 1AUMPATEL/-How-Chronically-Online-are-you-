import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Activity, LogOut, Menu, X, Shield, Award } from 'lucide-react';
import useAuthStore from '../store/useAuthStore';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Leaderboard', path: '/leaderboard', icon: <Award className="w-4 h-4" /> },
    ...(isAuthenticated ? [{ name: 'Dashboard', path: '/dashboard', icon: <Shield className="w-4 h-4" /> }] : []),
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/60 backdrop-blur-md border-b border-white/10 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <Activity className="h-7 w-7 text-neon-purple group-hover:text-neon-blue transition-colors duration-300 animate-pulse" />
            <span className="font-mono font-black text-lg tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-neon-purple via-neon-pink to-neon-blue">
              CHRONICALLY_ONLINE
            </span>
          </Link>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link 
                key={link.path}
                to={link.path} 
                className={`relative font-mono text-sm tracking-wider transition-all duration-300 px-3 py-2 flex items-center space-x-1.5 ${
                  isActive(link.path) 
                    ? 'text-white font-bold glow-text-blue' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {link.icon}
                <span>{link.name}</span>
                {isActive(link.path) && (
                  <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-blue to-neon-purple shadow-[0_0_8px_#00f3ff]" />
                )}
              </Link>
            ))}
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4 border-l border-white/10 pl-6">
                <span className="text-xs font-mono text-gray-500">
                  ENTITY: <span className="text-neon-green font-bold uppercase">{user?.username || 'GUEST'}</span>
                </span>
                <button 
                  onClick={handleLogout}
                  className="flex items-center space-x-1 text-xs font-mono font-bold text-neon-pink hover:text-white bg-neon-pink/10 hover:bg-neon-pink/30 border border-neon-pink/30 px-3 py-1.5 rounded-lg transition-all duration-300 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>DISCONNECT</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-4 border-l border-white/10 pl-6">
                <Link to="/login" className="text-gray-300 hover:text-white font-mono text-sm tracking-wide transition-colors">
                  Login
                </Link>
                <Link to="/register" className="btn-primary py-2 text-xs uppercase font-mono tracking-widest">
                  Initialize
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-gray-400 hover:text-white focus:outline-none cursor-pointer p-1"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-6 w-6 text-neon-pink" /> : <Menu className="h-6 w-6 text-neon-blue" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-black/95 border-b border-white/10 py-6 px-4 flex flex-col space-y-4 shadow-2xl backdrop-blur-lg animate-fade-in">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`font-mono text-base tracking-wider py-2.5 px-4 rounded-xl flex items-center space-x-3 transition-colors ${
                isActive(link.path)
                  ? 'bg-neon-blue/10 text-white font-bold border-l-4 border-neon-blue'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}

          {isAuthenticated ? (
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-4">
              <span className="text-xs font-mono text-gray-500">
                LOGGED_AS: <span className="text-neon-green font-bold uppercase">{user?.username}</span>
              </span>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 text-sm font-mono font-bold text-neon-pink bg-neon-pink/10 hover:bg-neon-pink/20 border border-neon-pink/30 py-2.5 rounded-xl transition-all duration-300 cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                <span>DISCONNECT ENTITY</span>
              </button>
            </div>
          ) : (
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-4">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="w-full text-center text-gray-300 hover:text-white font-mono py-2.5 border border-white/10 rounded-xl"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="btn-primary w-full text-center py-2.5 font-mono"
              >
                INITIALIZE
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
