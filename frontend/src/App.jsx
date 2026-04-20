import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import Timeline from './components/Timeline/Timeline';
import ReservationModal from './components/Modal/ReservationModal';
import NewBookingModal from './components/Modal/NewBookingModal';
import { useTimelineState } from './hooks/useTimelineState';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';

function Dashboard() {
  const {
    properties,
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
  } = useTimelineState();

  if (loading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-3">
          <Loader2 size={32} className="animate-spin text-teal-600" />
          <span className="text-sm font-medium text-slate-500">Loading calendar...</span>
        </div>
      </div>
    );
  }

  // Soft warning, if actual error let's show an alert but we fallback to mock data under the hood if it fails totally.
  if (error && properties.length === 0) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <div className="text-red-500 text-lg font-semibold mb-2">Connection Error</div>
          <p className="text-slate-500 text-sm mb-4">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-slate-100">
      <Timeline
        properties={properties}
        dates={dates}
        timelineStart={timelineStart}
        totalWidth={totalWidth}
        getReservationsForProperty={getReservationsForProperty}
        onMove={moveReservation}
        onResize={resizeReservation}
        onClick={openReservation}
        onEmptyClick={openNewBooking}
      />

      {isModalOpen && (
        <ReservationModal
          reservation={selectedReservation}
          properties={properties}
          onClose={closeModal}
          onDelete={deleteReservation}
        />
      )}

      {isNewBookingOpen && (
        <NewBookingModal
          data={newBookingData}
          properties={properties}
          onClose={closeNewBooking}
          onCreate={createReservation}
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
