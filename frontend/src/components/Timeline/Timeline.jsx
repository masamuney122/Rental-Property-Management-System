import { useRef, useEffect, useMemo } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Search, Filter, Download, Settings } from 'lucide-react';
import { DAY_WIDTH, ROW_HEIGHT, HEADER_HEIGHT, getPositionForDate, getDayName, isToday, isWeekend } from '../../utils/dateUtils';
import ReservationBlock from './ReservationBlock';
import { format } from 'date-fns';

const VIEW_MODES = ['Multi', 'Monthly', 'Yearly'];

export default function Timeline({
  properties,
  dates,
  timelineStart,
  totalWidth,
  getReservationsForProperty,
  onMove,
  onResize,
  onClick,
  onEmptyClick,
}) {
  const scrollRef = useRef(null);

  // Scroll to today on mount
  useEffect(() => {
    if (scrollRef.current) {
      const todayIndex = dates.findIndex(d => isToday(d));
      if (todayIndex > 0) {
        scrollRef.current.scrollLeft = Math.max(0, todayIndex * DAY_WIDTH - 300);
      }
    }
  }, [dates]);

  const dateRange = useMemo(() => {
    if (dates.length === 0) return '';
    const start = dates[0];
    const end = dates[dates.length - 1];
    return `${format(start, 'MMM d')} – ${format(end, 'MMM d, yyyy')}`;
  }, [dates]);

  const handleEmptyCellClick = (e, propertyId, date) => {
    if (e.target === e.currentTarget) {
      onEmptyClick(propertyId, date);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Top bar */}
      <div className="flex items-center justify-between px-5 h-[52px] bg-white border-b border-slate-200 flex-shrink-0">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Calendar size={20} className="text-slate-700" />
            <span className="text-lg font-bold text-slate-800">Calendar</span>
          </div>
          <div className="flex items-center gap-0 bg-slate-100 rounded-lg p-0.5 text-sm">
            {VIEW_MODES.map((m, i) => (
              <button
                key={m}
                className={`px-3 py-1 rounded-md font-medium transition-colors ${
                  i === 0 ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-50 text-teal-700 font-medium text-sm rounded-lg hover:bg-teal-100 transition-colors">
            <Calendar size={15} />
            Today
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <ChevronLeft size={18} />
          </button>
          <span className="text-sm font-medium text-slate-700 min-w-[160px] text-center">{dateRange}</span>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <ChevronRight size={18} />
          </button>
          <div className="w-px h-6 bg-slate-200 mx-1" />
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Search size={17} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Filter size={17} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Download size={17} />
          </button>
          <button className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
            <Settings size={17} />
          </button>
        </div>
      </div>

      {/* Main timeline */}
      <div className="flex flex-1 overflow-hidden">
        {/* Property sidebar */}
        <div className="w-[300px] min-w-[300px] border-r border-slate-200 bg-white flex-shrink-0 overflow-y-auto">
          {/* Sidebar header */}
          <div className="h-[52px] flex items-center px-4 border-b border-slate-200">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Properties</span>
          </div>
          {/* Property rows */}
          {properties.map(property => (
            <PropertyLabel key={property.id} property={property} />
          ))}
        </div>

        {/* Scrollable grid */}
        <div className="flex-1 overflow-auto timeline-scroll" ref={scrollRef}>
          <div style={{ width: totalWidth, minHeight: '100%' }}>
            {/* Date header */}
            <div className="sticky top-0 z-10 bg-white border-b border-slate-200" style={{ height: HEADER_HEIGHT }}>
              <div className="flex" style={{ width: totalWidth }}>
                {dates.map((date, i) => {
                  const today = isToday(date);
                  const weekend = isWeekend(date);
                  return (
                    <div
                      key={i}
                      className="flex flex-col items-center justify-center flex-shrink-0 border-r border-slate-100"
                      style={{ width: DAY_WIDTH }}
                    >
                      <span className={`text-[10px] font-semibold tracking-wider ${
                        today ? 'text-red-500' : weekend ? 'text-slate-400' : 'text-slate-400'
                      }`}>
                        {getDayName(date)}
                      </span>
                      <span className={`text-sm font-bold mt-0.5 ${
                        today
                          ? 'bg-red-500 text-white w-7 h-7 rounded-full flex items-center justify-center'
                          : 'text-slate-700'
                      }`}>
                        {date.getDate()}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Property rows with reservations */}
            {properties.map(property => {
              const reservations = getReservationsForProperty(property.id);
              return (
                <div
                  key={property.id}
                  className="relative border-b border-slate-100"
                  style={{ height: ROW_HEIGHT }}
                >
                  {/* Day grid cells */}
                  <div className="absolute inset-0 flex">
                    {dates.map((date, i) => {
                      const today = isToday(date);
                      return (
                        <div
                          key={i}
                          className={`flex-shrink-0 border-r cursor-pointer transition-colors ${
                            today ? 'border-red-200 bg-red-50/30' : 'border-slate-50 hover:bg-slate-50/50'
                          }`}
                          style={{ width: DAY_WIDTH, height: '100%' }}
                          onClick={(e) => handleEmptyCellClick(e, property.id, date)}
                        >
                          {today && (
                            <div className="absolute top-0 w-px h-full bg-red-300 opacity-50" style={{ left: DAY_WIDTH / 2 }} />
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Reservation blocks */}
                  {reservations.map(reservation => (
                    <ReservationBlock
                      key={reservation.id}
                      reservation={reservation}
                      timelineStart={timelineStart}
                      properties={properties}
                      onMove={onMove}
                      onResize={onResize}
                      onClick={onClick}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function PropertyLabel({ property }) {
  const typeIcons = {
    Villa: '🏠',
    Apartment: '🏢',
    'Beach House': '🏖️',
    Cabin: '🏕️',
    Studio: '📋',
    Cottage: '🏠',
    Loft: '🏢',
    Bungalow: '🏠',
    Farmhouse: '🏠',
    default: '🏠',
  };
  const IconMap = {
    Villa: 'home',
    Apartment: 'building',
    'Beach House': 'waves',
    Cabin: 'bell',
    Studio: 'file-text',
    Cottage: 'home',
    Loft: 'building',
    Bungalow: 'home',
    Farmhouse: 'home',
  };

  return (
    <div className="flex items-center gap-3 px-4 border-b border-slate-100 hover:bg-slate-50 transition-colors" style={{ height: ROW_HEIGHT }}>
      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center flex-shrink-0">
        <PropertyIcon type={property.type} />
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-800 truncate">{property.name}</div>
        <div className="text-xs text-slate-400">{property.code} · {property.bedrooms} BR</div>
      </div>
    </div>
  );
}

function PropertyIcon({ type }) {
  // Use lucide icons based on type
  const iconMap = {
    Villa: <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>,
    Apartment: <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22V12h6v10"/><path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01"/></svg>,
    'Beach House': <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M2 15c6.667-6 13.333 0 20-6"/><path d="M9 22c0-6 6-6 6 0"/></svg>,
    Cabin: <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 8a6 6 0 0 0-9.33-5"/><path d="M10.67 3A6 6 0 0 0 4 8l8 13 8-13a6 6 0 0 0-2-4.33"/></svg>,
    Studio: <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>,
  };
  return iconMap[type] || iconMap.Villa;
}
