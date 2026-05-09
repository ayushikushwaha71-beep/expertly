import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Star, ArrowLeft, Calendar, Clock, Loader } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../utils/api';
import socket from '../utils/socket';

const BookingModal = ({ expert, selectedDate, selectedSlot, onClose, onBookingSuccess }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await api.post('/bookings', {
        expert: expert._id,
        date: selectedDate,
        timeSlot: selectedSlot,
        ...formData
      });
      toast.success('Session booked successfully!');
      onBookingSuccess();
      onClose();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book session');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="glass-card w-full max-w-md rounded-2xl p-8 relative border border-white/20 shadow-2xl">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-white"
        >
          ✕
        </button>
        <h2 className="text-[24px] font-headline-md mb-2">Book Session</h2>
        <p className="text-on-surface-variant mb-6 font-body-md">
          with {expert.name} on {selectedDate} at {selectedSlot}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            required
            type="text"
            placeholder="Full Name"
            className="bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary"
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
          <input
            required
            type="email"
            placeholder="Email Address"
            className="bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary"
            onChange={e => setFormData({...formData, email: e.target.value})}
          />
          <input
            required
            type="tel"
            placeholder="Phone Number"
            className="bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary"
            onChange={e => setFormData({...formData, phone: e.target.value})}
          />
          <textarea
            placeholder="Notes for the expert (optional)"
            className="bg-surface-container/40 border border-white/10 rounded-xl py-3 px-4 text-on-surface focus:outline-none focus:border-tertiary min-h-[100px]"
            onChange={e => setFormData({...formData, notes: e.target.value})}
          ></textarea>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="glowing-btn mt-4 w-full py-4 rounded-xl text-on-primary font-bold flex items-center justify-center"
          >
            {isSubmitting ? <Loader className="animate-spin" /> : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </div>
  );
};

const ExpertDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [expert, setExpert] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookedSlots, setBookedSlots] = useState({});
  
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const fetchExpert = async () => {
    try {
      const { data } = await api.get(`/experts/${id}`);
      setExpert(data);
      if (data.availableSlots?.length > 0) {
        setSelectedDate(data.availableSlots[0].date);
      }
      
      const bookingsRes = await api.get(`/bookings`);
      const expertBookings = bookingsRes.data.filter(b => b.expert._id === id || b.expert === id);
      
      const bookedMap = {};
      expertBookings.forEach(b => {
        if (!bookedMap[b.date]) bookedMap[b.date] = [];
        bookedMap[b.date].push(b.timeSlot);
      });
      setBookedSlots(bookedMap);

    } catch (error) {
      toast.error('Expert not found');
      navigate('/experts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpert();

    socket.on('slotBooked', (data) => {
      if (data.expertId === id) {
        setBookedSlots(prev => {
          const newMap = { ...prev };
          if (!newMap[data.date]) newMap[data.date] = [];
          if (!newMap[data.date].includes(data.timeSlot)) {
            newMap[data.date].push(data.timeSlot);
          }
          return newMap;
        });
      }
    });

    return () => {
      socket.off('slotBooked');
    };
  }, [id]);

  if (loading) return <div className="text-center py-20">Loading...</div>;
  if (!expert) return null;

  return (
    <div className="max-w-4xl mx-auto">
      <button onClick={() => navigate('/experts')} className="flex items-center gap-2 text-on-surface-variant hover:text-primary mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to Experts
      </button>

      <div className="glass-card rounded-3xl p-8 md:p-12 mb-10 flex flex-col md:flex-row gap-8 items-start">
        <div className="w-32 h-32 md:w-48 md:h-48 shrink-0 rounded-full overflow-hidden border-4 border-primary/30">
          <img src={expert.profileImage} alt={expert.name} className="w-full h-full object-cover" />
        </div>
        <div>
          <h1 className="text-[40px] font-display-lg mb-2 text-on-surface">{expert.name}</h1>
          <p className="text-tertiary uppercase tracking-widest font-label-md mb-4">{expert.category}</p>
          <p className="text-on-surface-variant leading-relaxed mb-6">{expert.bio}</p>
          <div className="flex gap-6">
            <div className="bg-surface-container/50 px-4 py-2 rounded-lg border border-white/5">
              <span className="text-primary font-bold">{expert.experience}</span> <span className="text-on-surface-variant text-sm">Years Exp.</span>
            </div>
            <div className="bg-surface-container/50 px-4 py-2 rounded-lg border border-white/5 flex items-center gap-2">
              <Star size={16} className="fill-primary text-primary" />
              <span className="font-bold">{expert.rating}</span>
            </div>
          </div>
        </div>
      </div>

      <h2 className="text-[24px] font-headline-md mb-6 flex items-center gap-3">
        <Calendar size={24} className="text-primary" /> Available Sessions
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-4 mb-8 custom-scrollbar">
        {expert.availableSlots.map(slot => (
          <button
            key={slot.date}
            onClick={() => setSelectedDate(slot.date)}
            className={`px-6 py-4 rounded-xl whitespace-nowrap transition-all border ${
              selectedDate === slot.date 
                ? 'bg-primary text-on-primary border-primary' 
                : 'glass-card border-white/10 text-on-surface hover:bg-white/10'
            }`}
          >
            {new Date(slot.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {expert.availableSlots.find(s => s.date === selectedDate)?.times.map(time => {
          const isBooked = bookedSlots[selectedDate]?.includes(time);
          return (
            <button
              key={time}
              disabled={isBooked}
              onClick={() => {
                setSelectedSlot(time);
                setShowModal(true);
              }}
              className="glowing-btn py-4 rounded-xl text-on-primary font-bold flex items-center justify-center gap-2"
            >
              <Clock size={18} />
              {time}
            </button>
          );
        })}
        {(!expert.availableSlots.find(s => s.date === selectedDate)?.times || expert.availableSlots.find(s => s.date === selectedDate)?.times.length === 0) && (
          <p className="text-on-surface-variant col-span-full">No slots available for this date.</p>
        )}
      </div>

      {showModal && (
        <BookingModal 
          expert={expert} 
          selectedDate={selectedDate} 
          selectedSlot={selectedSlot}
          onClose={() => setShowModal(false)}
          onBookingSuccess={() => {
            setBookedSlots(prev => {
              const newMap = { ...prev };
              if (!newMap[selectedDate]) newMap[selectedDate] = [];
              newMap[selectedDate].push(selectedSlot);
              return newMap;
            });
          }}
        />
      )}
    </div>
  );
};

export default ExpertDetails;
