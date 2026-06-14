'use client';

import { useState, useMemo } from 'react';
import { Lead, LeadCategory, LeadStatus } from '@/lib/types';
import {
  Phone, Mail, Globe, MapPin, Star, ChevronDown, ChevronUp,
  Building2, HardHat, Landmark, Search, Filter, TrendingUp,
  Calendar, DollarSign, Award, Users, Layers, Clock, ExternalLink,
} from 'lucide-react';

const CATEGORY_ICONS: Record<LeadCategory, React.ReactNode> = {
  Broker: <Users size={14} />,
  Developer: <HardHat size={14} />,
  Lender: <Landmark size={14} />,
};

const STATUS_COLORS: Record<LeadStatus, string> = {
  Hot: 'bg-red-100 text-red-700',
  Warm: 'bg-amber-100 text-amber-700',
  Cold: 'bg-slate-100 text-slate-500',
  Contacted: 'bg-blue-100 text-blue-700',
  'Deal Closed': 'bg-green-100 text-green-700',
};

const CATEGORY_COLORS: Record<LeadCategory, string> = {
  Broker: 'bg-violet-100 text-violet-700',
  Developer: 'bg-orange-100 text-orange-700',
  Lender: 'bg-teal-100 text-teal-700',
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <Star
          key={n}
          size={11}
          className={n <= rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
        />
      ))}
    </div>
  );
}

