'use client';

import { useState } from 'react';
import { Prospect } from '@/lib/types';
import { Phone, Mail, Trash2, MapPin, ChevronDown } from 'lucide-react';

interface Props {
  prospects: Prospect[];
  onUpdate: (id: string, updates: Partial<Prospect>) => void;
  onDelete: (id: string) => void;
}

const STATUS_OPTIONS: Prospect['status'][] = ['New', 'Contacted', 'Follow Up', 'Closed', 'Not Interested'];

const STATUS_COLORS: Record<Prospect['status'], string> = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-yellow-100 text-yellow-700',
  'Follow Up': 'bg-purple-100 text-purple-700',
  Closed: 'bg-green-100 text-green-700',
  'Not Interested': 'bg-gray-100 text-gray-500',
};

const CONTACT_TYPE_COLORS: Record<string, string> = {
  Owner: 'bg-orange-100 text-orange-700',
  'Listing Agent': 'bg-green-100 text-green-700',
  'Buyer Agent': 'bg-teal-100 text-teal-700',
  Lender: 'bg-blue-100 text-blue-700',
  Other: 'bg-gray-100 text-gray-700',
};

export default function ProspectList({ prospects, onUpdate, onDelete }: Props) {
  const [editingNote, setEditingNote] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  function startEditNote(p: Prospect) {
    setEditingNote(p.id);
    setNoteText(p.notes);
  }

  function saveNote(id: string) {
    onUpdate(id, { notes: noteText, updatedAt: new Date().toISOString() });
    setEditingNote(null);
  }

  if (prospects.length === 0) {
    return (
      <div className="text-center py-16 text-gray-400">
        <div className="text-4xl mb-3">📋</div>
        <div className="font-medium text-gray-500">No prospects yet</div>
        <div className="text-sm mt-1">Search for a property and add contacts as prospects.</div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {prospects.map((prospect) => (
        <div key={prospect.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-semibold text-gray-900 text-sm">{prospect.contactName}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${CONTACT_TYPE_COLORS[prospect.contactType]}`}>
                  {prospect.contactType}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-1 text-xs text-gray-500">
                <MapPin size={11} />
                {prospect.propertyAddress}
              </div>
              <div className="flex gap-3 mt-2">
                {prospect.phone && (
                  <a href={`tel:${prospect.phone}`} className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800">
                    <Phone size={12} />
                    {prospect.phone}
                  </a>
                )}
                {prospect.email && (
                  <a href={`mailto:${prospect.email}`} className="flex items-center gap-1.5 text-xs text-blue-600 hover:text-blue-800">
                    <Mail size={12} />
                    {prospect.email}
                  </a>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="relative">
                <select
                  value={prospect.status}
                  onChange={(e) => onUpdate(prospect.id, { status: e.target.value as Prospect['status'], updatedAt: new Date().toISOString() })}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border-0 cursor-pointer appearance-none pr-6 ${STATUS_COLORS[prospect.status]}`}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <button
                onClick={() => onDelete(prospect.id)}
                className="text-gray-300 hover:text-red-400 transition-colors p-1"
              >
                <Trash2 size={15} />
              </button>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-3 pt-3 border-t border-gray-50">
            {editingNote === prospect.id ? (
              <div>
                <textarea
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  className="w-full text-xs text-gray-700 border border-blue-200 rounded-lg p-2.5 resize-none outline-none focus:border-blue-400"
                  rows={3}
                  placeholder="Add notes..."
                />
                <div className="flex gap-2 mt-1.5">
                  <button
                    onClick={() => saveNote(prospect.id)}
                    className="text-xs bg-blue-600 text-white px-3 py-1.5 rounded-lg hover:bg-blue-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingNote(null)}
                    className="text-xs text-gray-500 px-3 py-1.5 rounded-lg hover:bg-gray-100"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => startEditNote(prospect)}
                className="text-left w-full text-xs text-gray-500 hover:text-gray-700 min-h-[24px]"
              >
                {prospect.notes || <span className="text-gray-300 italic">Click to add notes...</span>}
              </button>
            )}
          </div>
          <div className="mt-2 text-xs text-gray-300">Added {new Date(prospect.createdAt).toLocaleDateString()}</div>
        </div>
      ))}
    </div>
  );
}
