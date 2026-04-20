import axios from 'axios';
import { format } from 'date-fns';

// API instance for authenticated /api/* requests
const api = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Separate instance for /auth/* requests (no JWT needed)
const authApi = axios.create({
  baseURL: '/auth',
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor to attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401s
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ==========================================
// AUTH ENDPOINTS
// ==========================================

export async function login(username, password) {
  const { data } = await authApi.post('/login', { username, password });
  return data;
}

export async function register(name, email, username, password) {
  const { data } = await authApi.post('/register', { name, email, username, password });
  return data;
}

// ==========================================
// DATE HELPERS
// ==========================================

function toDate(str) {
  if (!str) return null;
  if (str instanceof Date) return str;
  if (typeof str === 'string') {
    const [y, m, d] = str.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  return null;
}

function toDateStr(date) {
  if (!date) return null;
  if (typeof date === 'string') return date;
  return format(date, 'yyyy-MM-dd');
}

// ==========================================
// DATA MAPPING — backend entity ↔ frontend flat object
// ==========================================

// Backend Reservation structure:
// { id, checkInDate, checkOutDate, totalPrice, adults, children, dailyPrice, deposit, status, property:{id,name,...}, guest:{id,firstName,lastName,...} }

function mapReservationFromAPI(r) {
  const checkIn = toDate(r.checkInDate);
  const checkOut = toDate(r.checkOutDate);
  const nights = checkIn && checkOut ? Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24)) : 0;

  return {
    id: r.id,
    propertyId: r.property?.id,
    guestName: r.guest ? `${r.guest.firstName || ''} ${r.guest.lastName || ''}`.trim() : 'Unknown',
    guestFirstName: r.guest?.firstName || '',
    guestLastName: r.guest?.lastName || '',
    guestEmail: r.guest?.email || '',
    guestPhone: r.guest?.phoneNumber || '',
    checkIn,
    checkOut,
    nights,
    guests: (r.adults || 0) + (r.children || 0),
    adults: r.adults || 1,
    children: r.children || 0,
    pricePerNight: r.dailyPrice || 0,
    totalPrice: r.totalPrice || 0,
    deposit: r.deposit || 0,
    status: r.status || 'UNPAID',
    source: 'Direct', // backend doesn't have source field, default
  };
}

function mapPropertyFromAPI(p) {
  return {
    id: p.id,
    name: p.name || 'Unnamed',
    code: String(p.id).padStart(5, '0'),
    type: 'Property',
    bedrooms: p.capacity || 1,
    address: p.address || '',
    dailyPrice: p.dailyPrice || 0,
    description: p.description || '',
  };
}

// ==========================================
// PROPERTY ENDPOINTS
// ==========================================

export async function fetchProperties() {
  const { data } = await api.get('/properties');
  return (data || []).map(mapPropertyFromAPI);
}

// ==========================================
// RESERVATION ENDPOINTS
// ==========================================

export async function fetchReservations() {
  const { data } = await api.get('/reservations');
  return (data || []).map(mapReservationFromAPI);
}

export async function createReservation(formData) {
  // Build the nested structure the backend expects
  const body = {
    checkInDate: toDateStr(formData.checkIn),
    checkOutDate: toDateStr(formData.checkOut),
    adults: formData.adults || formData.guests || 1,
    children: formData.children || 0,
    dailyPrice: formData.pricePerNight || formData.dailyPrice,
    deposit: formData.deposit || 0,
    status: formData.status || 'UNPAID',
    property: { id: formData.propertyId },
    guest: formData.guestId ? { id: formData.guestId } : {
      firstName: formData.guestFirstName || formData.guestName?.split(' ')[0] || 'Guest',
      lastName: formData.guestLastName || formData.guestName?.split(' ').slice(1).join(' ') || '',
      email: formData.guestEmail || '',
      phoneNumber: formData.guestPhone || '',
    },
  };
  const res = await api.post('/reservations', body);
  return mapReservationFromAPI(res.data);
}

export async function updateReservation(id, formData) {
  const body = {
    checkInDate: toDateStr(formData.checkIn),
    checkOutDate: toDateStr(formData.checkOut),
    adults: formData.adults || formData.guests || 1,
    children: formData.children || 0,
    dailyPrice: formData.pricePerNight || formData.dailyPrice,
    deposit: formData.deposit,
    status: formData.status,
    property: formData.propertyId ? { id: formData.propertyId } : undefined,
  };
  const res = await api.put(`/reservations/${id}`, body);
  return mapReservationFromAPI(res.data);
}

export async function deleteReservation(id) {
  await api.delete(`/reservations/${id}`);
}
