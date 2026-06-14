'use client';

import { useState } from 'react';
import { Property, Prospect } from '@/lib/types';
import SearchBar from '@/components/SearchBar';
import PropertyCard from '@/components/PropertyCard';
import ProspectList from '@/components/ProspectList';
import AddProspectModal from '@/components/AddProspectModal';
import LeadsDashboard from '@/components/LeadsDashboard';
import { INITIAL_PROSPECTS } from '@/lib/mockData';
import { MOCK_LEADS } from '@/lib/leadsData';
import { Building2, Users, Search, Briefcase } from 'lucide-react';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<'search' | 'prospects' | 'leads'>('search');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [prospects, setProspects] = useState<Prospect[]>(INITIAL_PROSPECTS);
  const [modal, setModal] = useState<{
    open: boolean;
    contactName: string;
    contactType: string;
    phone: string | null;
    email: string | null;
  }>({ open: false, contactName: '', contactType: '', phone: null, email: null });

  function openAddProspect(contactName: string, contactType: string, phone: string | null, email: string | null) {
    setModal({ open: true, contactName, contactType, phone, email });
  }

  function addProspect(prospect: Omit<Prospect, 'id'>) {
    const newProspect: Prospect = {
      ...prospect,
      id: `p-${Date.now()}`,
    };
    setProspects((prev) => [newProspect, ...prev]);
    setActiveTab('prospects');
  }

  function updateProspect(id: string, updates: Partial<Prospect>) {
    setProspects((prev) => prev.map((p) => (p.id === id ? { ...p, ...updates } : p)));
  }

  function deleteProspect(id: string) {
    setProspects((prev) => prev.filter((p) => p.id !== id));
  }

  const statusCounts = {
    New: prospects.filter((p) => p.status === 'New').length,
    Contacted: prospects.filter((p) => p.status === 'Contacted').length,
    'Follow Up': prospects.filter((p) => p.status === 'Follow Up').length,
    Closed: prospects.filter((p) => p.status === 'Closed').length,
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-100 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-blue-700 rounded-xl p-2">
              <Building2 className="text-white" size={20} />
            </div>
            <div>
              <div className="font-bold text-gray-900 text-sm leading-tight">Title Intel</div>
              <div className="text-xs text-gray-400">Property &amp; Prospect Search</div>
            </div>
          </div>

          <div className="flex-1 flex justify-center">
            <SearchBar onSelect={(p) => { setSelectedProperty(p); setActiveTab('search'); }} />
          </div>

          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl shrink-0">
            <button
              onClick={() => setActiveTab('search')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === 'search' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Search size={13} />
              Property
            </button>
            <button
              onClick={() => setActiveTab('prospects')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === 'prospects' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Users size={13} />
              Prospects
              {prospects.length > 0 && (
                <span className="bg-blue-600 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                  {prospects.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('leads')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeTab === 'leads' ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Briefcase size={13} />
              Leads
              <span className="bg-gray-200 text-gray-600 text-xs rounded-full w-4 h-4 flex items-center justify-center text-[10px]">
                {MOCK_LEADS.length}
              </span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'search' && (
          <>
            {selectedProperty ? (
              <PropertyCard
                property={selectedProperty}
                onAddProspect={openAddProspect}
              />
            ) : (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="bg-blue-50 rounded-3xl p-8 mb-6 max-w-sm">
                  <Building2 className="text-blue-300 mx-auto mb-4" size={48} />
                  <h1 className="text-xl font-bold text-gray-800 mb-2">Property Search</h1>
                  <p className="text-sm text-gray-500">
                    Search any property to see owner details, mortgage info, listing agents, transaction history, and liens — then add contacts directly to your prospect pipeline.
                  </p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2 max-w-2xl w-full text-left">
                  {[
                    { label: 'Try searching', value: '1842 Oak Ridge Drive' },
                    { label: 'Or search by city', value: 'Houston' },
                    { label: 'Or by owner', value: 'Diana Morales' },
                    { label: 'Or parcel ID', value: '085-226-000-0041' },
                  ].map((hint) => (
                    <div key={hint.value} className="bg-white rounded-xl border border-gray-100 p-3.5 shadow-sm">
                      <div className="text-xs text-gray-400 mb-0.5">{hint.label}</div>
                      <div className="text-xs font-medium text-gray-700">{hint.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {activeTab === 'leads' && (
          <div>
            <div className="mb-5">
              <h2 className="font-bold text-gray-900 text-lg">Leads Dashboard</h2>
              <p className="text-sm text-gray-500">Brokers, developers &amp; lenders in your market</p>
            </div>
            <LeadsDashboard leads={MOCK_LEADS} />
          </div>
        )}

        {activeTab === 'prospects' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="font-bold text-gray-900 text-lg">Prospect Pipeline</h2>
                <p className="text-sm text-gray-500">{prospects.length} contact{prospects.length !== 1 ? 's' : ''} tracked</p>
              </div>
              <div className="flex gap-2">
                {Object.entries(statusCounts).map(([status, count]) => (
                  count > 0 && (
                    <div key={status} className="bg-white rounded-xl border border-gray-100 px-3 py-1.5 text-center shadow-sm">
                      <div className="text-xs text-gray-400">{status}</div>
                      <div className="font-bold text-gray-800 text-lg leading-tight">{count}</div>
                    </div>
                  )
                ))}
              </div>
            </div>
            <ProspectList
              prospects={prospects}
              onUpdate={updateProspect}
              onDelete={deleteProspect}
            />
          </div>
        )}
      </main>

      {selectedProperty && (
        <AddProspectModal
          isOpen={modal.open}
          propertyId={selectedProperty.id}
          propertyAddress={`${selectedProperty.address}, ${selectedProperty.city}, ${selectedProperty.state} ${selectedProperty.zip}`}
          contactName={modal.contactName}
          contactType={modal.contactType}
          phone={modal.phone}
          email={modal.email}
          onConfirm={addProspect}
          onClose={() => setModal((m) => ({ ...m, open: false }))}
        />
      )}
    </div>
  );
}
