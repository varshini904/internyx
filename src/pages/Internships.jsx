import { useState } from 'react';
import { useInternship } from '../context/InternshipContext';
import SearchBar from '../components/SearchBar';
import FilterPanel from '../components/FilterPanel';
import InternshipCard from '../components/InternshipCard';
import { motion } from 'framer-motion';

const Internships = () => {
  const { internships } = useInternship();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ type: '', minStipend: 0 });

  // Filter application
  const filteredInternships = internships.filter(internship => {
    const searchMatch = searchQuery === '' || 
      internship.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      internship.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      internship.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

    const typeMatch = filters.type === '' || internship.type === filters.type;
    const stipendVal = parseInt(internship.stipend);
    const stipendMatch = stipendVal >= (filters.minStipend || 0);

    return searchMatch && typeMatch && stipendMatch;
  });

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
      <div className="mb-10">
        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Find Your Next Internship</h1>
        <p className="text-slate-500 text-lg">Explore {filteredInternships.length} opportunities that match your skills.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        <aside className="w-full lg:w-72 shrink-0">
          <FilterPanel filters={filters} setFilters={setFilters} />
        </aside>
        
        <div className="flex-1">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredInternships.length > 0 ? (
              filteredInternships.map((internship, i) => (
                <InternshipCard key={internship.id} internship={internship} index={i} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="col-span-full glass-panel flex flex-col items-center justify-center p-12 text-center"
              >
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                  <span className="text-3xl">🔍</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">No internships found</h3>
                <p className="text-slate-500 max-w-sm">Try exploring different keywords or adjusting your filters to find more opportunities.</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Internships;
