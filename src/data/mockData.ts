import { ApprovedProject, Testimonial, ValueProp, LoanProduct } from '../types';

export const APPROVED_PROJECTS: ApprovedProject[] = [
  {
    id: 'proj-1',
    name: 'Prestige Lakeside Habitat',
    developer: 'Prestige Group',
    location: 'Varthur, Whitefield, Bengaluru',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹95 Lakhs',
    reraId: 'PRM/KA/RERA/1251/446/PR/170915/000176',
    tags: ['Pre-Approved', 'RERA Registered', '9.2% Spl Rate']
  },
  {
    id: 'proj-2',
    name: 'DLF The Arbour',
    developer: 'DLF Limited',
    location: 'Sector 63, Gurugram (Delhi NCR)',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹3.2 Crores',
    reraId: 'RC/REP/HARERA/GGM/696/428/2023/40',
    tags: ['Super Luxury', 'Instant Digital Sanction', 'Zero Processing Fee']
  },
  {
    id: 'proj-3',
    name: 'Lodha Bellissimo',
    developer: 'Lodha Group',
    location: 'Worli, South Mumbai',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹4.8 Crores',
    reraId: 'P51900000125',
    tags: ['Elite Partner', 'Ready to Move', 'Exclusive Financing']
  },
  {
    id: 'proj-4',
    name: 'Brigade Eldorado',
    developer: 'Brigade Enterprises',
    location: 'Aerospace Park, Bengaluru',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹45 Lakhs',
    reraId: 'PRM/KA/RERA/1251/309/PR/190912/002873',
    tags: ['Budget Friendly', 'Pre-Approved', 'Fast Approval']
  },
  {
    id: 'proj-5',
    name: 'Godrej Hillside',
    developer: 'Godrej Properties',
    location: 'Mahalunge, Pune',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹58 Lakhs',
    reraId: 'P52100022099',
    tags: ['Nature Living', 'Flexible EMIs', 'Digital Approval']
  },
  {
    id: 'proj-6',
    name: 'Phoenix Golf Edge',
    developer: 'Phoenix Group',
    location: 'Gachibowli, Hyderabad',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80',
    minPrice: '₹1.8 Crores',
    reraId: 'P02400000109',
    tags: ['Ready to Move-In', 'Full Financing', 'Elite Status']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Priyesh & Sneha Sharma',
    role: 'Senior Staff Engineer & Product Lead',
    rating: 5,
    feedback: 'Applying for a home loan used to mean physical visits, endless paper copies, and months of waiting. With Easy Loans, we got our principal sanction letter in 25 minutes completely digitally. Our Whitefield apartment is now our dream home, funded at a fantastic 8.45% rate!',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
    loanAmount: '₹1.2 Crores',
    tenure: '20 Years',
    location: 'Bengaluru'
  },
  {
    id: 'test-2',
    name: 'Vikramaditya Rao',
    role: 'Finance Director, Tech Startup',
    rating: 5,
    feedback: 'As someone who deals with numbers daily, I calculated EMIs on multiple sites. Easy Loans has the most transparent terms. The digital legal assistant team cleared all property checks for our Worli apartment in 48 hours. Stellar, zero-stress financing!',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
    loanAmount: '₹3.5 Crores',
    tenure: '15 Years',
    location: 'Mumbai'
  },
  {
    id: 'test-3',
    name: 'Ananya Goel',
    role: 'Founder, EcoCraft India',
    rating: 5,
    feedback: 'The approved project tie-up is incredible. I wanted a flat in Sector 63 Gurugram, and because Easy Loans was an official partner, the developer processed my application instantly. I saved almost ₹80,000 on processing and legal fees. Highly recommend it to self-employed individuals.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
    loanAmount: '₹2.1 Crores',
    tenure: '25 Years',
    location: 'Gurugram'
  }
];

export const VALUE_PROPS: ValueProp[] = [
  {
    id: 'val-1',
    title: '100% Digital Process',
    description: 'Upload documents from your phone, authorize via e-KYC, and receive your digital sanction letter within minutes.',
    iconName: 'Smartphone'
  },
  {
    id: 'val-2',
    title: 'Industry-Lowest Rates',
    description: 'Home loan interest rates starting at just 8.40% p.a. locked-in without hidden fees or surprise markups.',
    iconName: 'Percent'
  },
  {
    id: 'val-3',
    title: 'Zero Prepayment Penalty',
    description: 'Pay off parts of your home loan or the entire remaining principal early. No prepayment charges, ever.',
    iconName: 'Sparkles'
  },
  {
    id: 'val-4',
    title: 'Doorstep Expert Service',
    description: 'Our certified home loan advisors visit you at your home or office for physical checks and custom advice.',
    iconName: 'MapPin'
  }
];

export const LOAN_PRODUCTS: LoanProduct[] = [
  {
    id: 'home-loan',
    title: 'Elite Home Loans',
    description: 'Your premier financing solution designed to bring your dream Indian home to reality.',
    status: 'active',
    rate: 'Starting at 8.40% p.a.',
    features: [
      'Flexible tenures up to 30 years',
      'Finance up to 90% of agreement value',
      'Instant in-principle sanction letter',
      'Integrated legal & technical evaluation'
    ]
  },
  {
    id: 'personal-loan',
    title: 'Personal Loans',
    description: 'Instant credit for medical emergencies, premium home renovations, or lifestyle requirements.',
    status: 'coming-soon',
    features: [
      'Coming soon to existing loan account holders',
      'No collateral required',
      'Disbursal in 4 hours'
    ]
  },
  {
    id: 'car-loan',
    title: 'Luxury Car Financing',
    description: 'Drive home your dream EV or premium vehicle with easy monthly repayment options.',
    status: 'coming-soon',
    features: [
      'Tailored car loan offerings coming soon',
      'Up to 100% on-road funding',
      'Special rates for electric vehicles'
    ]
  }
];
