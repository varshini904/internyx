const FilterPanel = ({ filters, setFilters }) => {
  
  const handleTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      type: prev.type === type ? "" : type // toggle filter
    }));
  };

  return (
    <div className="glass-panel p-6 space-y-8 sticky top-24">
      <div>
        <h4 className="text-sm font-bold text-slate-900 tracking-wider uppercase mb-4">Work Type</h4>
        <div className="flex flex-col gap-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={filters.type === 'Remote'}
              onChange={() => handleTypeChange('Remote')}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 transition-all"
            />
            <span className="text-slate-700 font-medium group-hover:text-primary transition-colors">Remote</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={filters.type === 'Hybrid'}
              onChange={() => handleTypeChange('Hybrid')}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 transition-all"
            />
            <span className="text-slate-700 font-medium group-hover:text-primary transition-colors">Hybrid</span>
          </label>
          <label className="flex items-center gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              checked={filters.type === 'On-site'}
              onChange={() => handleTypeChange('On-site')}
              className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 transition-all"
            />
            <span className="text-slate-700 font-medium group-hover:text-primary transition-colors">On-site</span>
          </label>
        </div>
      </div>

      <div>
        <h4 className="text-sm font-bold text-slate-900 tracking-wider uppercase mb-4">Minimum Stipend</h4>
        <input 
          type="range" 
          min="0" max="100000" step="10000" 
          value={filters.minStipend || 0}
          onChange={(e) => setFilters(prev => ({...prev, minStipend: parseInt(e.target.value)}))}
          className="w-full accent-primary"
        />
        <div className="text-sm font-bold text-primary mt-2">
          ₹{filters.minStipend || 0}+
        </div>
      </div>
      
      <button 
        className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-lg transition-all"
        onClick={() => setFilters({ type: "", minStipend: 0 })}
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterPanel;
