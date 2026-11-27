import React, { useState } from 'react';
import { Stethoscope, Calendar, FileText, CheckCircle2, Clock, XCircle, User, Award, Check, AlertCircle } from 'lucide-react';
import { Appointment, Doctor, MedicalReport, UserProfile } from '../types';

interface DoctorDashboardProps {
  user: UserProfile;
  doctors: Doctor[];
  appointments: Appointment[];
  reports: MedicalReport[];
  onUpdateAppointmentStatus: (id: string, status: 'confirmed' | 'completed' | 'cancelled') => void;
  onAddDoctorNotes: (appointmentId: string, notes: string) => void;
}

export const DoctorDashboard: React.FC<DoctorDashboardProps> = ({
  user,
  doctors,
  appointments,
  reports,
  onUpdateAppointmentStatus,
  onAddDoctorNotes
}) => {
  // Find which doctor profile corresponds to this user (or default to first doctor)
  const matchedDoctor = doctors.find(d => d.name.toLowerCase().includes(user.displayName?.toLowerCase() || '') || user.email.includes(d.id)) || doctors[0];
  const [selectedDoctorId, setSelectedDoctorId] = useState(matchedDoctor?.id || doctors[0]?.id);
  const [activeTab, setActiveTab] = useState<'appointments' | 'profile'>('appointments');
  const [consultationNotes, setConsultationNotes] = useState<{ [key: string]: string }>({});

  const currentDoctor = doctors.find(d => d.id === selectedDoctorId) || doctors[0];

  // Filter appointments assigned to this doctor
  const doctorAppointments = appointments.filter(a => a.doctorId === currentDoctor.id || a.doctorName.toLowerCase() === currentDoctor.name.toLowerCase());

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center space-x-4">
          <img src={currentDoctor.imageUrl} alt={currentDoctor.name} className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400 shadow" />
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-3xl font-extrabold">{currentDoctor.name}</h1>
              <span className="bg-emerald-600 text-emerald-100 text-xs font-bold px-3 py-1 rounded-full">{currentDoctor.departmentName}</span>
            </div>
            <p className="text-emerald-200 text-sm mt-1">{currentDoctor.specialty} • {currentDoctor.qualification}</p>
          </div>
        </div>

        {/* Doctor Selector if multiple doctors */}
        <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-center space-x-3">
          <span className="text-xs font-bold text-emerald-200 uppercase tracking-wider">Switch Doctor Profile:</span>
          <select
            value={selectedDoctorId}
            onChange={(e) => setSelectedDoctorId(e.target.value)}
            className="bg-emerald-950 text-white border border-emerald-700 rounded-xl px-4 py-2 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            {doctors.map((doc) => (
              <option key={doc.id} value={doc.id}>{doc.name} ({doc.departmentName})</option>
            ))}
          </select>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab('appointments')}
          className={`pb-4 px-6 font-bold text-sm transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'appointments'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Calendar className="w-4 h-4" />
          <span>Assigned Appointments ({doctorAppointments.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`pb-4 px-6 font-bold text-sm transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'profile'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Stethoscope className="w-4 h-4" />
          <span>My Doctor Profile</span>
        </button>
      </div>

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Patient Consultations & Schedule</h3>
            <p className="text-xs text-gray-500">Showing appointments for {currentDoctor.name}</p>
          </div>

          {doctorAppointments.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-3">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
              <h4 className="text-lg font-bold text-gray-900">No Appointments Scheduled Yet</h4>
              <p className="text-gray-500 text-sm">Patients booking consultations with {currentDoctor.name} will appear here.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {doctorAppointments.map((apt) => (
                <div key={apt.id} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-bold text-gray-900 text-base">{apt.patientName}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                        apt.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        apt.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-700 font-semibold">
                      Scheduled for: {apt.date} at {apt.timeSlot} • Contact: {apt.patientEmail}
                    </p>
                    <p className="text-xs text-gray-600 bg-emerald-50/50 p-3 rounded-2xl border border-emerald-100">
                      <span className="font-bold text-emerald-900">Patient Symptoms / Reason:</span> {apt.reason}
                    </p>

                    {/* Doctor Consultation Notes */}
                    <div className="pt-2 flex gap-2">
                      <input
                        type="text"
                        placeholder="Add clinical notes / prescription..."
                        value={consultationNotes[apt.id] || apt.notes || ''}
                        onChange={(e) => setConsultationNotes({ ...consultationNotes, [apt.id]: e.target.value })}
                        className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-2 focus:ring-emerald-500"
                      />
                      <button
                        onClick={() => onAddDoctorNotes(apt.id, consultationNotes[apt.id] || '')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition"
                      >
                        Save Notes
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col space-y-2 w-full md:w-auto">
                    {apt.status !== 'confirmed' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'confirmed')}
                        className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition shadow-sm"
                      >
                        Confirm Booking
                      </button>
                    )}
                    {apt.status !== 'completed' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'completed')}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition shadow-sm"
                      >
                        Mark Completed
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-emerald-100 space-y-6">
          <div className="flex items-center space-x-6 border-b border-gray-100 pb-6">
            <img src={currentDoctor.imageUrl} alt={currentDoctor.name} className="w-24 h-24 rounded-3xl object-cover shadow-md" />
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{currentDoctor.name}</h3>
              <p className="text-emerald-600 font-semibold text-sm">{currentDoctor.specialty}</p>
              <p className="text-gray-500 text-xs mt-1">{currentDoctor.departmentName} Department</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Qualifications & Experience</p>
                <p className="text-sm font-semibold text-gray-800 mt-1">{currentDoctor.qualification} ({currentDoctor.experienceYears} Years Experience)</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Consultation Fee</p>
                <p className="text-sm font-semibold text-emerald-700 mt-1">${currentDoctor.consultationFee} per session</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Availability Schedule</p>
                <p className="text-sm font-semibold text-gray-800 mt-1">{currentDoctor.availability}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Professional Bio</p>
                <p className="text-sm text-gray-600 mt-1 leading-relaxed">{currentDoctor.bio}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
