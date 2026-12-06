import React from 'react';
import { MapPin, Calendar, Tag, ArrowUpRight, CheckCircle2 } from 'lucide-react';

export default function ItemCard({ item, onSelect, onClaimClick }) {
  const isLost = item.status === 'Lost';

  return (
    <article
      onClick={() => onSelect(item)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-700/10"
    >
      {/* Image Container */}
      <div className="relative h-48 w-full overflow-hidden bg-brand-50">
        <img
          src={item.photo}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Status Badge */}
        <span
          className={`absolute left-3 top-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wide shadow-md ${
            isLost
              ? 'bg-red-600 text-white'
              : 'bg-emerald-600 text-white'
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
          {item.status}
        </span>

        {/* Category Pill */}
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-brand-800 shadow-sm backdrop-blur-sm">
          <Tag className="h-3 w-3 text-brand-600" />
          {item.category}
        </span>

        {/* Claimed Ribbon */}
        {item.claimed && (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-sunny-400/95 py-1.5 text-xs font-extrabold text-brand-950 backdrop-blur-sm">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Claimed by {item.claimedBy || 'Student'}
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <h3 className="line-clamp-1 text-base font-extrabold text-slate-900 transition-colors group-hover:text-brand-700 sm:text-lg">
            {item.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
            {item.description}
          </p>

          <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
            <span className="inline-flex items-center gap-1 rounded-lg bg-brand-50 px-2.5 py-1 text-brand-800">
              <MapPin className="h-3.5 w-3.5 text-brand-600" />
              {item.location}
            </span>
            <span className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-slate-500" />
              {item.date}
            </span>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
          <span className="truncate text-xs font-medium text-slate-500">
            By <strong className="text-slate-800">{item.studentName}</strong>
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClaimClick(item);
            }}
            disabled={item.claimed}
            className={`inline-flex shrink-0 items-center gap-1 rounded-xl px-3.5 py-2 text-xs font-extrabold transition-all ${
              item.claimed
                ? 'cursor-not-allowed bg-slate-100 text-slate-400'
                : 'bg-brand-700 text-white shadow-sm shadow-brand-700/20 hover:bg-sunny-400 hover:text-brand-950'
            }`}
          >
            {item.claimed ? 'Claimed' : 'Claim Karo'}
            {!item.claimed && <ArrowUpRight className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>
    </article>
  );
}
