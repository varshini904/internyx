import { useInternship } from '../context/InternshipContext';
import InternshipCard from '../components/InternshipCard';
import { BookmarkCheck, Send, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Dashboard = () => {
  const { internships, savedInternships, appliedInternships } = useInternship();
  
  const savedItems = internships.filter(i => savedInternships.includes(i.id));
  const appliedItems = internships.filter(i => appliedInternships.includes(i.id));

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">My Dashboard</h1>
        <p className="text-lg text-slate-500">Track and manage your applications and saved opportunities.</p>
      </div>

      <div className="space-y-16">
        <section>
          <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4">
            <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
              <Send size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Applied Internships <span className="text-lg text-slate-400 font-medium ml-2">({appliedItems.length})</span></h2>
          </div>
          
          {appliedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {appliedItems.map((internship, i) => (
                <InternshipCard key={internship.id} internship={internship} index={i} />
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-panel p-12 text-center rounded-2xl">
              <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 size={32} className="text-slate-400" />
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-2">No applications yet</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">You haven't applied to any internships yet. Start exploring and taking action!</p>
              <Link to="/internships" className="px-6 py-3 bg-primary text-white font-semibold rounded-lg hover:bg-primary-hover transition-colors">
                Explore Roles
              </Link>
            </motion.div>
          )}
        </section>

        <section>
          <div className="flex items-center gap-3 mb-6 border-b border-slate-200 pb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <BookmarkCheck size={24} />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Saved For Later <span className="text-lg text-slate-400 font-medium ml-2">({savedItems.length})</span></h2>
          </div>
          
          {savedItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedItems.map((internship, i) => (
                <InternshipCard key={internship.id} internship={internship} index={i} />
              ))}
            </div>
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-12 text-center border-2 border-dashed border-slate-200 rounded-2xl">
              <p className="text-slate-500 mb-4 font-medium">You haven't saved any internships.</p>
              <Link to="/internships" className="text-primary font-bold hover:underline">
                Find Internships
              </Link>
            </motion.div>
          )}
        </section>
      </div>
    </main>
  );
};

export default Dashboard;
