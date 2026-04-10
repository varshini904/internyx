import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Briefcase, LayoutDashboard, Search, User, Menu, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  // Desktop Links Definition
  const renderNavLinks = () => {
    if (user) {
      if (!user.needsSetup) {
        return (
          <>
            <NavLink to="/home" onClick={closeMenu} className={({isActive}) => isActive ? "text-primary font-semibold block py-2 md:py-0" : "text-slate-600 font-medium hover:text-primary transition-colors block py-2 md:py-0"}>
              Home
            </NavLink>
            <NavLink to="/internships" onClick={closeMenu} className={({isActive}) => isActive ? "flex items-center gap-1 text-primary font-semibold py-2 md:py-0" : "flex items-center gap-1 text-slate-600 font-medium hover:text-primary transition-colors py-2 md:py-0"}>
              <Search size={18} className="hidden md:block"/> Browse
            </NavLink>
            <NavLink to="/dashboard" onClick={closeMenu} className={({isActive}) => isActive ? "flex items-center gap-1 text-primary font-semibold py-2 md:py-0" : "flex items-center gap-1 text-slate-600 font-medium hover:text-primary transition-colors py-2 md:py-0"}>
              <LayoutDashboard size={18} className="hidden md:block" /> Dashboard
            </NavLink>
            <NavLink to="/profile" onClick={closeMenu} className={({isActive}) => isActive ? "w-full md:w-10 h-10 md:rounded-full bg-primary/10 md:bg-primary/20 text-primary flex items-center justify-start md:justify-center px-4 md:px-0 rounded-lg font-semibold transition-colors mt-2 md:mt-0" : "w-full md:w-10 h-10 md:rounded-full md:bg-slate-100 text-slate-600 hover:bg-primary/10 hover:text-primary flex items-center justify-start md:justify-center px-4 md:px-0 rounded-lg font-medium transition-colors mt-2 md:mt-0"}>
              <User size={20} className="hidden md:block" /> <span className="md:hidden">Profile</span>
            </NavLink>
          </>
        );
      } else {
        return (
          <button onClick={handleLogout} className="text-slate-500 font-medium hover:text-red-500 transition-colors w-full text-left py-2 md:py-0">
            Logout
          </button>
        );
      }
    } else {
      return (
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-auto mt-4 md:mt-0">
          <Link to="/login" onClick={closeMenu} className="w-full md:w-auto text-slate-600 font-semibold hover:text-primary transition-colors py-2 md:py-0 text-center md:text-left">
            Log In
          </Link>
          <Link to="/signup" onClick={closeMenu} className="w-full md:w-auto px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover shadow-sm transition-all text-center">
            Sign Up
          </Link>
        </div>
      );
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to={user && !user.needsSetup ? "/home" : "/"} onClick={closeMenu} className="flex items-center gap-2 text-primary font-extrabold text-2xl tracking-tight z-50 relative">
          <Briefcase size={28} />
          Internyx
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {renderNavLinks()}
        </nav>

        {/* Mobile Hamburger Button */}
        <button 
          className="md:hidden p-2 text-slate-600 hover:text-primary transition-colors z-50 relative"
          onClick={toggleMenu}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-b border-slate-200 bg-white overflow-hidden"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              {renderNavLinks()}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
