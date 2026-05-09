import { Users, Calendar, Activity, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend }) => (
  <motion.div whileHover={{ y: -5 }} className="glass-card rounded-2xl p-6">
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-primary/20 rounded-xl text-primary">
        <Icon size={24} />
      </div>
      <span className="text-tertiary font-bold flex items-center gap-1">
        <TrendingUp size={16} /> {trend}
      </span>
    </div>
    <h3 className="text-on-surface-variant font-label-md uppercase tracking-wider mb-1">{title}</h3>
    <p className="text-[32px] font-display-lg text-on-surface">{value}</p>
  </motion.div>
);

const Dashboard = () => {
  return (
    <div className="max-w-7xl mx-auto mb-10">
      <h1 className="font-display-lg text-[48px] mb-8">Dashboard Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Sessions" value="24" icon={Calendar} trend="+12%" />
        <StatCard title="Active Experts" value="156" icon={Users} trend="+5%" />
        <StatCard title="Hours Logged" value="48.5" icon={Activity} trend="+18%" />
        <StatCard title="Profile Views" value="1,204" icon={TrendingUp} trend="+24%" />
      </div>
      <div className="glass-card rounded-2xl p-8 min-h-[300px] flex items-center justify-center">
        <div className="text-center">
          <Activity size={48} className="text-on-surface-variant/50 mx-auto mb-4" />
          <p className="text-on-surface-variant">Analytics Chart will appear here when enough data is collected.</p>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
