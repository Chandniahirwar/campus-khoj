import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck } from 'lucide-react';

export default function ClaimModal({ item, onClose, onConfirmClaim }) {
  const [claimerName, setClaimerName] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [note, setNote] = useState('');

  if (!item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!claimerName.trim()) return;
    onConfirmClaim(item.id, claimerName.trim(), rollNumber.trim(), note.trim());
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/60 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md animate-pop-in overflow-hidden rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-gradient-to-r from-brand-700 to-brand-600 px-6 py-4 text-white">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-sunny-300" />
            <h3 className="text-base font-extrabold">Claim Item Verification</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1 text-white/80 transition hover:bg-white/20 hover:text-white"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          <div className="rounded-2xl bg-brand-50 p-3.5">
            <p className="text-xs font-bold uppercase text-brand-600">{item.status} Item</p>
            <p className="text-sm font-extrabold text-brand-950">{item.title}</p>
            <p className="text-xs text-slate-600">
              {item.location} · Posted by {item.studentName}
            </p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-extrabold uppercase text-slate-700">
              Aapka Naam *
            </label>
            <input
              type="text"
              required
              value={claimerName}
              onChange={(e) => setClaimerName(e.target.value)}
              placeholder="e.g. Rohit Sharma"
              className="w-full rounded-xl border border-brand-200 px-3.5 py-2.5 text-sm font-semibold focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-extrabold uppercase text-slate-700">
              Enrollment / Roll No. (Optional)
            </label>
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. 0206CS231045"
              className="w-full rounded-xl border border-brand-200 px-3.5 py-2.5 text-sm font-semibold focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-extrabold uppercase text-slate-700">
              Pehchan / Verification Note
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Item ke andar ya upar kya khaas pehchan hai likhein..."
              className="w-full rounded-xl border border-brand-200 px-3.5 py-2.5 text-sm font-medium focus:border-brand-600 focus:outline-none"
            />
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 rounded-xl border border-slate-200 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-sunny-400 py-3 text-sm font-extrabold text-brand-950 shadow-md transition hover:bg-sunny-300"
            >
              <CheckCircle2 className="h-4 w-4" />
              Confirm Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
