import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="text-slate-600 dark:text-slate-400">
          © {new Date().getFullYear()} Ilham Hibatul Wafi. Made With <span className="text-red-500">❤</span>.
        </p>
      </div>
    </footer>
  );
};

export default Footer;