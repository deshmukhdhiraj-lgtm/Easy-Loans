export interface ApprovedProject {
  id: string;
  name: string;
  developer: string;
  location: string;
  image: string;
  minPrice: string;
  reraId: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  feedback: string;
  image: string;
  loanAmount: string;
  tenure: string;
  location: string;
}

export interface ValueProp {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface LoanProduct {
  id: string;
  title: string;
  description: string;
  status: 'active' | 'coming-soon';
  rate?: string;
  features: string[];
}
