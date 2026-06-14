'use client';

import { Property } from '@/lib/types';
import { formatCurrency, formatDate, formatNumber } from '@/lib/search';
import {
  Home, MapPin, Calendar, DollarSign, FileText, AlertCircle,
  User, Building2, Phone, Mail, Landmark, TrendingUp, ArrowRight
} from 'lucide-react';

interface Props {
  property: Property;
  onAddProspect: (contactName: string, contactType: string, phone: string | null, email: string | null) => void;
}

function Badge({ children, color }: { children: React.ReactNode; color: string }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {children}
    </span>
  );
}

function Section({ title, icon, children }: { title: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="flex items-center gap-2.5 px-6 py-4 border-b border-gray-100 bg-gray-50">
        <span className="text-blue-600">{icon}</span>
        <h3 className="font-semibold text-gray-800 text-sm">{title}</h3>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function DataRow({ label, value }: { label: string; value: string | number | null | undefined }) {
  return (
    <div className="flex justify-between items-start py-2 border-b border-gray-50 last:border-0">
      <span className="text-xs text-gray-500 w-40 shrink-0">{label}</span>
      <span className="text-xs font-medium text-gray-800 text-right">{value ?? '—'}</span>
    </div>
  );
}

function ContactButton({
  label,
  contactName,
  contactType,
  phone,
  email,
  onAdd,
}: {
  label: string;
  contactName: string;
  contactType: string;
  phone: string | null;
  email: string | null;
  onAdd: (contactName: string, contactType: string, phone: string | null, email: string | null) => void;
}) {
  return (
    <button
      onClick={() => onAdd(contactName, contactType, phone, email)}
      className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 hover:text-blue-800 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors border border-blue-200 hover:border-blue-300"
    >
      <ArrowRight size={12} />
      {label}
    </button>
  );
}

export default function PropertyCard({ property: p, onAddProspect }: Props) {
  const statusColors: Record<string, string> = {
    Active: 'bg-green-100 text-green-700',
    Pending: 'bg-yellow-100 text-yellow-700',
    Sold: 'bg-gray-100 text-gray-600',
    'Off Market': 'bg-red-100 text-red-700',
  };

  const lienStatusColors: Record<string, string> = {
    Open: 'bg-red-100 text-red-600',
    Released: 'bg-green-100 text-green-700',
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 text-blue-200 text-xs mb-1">
              <MapPin size={12} />
              {p.county} County · Parcel {p.parcelId}
            </div>
            <h2 className="text-2xl font-bold">{p.address}</h2>
            <p className="text-blue-200 text-sm mt-0.5">{p.city}, {p.state} {p.zip}</p>
            <div className="mt-3 flex items-center gap-3">
              <Badge color="bg-blue-600 text-white">{p.propertyType}</Badge>
              {p.listing && (
                <Badge color={statusColors[p.listing.status]}>{p.listing.status}</Badge>
              )}
            </div>
          </div>
          <div className="text-right">
            <div className="text-blue-200 text-xs">Est. Value</div>
            <div className="text-3xl font-bold">{formatCurrency(p.estimatedValue)}</div>
            <div className="text-blue-300 text-xs mt-1">Tax Assessed: {formatCurrency(p.taxAssessedValue)}</div>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          {p.bedrooms > 0 && (
            <div className="bg-blue-800/40 rounded-xl p-3">
              <div className="text-blue-300 text-xs">Beds / Baths</div>
              <div className="font-semibold text-lg">{p.bedrooms} / {p.bathrooms}</div>
            </div>
          )}
          <div className="bg-blue-800/40 rounded-xl p-3">
            <div className="text-blue-300 text-xs">Sq Ft</div>
            <div className="font-semibold text-lg">{formatNumber(p.sqft)}</div>
          </div>
          <div className="bg-blue-800/40 rounded-xl p-3">
            <div className="text-blue-300 text-xs">Year Built</div>
            <div className="font-semibold text-lg">{p.yearBuilt}</div>
          </div>
          <div className="bg-blue-800/40 rounded-xl p-3">
            <div className="text-blue-300 text-xs">Last Sale</div>
            <div className="font-semibold text-lg">{formatCurrency(p.lastSalePrice)}</div>
            <div className="text-blue-300 text-xs">{formatDate(p.lastSaleDate)}</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Owner */}
        <Section title="Owner Information" icon={<User size={16} />}>
          <DataRow label="Owner Name" value={p.owner.name} />
          <DataRow label="Ownership Type" value={p.owner.ownershipType} />
          <DataRow label="Owner Occupied" value={p.owner.ownerOccupied ? 'Yes' : 'No'} />
          <DataRow label="Mailing Address" value={`${p.owner.mailingAddress}, ${p.owner.mailingCity}, ${p.owner.mailingState} ${p.owner.mailingZip}`} />
          <DataRow label="Purchase Date" value={formatDate(p.owner.purchaseDate)} />
          <DataRow label="Purchase Price" value={formatCurrency(p.owner.purchasePrice)} />
          {p.owner.phone && (
            <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
              <Phone size={13} className="text-blue-500" />
              <a href={`tel:${p.owner.phone}`} className="hover:text-blue-600">{p.owner.phone}</a>
            </div>
          )}
          {p.owner.email && (
            <div className="flex items-center gap-2 mt-1.5 text-sm text-gray-600">
              <Mail size={13} className="text-blue-500" />
              <a href={`mailto:${p.owner.email}`} className="hover:text-blue-600">{p.owner.email}</a>
            </div>
          )}
          <div className="mt-4 pt-3 border-t border-gray-100">
            <ContactButton
              label="Add Owner as Prospect"
              contactName={p.owner.name}
              contactType="Owner"
              phone={p.owner.phone}
              email={p.owner.email}
              onAdd={onAddProspect}
            />
          </div>
        </Section>

        {/* Lender */}
        {p.lender ? (
          <Section title="Lender / Mortgage" icon={<Landmark size={16} />}>
            <DataRow label="Lender" value={p.lender.name} />
            <DataRow label="Loan Amount" value={formatCurrency(p.lender.loanAmount)} />
            <DataRow label="Loan Type" value={p.lender.loanType} />
            <DataRow label="Interest Rate" value={p.lender.interestRate ? `${p.lender.interestRate}%` : null} />
            <DataRow label="Origination Date" value={formatDate(p.lender.originationDate)} />
            <DataRow label="Maturity Date" value={formatDate(p.lender.maturityDate)} />
            {p.lender.address && <DataRow label="Lender Address" value={p.lender.address} />}
            {p.lender.phone && (
              <div className="flex items-center gap-2 mt-3 text-sm text-gray-600">
                <Phone size={13} className="text-blue-500" />
                <a href={`tel:${p.lender.phone}`} className="hover:text-blue-600">{p.lender.phone}</a>
              </div>
            )}
            <div className="mt-4 pt-3 border-t border-gray-100">
              <ContactButton
                label="Add Lender as Prospect"
                contactName={p.lender.name}
                contactType="Lender"
                phone={p.lender.phone}
                email={null}
                onAdd={onAddProspect}
              />
            </div>
          </Section>
        ) : (
          <Section title="Lender / Mortgage" icon={<Landmark size={16} />}>
            <p className="text-sm text-gray-400">No active mortgage on record.</p>
          </Section>
        )}
      </div>

      {/* Listing / Agents */}
      {p.listing && (
        <Section title="Active Listing & Agents" icon={<Home size={16} />}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Listing Agent</div>
              <DataRow label="Name" value={p.listing.listingAgent} />
              <DataRow label="Brokerage" value={p.listing.listingBrokerage} />
              <DataRow label="List Price" value={formatCurrency(p.listing.listPrice)} />
              <DataRow label="Listed Date" value={formatDate(p.listing.listedDate)} />
              <DataRow label="Days on Market" value={p.listing.daysOnMarket} />
              <div className="flex gap-2 mt-3">
                {p.listing.listingAgentPhone && (
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Phone size={13} className="text-blue-500" />
                    <a href={`tel:${p.listing.listingAgentPhone}`} className="hover:text-blue-600">{p.listing.listingAgentPhone}</a>
                  </div>
                )}
              </div>
              {p.listing.listingAgentEmail && (
                <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
                  <Mail size={13} className="text-blue-500" />
                  <a href={`mailto:${p.listing.listingAgentEmail}`} className="hover:text-blue-600">{p.listing.listingAgentEmail}</a>
                </div>
              )}
              <div className="mt-4 pt-3 border-t border-gray-100">
                <ContactButton
                  label="Add Listing Agent as Prospect"
                  contactName={p.listing.listingAgent}
                  contactType="Listing Agent"
                  phone={p.listing.listingAgentPhone}
                  email={p.listing.listingAgentEmail}
                  onAdd={onAddProspect}
                />
              </div>
            </div>

            {p.listing.buyerAgent && (
              <div>
                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Buyer&apos;s Agent</div>
                <DataRow label="Name" value={p.listing.buyerAgent} />
                <DataRow label="Brokerage" value={p.listing.buyerBrokerage} />
                {p.listing.buyerAgentPhone && (
                  <div className="flex items-center gap-1.5 mt-3 text-sm text-gray-600">
                    <Phone size={13} className="text-blue-500" />
                    <a href={`tel:${p.listing.buyerAgentPhone}`} className="hover:text-blue-600">{p.listing.buyerAgentPhone}</a>
                  </div>
                )}
                {p.listing.buyerAgentEmail && (
                  <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-600">
                    <Mail size={13} className="text-blue-500" />
                    <a href={`mailto:${p.listing.buyerAgentEmail}`} className="hover:text-blue-600">{p.listing.buyerAgentEmail}</a>
                  </div>
                )}
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <ContactButton
                    label="Add Buyer Agent as Prospect"
                    contactName={p.listing.buyerAgent}
                    contactType="Buyer Agent"
                    phone={p.listing.buyerAgentPhone ?? null}
                    email={p.listing.buyerAgentEmail ?? null}
                    onAdd={onAddProspect}
                  />
                </div>
              </div>
            )}
          </div>
        </Section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Transaction History */}
        <Section title="Transaction History" icon={<TrendingUp size={16} />}>
          <div className="space-y-3">
            {p.transactionHistory.map((t, i) => (
              <div key={i} className="border border-gray-100 rounded-xl p-3.5">
                <div className="flex justify-between items-start">
                  <div className="font-medium text-sm text-gray-800">{formatCurrency(t.salePrice || 0)}</div>
                  <div className="text-xs text-gray-400">{formatDate(t.date)}</div>
                </div>
                <div className="text-xs text-gray-500 mt-1">{t.documentType}</div>
                <div className="text-xs text-gray-500 mt-1">
                  <span className="text-gray-400">Buyer:</span> {t.buyer}
                </div>
                <div className="text-xs text-gray-500">
                  <span className="text-gray-400">Seller:</span> {t.seller}
                </div>
                {t.titleCompany && (
                  <div className="flex items-center gap-1 mt-1.5">
                    <Building2 size={10} className="text-blue-400" />
                    <span className="text-xs text-blue-600">{t.titleCompany}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </Section>

        {/* Liens */}
        <Section title="Liens & Encumbrances" icon={<AlertCircle size={16} />}>
          {p.liens.length === 0 ? (
            <p className="text-sm text-gray-400">No active liens on record.</p>
          ) : (
            <div className="space-y-3">
              {p.liens.map((lien, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-3.5">
                  <div className="flex justify-between items-start">
                    <div className="font-medium text-sm text-gray-800">{lien.type}</div>
                    <Badge color={lienStatusColors[lien.status]}>{lien.status}</Badge>
                  </div>
                  <div className="text-sm font-semibold text-gray-700 mt-1">{formatCurrency(lien.amount)}</div>
                  <div className="text-xs text-gray-500 mt-1">Creditor: {lien.creditor}</div>
                  <div className="text-xs text-gray-400">Recorded: {formatDate(lien.recordedDate)}</div>
                </div>
              ))}
            </div>
          )}
        </Section>
      </div>

      {/* Legal */}
      <Section title="Legal Description" icon={<FileText size={16} />}>
        <p className="text-sm text-gray-600 font-mono">{p.legalDescription}</p>
      </Section>
    </div>
  );
}
