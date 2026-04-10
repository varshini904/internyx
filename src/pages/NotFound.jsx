import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ghost, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center flex-1 min-h-[calc(100vh-80px)] px-4">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <motion.div 
          initial={{ y: 0 }}
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="flex justify-center mb-8 text-slate-300"
        >
          <Ghost size={120} strokeWidth={1} />
        </motion.div>
        
        <h1 className="text-6xl md:text-8xl font-extrabold text-slate-900 tracking-tighter mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-slate-700 mb-4">Page Not Found</h2>
        <p className="text-slate-500 text-lg mb-10 max-w-md mx-auto">
          The page you are looking for does not exist, has been moved, or is temporarily unavailable.
        </p>
        
        <Link 
          to="/" 
          className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-semibold rounded-xl hover:bg-primary-hover transition-colors shadow-lg shadow-primary/20"
        >
          <ArrowLeft size={20} /> Back to Home
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;
