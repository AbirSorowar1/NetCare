import { useState, useEffect } from 'react';
import { createBooking, getUserBookings, updateBookingStatus, deleteBooking } from '../firebase/bookings';
import { useAuth } from './useAuth';
import toast from 'react-hot-toast';

export function useBookings() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch user bookings
  const fetchBookings = async () => {
    if (!user?.uid) return;

    setLoading(true);
    try {
      const userBookings = await getUserBookings(user.uid);
      setBookings(userBookings);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      toast.error('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  // Create a new booking
  const addBooking = async (bookingData) => {
    if (!user?.uid) {
      toast.error('Please login to book a technician');
      return null;
    }

    try {
      const bookingId = await createBooking({
        ...bookingData,
        userId: user.uid,
        userEmail: user.email,
        userName: user.name,
      });
      toast.success('Booking created successfully!');
      await fetchBookings(); // Refresh bookings
      return bookingId;
    } catch (error) {
      console.error('Error creating booking:', error);
      toast.error('Failed to create booking');
      return null;
    }
  };

  // Update booking status
  const updateStatus = async (bookingId, status) => {
    try {
      await updateBookingStatus(user.uid, bookingId, status);
      toast.success('Booking status updated');
      await fetchBookings(); // Refresh bookings
    } catch (error) {
      console.error('Error updating booking:', error);
      toast.error('Failed to update booking');
    }
  };

  // Delete a booking
  const removeBooking = async (bookingId) => {
    try {
      await deleteBooking(user.uid, bookingId);
      toast.success('Booking deleted');
      await fetchBookings(); // Refresh bookings
    } catch (error) {
      console.error('Error deleting booking:', error);
      toast.error('Failed to delete booking');
    }
  };

  // Clear completed/past bookings
  const clearCompletedBookings = async () => {
    const now = new Date();
    const completedBookings = bookings.filter(booking => {
      const bookingDate = new Date(`${booking.date} ${booking.time}`);
      return booking.status === 'completed' || bookingDate < now;
    });

    for (const booking of completedBookings) {
      await removeBooking(booking.id);
    }

    if (completedBookings.length > 0) {
      toast.success(`Cleared ${completedBookings.length} completed booking(s)`);
    } else {
      toast.info('No completed bookings to clear');
    }
  };

  // Auto-delete past bookings (call this periodically or on page load)
  const autoDeletePastBookings = async () => {
    const now = new Date();
    const pastBookings = bookings.filter(booking => {
      const bookingDate = new Date(`${booking.date} ${booking.time}`);
      // Only mark as completed if the booking is more than 1 hour past
      return bookingDate < new Date(now.getTime() - 60 * 60 * 1000) && booking.status === 'upcoming';
    });

    for (const booking of pastBookings) {
      await updateStatus(booking.id, 'completed');
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user?.uid]);

  // Auto-cleanup effect
  useEffect(() => {
    if (bookings.length > 0) {
      autoDeletePastBookings();
    }
  }, [bookings]);

  return {
    bookings,
    loading,
    addBooking,
    updateStatus,
    removeBooking,
    clearCompletedBookings,
    refreshBookings: fetchBookings,
  };
}