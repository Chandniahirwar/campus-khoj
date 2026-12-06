import React, { useMemo } from 'react';
import { Search, SlidersHorizontal, RotateCcw, PackageOpen } from 'lucide-react';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import ItemCard from './ItemCard';

export default function AllItemsPage({
  items,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  categoryFilter,
  setCategoryFilter,
  locationFilter,
  setLocationFilter,
  onResetFilters,
  onSelectItem,
  onClaimClick,
  onNavigate,
}) {
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesQuery =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.studentName.toLowerCase().includes(query);

      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      const matchesCategory = categoryFilter === 'All' || item.category === categoryFilter;
      const matchesLocation = locationFilter === 'All' || item.location === locationFilter;

      return matchesQuery && matchesStatus && matchesCategory && matchesLocation;
    });
  }, [items, searchQuery, statusFilter, categoryFilter, locationFilter]);

  const hasActiveFilters =
    searchQuery || statusFilter !== 'All' || categoryFilter !== 'All' || locationFilter !== 'All';

  return (
    <div className="space-y-6 pb-8 animate-fade-in-up">
      {/* Header & Search Panel */}
      <div className="rounded-3xl border border-brand-100 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-extrabold text-brand-950 sm:text-3xl">
              All Lost &amp; Found Items
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Gyan Ganga Campus me report kiye gaye saare items yahan dekhein aur claim karein.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full bg-sunny-300 px-3.5 py-1.5 text-xs font-extrabold text-brand-950">
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {filteredItems.length} of {items.length} Items
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mt-5">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-brand-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search item (e.g. Black Wallet, HP Charger, ID Card, Canteen)..."
            className="w-full rounded-2xl border-2 border-brand-100 bg-brand-50/50 py-3.5 pl-12 pr-4 text-sm font-medium text-slate-900 placeholder-slate-400 transition focus:border-brand-600 focus:bg-white focus:outline-none"
          />
        </div>

        {/* Filter Controls */}
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {/* Lost / Found Pills */}
          <div className="flex items-center gap-1.5 rounded-2xl bg-brand-50 p-1.5">
            {['All', 'Lost', 'Found'].map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`flex-1 rounded-xl py-2 text-xs font-extrabold transition ${
                    active
                      ? status === 'Lost'
                        ? 'bg-red-600 text-white shadow-sm'
                        : status === 'Found'
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-brand-700 text-white shadow-sm'
                      : 'text-slate-600 hover:text-brand-800'
                  }`}
                >
                  {status}
                </button>
              );
            })}
          </div>

          {/* Category Dropdown */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by Category"
            className="rounded-2xl border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-brand-600 focus:outline-none"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          {/* Location Dropdown */}
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            aria-label="Filter by Location"
            className="rounded-2xl border border-brand-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 focus:border-brand-600 focus:outline-none"
          >
            <option value="All">All Locations</option>
            {LOCATIONS.map((loc) => (
              <option key={loc} value={loc}>
                {loc}
              </option>
            ))}
          </select>
        </div>

        {hasActiveFilters && (
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 rounded-xl bg-brand-50 px-3 py-1.5 text-xs font-bold text-brand-700 transition hover:bg-brand-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Items Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSelect={onSelectItem}
              onClaimClick={onClaimClick}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-200 bg-white px-6 py-14 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
            <PackageOpen className="h-8 w-8" />
          </div>
          <h3 className="mt-4 text-lg font-extrabold text-slate-900">
            Koi matching item nahi mila
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Filter change karke dekhein ya naya Lost/Found item report karein.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onResetFilters}
              className="rounded-xl bg-brand-700 px-4 py-2.5 text-xs font-extrabold text-white hover:bg-brand-800"
            >
              Clear Filters
            </button>
            <button
              type="button"
              onClick={() => onNavigate('report-lost')}
              className="rounded-xl bg-sunny-400 px-4 py-2.5 text-xs font-extrabold text-brand-950 hover:bg-sunny-300"
            >
              Report Lost Item
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
