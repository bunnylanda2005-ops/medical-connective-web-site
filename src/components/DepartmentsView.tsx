import React from 'react';
import { Building2, HeartPulse, Brain, Bone, Baby, Sparkles, Stethoscope, ArrowRight, UserCheck } from 'lucide-react';
import { Department } from '../types';

interface DepartmentsViewProps {
  departments: Department[];
  onSelectDepartment: (deptId: string) => void;
}

export const DepartmentsView: React.FC<DepartmentsViewProps> = ({ departments, onSelectDepartment }) => {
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider mb-4">
          <Building2 className="w-4 h-4" />
          <span>Hospital Departments</span>
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
          Comprehensive Medical Specialties
        </h1>
        <p className="text-gray-600 text-base">
          Explore our specialized medical units equipped with cutting-edge technology and staffed by internationally trained specialists.
        </p>
      </div>

      {/* Departments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {departments.map((dept) => (
          <div
            key={dept.id}
            className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition border border-emerald-100 flex flex-col justify-between group"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition duration-300">
                {getDeptIcon(dept.icon)}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-emerald-600 transition">{dept.name}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{dept.description}</p>
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-600">
                <UserCheck className="w-4 h-4 text-emerald-600" />
                <span>Head: {dept.headDoctor}</span>
              </div>
              <button
                onClick={() => onSelectDepartment(dept.id)}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-600 hover:text-white text-emerald-700 rounded-xl text-xs font-bold transition flex items-center space-x-1"
              >
                <span>View Doctors</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
