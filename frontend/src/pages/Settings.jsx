import { User, Bell, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

const Settings = () => {
  const handleSave = () => {
    toast.success('Settings saved successfully!');
  };

  return (
    <div className="max-w-7xl mx-auto mb-10">
      <h1 className="font-display-lg text-[48px] mb-8">Settings</h1>
      
      <div className="flex flex-col md:flex-row gap-8">
        <div className="w-full md:w-64 shrink-0 flex flex-col gap-2">
          <button className="flex items-center gap-3 p-4 rounded-xl bg-primary/20 text-primary border-l-4 border-primary transition-all">
            <User size={20} /> Profile
          </button>
          <button className="flex items-center gap-3 p-4 rounded-xl text-on-surface-variant hover:bg-white/10 transition-all">
            <Bell size={20} /> Notifications
          </button>
          <button className="flex items-center gap-3 p-4 rounded-xl text-on-surface-variant hover:bg-white/10 transition-all">
            <Shield size={20} /> Security
          </button>
        </div>
        
        <div className="flex-1 glass-card rounded-3xl p-8 md:p-12">
          <h2 className="text-[24px] font-headline-md mb-6">Profile Information</h2>
          <div className="flex flex-col sm:flex-row items-center gap-6 mb-8 pb-8 border-b border-white/10">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAljbs9s6ee59YQMiubsXw-W4TaLM_YVSE9FdsYDbDI9o_uDKmwup6XaRo2GlAOFkd1Tcfatubz5T5iY7u339ngbINR73ukaogNm8khAm3GZsC8KcgLJEBdxOB4hiQkRY0iD0CE03eEr8tPT2eLuB7J887lR35u1nKQFHOaTfrrezISsBKZH1B9DG5_HJ-Mu8fen_ySmGRTj_xPtsoelAJac48BZ6dmLp5QseSR_F83b30FAfru02RlkxOmfOS06SP-jopLVScvSdEo" alt="Profile" className="w-full h-full object-cover" />
            </div>
            <button className="glowing-btn px-6 py-3 rounded-xl text-on-primary font-bold">Change Avatar</button>
            <button className="px-6 py-3 rounded-xl text-on-surface-variant hover:bg-white/10 transition-colors">Remove</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-on-surface-variant font-label-md mb-2">First Name</label>
              <input type="text" defaultValue="Alex" className="w-full bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary transition-colors" />
            </div>
            <div>
              <label className="block text-on-surface-variant font-label-md mb-2">Last Name</label>
              <input type="text" defaultValue="Rivera" className="w-full bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary transition-colors" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-on-surface-variant font-label-md mb-2">Email Address</label>
              <input type="email" defaultValue="alex.rivera@example.com" className="w-full bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary transition-colors" />
            </div>
          </div>
          
          <div className="mt-8 flex justify-end">
            <button onClick={handleSave} className="glowing-btn px-8 py-4 rounded-xl text-on-primary font-bold">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Settings;
