const Footer = () => {
  return (
    <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="text-primary font-bold text-xl tracking-tight">Internyx</div>
        <div className="text-slate-500 text-sm font-medium">
          &copy; {new Date().getFullYear()} Internyx. Building careers, one internship at a time.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
