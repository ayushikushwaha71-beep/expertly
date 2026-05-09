import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Star, CalendarDays, History, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Experts', icon: Star, path: '/experts' },
    { name: 'Bookings', icon: CalendarDays, path: '/bookings' },
    { name: 'My Sessions', icon: History, path: '/sessions' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className="bg-surface-container/40 backdrop-blur-3xl border-r border-white/20 h-screen w-72 left-0 top-0 fixed hidden md:flex flex-col gap-4 py-8 shadow-inner z-40 mt-20">
      <div className="px-8 mb-6">
        <h2 className="text-primary font-headline-md text-[24px]">Alex Rivera</h2>
        <p className="text-on-surface-variant font-body-md">Premium Member</p>
      </div>
      <nav className="flex flex-col">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) => `px-6 py-4 flex items-center gap-4 transition-all duration-300 font-body-md ${
              isActive 
                ? "bg-primary/20 text-primary border-l-4 border-primary translate-x-1" 
                : "text-on-surface-variant hover:bg-white/10 hover:text-on-surface"
            }`}
          >
            {({ isActive }) => (
              <>
                <item.icon size={24} className={isActive ? "fill-primary/20 text-primary" : "text-on-surface-variant"} />
                <span>{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
