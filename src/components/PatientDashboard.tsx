import React, { useState } from 'react';
import { Calendar, FileText, Upload, Trash2, CheckCircle2, Clock, XCircle, User, Plus, AlertCircle } from 'lucide-react';
import { Appointment, MedicalReport, UserProfile } from '../types';

interface PatientDashboardProps {
  user: UserProfile;
  appointments: Appointment[];
  reports: MedicalReport[];
  onCancelAppointment: (id: string) => void;
  onUploadReport: (report: MedicalReport) => void;
  onDeleteReport: (id: string) => void;
}

export const PatientDashboard: React.FC<PatientDashboardProps> = ({
  user,
  appointments,
  reports,
  onCancelAppointment,
  onUploadReport,
  onDeleteReport
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'reports'>('appointments');
  const [reportTitle, setReportTitle] = useState('');
  const [reportNotes, setReportNotes] = useState('');
  const [reportFileUrl, setReportFileUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const myAppointments = appointments.filter(a => a.patientId === user.uid);
  const myReports = reports.filter(r => r.patientId === user.uid);

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport: MedicalReport = {
      id: 'rep-' + Date.now(),
      patientId: user.uid,
      patientName: user.displayName || user.email,
      title: reportTitle,
      fileUrl: reportFileUrl || 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
      fileType: 'PDF / Document',
      uploadDate: new Date().toISOString().split('T')[0],
      doctorNotes: reportNotes
    };

    onUploadReport(newReport);
    setReportTitle('');
    setReportNotes('');
    setReportFileUrl('');
    setIsUploading(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>Confirmed</span></span>;
      case 'completed':
        return <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>Completed</span></span>;
      case 'cancelled':
        return <span className="px-3 py-1 bg-red-100 text-red-800 rounded-full text-xs font-bold flex items-center space-x-1"><XCircle className="w-3.5 h-3.5" /><span>Cancelled</span></span>;
      default:
        return <span className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold flex items-center space-x-1"><Clock className="w-3.5 h-3.5" /><span>Pending</span></span>;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-emerald-800 to-teal-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center font-bold text-2xl shadow">
            {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">{user.displayName || 'Patient Portal'}</h1>
            <p className="text-emerald-200 text-sm">{user.email} • <span className="uppercase font-semibold">{user.role}</span></p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 flex space-x-6 text-center">
          <div>
            <p className="text-2xl font-extrabold">{myAppointments.length}</p>
            <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">Appointments</p>
          </div>
          <div className="border-l border-white/20 pl-6">
            <p className="text-2xl font-extrabold">{myReports.length}</p>
            <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">Reports</p>
          </div>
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
          <span>My Appointments ({myAppointments.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('reports')}
          className={`pb-4 px-6 font-bold text-sm transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'reports'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Medical Reports ({myReports.length})</span>
        </button>
      </div>

      {/* Appointments Tab Content */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          {myAppointments.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-3">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
              <h3 className="text-lg font-bold text-gray-900">No Appointments Scheduled</h3>
              <p className="text-gray-500 text-sm">You have not booked any consultations yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {myAppointments.map((apt) => (
                <div key={apt.id} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-3">
                      <h3 className="text-lg font-bold text-gray-900">{apt.doctorName}</h3>
                      {getStatusBadge(apt.status)}
                    </div>
                    <p className="text-xs text-emerald-700 font-semibold flex items-center space-x-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{apt.date} at {apt.timeSlot}</span>
                    </p>
                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 max-w-xl">
                      <span className="font-semibold">Reason:</span> {apt.reason}
                    </p>
                  </div>

                  {apt.status === 'pending' && (
                    <button
                      onClick={() => onCancelAppointment(apt.id)}
                      className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl text-xs transition"
                    >
                      Cancel Appointment
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Reports Tab Content */}
      {activeTab === 'reports' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Medical Reports & Lab Results</h3>
            <button
              onClick={() => setIsUploading(!isUploading)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md shadow-emerald-200 transition flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Upload New Report</span>
            </button>
          </div>

          {isUploading && (
            <form onSubmit={handleUploadSubmit} className="bg-white rounded-3xl p-6 border border-emerald-200 shadow-lg space-y-4 animate-fadeIn">
              <h4 className="font-bold text-gray-900 text-base">Upload Medical Report</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Report Title</label>
                  <input
                    type="text"
                    required
                    value={reportTitle}
                    onChange={(e) => setReportTitle(e.target.value)}
                    placeholder="e.g., Blood Panel / Chest X-Ray"
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Document URL / File</label>
                  <input
                    type="text"
                    value={reportFileUrl}
                    onChange={(e) => setReportFileUrl(e.target.value)}
                    placeholder="https://example.com/report.pdf (or leave blank for demo)"
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Doctor Notes / Remarks</label>
                <textarea
                  rows={2}
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  placeholder="Any specific notes or doctor remarks..."
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsUploading(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow"
                >
                  Save Report
                </button>
              </div>
            </form>
          )}

          {myReports.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-3">
              <FileText className="w-12 h-12 text-gray-300 mx-auto" />
              <h3 className="text-lg font-bold text-gray-900">No Medical Reports Uploaded</h3>
              <p className="text-gray-500 text-sm">Upload lab results, prescriptions, or imaging reports for secure storage.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myReports.map((report) => (
                <div key={report.id} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                        <FileText className="w-5 h-5" />
                      </div>
                      <button
                        onClick={() => onDeleteReport(report.id)}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <h4 className="font-bold text-gray-900 text-base mb-1">{report.title}</h4>
                    <p className="text-xs text-gray-500 mb-3">Uploaded on {report.uploadDate}</p>
                    {report.doctorNotes && (
                      <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 mb-4">
                        <span className="font-semibold">Notes:</span> {report.doctorNotes}
                      </p>
                    )}
                  </div>
                  <a
                    href={report.fileUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 font-bold rounded-xl text-xs transition text-center block"
                  >
                    View Document
                  </a>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
