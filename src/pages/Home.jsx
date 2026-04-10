import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useInternship } from '../context/InternshipContext';
import { useAuth } from '../context/AuthContext';
import InternshipCard from '../components/InternshipCard';
import { motion } from 'framer-motion';

const Home = () => {
  const { internships } = useInternship();
  const { user } = useAuth();
  
  // Get featured internships
  const featuredInternships = internships.filter(internship => internship.featured).slice(0, 3);

  return (
    <main className="w-full">
      {/* Welcome Banner */}
      <section className="bg-gradient-to-r from-primary/10 to-transparent py-12 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl font-extrabold text-slate-900 mb-2">
              Welcome back, <span className="text-primary">{user?.name || 'Explorer'}</span>!
            </h1>
            <p className="text-lg text-slate-600">
              Ready to find your next career-defining move? Here's what's top right now.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Featured Roles</h2>
            <p className="text-slate-500 mt-1">Handpicked opportunities for you</p>
          </div>
          <Link to="/internships" className="hidden sm:flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
            View All <ArrowRight size={18} />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredInternships.map((internship, i) => (
            <InternshipCard key={internship.id} internship={internship} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center sm:hidden">
          <Link to="/internships" className="inline-flex items-center justify-center w-full px-6 py-3 bg-primary/10 text-primary font-semibold rounded-lg">
            View All Internships
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
