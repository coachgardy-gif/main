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
