import { Menu, ChevronDown, User } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onApplyClick: () => void;
}

export default function Navbar({ onApplyClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const handleAuthClick = () => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-4 bg-black/80 backdrop-blur-md border-b border-white/10">
      <div className="relative z-10 flex items-center justify-between max-w-7xl mx-auto">
        <div 
          onClick={() => scrollTo('home')}
          className="text-lg md:text-xl font-display font-black tracking-widest uppercase cursor-pointer flex items-center space-x-2"
        >
          <div className="w-8 h-8 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded flex items-center justify-center text-black shadow-[0_0_15px_rgba(16,185,129,0.5)]">
            L
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-emerald-100 to-emerald-400 drop-shadow-[0_2px_10px_rgba(16,185,129,0.2)]">Lamusa Digital</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 font-medium text-sm text-zinc-300">
          <button onClick={() => scrollTo('loans')} className="hover:text-white transition-colors flex items-center space-x-1 group">
            <span>Loans</span>
          </button>
          <button onClick={() => scrollTo('thrift-details')} className="hover:text-white transition-colors flex items-center space-x-1 group">
            <span>Thrift</span>
          </button>
          <button onClick={() => scrollTo('impact')} className="hover:text-white transition-colors flex items-center space-x-1 group">
            <span>Impact</span>
          </button>
        </div>
        
        <div className="flex items-center space-x-4">
          <button 
            onClick={handleAuthClick}
            className="hidden md:flex items-center text-zinc-300 hover:text-white transition-colors text-sm font-medium mr-2"
          >
            <User className="w-4 h-4 mr-1" />
            {user ? 'Dashboard' : 'Sign In'}
          </button>
          <button 
            onClick={onApplyClick}
            className="hidden md:block bg-white text-black hover:bg-zinc-200 px-5 py-2.5 rounded-lg transition-colors text-sm font-semibold"
          >
            Apply Now
          </button>
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white hover:bg-white/10 p-2 rounded transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-zinc-900 border-b border-white/10 p-4 flex flex-col space-y-4 md:hidden z-40"
          >
            <button onClick={() => scrollTo('loans')} className="text-left text-zinc-300 hover:text-white py-2 font-medium">Loans</button>
            <button onClick={() => scrollTo('thrift-details')} className="text-left text-zinc-300 hover:text-white py-2 font-medium">Thrift</button>
            <button onClick={() => scrollTo('impact')} className="text-left text-zinc-300 hover:text-white py-2 font-medium">Impact</button>
            <div className="h-px bg-white/10 my-2" />
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                handleAuthClick();
              }}
              className="text-left text-zinc-300 hover:text-white py-2 font-medium flex items-center"
            >
              <User className="w-4 h-4 mr-2" />
              {user ? 'Dashboard' : 'Sign In'}
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onApplyClick();
              }}
              className="bg-emerald-500 text-black font-semibold py-3 rounded-lg w-full mt-2"
            >
              Apply Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
