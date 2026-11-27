import React, { useState } from 'react';
import { Search, Star, Clock, Calendar, Award, Filter, Stethoscope } from 'lucide-react';
import { Doctor, Department } from '../types';

interface DoctorsViewProps {
  doctors: Doctor[];
  departments: Department[];
  selectedDeptFilter: string;
  setSelectedDeptFilter: (deptId: string) => void;
  onBookAppointment: (doctor: Doctor) => void;
}

export const DoctorsView: React.FC<DoctorsViewProps> = ({
  doctors,
  departments,
  selectedDeptFilter,
  setSelectedDeptFilter,
  onBookAppointment
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = doctors.filter((doc) => {
    const matchesDept = selectedDeptFilter === 'all' || doc.departmentId === selectedDeptFilter;
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.departmentName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDept && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header & Search */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider">
          <Stethoscope className="w-4 h-4" />
          <span>Medical Specialists</span>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight">
          Find Your Specialist Doctor
        </h1>
        <p className="text-gray-600 text-base">
          Browse our expert physicians, check their availability, qualifications, and schedule consultations instantly.
        </p>

        {/* Search & Filter Bar */}
        <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center">
          <div className="relative flex-1 max-w-md">
            <Search className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by doctor name or specialty..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="relative">
            <Filter className="w-5 h-5 text-gray-400 absolute left-4 top-3.5" />
            <select
              value={selectedDeptFilter}
              onChange={(e) => setSelectedDeptFilter(e.target.value)}
              className="pl-12 pr-8 py-3 bg-white border border-gray-200 rounded-2xl shadow-sm text-sm font-semibold text-gray-700 focus:ring-2 focus:ring-emerald-500 focus:outline-none appearance-none"
            >
              <option value="all">All Departments</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredDoctors.length === 0 ? (
          <div className="col-span-full py-16 text-center text-gray-500">
            <p className="text-lg font-semibold">No doctors found matching your criteria.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedDeptFilter('all'); }}
              className="mt-4 px-6 py-2.5 bg-emerald-600 text-white font-semibold rounded-xl text-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          filteredDoctors.map((doctor) => (
            <div key={doctor.id} className="bg-white rounded-3xl shadow-sm hover:shadow-xl transition border border-emerald-100 overflow-hidden flex flex-col justify-between group">
              <div>
                <div className="relative h-64 overflow-hidden bg-emerald-50">
                  <img
                    src={doctor.imageUrl}
                    alt={doctor.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-800 flex items-center space-x-1 shadow">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{doctor.rating}</span>
                  </div>
                  <div className="absolute bottom-4 left-4 bg-emerald-900/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-semibold text-emerald-200">
                    {doctor.departmentName}
                  </div>
                </div>
                <div className="p-6 space-y-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-950">{doctor.name}</h3>
                    <p className="text-emerald-600 font-semibold text-sm">{doctor.specialty}</p>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <Award className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{doctor.qualification} ({doctor.experienceYears} yrs exp)</span>
                  </div>
                  <p className="text-gray-600 text-xs leading-relaxed line-clamp-2">{doctor.bio}</p>
                  <div className="flex items-center space-x-2 text-xs text-gray-500 pt-2 border-t border-gray-100">
                    <Clock className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    <span>{doctor.availability}</span>
                  </div>
                </div>
              </div>
              <div className="p-6 pt-0">
                <button
                  onClick={() => onBookAppointment(doctor)}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition text-sm shadow-md shadow-emerald-200 flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Appointment (${doctor.consultationFee})</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
