'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Property } from '@/lib/types';
import { searchProperties } from '@/lib/search';

interface Props {
  onSelect: (property: Property) => void;
}

export default function SearchBar({ onSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Property[]>([]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const results = searchProperties(query);
    setResults(results);
    setOpen(query.trim().length > 0);
  }, [query]);

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handle);
    return () => document.removeEventListener('mousedown', handle);
  }, []);

  function handleSelect(property: Property) {
    setQuery(`${property.address}, ${property.city}, ${property.state} ${property.zip}`);
    setOpen(false);
    onSelect(property);
  }

  return (
    <div ref={ref} className="relative w-full max-w-2xl">
      <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
        <Search className="ml-4 text-gray-400 shrink-0" size={20} />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by address, parcel ID, or owner name..."
          className="flex-1 px-4 py-3 text-sm text-gray-800 outline-none bg-transparent"
        />
        {query && (
          <button
            onClick={() => { setQuery(''); setResults([]); setOpen(false); }}
            className="mr-3 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}
      </div>

      {open && (
        <div className="absolute z-50 top-full mt-2 w-full bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden">
          {results.length === 0 ? (
            <div className="px-5 py-4 text-sm text-gray-500">No properties found. Try a different address or owner name.</div>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                onClick={() => handleSelect(p)}
                className="w-full text-left px-5 py-3.5 hover:bg-blue-50 border-b border-gray-50 last:border-0 transition-colors"
              >
                <div className="text-sm font-medium text-gray-900">{p.address}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {p.city}, {p.state} {p.zip} · {p.propertyType} · {p.owner.name}
                </div>
              </button>
            ))
          )}
          <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 text-xs text-gray-400">
            Showing demo data — connect a real estate data API for live results
          </div>
        </div>
      )}
    </div>
  );
}
