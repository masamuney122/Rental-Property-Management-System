import { useMemo } from 'react';
import { Users } from 'lucide-react';
import { DAY_WIDTH, ROW_HEIGHT, getPositionForDate } from '../../utils/dateUtils';
import { useDragResize } from '../../hooks/useDragResize';

// Status-based colors matching the backend enum
const STATUS_STYLES = {
  'FULLY_PAID':      { bg: '#16A34A', text: 'white' },
  'UNPAID':          { bg: '#EF4444', text: 'white' },
  'DEPOSIT_PENDING': { bg: '#F59E0B', text: 'white' },
  'NOT_AVAILABLE':   { bg: '#6B7280', text: 'white' },
};

const DEFAULT_COLOR = { bg: '#6DB193', text: 'white' };

// Parallelogram skew amount in pixels
const SKEW_PX = 18;

export default function ReservationBlock({ reservation, timelineStart, properties, onMove, onResize, onClick }) {
  const { isDragging, isResizing, dragOffset, handleDragStart, handleResizeStart } = useDragResize({
    reservation,
    timelineStart,
    properties,
    onMove,
    onResize,
  });

  const colors = STATUS_STYLES[reservation.status] || DEFAULT_COLOR;

  const left = useMemo(() => getPositionForDate(reservation.checkIn, timelineStart), [reservation.checkIn, timelineStart]);
  const width = useMemo(() => {
    const endPos = getPositionForDate(reservation.checkOut, timelineStart);
    return Math.max(endPos - left, DAY_WIDTH * 0.5);
  }, [reservation.checkIn, reservation.checkOut, timelineStart, left]);

  const blockHeight = 50;

  const blockStyle = {
    position: 'absolute',
    left: left + (isDragging ? dragOffset.x : 0) - SKEW_PX,
    top: (ROW_HEIGHT - blockHeight) / 2 + (isDragging ? dragOffset.y : 0),
    width: width + SKEW_PX * 2,
    height: blockHeight,
    zIndex: isDragging || isResizing ? 50 : 2,
    clipPath: `polygon(${SKEW_PX}px 0%, 100% 0%, calc(100% - ${SKEW_PX}px) 100%, 0% 100%)`,
  };

  return (
    <div
      className={`reservation-block cursor-pointer select-none ${
        isDragging ? 'opacity-90 shadow-2xl' : ''
      }`}
      style={blockStyle}
      onMouseDown={handleDragStart}
      onClick={(e) => {
        if (!isDragging && !isResizing) {
          e.stopPropagation();
          onClick(reservation);
        }
      }}
    >
      {/* Background shape */}
      <div
        className="absolute inset-0 transition-all duration-150"
        style={{
          backgroundColor: colors.bg,
          opacity: isDragging ? 0.9 : 0.85,
        }}
      />
      
      {/* Hover overlay */}
      <div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-150"
        style={{ backgroundColor: 'rgba(0,0,0,0.08)' }}
      />

      {/* Left resize handle */}
      <div
        className="resize-handle absolute top-0 w-6 h-full cursor-col-resize z-10"
        style={{ left: 0 }}
        onMouseDown={(e) => handleResizeStart(e, 'left')}
      />

      {/* Content — needs padding to avoid clipped edges */}
      <div
        className="relative h-full flex flex-col justify-center overflow-hidden"
        style={{
          paddingLeft: SKEW_PX + 10,
          paddingRight: SKEW_PX + 10,
          color: colors.text,
        }}
      >
        <div className="text-[13px] font-semibold truncate leading-tight">
          {reservation.guestName}
        </div>
        <div className="flex items-center gap-2 mt-0.5">
          <div className="flex items-center gap-1 opacity-80">
            <Users size={11} />
            <span className="text-[11px]">{reservation.guests || reservation.adults}</span>
          </div>
          {reservation.totalPrice > 0 && (
            <span className="text-[11px] opacity-80">
              ₺{reservation.totalPrice?.toLocaleString()}
            </span>
          )}
        </div>
      </div>

      {/* Right resize handle */}
      <div
        className="resize-handle absolute top-0 w-6 h-full cursor-col-resize z-10"
        style={{ right: 0 }}
        onMouseDown={(e) => handleResizeStart(e, 'right')}
      />
    </div>
  );
}
