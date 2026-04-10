import { useParams, Link, useNavigate } from 'react-router-dom';
import { useInternship } from '../context/InternshipContext';
import { MapPin, Building, Clock, ArrowLeft, Calendar, Bookmark, BookmarkCheck, CheckCircle } from 'lucide-react';
import { formatCurrency } from '../utils/helpers';
import { motion } from 'framer-motion';

const InternshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getInternshipById, isSaved, toggleSaveInternship, isApplied, applyInternship } = useInternship();
  
  const internship = getInternshipById(id);
  
  if (!internship) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Internship not found</h2>
        <Link to="/internships" className="px-6 py-3 bg-primary text-white font-medium rounded-lg">Browse Internships</Link>
      </div>
    );
  }

  const saved = isSaved(internship.id);
  const applied = isApplied(internship.id);

  const handleApply = () => {
    if (!applied) {
      applyInternship(internship.id);
    }
  };

  return (
    <main className="w-full">
      <section className="bg-white border-b border-slate-200 pt-8 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-slate-500 hover:text-slate-800 font-medium mb-8 transition-colors"
          >
            <ArrowLeft size={18} /> Back
          </button>
          
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3">{internship.title}</h1>
              <div className="flex items-center gap-2 text-xl text-slate-600 font-medium mb-6">
                <Building size={22} className="text-slate-400" />
                {internship.company}
              </div>
              <div className="flex flex-wrap gap-4 text-slate-600 text-sm font-medium">
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full"><MapPin size={16} /> {internship.location}</div>
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full"><Clock size={16} /> {internship.duration}</div>
                <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full"><Calendar size={16} /> Posted: {internship.postedDate}</div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col md:items-end gap-4 mt-4 md:mt-0"
            >
              <div className="text-3xl font-extrabold text-primary">
                {formatCurrency(internship.stipend)} <span className="text-lg text-slate-500 font-medium">/ mo</span>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <button 
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-lg border-2 font-medium transition-all ${saved ? 'border-primary text-primary bg-primary/5' : 'border-slate-200 text-slate-700 hover:border-slate-300'}`}
                  onClick={() => toggleSaveInternship(internship.id)}
                >
                  {saved ? <><BookmarkCheck size={20} fill="currentColor" /> Saved</> : <><Bookmark size={20} /> Save</>}
                </button>
                <button 
                  className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-8 py-3 rounded-lg font-bold transition-all shadow-sm ${applied ? 'bg-emerald-500 text-white cursor-default' : 'bg-primary text-white hover:bg-primary-hover hover:-translate-y-0.5'}`}
                  onClick={handleApply}
                  disabled={applied}
                >
                  {applied ? <><CheckCircle size={20} /> Applied</> : 'Apply Now'}
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 max-w-3xl">
            <div className="glass-panel p-8 mb-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">About the Role</h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">{internship.description}</p>
            </div>

            <div className="glass-panel p-8">
              <h3 className="text-xl font-bold text-slate-900 mb-4">Skills & Requirements</h3>
              <div className="flex flex-wrap gap-2">
                {internship.tags.map((tag, idx) => (
                  <span key={idx} className="px-4 py-2 bg-primary/10 text-primary font-semibold rounded-lg text-sm">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <aside className="w-full lg:w-80 shrink-0">
            <div className="glass-panel p-6 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Quick Summary</h3>
              
              <div className="space-y-4">
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Work Type</div>
                  <div className="font-medium text-slate-800">{internship.type}</div>
                </div>
                
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Duration</div>
                  <div className="font-medium text-slate-800">{internship.duration}</div>
                </div>
                
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Stipend</div>
                  <div className="font-medium text-slate-800">{formatCurrency(internship.stipend)} / month</div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
};

export default InternshipDetails;
