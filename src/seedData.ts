import { Department, Doctor } from './types';

export const INITIAL_DEPARTMENTS: Department[] = [
  {
    id: 'dept-cardio',
    name: 'Cardiology',
    description: 'Advanced diagnosis and treatment of heart diseases, cardiac electrophysiology, and preventative cardiology care.',
    icon: 'HeartPulse',
    headDoctor: 'Dr. Sarah Jenkins'
  },
  {
    id: 'dept-neuro',
    name: 'Neurology',
    description: 'Comprehensive neurological care for stroke, epilepsy, neurodegenerative disorders, and spinal conditions.',
    icon: 'Brain',
    headDoctor: 'Dr. Robert Chen'
  },
  {
    id: 'dept-ortho',
    name: 'Orthopedics',
    description: 'State-of-the-art joint replacement, sports medicine, spine surgery, and trauma care.',
    icon: 'Bone',
    headDoctor: 'Dr. Michael Vance'
  },
  {
    id: 'dept-pediatrics',
    name: 'Pediatrics',
    description: 'Compassionate pediatric care from newborns to adolescents, vaccinations, and developmental medicine.',
    icon: 'Baby',
    headDoctor: 'Dr. Emily Watson'
  },
  {
    id: 'dept-derm',
    name: 'Dermatology',
    description: 'Medical and cosmetic dermatology, skin cancer screenings, acne treatments, and laser procedures.',
    icon: 'Sparkles',
    headDoctor: 'Dr. Lisa Ray'
  },
  {
    id: 'dept-general',
    name: 'General Medicine',
    description: 'Comprehensive primary care, chronic disease management, health checkups, and preventive medicine.',
    icon: 'Stethoscope',
    headDoctor: 'Dr. David Kim'
  }
];

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Sarah Jenkins, MD',
    departmentId: 'dept-cardio',
    departmentName: 'Cardiology',
    specialty: 'Interventional Cardiology',
    qualification: 'FACC, Johns Hopkins University',
    experienceYears: 15,
    rating: 4.9,
    consultationFee: 150,
    availability: 'Mon, Wed, Fri: 9:00 AM - 3:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Jenkins is a renowned interventional cardiologist with over 15 years of experience performing complex cardiac procedures and promoting cardiovascular health.'
  },
  {
    id: 'doc-2',
    name: 'Dr. Robert Chen, DM',
    departmentId: 'dept-neuro',
    departmentName: 'Neurology',
    specialty: 'Stroke & Vascular Neurology',
    qualification: 'PhD, Harvard Medical School',
    experienceYears: 12,
    rating: 4.8,
    consultationFee: 180,
    availability: 'Tue, Thu: 10:00 AM - 4:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Chen specializes in advanced stroke management, neuro-immunology, and comprehensive headache and migraine care.'
  },
  {
    id: 'doc-3',
    name: 'Dr. Michael Vance, MS',
    departmentId: 'dept-ortho',
    departmentName: 'Orthopedics',
    specialty: 'Joint Replacement & Sports Injury',
    qualification: 'FRCS, Stanford University',
    experienceYears: 14,
    rating: 4.9,
    consultationFee: 160,
    availability: 'Mon, Tue, Thu: 8:00 AM - 2:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Vance has successfully performed thousands of robotic knee and hip replacement surgeries, helping athletes and seniors regain mobility.'
  },
  {
    id: 'doc-4',
    name: 'Dr. Emily Watson, MD',
    departmentId: 'dept-pediatrics',
    departmentName: 'Pediatrics',
    specialty: 'Neonatal & Adolescent Health',
    qualification: 'AAP Fellow, Mayo Clinic',
    experienceYears: 10,
    rating: 5.0,
    consultationFee: 120,
    availability: 'Mon - Fri: 9:00 AM - 1:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1594824813511-2e2a84d46c4f?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Watson provides gentle, comprehensive care for infants, children, and teens with a focus on developmental milestones and preventative wellness.'
  },
  {
    id: 'doc-5',
    name: 'Dr. Lisa Ray, MD',
    departmentId: 'dept-derm',
    departmentName: 'Dermatology',
    specialty: 'Dermatologic Surgery & Aesthetics',
    qualification: 'FAAD, Yale School of Medicine',
    experienceYears: 9,
    rating: 4.7,
    consultationFee: 140,
    availability: 'Wed, Fri, Sat: 10:00 AM - 5:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1594824813511-2e2a84d46c4f?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Ray is an expert in medical dermatology, skin cancer surveillance, and advanced laser dermatologic procedures.'
  },
  {
    id: 'doc-6',
    name: 'Dr. David Kim, MD',
    departmentId: 'dept-general',
    departmentName: 'General Medicine',
    specialty: 'Internal & Preventive Medicine',
    qualification: 'FACP, Columbia University',
    experienceYears: 18,
    rating: 4.9,
    consultationFee: 100,
    availability: 'Mon - Sat: 8:00 AM - 4:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Kim provides compassionate primary care with a holistic focus on chronic disease prevention, lifestyle medicine, and wellness.'
  }
];
