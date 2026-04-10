import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

const ProfileSetup = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  
  const [education, setEducation] = useState(user?.education || '');
  const [currentSkill, setCurrentSkill] = useState('');
  const [skills, setSkills] = useState(user?.skills || []);

  const handleAddSkill = (e) => {
    e.preventDefault();
    if (currentSkill.trim() && !skills.includes(currentSkill.trim())) {
      setSkills([...skills, currentSkill.trim()]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(s => s !== skillToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ education, skills });
    navigate('/home');
  };

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200"
      >
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Complete Your Profile</h2>
        <p className="text-slate-500 mb-8">Tell us a bit about yourself so we can match you with the best internships.</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Current Education / University</label>
            <input 
              type="text" 
              required
              className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
              placeholder="e.g. B.S. Computer Science at Stanford"
              value={education}
              onChange={(e) => setEducation(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Your Skills</label>
            <div className="flex gap-2 mb-3">
              <input 
                type="text" 
                className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all outline-none"
                placeholder="e.g. React, Python, UI Design"
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleAddSkill(e) }}
              />
              <button 
                type="button"
                onClick={handleAddSkill}
                className="bg-slate-100 text-slate-700 p-3 rounded-lg hover:bg-slate-200 transition-colors"
              >
                <Plus size={24} />
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span key={index} className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium">
                  {skill}
                  <button type="button" onClick={() => removeSkill(skill)} className="hover:bg-primary/20 rounded-full p-0.5">
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            className="w-full py-4 mt-4 bg-primary text-white font-bold rounded-lg hover:bg-primary-hover shadow-lg transition-all active:scale-[0.98]"
          >
            Save Profile & Continue
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default ProfileSetup;
