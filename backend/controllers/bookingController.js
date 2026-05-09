const store = require('../models/store');

const createBooking = async (req, res) => {
  try {
    const { expert, name, email, phone, date, timeSlot, notes } = req.body;
    
    // Check for double booking
    const isDoubleBooked = store.bookings.find(b => b.expert._id === expert && b.date === date && b.timeSlot === timeSlot);
    if (isDoubleBooked) {
      return res.status(400).json({ message: 'This slot has already been booked. Please choose another.' });
    }

    const expertObj = store.experts.find(e => e._id === expert);

    const newBooking = {
      _id: 'bk_' + Date.now().toString(),
      expert: expertObj,
      name, email, phone, date, timeSlot, notes,
      status: 'pending'
    };

    store.bookings.push(newBooking);
    
    // Emit socket event to notify other clients
    req.io.emit('slotBooked', { expertId: expert, date, timeSlot });

    res.status(201).json(newBooking);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getBookings = async (req, res) => {
  try {
    const { email } = req.query;
    const filteredBookings = email ? store.bookings.filter(b => b.email === email) : store.bookings;
    res.json(filteredBookings);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const booking = store.bookings.find(b => b._id === req.params.id);
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    
    booking.status = status;
    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { createBooking, getBookings, updateBookingStatus };
