import React from 'react';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  User,
  Tag,
  MessageCircle,
  Phone,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';

export default function ItemDetailPage({ item, onBack, onClaimClick }) {
  if (!item) return null;

  const isLost = item.status === 'Lost';
  const whatsappMessage = encodeURIComponent(
    `Namaste ${item.studentName}! Maine Campus Khoj (Gyan Ganga) par aapka ${item.status} post dekha: "${item.title}" (${item.location}). Iske baare me baat karni thi.`
  );
  const whatsappUrl = `https://wa.me/91${item.phone}?text=${whatsappMessage}`;
  const callUrl = `tel:+91${item.phone}`;

  return (
    <div className="space-y-6 pb-8 animate-fade-in-up">
      {/* Back Button */}
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-brand-800 shadow-sm ring-1 ring-brand-100 transition hover:bg-brand-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Items
      </button>

      {/* Main Detail Card */}
      <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-xl shadow-brand-900/5">
        <div className="grid lg:grid-cols-12">
          {/* Left: Big Photo */}
          <div className="relative flex min-h-[280px] items-center justify-center bg-brand-50 p-4 sm:min-h-[380px] lg:col-span-6">
            <img
              src={item.photo}
              alt={item.title}
              className="max-h-[420px] w-full rounded-2xl object-cover shadow-md"
            />
            <span
              className={`absolute left-7 top-7 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-extrabold uppercase tracking-wide shadow-md ${
                isLost ? 'bg-red-600 text-white' : 'bg-emerald-600 text-white'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-white" />
              {item.status}
            </span>
          </div>

          {/* Right: Full Info & Contact Finder */}
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-xs font-extrabold text-brand-800">
                  <Tag className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                {item.claimed && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-sunny-300 px-3 py-1 text-xs font-extrabold text-brand-950">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Claimed by {item.claimedBy || 'Student'}
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {item.title}
              </h1>

              {/* Meta Grid */}
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl bg-brand-50/70 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-700 text-white">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500">
                      {isLost ? 'Kahan Khoya' : 'Kahan Mila'}
                    </p>
                    <p className="text-sm font-extrabold text-slate-900">{item.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl bg-brand-50/70 p-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sunny-400 text-brand-950">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase text-slate-500">Date</p>
                    <p className="text-sm font-extrabold text-slate-900">{item.date}</p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="mt-5 rounded-2xl border border-brand-100 bg-slate-50/70 p-4">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-brand-700">
                  Item Description
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {item.description}
                </p>
              </div>

              {/* Posted By */}
              <div className="mt-5 flex items-center gap-3 rounded-2xl border border-brand-100 p-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-500">
                    {isLost ? 'Reported By (Owner)' : 'Found By (Finder)'}
                  </p>
                  <p className="truncate text-sm font-extrabold text-slate-900">
                    {item.studentName}
                  </p>
                  <p className="text-xs font-medium text-brand-700">
                    {item.branch || 'Gyan Ganga Student'} · +91 {item.phone}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact & Claim Buttons */}
            <div className="mt-6 space-y-3 border-t border-slate-100 pt-5">
              <p className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <ShieldCheck className="h-4 w-4 text-brand-600" />
                Contact Finder / Student directly:
              </p>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-emerald-600/20 transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp Karo
                </a>

                <a
                  href={callUrl}
                  className="flex items-center justify-center gap-2 rounded-2xl bg-brand-700 px-5 py-3.5 text-sm font-extrabold text-white shadow-md shadow-brand-700/20 transition hover:bg-brand-800"
                >
                  <Phone className="h-4 w-4" />
                  Call Karo
                </a>
              </div>

              <button
                type="button"
                disabled={item.claimed}
                onClick={() => onClaimClick(item)}
                className={`flex w-full items-center justify-center gap-2 rounded-2xl py-3.5 text-sm font-extrabold transition ${
                  item.claimed
                    ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                    : 'bg-sunny-400 text-brand-950 shadow-md shadow-sunny-400/25 hover:bg-sunny-300'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {item.claimed ? 'Already Claimed' : 'Claim Karo (Mark as Claimed)'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
