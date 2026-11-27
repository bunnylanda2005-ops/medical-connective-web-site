import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { collection, getDocs, setDoc, doc, deleteDoc, updateDoc } from 'firebase/firestore';
import { auth, db, testConnection } from './firebase';
import { INITIAL_DEPARTMENTS, INITIAL_DOCTORS } from './seedData';
import { UserProfile, Department, Doctor, Appointment, MedicalReport, UserRole } from './types';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { HomeView } from './components/HomeView';
import { DepartmentsView } from './components/DepartmentsView';
import { DoctorsView } from './components/DoctorsView';
import { AppointmentModal } from './components/AppointmentModal';
import { PatientDashboard } from './components/PatientDashboard';
import { DoctorDashboard } from './components/DoctorDashboard';
import { AdminPanel } from './components/AdminPanel';
import { handleFirestoreError } from './utils/errorHandling';

export default function App() {
  const [currentTab, setCurrentTab] = useState('home');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [departments, setDepartments] = useState<Department[]>(INITIAL_DEPARTMENTS);
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reports, setReports] = useState<MedicalReport[]>([]);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState(false);
  const [preSelectedDoctor, setPreSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDeptFilter, setSelectedDeptFilter] = useState('all');

  useEffect(() => {
    testConnection();

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const role = firebaseUser.email?.includes('admin') ? 'admin' : firebaseUser.email?.includes('doctor') ? 'doctor' : 'patient';
        setUser({
          uid: firebaseUser.uid,
          email: firebaseUser.email || 'user@apexcare.com',
          displayName: firebaseUser.displayName || (role === 'doctor' ? 'Dr. Sarah Jenkins' : 'ApexCare User'),
          role,
          createdAt: new Date().toISOString()
        });
      } else {
        setUser(null);
      }
    });

    const loadData = async () => {
      try {
        const deptSnap = await getDocs(collection(db, 'departments'));
        if (deptSnap.empty) {
          for (const d of INITIAL_DEPARTMENTS) {
            await setDoc(doc(db, 'departments', d.id), d);
          }
        } else {
          setDepartments(deptSnap.docs.map(doc => doc.data() as Department));
        }

        const docSnap = await getDocs(collection(db, 'doctors'));
        if (docSnap.empty) {
          for (const d of INITIAL_DOCTORS) {
            await setDoc(doc(db, 'doctors', d.id), d);
          }
        } else {
          setDoctors(docSnap.docs.map(doc => doc.data() as Doctor));
        }

        const aptSnap = await getDocs(collection(db, 'appointments'));
        setAppointments(aptSnap.docs.map(doc => doc.data() as Appointment));

        const repSnap = await getDocs(collection(db, 'medicalReports'));
        setReports(repSnap.docs.map(doc => doc.data() as MedicalReport));
      } catch (error) {
        handleFirestoreError(error, 'read', 'initial-load');
      }
    };

    loadData();

    return () => unsubscribeAuth();
  }, []);

  const handleInstantLogin = (role: UserRole, email: string, name: string) => {
    const demoUser: UserProfile = {
      uid: 'demo-' + role + '-' + Date.now(),
      email,
      displayName: role === 'doctor' ? 'Dr. Sarah Jenkins' : name,
      role,
      createdAt: new Date().toISOString()
    };
    setUser(demoUser);
    if (role === 'doctor') {
      setCurrentTab('doctor-portal');
    } else if (role === 'admin') {
      setCurrentTab('admin');
    } else {
      setCurrentTab('dashboard');
    }
    setIsAuthModalOpen(false);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (e) {
      // ignore
    }
    setUser(null);
    setCurrentTab('home');
  };

  const handleBookSuccess = async (newApt: Appointment) => {
    setAppointments(prev => [newApt, ...prev]);
    try {
      await setDoc(doc(db, 'appointments', newApt.id), newApt);
    } catch (error) {
      handleFirestoreError(error, 'create', `/appointments/${newApt.id}`);
    }
  };

  const handleCancelAppointment = async (id: string) => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status: 'cancelled' as const } : a));
    try {
      await updateDoc(doc(db, 'appointments', id), { status: 'cancelled' });
    } catch (error) {
      handleFirestoreError(error, 'update', `/appointments/${id}`);
    }
  };

  const handleUpdateAppointmentStatus = async (id: string, status: 'confirmed' | 'completed' | 'cancelled') => {
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    try {
      await updateDoc(doc(db, 'appointments', id), { status });
    } catch (error) {
      handleFirestoreError(error, 'update', `/appointments/${id}`);
    }
  };

  const handleAddDoctorNotes = async (appointmentId: string, notes: string) => {
    setAppointments(prev => prev.map(a => a.id === appointmentId ? { ...a, notes } : a));
    try {
      await updateDoc(doc(db, 'appointments', appointmentId), { notes });
    } catch (error) {
      handleFirestoreError(error, 'update', `/appointments/${appointmentId}`);
    }
  };

  const handleUploadReport = async (newReport: MedicalReport) => {
    setReports(prev => [newReport, ...prev]);
    try {
      await setDoc(doc(db, 'medicalReports', newReport.id), newReport);
    } catch (error) {
      handleFirestoreError(error, 'create', `/medicalReports/${newReport.id}`);
    }
  };

  const handleDeleteReport = async (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
    try {
      await deleteDoc(doc(db, 'medicalReports', id));
    } catch (error) {
      handleFirestoreError(error, 'delete', `/medicalReports/${id}`);
    }
  };

  const handleAddDoctor = async (newDoc: Doctor) => {
    setDoctors(prev => [newDoc, ...prev]);
    try {
      await setDoc(doc(db, 'doctors', newDoc.id), newDoc);
    } catch (error) {
      handleFirestoreError(error, 'create', `/doctors/${newDoc.id}`);
    }
  };

  const handleDeleteDoctor = async (id: string) => {
    setDoctors(prev => prev.filter(d => d.id !== id));
    try {
      await deleteDoc(doc(db, 'doctors', id));
    } catch (error) {
      handleFirestoreError(error, 'delete', `/doctors/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      <Navbar
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        user={user}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="flex-grow">
        {currentTab === 'home' && (
          <HomeView
            departments={departments}
            doctors={doctors}
            setCurrentTab={setCurrentTab}
            onSelectDoctorForBooking={(doc) => {
              setPreSelectedDoctor(doc);
              setIsAppointmentModalOpen(true);
            }}
            onOpenAuth={() => setIsAuthModalOpen(true)}
          />
        )}

        {currentTab === 'departments' && (
          <DepartmentsView
            departments={departments}
            onSelectDepartment={(deptId) => {
              setSelectedDeptFilter(deptId);
              setCurrentTab('doctors');
            }}
          />
        )}

        {currentTab === 'doctors' && (
          <DoctorsView
            doctors={doctors}
            departments={departments}
            selectedDeptFilter={selectedDeptFilter}
            setSelectedDeptFilter={setSelectedDeptFilter}
            onBookAppointment={(doc) => {
              setPreSelectedDoctor(doc);
              setIsAppointmentModalOpen(true);
            }}
          />
        )}

        {currentTab === 'book' && (
          <DoctorsView
            doctors={doctors}
            departments={departments}
            selectedDeptFilter={selectedDeptFilter}
            setSelectedDeptFilter={setSelectedDeptFilter}
            onBookAppointment={(doc) => {
              setPreSelectedDoctor(doc);
              setIsAppointmentModalOpen(true);
            }}
          />
        )}

        {currentTab === 'dashboard' && user && (
          <PatientDashboard
            user={user}
            appointments={appointments}
            reports={reports}
            onCancelAppointment={handleCancelAppointment}
            onUploadReport={handleUploadReport}
            onDeleteReport={handleDeleteReport}
          />
        )}

        {currentTab === 'doctor-portal' && user && (
          <DoctorDashboard
            user={user}
            doctors={doctors}
            appointments={appointments}
            reports={reports}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
            onAddDoctorNotes={handleAddDoctorNotes}
          />
        )}

        {currentTab === 'admin' && (
          <AdminPanel
            doctors={doctors}
            departments={departments}
            appointments={appointments}
            onAddDoctor={handleAddDoctor}
            onDeleteDoctor={handleDeleteDoctor}
            onUpdateAppointmentStatus={handleUpdateAppointmentStatus}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-100 py-12 border-t border-emerald-900 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-white">ApexCare Hospital</h3>
            <p className="text-xs text-emerald-300 leading-relaxed">
              Delivering state-of-the-art medical care, emergency services, and specialist consultations with integrity and compassion.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2 text-xs text-emerald-300">
              <li><button onClick={() => setCurrentTab('home')} className="hover:text-white transition">Home</button></li>
              <li><button onClick={() => setCurrentTab('departments')} className="hover:text-white transition">Departments</button></li>
              <li><button onClick={() => setCurrentTab('doctors')} className="hover:text-white transition">Find Doctors</button></li>
              <li><button onClick={() => setCurrentTab('book')} className="hover:text-white transition">Book Appointment</button></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">Departments</h4>
            <ul className="space-y-2 text-xs text-emerald-300">
              <li>Cardiology & Heart Care</li>
              <li>Neurology & Neurosurgery</li>
              <li>Orthopedics & Joint Replacement</li>
              <li>Pediatrics & Neonatology</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-sm text-white mb-3 uppercase tracking-wider">Emergency Contact</h4>
            <p className="text-xl font-extrabold text-emerald-400 mb-2">1-800-APEX-CARE</p>
            <p className="text-xs text-emerald-300">24/7 Emergency & Trauma Center</p>
            <p className="text-xs text-emerald-300 mt-2">100 Healthcare Blvd, Medical District</p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-emerald-900/60 text-center text-xs text-emerald-400">
          © {new Date().getFullYear()} ApexCare Hospital & Medical Center. All rights reserved.
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onInstantLogin={handleInstantLogin}
      />

      {/* Appointment Modal */}
      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        doctors={doctors}
        departments={departments}
        preSelectedDoctor={preSelectedDoctor}
        user={user}
        onOpenAuth={() => {
          setIsAppointmentModalOpen(false);
          setIsAuthModalOpen(true);
        }}
        onBookSuccess={handleBookSuccess}
      />
    </div>
  );
}
