import { X, Calendar, Users, DollarSign, Trash2, MapPin, Clock } from 'lucide-react';
import { format } from 'date-fns';

const STATUS_LABELS = {
  'FULLY_PAID':      { label: 'Tam Ödendi', class: 'bg-green-100 text-green-700' },
  'UNPAID':          { label: 'Ödenmedi', class: 'bg-red-100 text-red-700' },
  'DEPOSIT_PENDING': { label: 'Kapora Bekleniyor', class: 'bg-amber-100 text-amber-700' },
  'NOT_AVAILABLE':   { label: 'Müsait Değil', class: 'bg-slate-100 text-slate-600' },
};

export default function ReservationModal({ reservation, properties, onClose, onDelete }) {
  if (!reservation) return null;

  const property = properties.find(p => p.id === reservation.propertyId);
  const statusInfo = STATUS_LABELS[reservation.status] || STATUS_LABELS.UNPAID;

  const handleDelete = () => {
    if (window.confirm('Bu rezervasyonu silmek istediğinizden emin misiniz?')) {
      onDelete(reservation.id);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-slate-800">Rezervasyon Detayı</h2>
            <p className="text-sm text-slate-400 mt-0.5">#{reservation.id}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          {/* Guest & Status */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-base font-semibold text-slate-800">{reservation.guestName}</div>
              <div className="flex items-center gap-2 mt-1">
                <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusInfo.class}`}>
                  {statusInfo.label}
                </span>
              </div>
            </div>
          </div>

          {/* Property */}
          {property && (
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <MapPin size={16} className="text-slate-400 flex-shrink-0" />
              <div>
                <div className="text-sm font-medium text-slate-700">{property.name}</div>
                <div className="text-xs text-slate-400">{property.address}</div>
              </div>
            </div>
          )}

          {/* Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl">
              <Calendar size={16} className="text-teal-600 flex-shrink-0" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Giriş</div>
                <div className="text-sm font-medium text-slate-700">
                  {reservation.checkIn ? format(reservation.checkIn, 'dd MMM yyyy') : '—'}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2.5 p-3 bg-slate-50 rounded-xl">
              <Calendar size={16} className="text-orange-500 flex-shrink-0" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Çıkış</div>
                <div className="text-sm font-medium text-slate-700">
                  {reservation.checkOut ? format(reservation.checkOut, 'dd MMM yyyy') : '—'}
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-3 gap-3">
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
              <Clock size={14} className="text-slate-400" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Gece</div>
                <div className="text-sm font-bold text-slate-700">{reservation.nights}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
              <Users size={14} className="text-slate-400" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Kişi</div>
                <div className="text-sm font-bold text-slate-700">{reservation.adults}+{reservation.children || 0}</div>
              </div>
            </div>
            <div className="flex items-center gap-2 p-3 bg-slate-50 rounded-xl">
              <DollarSign size={14} className="text-slate-400" />
              <div>
                <div className="text-[10px] font-semibold text-slate-400 uppercase">Toplam</div>
                <div className="text-sm font-bold text-slate-700">₺{reservation.totalPrice?.toLocaleString()}</div>
              </div>
            </div>
          </div>

          {/* Price info */}
          <div className="space-y-1 px-1">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Gecelik fiyat</span>
              <span className="font-medium text-slate-700">₺{reservation.pricePerNight}/gece</span>
            </div>
            {reservation.deposit > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Kapora</span>
                <span className="font-medium text-slate-700">₺{reservation.deposit?.toLocaleString()}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between px-5 py-4 border-t border-slate-100">
          <button
            onClick={handleDelete}
            className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 size={15} />
            Sil
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-700 transition-colors"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
}
