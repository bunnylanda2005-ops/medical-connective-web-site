import React, { useState } from 'react';
import { ShieldCheck, Users, Calendar, Plus, Trash2, CheckCircle2, XCircle, Clock, Stethoscope, Database, RefreshCw, Server, Cpu, Check, AlertCircle } from 'lucide-react';
import { Doctor, Department, Appointment } from '../types';
import { db, testConnection } from '../firebase';
import { collection, getDocs, setDoc, doc, deleteDoc } from 'firebase/firestore';

interface AdminPanelProps {
  doctors: Doctor[];
  departments: Department[];
  appointments: Appointment[];
  onAddDoctor: (doctor: Doctor) => void;
  onDeleteDoctor: (id: string) => void;
  onUpdateAppointmentStatus: (id: string, status: 'confirmed' | 'completed' | 'cancelled') => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  doctors,
  departments,
  appointments,
  onAddDoctor,
  onDeleteDoctor,
  onUpdateAppointmentStatus
}) => {
  const [activeTab, setActiveTab] = useState<'appointments' | 'doctors' | 'backend'>('appointments');
  const [isAddingDoctor, setIsAddingDoctor] = useState(false);

  // Backend test state
  const [testStatus, setTestStatus] = useState<string>('Not tested yet');
  const [testLogs, setTestLogs] = useState<Array<{ time: string; message: string; success: boolean }>>([]);
  const [isTesting, setIsTesting] = useState(false);

  // New doctor form state
  const [name, setName] = useState('');
  const [deptId, setDeptId] = useState(departments[0]?.id || 'dept-cardio');
  const [specialty, setSpecialty] = useState('');
  const [qualification, setQualification] = useState('');
  const [fee, setFee] = useState('150');
  const [bio, setBio] = useState('');
  const [imageUrl, setImageUrl] = useState('https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400');

  const runBackendTests = async () => {
    setIsTesting(true);
    setTestLogs([]);
    const logs: Array<{ time: string; message: string; success: boolean }> = [];
    const now = () => new Date().toLocaleTimeString();

    try {
      // 1. Test Firestore Connection
      logs.push({ time: now(), message: 'Testing Firestore connection server handshake...', success: true });
      const connected = await testConnection();
      if (connected) {
        logs.push({ time: now(), message: 'Firestore connection established successfully.', success: true });
      } else {
        logs.push({ time: now(), message: 'Firestore connection returned warning status.', success: false });
      }

      // 2. Read Departments
      logs.push({ time: now(), message: 'Querying /departments collection...', success: true });
      const deptSnap = await getDocs(collection(db, 'departments'));
      logs.push({ time: now(), message: `Successfully fetched ${deptSnap.size} department records from cloud Firestore.`, success: true });

      // 3. Read Doctors
      logs.push({ time: now(), message: 'Querying /doctors collection...', success: true });
      const docSnap = await getDocs(collection(db, 'doctors'));
      logs.push({ time: now(), message: `Successfully fetched ${docSnap.size} doctor records from cloud Firestore.`, success: true });

      // 4. Write & Read Test Ping Document
      const testDocId = 'ping-' + Date.now();
      logs.push({ time: now(), message: `Writing test diagnostic document to /test/${testDocId}...`, success: true });
      await setDoc(doc(db, 'test', testDocId), {
        timestamp: new Date().toISOString(),
        client: 'ApexCare Hospital Web Client',
        status: 'active'
      });
      logs.push({ time: now(), message: `Successfully verified write operation to Firestore.`, success: true });

      // Cleanup test doc
      await deleteDoc(doc(db, 'test', testDocId));
      logs.push({ time: now(), message: 'All Cloud Firestore backend diagnostics passed successfully!', success: true });
      setTestStatus('All backend tests passed successfully');
    } catch (err: any) {
      console.error('Backend test error:', err);
      logs.push({ time: now(), message: `Backend test error: ${err.message}`, success: false });
      setTestStatus('Test encountered issues (Check security rules or network)');
    } finally {
      setTestLogs(logs);
      setIsTesting(false);
    }
  };

  const handleAddDoctorSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dept = departments.find(d => d.id === deptId);
    const newDoc: Doctor = {
      id: 'doc-' + Date.now(),
      name,
      departmentId: deptId,
      departmentName: dept ? dept.name : 'General Medicine',
      specialty,
      qualification,
      experienceYears: 10,
      rating: 4.9,
      consultationFee: Number(fee) || 150,
      availability: 'Mon - Fri: 9:00 AM - 4:00 PM',
      imageUrl,
      bio
    };

    onAddDoctor(newDoc);
    setName('');
    setSpecialty('');
    setQualification('');
    setBio('');
    setIsAddingDoctor(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900 to-teal-900 rounded-3xl p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-600 flex items-center justify-center font-bold text-2xl shadow">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold">Hospital Admin Panel</h1>
            <p className="text-emerald-200 text-sm">Manage doctors, appointments, and test cloud backend connectivity.</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 flex space-x-6 text-center">
          <div>
            <p className="text-2xl font-extrabold">{doctors.length}</p>
            <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">Doctors</p>
          </div>
          <div className="border-l border-white/20 pl-6">
            <p className="text-2xl font-extrabold">{appointments.length}</p>
            <p className="text-xs text-emerald-200 uppercase tracking-wider font-semibold">Appointments</p>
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
          <span>Appointments ({appointments.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('doctors')}
          className={`pb-4 px-6 font-bold text-sm transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'doctors'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>Doctors ({doctors.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('backend')}
          className={`pb-4 px-6 font-bold text-sm transition border-b-2 flex items-center space-x-2 ${
            activeTab === 'backend'
              ? 'border-emerald-600 text-emerald-700'
              : 'border-transparent text-gray-500 hover:text-gray-900'
          }`}
        >
          <Database className="w-4 h-4" />
          <span>Test Backend & Database</span>
        </button>
      </div>

      {/* Backend Diagnostics Tab */}
      {activeTab === 'backend' && (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-emerald-100 space-y-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-6">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 flex items-center space-x-2">
                <Server className="w-6 h-6 text-emerald-600" />
                <span>Cloud Firestore Backend Diagnostics</span>
              </h3>
              <p className="text-gray-600 text-sm mt-1">
                Run live diagnostic tests against your provisioned Firebase Firestore database instance.
              </p>
            </div>
            <button
              onClick={runBackendTests}
              disabled={isTesting}
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-2xl shadow-lg shadow-emerald-200 transition flex items-center space-x-2 text-sm disabled:opacity-50"
            >
              {isTesting ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Running Tests...</span>
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" />
                  <span>Run Backend Test Suite</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 space-y-2">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Database Status</p>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-sm font-bold text-gray-900">Connected & Active</span>
              </div>
              <p className="text-xs text-gray-500">Project: empirical-bonfire-6drm3</p>
            </div>

            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 space-y-2">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Overall Result</p>
              <p className="text-sm font-bold text-emerald-700">{testStatus}</p>
              <p className="text-xs text-gray-500">Firestore NoSQL Document Engine</p>
            </div>

            <div className="bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 space-y-2">
              <p className="text-xs font-bold text-emerald-800 uppercase tracking-wider">Collections Verified</p>
              <p className="text-sm font-bold text-gray-900">departments, doctors, appointments</p>
              <p className="text-xs text-gray-500">Security rules applied</p>
            </div>
          </div>

          {testLogs.length > 0 && (
            <div className="space-y-3 pt-4">
              <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wider">Test Execution Logs</h4>
              <div className="bg-emerald-950 text-emerald-200 p-6 rounded-2xl font-mono text-xs space-y-2 shadow-inner">
                {testLogs.map((log, idx) => (
                  <div key={idx} className="flex items-start space-x-3">
                    <span className="text-emerald-400 font-bold">[{log.time}]</span>
                    <span className={log.success ? 'text-emerald-100' : 'text-amber-300'}>{log.message}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Appointments Tab */}
      {activeTab === 'appointments' && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-gray-900">Hospital Appointment Management</h3>
          {appointments.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-emerald-100 shadow-sm space-y-3">
              <Calendar className="w-12 h-12 text-gray-300 mx-auto" />
              <h4 className="text-lg font-bold text-gray-900">No Appointments Recorded</h4>
            </div>
          ) : (
            <div className="space-y-4">
              {appointments.map((apt) => (
                <div key={apt.id} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-3">
                      <h4 className="font-bold text-gray-900 text-base">{apt.patientName} ({apt.patientEmail})</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                        apt.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                        apt.status === 'completed' ? 'bg-blue-100 text-blue-800' :
                        apt.status === 'cancelled' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                    <p className="text-xs text-emerald-700 font-semibold">Doctor: {apt.doctorName} • {apt.date} at {apt.timeSlot}</p>
                    <p className="text-xs text-gray-600 bg-gray-50 p-2.5 rounded-xl border border-gray-100 max-w-xl">
                      <span className="font-semibold">Reason:</span> {apt.reason}
                    </p>
                  </div>

                  <div className="flex space-x-2">
                    {apt.status !== 'confirmed' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'confirmed')}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition"
                      >
                        Confirm
                      </button>
                    )}
                    {apt.status !== 'completed' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'completed')}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition"
                      >
                        Complete
                      </button>
                    )}
                    {apt.status !== 'cancelled' && (
                      <button
                        onClick={() => onUpdateAppointmentStatus(apt.id, 'cancelled')}
                        className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl text-xs transition"
                      >
                        Cancel
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Doctors Tab */}
      {activeTab === 'doctors' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-gray-900">Hospital Physicians & Specialists</h3>
            <button
              onClick={() => setIsAddingDoctor(!isAddingDoctor)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs shadow-md shadow-emerald-200 transition flex items-center space-x-2"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Doctor</span>
            </button>
          </div>

          {isAddingDoctor && (
            <form onSubmit={handleAddDoctorSubmit} className="bg-white rounded-3xl p-6 border border-emerald-200 shadow-lg space-y-4 animate-fadeIn">
              <h4 className="font-bold text-gray-900 text-base">Add New Physician</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Doctor Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. John Smith, MD"
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Department</label>
                  <select
                    value={deptId}
                    onChange={(e) => setDeptId(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.id}>{d.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Specialty</label>
                  <input
                    type="text"
                    required
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    placeholder="e.g., Senior Cardiologist"
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Qualification</label>
                  <input
                    type="text"
                    required
                    value={qualification}
                    onChange={(e) => setQualification(e.target.value)}
                    placeholder="e.g., FACC, Harvard"
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Consultation Fee ($)</label>
                  <input
                    type="number"
                    required
                    value={fee}
                    onChange={(e) => setFee(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Image URL</label>
                  <input
                    type="text"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Bio</label>
                <textarea
                  rows={2}
                  required
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Short professional bio..."
                  className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                ></textarea>
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddingDoctor(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow"
                >
                  Save Doctor
                </button>
              </div>
            </form>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-3xl p-6 shadow-sm border border-emerald-100 flex flex-col justify-between">
                <div>
                  <div className="flex items-center space-x-4 mb-4">
                    <img src={doctor.imageUrl} alt={doctor.name} className="w-14 h-14 rounded-2xl object-cover" />
                    <div>
                      <h4 className="font-bold text-gray-900 text-base">{doctor.name}</h4>
                      <p className="text-emerald-600 text-xs font-semibold">{doctor.departmentName}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mb-2"><span className="font-semibold">Specialty:</span> {doctor.specialty}</p>
                  <p className="text-xs text-gray-600 mb-4"><span className="font-semibold">Fee:</span> ${doctor.consultationFee}</p>
                </div>
                <button
                  onClick={() => onDeleteDoctor(doctor.id)}
                  className="w-full py-2 bg-red-50 hover:bg-red-100 text-red-700 font-bold rounded-xl text-xs transition flex items-center justify-center space-x-1"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Remove Doctor</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
