import { Link } from 'react-router-dom';
import { MapPin, Building, Clock, Bookmark, BookmarkCheck } from 'lucide-react';
import { useInternship } from '../context/InternshipContext';
import { formatCurrency } from '../utils/helpers';
import { motion } from 'framer-motion';

const InternshipCard = ({ internship, index = 0 }) => {
  const { isSaved, toggleSaveInternship } = useInternship();
  const saved = isSaved(internship.id);

  const handleSave = (e) => {
    e.preventDefault();
    toggleSaveInternship(internship.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link to={`/internship/${internship.id}`} className="block h-full group">
        <div className="glass-panel p-6 flex flex-col h-full hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-primary transition-colors">{internship.title}</h3>
              <div className="text-slate-500 font-medium flex items-center gap-1.5">
                <Building size={16} />
                {internship.company}
              </div>
            </div>
            <button 
              className="p-2 rounded-full hover:bg-slate-100 transition-colors"
              onClick={handleSave}
              title={saved ? "Unsave" : "Save"}
            >
              {saved ? <BookmarkCheck className="text-primary" /> : <Bookmark className="text-slate-400" />}
            </button>
          </div>
          
          <div className="flex-1 flex flex-col gap-3 mb-6">
            <div className="flex items-center gap-2 text-slate-700 text-sm font-medium">
              <MapPin size={16} className="text-slate-400" />
              {internship.location} ({internship.type})
            </div>
            <div className="flex items-center gap-2 text-slate-700 text-sm font-medium">
              <Clock size={16} className="text-slate-400" />
              {internship.duration}
            </div>
            
            <div className="flex flex-wrap gap-2 mt-2">
              {internship.tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold tracking-wide">{tag}</span>
              ))}
              {internship.tags.length > 3 && (
                <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-xs font-bold tracking-wide">+{internship.tags.length - 3}</span>
              )}
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-auto pt-4 border-t border-slate-100">
            <div className="text-lg font-extrabold text-primary">
              {formatCurrency(internship.stipend)} <span className="text-sm font-medium text-slate-500">/ mo</span>
            </div>
            <span className="px-4 py-2 bg-slate-50 text-slate-900 group-hover:bg-primary group-hover:text-white font-semibold rounded-lg transition-colors text-sm">
              View Details
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default InternshipCard;
