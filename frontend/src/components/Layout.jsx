import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopNavbar from './TopNavbar';
import { LayoutDashboard, Star, CalendarDays, History, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const MobileNav = () => {
  const items = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Experts', icon: Star, path: '/experts' },
    { name: 'Bookings', icon: CalendarDays, path: '/bookings' },
    { name: 'Sessions', icon: History, path: '/sessions' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container/80 backdrop-blur-2xl border-t border-white/10 rounded-t-xl md:hidden shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      {items.map(item => (
        <NavLink
          key={item.name}
          to={item.path}
          className={({isActive}) => `flex flex-col items-center justify-center active:scale-90 duration-150 ${
            isActive ? 'text-primary filter drop-shadow-[0_0_8px_rgba(203,190,255,0.8)]' : 'text-on-surface-variant/60'
          }`}
        >
          <item.icon size={24} />
          <span className="font-label-md text-[10px] mt-1">{item.name}</span>
        </NavLink>
      ))}
    </nav>
  );
}

const Layout = () => {
  return (
    <div className="min-h-screen bg-background text-on-background">
      <div className="blob w-[500px] h-[500px] bg-primary rounded-full top-[-10%] left-[-10%]"></div>
      <div className="blob w-[600px] h-[600px] bg-tertiary rounded-full bottom-[-20%] right-[-10%]"></div>
      <div className="blob w-[400px] h-[400px] bg-secondary-container rounded-full top-[40%] right-[10%]"></div>

      <TopNavbar />
      
      <div className="flex">
        <Sidebar />
        <main className="flex-1 md:ml-72 p-6 md:p-10 pb-32">
          <Outlet />
        </main>
      </div>
      
      <MobileNav />
    </div>
  );
};

export default Layout;
