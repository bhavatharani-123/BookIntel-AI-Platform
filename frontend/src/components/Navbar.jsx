import { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-[0_4px_30px_rgb(0,0,0,0.05)] border-b border-gray-100' : 'bg-white border-b border-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-3xl mr-2">📚</span>
            <span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent tracking-tight">BookIntel</span>
          </div>
          <div className="flex items-center space-x-2 md:space-x-4">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl text-sm font-bold transition-all ${isActive ? 'bg-blue-50 text-primary border border-blue-100 shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent'}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink 
              to="/ask" 
              className={({ isActive }) => 
                `px-4 py-2 rounded-xl text-sm font-bold transition-all flex items-center ${isActive ? 'bg-primary text-white shadow-md' : 'text-gray-600 border border-gray-200 hover:bg-gray-50 hover:text-gray-900 hover:border-gray-300 shadow-sm'}`
              }
            >
              <span className="mr-1.5">{/* Sparkle element */}✨</span> Ask AI
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
