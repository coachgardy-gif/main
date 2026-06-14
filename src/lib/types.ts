export interface Property {
  id: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  county: string;
  parcelId: string;
  propertyType: string;
  yearBuilt: number;
  sqft: number;
  lotSqft: number;
  bedrooms: number;
  bathrooms: number;
  estimatedValue: number;
  lastSalePrice: number;
  lastSaleDate: string;
  taxAssessedValue: number;
  taxYear: number;
  legalDescription: string;
  latitude: number;
  longitude: number;
  owner: Owner;
  lender: Lender | null;
  listing: Listing | null;
  transactionHistory: Transaction[];
  liens: Lien[];
}

export interface Owner {
  name: string;
  mailingAddress: string;
  mailingCity: string;
  mailingState: string;
  mailingZip: string;
  phone: string | null;
  email: string | null;
  ownershipType: string;
  ownerOccupied: boolean;
  purchaseDate: string;
  purchasePrice: number;
}

export interface Lender {
  name: string;
  loanAmount: number;
  loanType: string;
  originationDate: string;
  maturityDate: string;
  interestRate: number | null;
  phone: string | null;
  address: string | null;
}

export interface Listing {
  listingAgent: string;
  listingAgentPhone: string;
  listingAgentEmail: string;
  listingBrokerage: string;
  buyerAgent: string | null;
  buyerAgentPhone: string | null;
  buyerAgentEmail: string | null;
  buyerBrokerage: string | null;
  listPrice: number;
  status: 'Active' | 'Pending' | 'Sold' | 'Off Market';
  listedDate: string;
  daysOnMarket: number;
}

export interface Transaction {
  date: string;
  salePrice: number;
  buyer: string;
  seller: string;
  documentType: string;
  titleCompany: string | null;
}

export interface Lien {
  type: string;
  amount: number;
  creditor: string;
  recordedDate: string;
  status: 'Open' | 'Released';
}

export type LeadCategory = 'Broker' | 'Developer' | 'Lender';
export type LeadStatus = 'Hot' | 'Warm' | 'Cold' | 'Contacted' | 'Deal Closed';

export interface Lead {
  id: string;
  category: LeadCategory;
  name: string;
  title: string;
  company: string;
  phone: string;
  email: string;
  website: string | null;
  location: {
    city: string;
    state: string;
    marketAreas: string[];
  };
  status: LeadStatus;
  rating: number; // 1–5
  notes: string;
  lastContact: string | null;
  addedDate: string;
  // Broker-specific
  brokerDetails?: {
    licenseNumber: string;
    licenseState: string;
    licenseExpiry: string;
    brokerage: string;
    specialties: string[];
    activeListings: number;
    soldLast12Months: number;
    avgSalePrice: number;
    yearsExperience: number;
    recentTransactions: { address: string; price: number; date: string; side: 'Listing' | 'Buyer' }[];
  };
  // Developer-specific
  developerDetails?: {
    companyType: string;
    projectTypes: string[];
    activeProjects: number;
    completedProjects: number;
    typicalProjectSize: string;
    typicalBudget: string;
    preferredFinancing: string[];
    recentProjects: { name: string; type: string; units?: number; sqft?: number; status: string; year: number }[];
    linkedIn: string | null;
  };
  // Lender-specific
  lenderDetails?: {
    institutionType: string;
    loanTypes: string[];
    minLoanAmount: number;
    maxLoanAmount: number;
    typicalRate: string;
    avgClosingDays: number;
    areasServed: string[];
    nmlsId: string;
    recentLoans: { propertyType: string; amount: number; rate: string; closedDate: string }[];
  };
}

export interface Prospect {
  id: string;
  propertyId: string;
  propertyAddress: string;
  contactName: string;
  contactType: 'Owner' | 'Listing Agent' | 'Buyer Agent' | 'Lender' | 'Other';
  phone: string | null;
  email: string | null;
  notes: string;
  status: 'New' | 'Contacted' | 'Follow Up' | 'Closed' | 'Not Interested';
  createdAt: string;
  updatedAt: string;
}
