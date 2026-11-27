import React, { useState } from 'react';
import { X, Calendar, Clock, Stethoscope, User, DollarSign, CheckCircle2 } from 'lucide-react';
import { Doctor, Department, UserProfile } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  doctors: Doctor[];
  departments: Department[];
  preSelectedDoctor?: Doctor | null;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onBookSuccess: (appointmentData: any) => void;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  doctors,
  departments,
  preSelectedDoctor,
  user,
  onOpenAuth,
  onBookSuccess
}) => {
  const [selectedDoctorId, setSelectedDoctorId] = useState(preSelectedDoctor?.id || (doctors[0]?.id || ''));
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('09:00 AM');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const currentDoctor = doctors.find(d => d.id === selectedDoctorId) || doctors[0];

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  const handleBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }

    setLoading(true);
    try {
      const newAppointment = {
        id: 'apt-' + Date.now(),
        patientId: user.uid,
        patientName: user.displayName || user.email,
        patientEmail: user.email,
        doctorId: currentDoctor.id,
        doctorName: currentDoctor.name,
        departmentId: currentDoctor.departmentId,
        date,
        timeSlot,
        status: 'pending',
        reason,
        createdAt: new Date().toISOString()
      };

      await onBookSuccess(newAppointment);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Booking error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl max-w-lg w-full overflow-hidden border border-emerald-100">
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-600 to-teal-700 p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/80 hover:text-white hover:bg-white/10 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex items-center space-x-3 mb-1">
            <Calendar className="w-6 h-6 text-emerald-200" />
            <h3 className="text-2xl font-bold">Book Medical Appointment</h3>
          </div>
          <p className="text-emerald-100 text-sm">Schedule a consultation with our expert medical specialists.</p>
        </div>

        {success ? (
          <div className="p-12 text-center space-y-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h4 className="text-2xl font-bold text-gray-900">Appointment Booked!</h4>
            <p className="text-gray-600 text-sm">Your appointment has been successfully scheduled. You can track status in your dashboard.</p>
          </div>
        ) : (
          <form onSubmit={handleBooking} className="p-6 space-y-4">
            {!user && (
              <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl flex justify-between items-center">
                <span>Please sign in to book your appointment.</span>
                <button
                  type="button"
                  onClick={onOpenAuth}
                  className="px-3 py-1 bg-amber-600 text-white font-semibold rounded-lg text-xs"
                >
                  Sign In
                </button>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Select Doctor & Specialty</label>
              <select
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
              >
                {doctors.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} — {doc.departmentName} (${doc.consultationFee})
                  </option>
                ))}
              </select>
            </div>

            {currentDoctor && (
              <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-100 flex items-center space-x-3">
                <img src={currentDoctor.imageUrl} alt={currentDoctor.name} className="w-12 h-12 rounded-full object-cover" />
                <div className="text-xs">
                  <p className="font-bold text-gray-900">{currentDoctor.name}</p>
                  <p className="text-emerald-700">{currentDoctor.specialty} • ${currentDoctor.consultationFee} fee</p>
                  <p className="text-gray-500">{currentDoctor.availability}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Appointment Date</label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Time Slot</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold text-gray-800 focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
                >
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Reason for Visit / Symptoms</label>
              <textarea
                rows={3}
                required
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe your symptoms or reason for consultation..."
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:bg-white transition"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={loading || !user}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 transition text-sm flex items-center justify-center space-x-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <span>Confirm Appointment Booking</span>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
