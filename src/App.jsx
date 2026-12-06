import React, { useState, useEffect } from 'react';
import { CheckCircle2, HeartHandshake } from 'lucide-react';
import { INITIAL_ITEMS } from './data/mockData';
import Navbar from './components/Navbar';
import HomePage from './components/HomePage';
import AllItemsPage from './components/AllItemsPage';
import ItemDetailPage from './components/ItemDetailPage';
import ReportFormPage from './components/ReportFormPage';
import ClaimModal from './components/ClaimModal';

const STORAGE_KEY = 'campus_khoj_items_v1';

export default function App() {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall back to default campus items if storage is unavailable
    }
    return INITIAL_ITEMS;
  });

  const [activePage, setActivePage] = useState('home');
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [claimTargetItem, setClaimTargetItem] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Search and filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [locationFilter, setLocationFilter] = useState('All');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  }, [items]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
    }, 3500);
  };

  const handleNavigate = (page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (category) => {
    setCategoryFilter(category);
    setStatusFilter('All');
    setLocationFilter('All');
    setSearchQuery('');
    handleNavigate('items');
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setCategoryFilter('All');
    setLocationFilter('All');
  };

  const handleSelectItem = (item) => {
    setSelectedItemId(item.id);
    handleNavigate('detail');
  };

  const handleAddItem = (newItem) => {
    setItems((prev) => [newItem, ...prev]);
    handleResetFilters();
    handleNavigate('items');
    showToast(
      newItem.status === 'Lost'
        ? 'Lost item report live ho gaya!'
        : 'Found item post live ho gaya! Shukriya!'
    );
  };

  const handleConfirmClaim = (itemId, claimerName) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, claimed: true, claimedBy: claimerName } : item
      )
    );
    setClaimTargetItem(null);
    showToast(`Badhai ho! Item "${claimerName}" ke naam par claim mark ho gaya.`);
  };

  const selectedItem = items.find((item) => item.id === selectedItemId) || null;

  return (
    <div className="min-h-screen bg-gradient-to-b from-brand-50 via-white to-brand-50/70 pb-20 md:pb-8">
      <Navbar
        activePage={activePage === 'detail' ? 'items' : activePage}
        onNavigate={handleNavigate}
        totalItems={items.length}
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed right-4 top-20 z-50 flex animate-pop-in items-center gap-2 rounded-2xl bg-brand-900 px-4 py-3 text-sm font-bold text-sunny-300 shadow-2xl">
          <CheckCircle2 className="h-5 w-5 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-4 pt-6 sm:px-6 sm:pt-8">
        {activePage === 'home' && (
          <HomePage
            items={items}
            onNavigate={handleNavigate}
            onSelectCategory={handleSelectCategory}
            onSelectItem={handleSelectItem}
            onClaimClick={setClaimTargetItem}
          />
        )}

        {activePage === 'items' && (
          <AllItemsPage
            items={items}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            statusFilter={statusFilter}
            setStatusFilter={setStatusFilter}
            categoryFilter={categoryFilter}
            setCategoryFilter={setCategoryFilter}
            locationFilter={locationFilter}
            setLocationFilter={setLocationFilter}
            onResetFilters={handleResetFilters}
            onSelectItem={handleSelectItem}
            onClaimClick={setClaimTargetItem}
            onNavigate={handleNavigate}
          />
        )}

        {activePage === 'detail' && (
          <ItemDetailPage
            item={selectedItem}
            onBack={() => handleNavigate('items')}
            onClaimClick={setClaimTargetItem}
          />
        )}

        {activePage === 'report-lost' && (
          <ReportFormPage
            mode="Lost"
            onSubmit={handleAddItem}
            onCancel={() => handleNavigate('home')}
          />
        )}

        {activePage === 'report-found' && (
          <ReportFormPage
            mode="Found"
            onSubmit={handleAddItem}
            onCancel={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mx-auto mt-10 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-3 rounded-3xl border border-brand-100 bg-white px-6 py-5 text-center sm:flex-row sm:text-left">
          <div>
            <p className="text-sm font-extrabold text-brand-900">
              Campus Khoj · Lost &amp; Found
            </p>
            <p className="text-xs text-slate-500">
              Made for Gyan Ganga Group of Institutions, Jabalpur (M.P.)
            </p>
          </div>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3.5 py-1.5 text-xs font-bold text-brand-800">
            <HeartHandshake className="h-4 w-4 text-brand-600" />
            Helping Students Reconnect Every Day
          </p>
        </div>
      </footer>

      {/* Claim Verification Modal */}
      <ClaimModal
        item={claimTargetItem}
        onClose={() => setClaimTargetItem(null)}
        onConfirmClaim={handleConfirmClaim}
      />
    </div>
  );
}
