import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ChevronDown, ChevronLeft, ChevronRight, Star, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import api from '../utils/api';

const ExpertCard = ({ expert }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass-card rounded-xl p-8 transition-all flex flex-col items-center text-center cursor-pointer"
      onClick={() => navigate(`/experts/${expert._id}`)}
    >
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary p-1">
          <img 
            alt={expert.name} 
            className="w-full h-full object-cover rounded-full" 
            src={expert.profileImage}
          />
        </div>
        <div className="absolute bottom-1 right-1 bg-tertiary w-6 h-6 rounded-full border-2 border-background flex items-center justify-center">
          <Check size={12} className="text-on-tertiary font-bold" />
        </div>
      </div>
      <h3 className="font-headline-md text-[24px] mb-1 text-on-surface">{expert.name}</h3>
      <p className="text-tertiary font-label-md uppercase tracking-wider mb-4">{expert.category}</p>
      
      <div className="flex items-center gap-6 mb-8 w-full justify-center border-y border-white/5 py-4">
        <div className="text-center">
          <p className="text-on-surface font-bold">{expert.experience} yrs</p>
          <p className="text-on-surface-variant text-[12px] uppercase">Exp.</p>
        </div>
        <div className="h-8 w-[1px] bg-white/10"></div>
        <div className="text-center">
          <div className="flex items-center justify-center text-primary">
            <Star size={14} className="fill-primary" />
            <span className="font-bold ml-1">{expert.rating}</span>
          </div>
          <p className="text-on-surface-variant text-[12px] uppercase">Rating</p>
        </div>
      </div>
      
      <button 
        className="glowing-btn w-full py-4 rounded-xl text-on-primary font-label-md flex items-center justify-center gap-2"
        onClick={(e) => {
          e.stopPropagation();
          navigate(`/experts/${expert._id}`);
        }}
      >
        Book Session
      </button>
    </motion.div>
  );
};

const ExpertsListing = () => {
  const [experts, setExperts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchExperts = async () => {
      try {
        const { data } = await api.get('/experts');
        setExperts(data);
      } catch (error) {
        console.error('Failed to fetch experts', error);
      } finally {
        setLoading(false);
      }
    };
    fetchExperts();
  }, []);

  return (
    <div className="max-w-7xl mx-auto mb-10">
      <h1 className="font-display-lg text-[48px] mb-8">Find an Expert</h1>
      
      <div className="flex flex-col md:flex-row gap-4 mb-12">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary transition-colors" size={20} />
          <input 
            className="w-full bg-surface-container/40 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-on-surface focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary transition-all backdrop-blur-xl" 
            placeholder="Search by name, expertise, or keyword..." 
            type="text" 
          />
        </div>
        <div className="relative w-full md:w-64">
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={20} />
          <select className="w-full appearance-none bg-surface-container/40 border border-white/10 rounded-2xl py-4 px-6 text-on-surface focus:outline-none focus:border-tertiary transition-all backdrop-blur-xl">
            <option>All Categories</option>
            <option>Technology</option>
            <option>Design</option>
            <option>Business</option>
            <option>Marketing</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20 text-primary">Loading experts...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {experts.map(expert => (
            <ExpertCard key={expert._id} expert={expert} />
          ))}
        </div>
      )}

      {!loading && experts.length > 0 && (
        <div className="mt-16 flex items-center justify-center gap-4">
          <button className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-on-surface hover:text-primary transition-all">
            <ChevronLeft size={24} />
          </button>
          <div className="flex items-center gap-2">
            <button className="w-12 h-12 bg-primary text-on-primary rounded-xl font-bold flex items-center justify-center">1</button>
            <button className="w-12 h-12 glass-card text-on-surface rounded-xl font-bold flex items-center justify-center hover:bg-white/10">2</button>
            <button className="w-12 h-12 glass-card text-on-surface rounded-xl font-bold flex items-center justify-center hover:bg-white/10">3</button>
            <span className="text-on-surface-variant px-2">...</span>
          </div>
          <button className="w-12 h-12 glass-card rounded-xl flex items-center justify-center text-on-surface hover:text-primary transition-all">
            <ChevronRight size={24} />
          </button>
        </div>
      )}
    </div>
  );
};

export default ExpertsListing;
