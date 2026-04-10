import { createContext, useContext, useState, useEffect } from "react";
import internshipsData from "../data/internships.js";

const InternshipContext = createContext();

export const useInternship = () => useContext(InternshipContext);

export const InternshipProvider = ({ children }) => {
  const [internships, setInternships] = useState(internshipsData);
  const [savedInternships, setSavedInternships] = useState([]);
  const [appliedInternships, setAppliedInternships] = useState([]);

  // Load from mock DB (localStorage)
  useEffect(() => {
    const saved = localStorage.getItem('internyx_saved');
    const applied = localStorage.getItem('internyx_applied');
    if (saved) setSavedInternships(JSON.parse(saved));
    if (applied) setAppliedInternships(JSON.parse(applied));
  }, []);

  const saveToStorage = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
  };

  const toggleSaveInternship = (internshipId) => {
    setSavedInternships((prev) => {
      const newState = prev.includes(internshipId) 
        ? prev.filter(id => id !== internshipId)
        : [...prev, internshipId];
      saveToStorage('internyx_saved', newState);
      return newState;
    });
  };

  const applyInternship = (internshipId) => {
    setAppliedInternships((prev) => {
      if (prev.includes(internshipId)) return prev;
      const newState = [...prev, internshipId];
      saveToStorage('internyx_applied', newState);
      return newState;
    });
  };

  const getInternshipById = (id) => {
    return internships.find(i => i.id === id);
  };

  const isSaved = (id) => savedInternships.includes(id);
  const isApplied = (id) => appliedInternships.includes(id);

  const value = {
    internships,
    savedInternships,
    appliedInternships,
    toggleSaveInternship,
    applyInternship,
    getInternshipById,
    isSaved,
    isApplied
  };

  return (
    <InternshipContext.Provider value={value}>
      {children}
    </InternshipContext.Provider>
  );
};
