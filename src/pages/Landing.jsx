import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Briefcase, ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl"
      >
        <motion.div 
          className="inline-flex items-center justify-center p-4 bg-primary/10 rounded-full mb-6 text-primary"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        >
          <Briefcase size={48} />
        </motion.div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 mb-6">
          Unleash your <span className="text-primary">Potential</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto">
          The most powerful platform for students to find, track, and land their dream internships.
        </p>

        <motion.div 
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <Link 
            to="/signup" 
            className="w-full sm:w-auto px-8 py-4 bg-primary text-white font-semibold rounded-xl shadow-lg hover:bg-primary-hover hover:-translate-y-1 transition-all flex items-center justify-center gap-2 text-lg"
          >
            Get Started <ArrowRight size={20} />
          </Link>
          <Link 
            to="/login" 
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-800 font-semibold rounded-xl border border-slate-200 shadow-sm hover:bg-slate-50 transition-all text-lg"
          >
            Log In
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Landing;
