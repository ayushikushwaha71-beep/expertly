import { NavLink } from 'react-router-dom';
import { Bell } from 'lucide-react';

const TopNavbar = () => {
  return (
    <header className="bg-surface/60 backdrop-blur-3xl border-b border-white/20 w-full top-0 sticky shadow-2xl flex justify-between items-center px-[32px] h-20 z-50">
      <div className="flex items-center gap-4">
        <span className="font-display-lg text-[32px] bg-gradient-to-r from-primary to-tertiary bg-clip-text text-transparent font-bold tracking-tight">
          EXPERTLY
        </span>
      </div>
      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-8 text-on-surface-variant font-label-md">
          <NavLink to="/dashboard" className={({isActive}) => `transition-colors ${isActive ? 'text-primary' : 'hover:text-primary'}`}>Dashboard</NavLink>
          <NavLink to="/experts" className={({isActive}) => `transition-colors ${isActive ? 'text-primary' : 'hover:text-primary'}`}>Experts</NavLink>
          <NavLink to="/bookings" className={({isActive}) => `transition-colors ${isActive ? 'text-primary' : 'hover:text-primary'}`}>Bookings</NavLink>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-primary scale-95 duration-200 hover:scale-100">
            <Bell size={24} />
          </button>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-primary/30 cursor-pointer hover:border-primary transition-colors">
            <img 
              alt="Alex Rivera" 
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAljbs9s6ee59YQMiubsXw-W4TaLM_YVSE9FdsYDbDI9o_uDKmwup6XaRo2GlAOFkd1Tcfatubz5T5iY7u339ngbINR73ukaogNm8khAm3GZsC8KcgLJEBdxOB4hiQkRY0iD0CE03eEr8tPT2eLuB7J887lR35u1nKQFHOaTfrrezISsBKZH1B9DG5_HJ-Mu8fen_ySmGRTj_xPtsoelAJac48BZ6dmLp5QseSR_F83b30FAfru02RlkxOmfOS06SP-jopLVScvSdEo" 
            />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
