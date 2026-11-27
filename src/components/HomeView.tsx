import React from 'react';
import { ShieldCheck, Calendar, Users, Award, HeartPulse, Brain, Bone, Baby, Sparkles, Stethoscope, ArrowRight, Star, Clock, KeyRound } from 'lucide-react';
import { Department, Doctor } from '../types';

interface HomeViewProps {
  departments: Department[];
  doctors: Doctor[];
  setCurrentTab: (tab: string) => void;
  onSelectDoctorForBooking: (doctor: Doctor) => void;
  onOpenAuth: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  departments,
  doctors,
  setCurrentTab,
  onSelectDoctorForBooking,
  onOpenAuth
}) => {
  const getDeptIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartPulse': return <HeartPulse className="w-8 h-8 text-emerald-600" />;
      case 'Brain': return <Brain className="w-8 h-8 text-emerald-600" />;
      case 'Bone': return <Bone className="w-8 h-8 text-emerald-600" />;
      case 'Baby': return <Baby className="w-8 h-8 text-emerald-600" />;
      case 'Sparkles': return <Sparkles className="w-8 h-8 text-emerald-600" />;
      default: return <Stethoscope className="w-8 h-8 text-emerald-600" />;
    }
  };

  return (
    <div className="space-y-16 pb-20 font-sans">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-tr from-slate-950 via-emerald-950 to-teal-950 text-white overflow-hidden py-28 px-4 sm:px-6 lg:px-8 border-b border-emerald-900/50">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#34d399_1px,transparent_1px)] [background-size:24px_24px]"></div>
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2.5 bg-emerald-900/60 border border-emerald-500/40 px-4 py-2 rounded-full text-emerald-200 text-xs font-bold tracking-wider uppercase shadow-lg backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>JCI Accredited & 24/7 Expert Emergency Care</span>
            </div>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]">
              Excellence in <br />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Modern Healthcare.</span>
            </h1>
            <p className="text-base sm:text-lg text-emerald-100/90 max-w-xl font-normal leading-relaxed">
              ApexCare Hospital delivers compassionate patient-centered healing, powered by distinguished medical specialists and cutting-edge diagnostics.
            </p>

            {/* Prominent Sign In & Booking CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onOpenAuth}
                className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 text-slate-950 font-black px-8 py-4 rounded-2xl shadow-2xl shadow-emerald-500/30 transition transform hover:-translate-y-0.5 flex items-center space-x-3 text-sm uppercase tracking-wider"
              >
                <KeyRound className="w-5 h-5 text-slate-950 animate-bounce" />
                <span>Sign In / Quick Demo Access</span>
              </button>
              <button
                onClick={() => setCurrentTab('book')}
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-8 py-4 rounded-2xl shadow-xl backdrop-blur-xl transition flex items-center space-x-2 text-sm uppercase tracking-wider"
              >
                <Calendar className="w-5 h-5 text-emerald-400" />
                <span>Book Appointment</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-emerald-500/30 backdrop-blur-xl group">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Hospital modern facility"
                className="w-full h-[440px] object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-emerald-950/40 to-transparent flex items-end p-6">
                <div className="bg-white/95 backdrop-blur-2xl rounded-2xl p-4 w-full shadow-2xl text-slate-950 flex items-center space-x-4 border border-white/40">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-600 text-white flex items-center justify-center font-black text-lg shadow-md">
                    24/7
                  </div>
                  <div>
                    <h4 className="font-extrabold text-sm text-slate-900">Premier Trauma & ICU Center</h4>
                    <p className="text-xs text-slate-500 font-medium">Equipped with state-of-the-art life support & specialists.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar (Section 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
        <div className="bg-gradient-to-r from-emerald-900 via-teal-900 to-slate-900 text-white rounded-3xl shadow-2xl border border-emerald-500/30 grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-emerald-700/50 p-8 backdrop-blur-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
          <div className="text-center p-4 relative z-10">
            <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">50+</div>
            <p className="text-xs font-bold text-emerald-200 uppercase tracking-widest">Expert Specialists</p>
          </div>
          <div className="text-center p-4 relative z-10">
            <div className="text-3xl sm:text-4xl font-black text-teal-400 mb-1">15k+</div>
            <p className="text-xs font-bold text-teal-200 uppercase tracking-widest">Satisfied Patients</p>
          </div>
          <div className="text-center p-4 relative z-10">
            <div className="text-3xl sm:text-4xl font-black text-cyan-400 mb-1">99%</div>
            <p className="text-xs font-bold text-cyan-200 uppercase tracking-widest">Success Rate</p>
          </div>
          <div className="text-center p-4 relative z-10">
            <div className="text-3xl sm:text-4xl font-black text-amber-400 mb-1">24/7</div>
            <p className="text-xs font-bold text-amber-200 uppercase tracking-widest">Emergency Care</p>
          </div>
        </div>
      </section>

      {/* Featured Departments (Section 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-emerald-700 font-black uppercase tracking-widest text-xs">Medical Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1 tracking-tight">Our Specialized Departments</h2>
          </div>
          <button
            onClick={() => setCurrentTab('departments')}
            className="px-5 py-2.5 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-800 font-bold rounded-xl transition text-xs flex items-center space-x-1.5 shadow-sm"
          >
            <span>View All Departments</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {departments.slice(0, 6).map((dept, index) => {
            const deptImages = [
              'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=600',
              'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600'
            ];
            return (
              <div
                key={dept.id}
                onClick={() => setCurrentTab('departments')}
                className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition border border-emerald-100 cursor-pointer group overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 duration-300"
              >
                <div>
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={deptImages[index % deptImages.length]}
                      alt={dept.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <h3 className="text-xl font-black drop-shadow-md">{dept.name}</h3>
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md">
                        {getDeptIcon(dept.icon)}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{dept.description}</p>
                  </div>
                </div>
                <div className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-bold text-emerald-700">
                  <span className="bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-100">Head: {dept.headDoctor}</span>
                  <span className="flex items-center space-x-1 group-hover:translate-x-1 transition text-emerald-600 font-extrabold">
                    <span>Explore Unit</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="bg-gradient-to-b from-emerald-50/60 to-teal-50/30 py-20 border-y border-emerald-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-emerald-700 font-black uppercase tracking-widest text-xs">Expert Team</span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 mt-1 tracking-tight">Meet Our Leading Physicians</h2>
            </div>
            <button
              onClick={() => setCurrentTab('doctors')}
              className="text-emerald-700 hover:text-emerald-800 font-extrabold flex items-center space-x-1 text-sm group"
            >
              <span>View All Doctors</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.slice(0, 3).map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-3xl shadow-sm hover:shadow-2xl transition border border-emerald-100 overflow-hidden flex flex-col justify-between group hover:-translate-y-1 duration-300">
                <div>
                  <div className="relative h-64 overflow-hidden bg-emerald-50">
                    <img
                      src={doctor.imageUrl}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-emerald-900 flex items-center space-x-1 shadow-md">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      <span>{doctor.rating}</span>
                    </div>
                    <div className="absolute bottom-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-300">
                      {doctor.departmentName}
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-black text-slate-900 mb-1">{doctor.name}</h3>
                    <p className="text-emerald-700 font-bold text-sm mb-3">{doctor.specialty}</p>
                    <p className="text-slate-500 text-xs mb-4 line-clamp-2 leading-relaxed">{doctor.bio}</p>
                    <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4 font-medium">
                      <Clock className="w-4 h-4 text-emerald-600" />
                      <span>{doctor.availability}</span>
                    </div>
                  </div>
                </div>
                <div className="p-6 pt-0">
                  <button
                    onClick={() => onSelectDoctorForBooking(doctor)}
                    className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-extrabold rounded-2xl transition text-sm shadow-xl shadow-emerald-200 flex items-center justify-center space-x-2"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Book Consultation (${doctor.consultationFee})</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