function fmt(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}K`;
  return `$${n}`;
}

function BrokerPanel({ d }: { d: NonNullable<Lead['brokerDetails']> }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: <TrendingUp size={13} />, label: 'Sold (12 mo)', value: d.soldLast12Months },
          { icon: <DollarSign size={13} />, label: 'Avg Sale Price', value: fmt(d.avgSalePrice) },
          { icon: <Building2 size={13} />, label: 'Active Listings', value: d.activeListings },
          { icon: <Award size={13} />, label: 'Experience', value: `${d.yearsExperience} yrs` },
        ].map(({ icon, label, value }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
            <div className="flex items-center gap-1 text-gray-400 text-[11px]">{icon}{label}</div>
            <div className="font-bold text-gray-800 text-sm">{value}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Specialties</div>
        <div className="flex flex-wrap gap-1.5">
          {d.specialties.map((s) => (
            <span key={s} className="bg-violet-50 text-violet-700 text-xs px-2 py-0.5 rounded-full border border-violet-100">{s}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">License</div>
        <div className="text-xs text-gray-600">
          {d.licenseNumber} · {d.licenseState} · Expires {d.licenseExpiry}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Transactions</div>
        <div className="space-y-2">
          {d.recentTransactions.map((t, i) => (
            <div key={i} className="flex items-start justify-between bg-gray-50 rounded-lg px-3 py-2 gap-2">
              <div>
                <div className="text-xs font-medium text-gray-700">{t.address}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{t.date}</div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="font-bold text-xs text-gray-800">{fmt(t.price)}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${t.side === 'Listing' ? 'bg-violet-100 text-violet-700' : 'bg-sky-100 text-sky-700'}`}>{t.side}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DeveloperPanel({ d }: { d: NonNullable<Lead['developerDetails']> }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: <Layers size={13} />, label: 'Active Projects', value: d.activeProjects },
          { icon: <Award size={13} />, label: 'Completed', value: d.completedProjects },
          { icon: <DollarSign size={13} />, label: 'Typical Budget', value: d.typicalBudget },
          { icon: <Building2 size={13} />, label: 'Project Size', value: d.typicalProjectSize },
        ].map(({ icon, label, value }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
            <div className="flex items-center gap-1 text-gray-400 text-[11px]">{icon}{label}</div>
            <div className="font-bold text-gray-800 text-sm leading-tight">{value}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Project Types</div>
        <div className="flex flex-wrap gap-1.5">
          {d.projectTypes.map((t) => (
            <span key={t} className="bg-orange-50 text-orange-700 text-xs px-2 py-0.5 rounded-full border border-orange-100">{t}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Preferred Financing</div>
        <div className="flex flex-wrap gap-1.5">
          {d.preferredFinancing.map((f) => (
            <span key={f} className="bg-teal-50 text-teal-700 text-xs px-2 py-0.5 rounded-full border border-teal-100">{f}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Projects</div>
        <div className="space-y-2">
          {d.recentProjects.map((p, i) => (
            <div key={i} className="flex items-start justify-between bg-gray-50 rounded-lg px-3 py-2 gap-2">
              <div>
                <div className="text-xs font-medium text-gray-700">{p.name}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{p.type}{p.units ? ` · ${p.units} units` : ''}{p.sqft ? ` · ${p.sqft.toLocaleString()} sqft` : ''}</div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="text-[10px] text-gray-500">{p.year}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${p.status === 'Sold' || p.status === 'Stabilized' ? 'bg-green-100 text-green-700' : p.status === 'Planning' ? 'bg-gray-100 text-gray-500' : 'bg-amber-100 text-amber-700'}`}>{p.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {d.linkedIn && (
        <a href={d.linkedIn} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs text-blue-600 hover:underline">
          <ExternalLink size={12} /> LinkedIn Profile
        </a>
      )}
    </div>
  );
}

function LenderPanel({ d }: { d: NonNullable<Lead['lenderDetails']> }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { icon: <DollarSign size={13} />, label: 'Loan Range', value: `${fmt(d.minLoanAmount)}–${fmt(d.maxLoanAmount)}` },
          { icon: <TrendingUp size={13} />, label: 'Typical Rate', value: d.typicalRate },
          { icon: <Clock size={13} />, label: 'Avg Close', value: `${d.avgClosingDays} days` },
          { icon: <Award size={13} />, label: 'NMLS', value: d.nmlsId },
        ].map(({ icon, label, value }) => (
          <div key={label} className="bg-gray-50 rounded-xl p-3 flex flex-col gap-1">
            <div className="flex items-center gap-1 text-gray-400 text-[11px]">{icon}{label}</div>
            <div className="font-bold text-gray-800 text-sm leading-tight">{value}</div>
          </div>
        ))}
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Loan Products</div>
        <div className="flex flex-wrap gap-1.5">
          {d.loanTypes.map((t) => (
            <span key={t} className="bg-teal-50 text-teal-700 text-xs px-2 py-0.5 rounded-full border border-teal-100">{t}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Areas Served</div>
        <div className="flex flex-wrap gap-1.5">
          {d.areasServed.map((a) => (
            <span key={a} className="bg-blue-50 text-blue-700 text-xs px-2 py-0.5 rounded-full border border-blue-100">{a}</span>
          ))}
        </div>
      </div>

      <div>
        <div className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Recent Loans Closed</div>
        <div className="space-y-2">
          {d.recentLoans.map((l, i) => (
            <div key={i} className="flex items-start justify-between bg-gray-50 rounded-lg px-3 py-2 gap-2">
              <div>
                <div className="text-xs font-medium text-gray-700">{l.propertyType}</div>
                <div className="text-[11px] text-gray-400 mt-0.5">{l.closedDate}</div>
              </div>
              <div className="flex flex-col items-end gap-1 shrink-0">
                <span className="font-bold text-xs text-gray-800">{fmt(l.amount)}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-teal-100 text-teal-700 font-medium">{l.rate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LeadCard({ lead }: { lead: Lead }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[lead.category]}`}>
                {CATEGORY_ICONS[lead.category]}
                {lead.category}
              </span>
              <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${STATUS_COLORS[lead.status]}`}>
                {lead.status}
              </span>
            </div>
            <h3 className="font-bold text-gray-900 text-sm leading-tight">{lead.name}</h3>
            <p className="text-xs text-gray-500 mt-0.5">{lead.title}</p>
            <p className="text-xs font-medium text-gray-700">{lead.company}</p>
          </div>
          <StarRating rating={lead.rating} />
        </div>

        <div className="space-y-1 mb-3">
          <a href={`tel:${lead.phone}`} className="flex items-center gap-2 text-xs text-gray-600 hover:text-blue-600 transition-colors">
            <Phone size={12} className="text-gray-400 shrink-0" />
            {lead.phone}
          </a>
          <a href={`mailto:${lead.email}`} className="flex items-center gap-2 text-xs text-gray-600 hover:text-blue-600 transition-colors truncate">
            <Mail size={12} className="text-gray-400 shrink-0" />
            {lead.email}
          </a>
          {lead.website && (
            <a href={lead.website} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs text-blue-600 hover:underline truncate">
              <Globe size={12} className="shrink-0" />
              {lead.website.replace('https://', '')}
            </a>
          )}
          <div className="flex items-start gap-2 text-xs text-gray-500">
            <MapPin size={12} className="text-gray-400 shrink-0 mt-0.5" />
            <span>{lead.location.city}, {lead.location.state} · {lead.location.marketAreas.slice(0, 2).join(', ')}{lead.location.marketAreas.length > 2 ? ` +${lead.location.marketAreas.length - 2}` : ''}</span>
          </div>
          {lead.lastContact && (
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Calendar size={12} className="shrink-0" />
              Last contact {lead.lastContact}
            </div>
          )}
        </div>

        {lead.notes && (
          <div className="bg-amber-50 rounded-xl px-3 py-2 mb-3 border border-amber-100">
            <p className="text-[11px] text-amber-800 leading-relaxed">{lead.notes}</p>
          </div>
        )}

        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full flex items-center justify-center gap-1 text-xs font-medium text-blue-600 hover:text-blue-800 transition-colors py-1.5 rounded-lg hover:bg-blue-50"
        >
          {expanded ? <><ChevronUp size={13} /> Hide Details</> : <><ChevronDown size={13} /> View Full Profile</>}
        </button>
      </div>

      {expanded && (
        <div className="border-t border-gray-100 p-4 bg-gray-50/50">
          {lead.category === 'Broker' && lead.brokerDetails && <BrokerPanel d={lead.brokerDetails} />}
          {lead.category === 'Developer' && lead.developerDetails && <DeveloperPanel d={lead.developerDetails} />}
          {lead.category === 'Lender' && lead.lenderDetails && <LenderPanel d={lead.lenderDetails} />}
        </div>
      )}
    </div>
  );
}

interface Props {
  leads: Lead[];
}

export default function LeadsDashboard({ leads }: Props) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<LeadCategory | 'All'>('All');
  const [statusFilter, setStatusFilter] = useState<LeadStatus | 'All'>('All');
  const [sortBy, setSortBy] = useState<'rating' | 'lastContact' | 'name'>('rating');

  const filtered = useMemo(() => {
    return leads
      .filter((l) => {
        if (categoryFilter !== 'All' && l.category !== categoryFilter) return false;
        if (statusFilter !== 'All' && l.status !== statusFilter) return false;
        if (search) {
          const q = search.toLowerCase();
          return (
            l.name.toLowerCase().includes(q) ||
            l.company.toLowerCase().includes(q) ||
            l.location.city.toLowerCase().includes(q) ||
            l.location.marketAreas.some((a) => a.toLowerCase().includes(q))
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'lastContact') {
          const da = a.lastContact ?? '0000-00-00';
          const db = b.lastContact ?? '0000-00-00';
          return db.localeCompare(da);
        }
        return 0;
      });
  }, [leads, search, categoryFilter, statusFilter, sortBy]);

  const counts = useMemo(() => ({
    All: leads.length,
    Broker: leads.filter((l) => l.category === 'Broker').length,
    Developer: leads.filter((l) => l.category === 'Developer').length,
    Lender: leads.filter((l) => l.category === 'Lender').length,
    Hot: leads.filter((l) => l.status === 'Hot').length,
  }), [leads]);

  const categories: (LeadCategory | 'All')[] = ['All', 'Broker', 'Developer', 'Lender'];
  const statuses: (LeadStatus | 'All')[] = ['All', 'Hot', 'Warm', 'Cold', 'Contacted', 'Deal Closed'];

  return (
    <div>
      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {[
          { label: 'Total Leads', value: counts.All, color: 'text-gray-800', bg: 'bg-gray-50' },
          { label: 'Brokers', value: counts.Broker, color: 'text-violet-700', bg: 'bg-violet-50' },
          { label: 'Developers', value: counts.Developer, color: 'text-orange-700', bg: 'bg-orange-50' },
          { label: 'Lenders', value: counts.Lender, color: 'text-teal-700', bg: 'bg-teal-50' },
        ].map(({ label, value, color, bg }) => (
          <div key={label} className={`${bg} rounded-2xl p-4 border border-white`}>
            <div className="text-xs text-gray-500 mb-0.5">{label}</div>
            <div className={`text-2xl font-bold ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 mb-5">
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, company, city, or market area…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category */}
          <div className="flex items-center gap-1 bg-gray-100 p-1 rounded-xl">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setCategoryFilter(c)}
                className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${categoryFilter === c ? 'bg-white text-blue-700 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
              >
                {c !== 'All' && CATEGORY_ICONS[c as LeadCategory]}
                {c}
              </button>
            ))}
          </div>

          {/* Status */}
          <div className="flex items-center gap-1.5">
            <Filter size={13} className="text-gray-400 shrink-0" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as LeadStatus | 'All')}
              className="text-xs border border-gray-200 rounded-xl px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              {statuses.map((s) => <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>)}
            </select>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="text-xs border border-gray-200 rounded-xl px-2.5 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="rating">Sort: Rating</option>
              <option value="lastContact">Sort: Last Contact</option>
              <option value="name">Sort: Name</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results count */}
      <div className="text-xs text-gray-400 mb-3">
        {filtered.length} lead{filtered.length !== 1 ? 's' : ''} {filtered.length !== leads.length ? `(filtered from ${leads.length})` : ''}
        {counts.Hot > 0 && <span className="ml-2 text-red-500 font-medium">· {counts.Hot} Hot</span>}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-400 text-sm">No leads match your filters.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((lead) => (
            <LeadCard key={lead.id} lead={lead} />
          ))}
        </div>
      )}
    </div>
  );
}
