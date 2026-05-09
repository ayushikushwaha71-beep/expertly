import { useState, useEffect } from 'react';
import api from '../utils/api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const { data } = await api.get('/bookings');
        setBookings(data);
      } catch (error) {
        console.error('Failed to fetch bookings', error);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50';
      case 'confirmed': return 'bg-green-500/20 text-green-500 border-green-500/50';
      case 'completed': return 'bg-blue-500/20 text-blue-500 border-blue-500/50';
      default: return 'bg-gray-500/20 text-gray-500 border-gray-500/50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto mb-10">
      <h1 className="font-display-lg text-[48px] mb-8">My Bookings</h1>

      {loading ? (
        <div className="flex justify-center py-20 text-primary">Loading bookings...</div>
      ) : bookings.length === 0 ? (
        <div className="glass-card rounded-2xl p-10 text-center text-on-surface-variant">
          You have no bookings yet.
        </div>
      ) : (
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container/50 border-b border-white/10">
                <tr>
                  <th className="p-6 font-label-md text-on-surface-variant uppercase tracking-wider">Expert</th>
                  <th className="p-6 font-label-md text-on-surface-variant uppercase tracking-wider">Date</th>
                  <th className="p-6 font-label-md text-on-surface-variant uppercase tracking-wider">Time Slot</th>
                  <th className="p-6 font-label-md text-on-surface-variant uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {bookings.map(booking => (
                  <tr key={booking._id} className="hover:bg-white/5 transition-colors">
                    <td className="p-6">
                      <div className="font-bold text-on-surface">{booking.expert?.name}</div>
                      <div className="text-sm text-tertiary">{booking.expert?.category}</div>
                    </td>
                    <td className="p-6 text-on-surface-variant">{booking.date}</td>
                    <td className="p-6 text-on-surface-variant">{booking.timeSlot}</td>
                    <td className="p-6">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border capitalize ${getStatusColor(booking.status)}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
