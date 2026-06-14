'use client';

import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { Prospect } from '@/lib/types';

interface Props {
  isOpen: boolean;
  propertyId: string;
  propertyAddress: string;
  contactName: string;
  contactType: string;
  phone: string | null;
  email: string | null;
  onConfirm: (prospect: Omit<Prospect, 'id'>) => void;
  onClose: () => void;
}

export default function AddProspectModal({
  isOpen, propertyId, propertyAddress, contactName, contactType, phone, email, onConfirm, onClose
}: Props) {
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (isOpen) setNotes('');
  }, [isOpen]);

  if (!isOpen) return null;

  function handleSubmit() {
    onConfirm({
      propertyId,
      propertyAddress,
      contactName,
      contactType: contactType as Prospect['contactType'],
      phone,
      email,
      notes,
      status: 'New',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-800">Add to Prospects</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={18} />
          </button>
        </div>
        <div className="p-6 space-y-4">
          <div className="bg-blue-50 rounded-xl p-4">
            <div className="text-xs text-blue-500 font-medium mb-1">Contact</div>
            <div className="font-semibold text-gray-800">{contactName}</div>
            <div className="text-sm text-gray-500">{contactType} · {propertyAddress}</div>
            {phone && <div className="text-sm text-gray-600 mt-1">{phone}</div>}
            {email && <div className="text-sm text-gray-600">{email}</div>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full text-sm border border-gray-200 rounded-xl p-3 resize-none outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
              rows={4}
              placeholder="Add context, talking points, or next steps..."
            />
          </div>
        </div>
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={onClose}
            className="flex-1 text-sm py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 text-sm py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700"
          >
            Add Prospect
          </button>
        </div>
      </div>
    </div>
  );
}
