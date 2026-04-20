import { useState, useCallback, useRef, useEffect } from 'react';
import { DAY_WIDTH, ROW_HEIGHT, getDateFromPosition, getPositionForDate, startOfDay } from '../utils/dateUtils';

export function useDragResize({ reservation, timelineStart, properties, onMove, onResize }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [resizeSide, setResizeSide] = useState(null);
  const dragRef = useRef(null);
  const startPosRef = useRef(null);
  const originalRef = useRef(null);

  const handleDragStart = useCallback((e) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();

    const rect = e.currentTarget.getBoundingClientRect();
    startPosRef.current = { x: e.clientX, y: e.clientY };
    originalRef.current = {
      propertyId: reservation.propertyId,
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
      left: getPositionForDate(reservation.checkIn, timelineStart),
      propertyIndex: properties.findIndex(p => p.id === reservation.propertyId),
    };
    dragRef.current = {
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
    };

    setIsDragging(true);
    setDragOffset({ x: 0, y: 0 });
  }, [reservation, timelineStart, properties]);

  const handleResizeStart = useCallback((e, side) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    e.preventDefault();

    startPosRef.current = { x: e.clientX, y: e.clientY };
    originalRef.current = {
      checkIn: reservation.checkIn,
      checkOut: reservation.checkOut,
    };

    setIsResizing(true);
    setResizeSide(side);
  }, [reservation]);

  useEffect(() => {
    if (!isDragging && !isResizing) return;

    const handleMouseMove = (e) => {
      if (isDragging) {
        const dx = e.clientX - startPosRef.current.x;
        const dy = e.clientY - startPosRef.current.y;
        setDragOffset({ x: dx, y: dy });
      }
    };

    const handleMouseUp = (e) => {
      if (isDragging) {
        const dx = e.clientX - startPosRef.current.x;
        const dy = e.clientY - startPosRef.current.y;

        const dayShift = Math.round(dx / DAY_WIDTH);
        const rowShift = Math.round(dy / ROW_HEIGHT);

        const orig = originalRef.current;
        const newPropertyIndex = Math.max(0, Math.min(properties.length - 1, orig.propertyIndex + rowShift));
        const newPropertyId = properties[newPropertyIndex].id;

        const newCheckIn = new Date(orig.checkIn);
        newCheckIn.setDate(newCheckIn.getDate() + dayShift);
        const newCheckOut = new Date(orig.checkOut);
        newCheckOut.setDate(newCheckOut.getDate() + dayShift);

        if (dayShift !== 0 || rowShift !== 0) {
          onMove(reservation.id, newPropertyId, startOfDay(newCheckIn), startOfDay(newCheckOut));
        }

        setIsDragging(false);
        setDragOffset({ x: 0, y: 0 });
      }

      if (isResizing) {
        const dx = e.clientX - startPosRef.current.x;
        const dayShift = Math.round(dx / DAY_WIDTH);
        const orig = originalRef.current;

        if (resizeSide === 'left') {
          const newCheckIn = new Date(orig.checkIn);
          newCheckIn.setDate(newCheckIn.getDate() + dayShift);
          if (newCheckIn < orig.checkOut) {
            onResize(reservation.id, startOfDay(newCheckIn), orig.checkOut);
          }
        } else {
          const newCheckOut = new Date(orig.checkOut);
          newCheckOut.setDate(newCheckOut.getDate() + dayShift);
          if (newCheckOut > orig.checkIn) {
            onResize(reservation.id, orig.checkIn, startOfDay(newCheckOut));
          }
        }

        setIsResizing(false);
        setResizeSide(null);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, resizeSide, reservation, properties, onMove, onResize]);

  return {
    isDragging,
    isResizing,
    dragOffset,
    handleDragStart,
    handleResizeStart,
  };
}
