import { ref, push, set, get, update, remove } from 'firebase/database';
import { rtdb } from './config';

// Create a new booking
export const createBooking = async (bookingData) => {
  try {
    const { userId, ...bookingWithoutUserId } = bookingData;
    const bookingsRef = ref(rtdb, `users/${userId}/bookings`);
    const newBookingRef = push(bookingsRef);
    await set(newBookingRef, {
      ...bookingWithoutUserId,
      id: newBookingRef.key,
      createdAt: new Date().toISOString(),
      status: 'upcoming'
    });
    return newBookingRef.key;
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

// Get bookings for a specific user
export const getUserBookings = async (userId) => {
  try {
    const bookingsRef = ref(rtdb, `users/${userId}/bookings`);
    const snapshot = await get(bookingsRef);

    if (snapshot.exists()) {
      const bookings = [];
      snapshot.forEach((childSnapshot) => {
        bookings.push(childSnapshot.val());
      });
      // Sort by date (upcoming first, then past)
      return bookings.sort((a, b) => {
        const dateA = new Date(`${a.date} ${a.time}`);
        const dateB = new Date(`${b.date} ${b.time}`);
        return dateB - dateA; // Most recent first
      });
    }
    return [];
  } catch (error) {
    console.error('Error getting user bookings:', error);
    throw error;
  }
};

// Update booking status
export const updateBookingStatus = async (userId, bookingId, status) => {
  try {
    const bookingRef = ref(rtdb, `users/${userId}/bookings/${bookingId}`);
    await update(bookingRef, { status });
  } catch (error) {
    console.error('Error updating booking status:', error);
    throw error;
  }
};

// Delete a booking
export const deleteBooking = async (userId, bookingId) => {
  try {
    const bookingRef = ref(rtdb, `users/${userId}/bookings/${bookingId}`);
    await remove(bookingRef);
  } catch (error) {
    console.error('Error deleting booking:', error);
    throw error;
  }
};

// Get all bookings (for admin)
export const getAllBookings = async () => {
  try {
    const bookingsRef = ref(rtdb, 'bookings');
    const snapshot = await get(bookingsRef);

    if (snapshot.exists()) {
      const bookings = [];
      snapshot.forEach((childSnapshot) => {
        bookings.push(childSnapshot.val());
      });
      return bookings;
    }
    return [];
  } catch (error) {
    console.error('Error getting all bookings:', error);
    throw error;
  }
};