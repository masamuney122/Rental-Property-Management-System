import { useState, useCallback, useMemo, useEffect } from 'react';
import { subDays, addDays } from 'date-fns';
import { generateDateRange, DAY_WIDTH } from '../utils/dateUtils';
import * as api from '../api/api';

const TIMELINE_DAYS = 45;
const START_OFFSET = -7;

export function useTimelineState() {
  const [properties, setProperties] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedReservation, setSelectedReservation] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isNewBookingOpen, setIsNewBookingOpen] = useState(false);
  const [newBookingData, setNewBookingData] = useState(null);

  const timelineStart = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return subDays(d, Math.abs(START_OFFSET));
  }, []);

  const dates = useMemo(() => generateDateRange(timelineStart, TIMELINE_DAYS), [timelineStart]);
  const totalWidth = dates.length * DAY_WIDTH;

  // Load real data from database via API
  useEffect(() => {
    let cancelled = false;
    async function loadData() {
      try {
        setLoading(true);
        setError(null);
        const [props, res] = await Promise.all([
          api.fetchProperties(),
          api.fetchReservations(),
        ]);
        if (!cancelled) {
          setProperties(props || []);
          setReservations(res || []);
        }
      } catch (err) {
        console.error('Veri yüklenemedi:', err.message);
        if (!cancelled) {
          setError('Veriler yüklenemedi. Backend çalıştığından emin olun.');
          setProperties([]);
          setReservations([]);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadData();
    return () => { cancelled = true; };
  }, []);

  const getReservationsForProperty = useCallback((propertyId) => {
    return reservations.filter(r => r.propertyId === propertyId);
  }, [reservations]);

  const moveReservation = useCallback(async (reservationId, newPropertyId, newCheckIn, newCheckOut) => {
    const original = reservations.find(r => r.id === reservationId);
    if (!original) return;

    const nights = Math.round((newCheckOut - newCheckIn) / (1000 * 60 * 60 * 24));
    const optimistic = {
      ...original,
      propertyId: newPropertyId,
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      nights,
      totalPrice: original.pricePerNight * nights,
    };
    setReservations(prev => prev.map(r => r.id === reservationId ? optimistic : r));

    try {
      const updated = await api.updateReservation(reservationId, optimistic);
      setReservations(prev => prev.map(r => r.id === reservationId ? updated : r));
    } catch {
      setReservations(prev => prev.map(r => r.id === reservationId ? original : r));
    }
  }, [reservations]);

  const resizeReservation = useCallback(async (reservationId, newCheckIn, newCheckOut) => {
    const original = reservations.find(r => r.id === reservationId);
    if (!original) return;

    const nights = Math.round((newCheckOut - newCheckIn) / (1000 * 60 * 60 * 24));
    if (nights < 1) return;

    const optimistic = {
      ...original,
      checkIn: newCheckIn,
      checkOut: newCheckOut,
      nights,
      totalPrice: original.pricePerNight * nights,
    };
    setReservations(prev => prev.map(r => r.id === reservationId ? optimistic : r));

    try {
      const updated = await api.updateReservation(reservationId, optimistic);
      setReservations(prev => prev.map(r => r.id === reservationId ? updated : r));
    } catch {
      setReservations(prev => prev.map(r => r.id === reservationId ? original : r));
    }
  }, [reservations]);

  const openReservation = useCallback((reservation) => {
    setSelectedReservation(reservation);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedReservation(null);
  }, []);

  const openNewBooking = useCallback((propertyId, date) => {
    setNewBookingData({ propertyId, checkIn: date, checkOut: addDays(date, 3) });
    setIsNewBookingOpen(true);
  }, []);

  const closeNewBooking = useCallback(() => {
    setIsNewBookingOpen(false);
    setNewBookingData(null);
  }, []);

  const createReservation = useCallback(async (data) => {
    try {
      const created = await api.createReservation(data);
      setReservations(prev => [...prev, created]);
      closeNewBooking();
    } catch (err) {
      const msg = err.response?.data || err.message;
      setError(typeof msg === 'string' ? msg : 'Rezervasyon oluşturulamadı');
    }
  }, [closeNewBooking]);

  const deleteReservation = useCallback(async (reservationId) => {
    try {
      await api.deleteReservation(reservationId);
      setReservations(prev => prev.filter(r => r.id !== reservationId));
      closeModal();
    } catch (err) {
      setError(err.message);
    }
  }, [closeModal]);

  return {
    properties,
    reservations,
    loading,
    error,
    dates,
    timelineStart,
    totalWidth,
    selectedReservation,
    isModalOpen,
    isNewBookingOpen,
    newBookingData,
    getReservationsForProperty,
    moveReservation,
    resizeReservation,
    openReservation,
    closeModal,
    openNewBooking,
    closeNewBooking,
    createReservation,
    deleteReservation,
  };
}
