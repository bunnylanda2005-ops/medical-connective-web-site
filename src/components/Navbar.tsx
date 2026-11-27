import React from 'react';
import { Stethoscope, Calendar, User, ShieldCheck, LogOut, Home, Building2, Users, FileText, Sparkles, KeyRound } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  user: UserProfile | null;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  setCurrentTab,
  user,
  onOpenAuth,
  onLogout
}) => {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-emerald-950 via-emerald-900 to-teal-950 text-white shadow-2xl border-b border-emerald-800/60 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          {/* Logo */}
          <div 
            className="flex items-center space-x-3.5 cursor-pointer group"
            onClick={() => setCurrentTab('home')}
          >
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500 via-teal-400 to-cyan-500 flex items-center justify-center text-emerald-950 shadow-xl shadow-emerald-900/50 group-hover:scale-110 transition duration-300">
              <Stethoscope className="w-8 h-8 text-white drop-shadow-md" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-2xl font-black tracking-tight text-white">Apex<span className="text-emerald-400">Care</span></span>
                <span className="bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">VIP</span>
              </div>
              <p className="text-xs text-emerald-300 font-semibold tracking-wider uppercase">Advanced Hospital & Medical Center</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-2 bg-emerald-900/60 p-1.5 rounded-2xl border border-emerald-700/50 shadow-inner">
            <button
              onClick={() => setCurrentTab('home')}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                currentTab === 'home'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span>Home</span>
            </button>

            <button
              onClick={() => setCurrentTab('departments')}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                currentTab === 'departments'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>Departments</span>
            </button>

            <button
              onClick={() => setCurrentTab('doctors')}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                currentTab === 'doctors'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Find Doctors</span>
            </button>

            <button
              onClick={() => setCurrentTab('book')}
              className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                currentTab === 'book'
                  ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                  : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Book Appointment</span>
            </button>

            {user && user.role === 'patient' && (
              <button
                onClick={() => setCurrentTab('dashboard')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                  currentTab === 'dashboard'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                    : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>My Dashboard</span>
              </button>
            )}

            {user && (user.role === 'doctor' || user.email?.includes('doctor')) && (
              <button
                onClick={() => setCurrentTab('doctor-portal')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                  currentTab === 'doctor-portal'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                    : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
                }`}
              >
                <Stethoscope className="w-4 h-4" />
                <span>Doctor Portal</span>
              </button>
            )}

            {user && (user.role === 'admin' || user.email?.includes('admin')) && (
              <button
                onClick={() => setCurrentTab('admin')}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition flex items-center space-x-2 ${
                  currentTab === 'admin'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-600/30'
                    : 'text-emerald-200 hover:text-white hover:bg-emerald-800/50'
                }`}
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Admin Panel</span>
              </button>
            )}
          </nav>

          {/* User Auth Section */}
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3 bg-emerald-900/80 px-4 py-2.5 rounded-2xl border border-emerald-600/60 shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-teal-300 text-emerald-950 flex items-center justify-center font-black text-base shadow">
                  {user.displayName ? user.displayName.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
                </div>
                <div className="hidden sm:block text-left pr-2">
                  <p className="text-xs font-bold text-white truncate max-w-[130px]">{user.displayName || user.email}</p>
                  <p className="text-[10px] uppercase tracking-wider text-emerald-300 font-black">{user.role}</p>
                </div>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="p-2 text-emerald-300 hover:text-white hover:bg-red-500/30 rounded-xl transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button
                  onClick={onOpenAuth}
                  className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-350 text-emerald-950 font-black px-7 py-3.5 rounded-2xl shadow-xl shadow-emerald-500/30 transition transform hover:-translate-y-0.5 flex items-center space-x-2 text-sm uppercase tracking-wider"
                >
                  <Sparkles className="w-4 h-4 text-emerald-950 animate-pulse" />
                  <span>Sign In / Demo</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
