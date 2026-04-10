import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';
import { User, LogOut, Edit3 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto py-12 px-4 w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-slate-200 mb-8 gap-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <User size={48} />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900">{user.name}</h1>
              <p className="text-slate-500 text-lg">{user.email}</p>
            </div>
          </div>
          <div className="flex gap-3 w-full md:w-auto">
            <Link to="/profile-setup" className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors">
              <Edit3 size={18} /> Edit
            </Link>
            <button 
              onClick={handleLogout}
              className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 bg-red-50 text-red-600 font-medium rounded-lg hover:bg-red-100 transition-colors"
            >
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Education</h2>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              {user.education ? (
                <p className="font-medium text-slate-800">{user.education}</p>
              ) : (
                <p className="text-slate-500 italic">Not specified</p>
              )}
            </div>
          </div>
          
          <div>
            <h2 className="text-xl font-bold text-slate-900 mb-4">Top Skills</h2>
            <div className="flex flex-wrap gap-2">
              {user.skills && user.skills.length > 0 ? (
                user.skills.map((skill, index) => (
                  <span key={index} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-slate-500 italic">No skills added yet</p>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
