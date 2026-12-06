import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  UploadCloud,
  X,
  ArrowLeft,
  Send,
} from 'lucide-react';
import {
  CATEGORIES,
  LOCATIONS,
  CATEGORY_FALLBACK_IMAGES,
} from '../data/mockData';

export default function ReportFormPage({ mode, onSubmit, onCancel }) {
  const isLost = mode === 'Lost';
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    studentName: '',
    branch: '',
    phone: '',
    category: 'ID Card',
    title: '',
    location: 'Library',
    date: today,
    description: '',
    photo: '',
  });
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError('');
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      handleChange('photo', String(reader.result || ''));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanPhone = formData.phone.replace(/\D/g, '');

    if (!formData.studentName.trim()) {
      setError('Please enter your Student Name.');
      return;
    }
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!formData.description.trim()) {
      setError('Please add a short description so others can identify the item.');
      return;
    }

    const finalTitle =
      formData.title.trim() || `${formData.category} in ${formData.location}`;

    const newItem = {
      id: `ck-${Date.now()}`,
      title: finalTitle,
      category: formData.category,
      status: mode,
      location: formData.location,
      date: formData.date || today,
      studentName: formData.studentName.trim(),
      branch: formData.branch.trim() || 'Gyan Ganga Student',
      phone: cleanPhone,
      photo: formData.photo || CATEGORY_FALLBACK_IMAGES[formData.category] || '/images/id-card.svg',
      description: formData.description.trim(),
      claimed: false,
    };

    onSubmit(newItem);
  };

  return (
    <div className="mx-auto max-w-2xl pb-8 animate-fade-in-up">
      <button
        type="button"
        onClick={onCancel}
        className="mb-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-brand-800 shadow-sm ring-1 ring-brand-100 transition hover:bg-brand-50"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <div className="overflow-hidden rounded-3xl border border-brand-100 bg-white shadow-xl shadow-brand-900/5">
        {/* Form Header */}
        <div
          className={`p-6 text-white sm:p-8 ${
            isLost
              ? 'bg-gradient-to-r from-red-600 via-rose-600 to-brand-700'
              : 'bg-gradient-to-r from-emerald-600 via-teal-600 to-brand-700'
          }`}
        >
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold uppercase tracking-wide backdrop-blur-sm">
            {isLost ? (
              <AlertCircle className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
            {isLost ? 'Lost Item Report' : 'Found Item Report'}
          </span>

          <h1 className="mt-3 text-2xl font-extrabold sm:text-3xl">
            {isLost ? 'Mera Saman Kho Gaya' : 'Mujhe Saman Mila Hai'}
          </h1>
          <p className="mt-1 text-sm text-white/90">
            {isLost
              ? 'Details bharein taaki Gyan Ganga ke students aapka saman dhoondh sakein.'
              : 'Details share karein taaki asli owner aapse contact karke apna saman le sake.'}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-5 p-6 sm:p-8">
          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </div>
          )}

          {/* Student Name & Branch */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Student Name *
              </label>
              <input
                type="text"
                value={formData.studentName}
                onChange={(e) => handleChange('studentName', e.target.value)}
                placeholder="e.g. Aarav Tiwari"
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Branch / Year (Optional)
              </label>
              <input
                type="text"
                value={formData.branch}
                onChange={(e) => handleChange('branch', e.target.value)}
                placeholder="e.g. B.Tech CSE, 4th Sem"
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          {/* Phone & Category */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Phone / WhatsApp Number *
              </label>
              <input
                type="tel"
                maxLength={10}
                value={formData.phone}
                onChange={(e) =>
                  handleChange('phone', e.target.value.replace(/\D/g, ''))
                }
                placeholder="10-digit mobile number"
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Item Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => handleChange('category', e.target.value)}
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Specific Item Name */}
          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
              Item Name / Title
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => handleChange('title', e.target.value)}
              placeholder={`e.g. ${
                formData.category === 'Wallet'
                  ? 'Black Leather Wallet in Canteen'
                  : `My ${formData.category} in ${formData.location}`
              }`}
              className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
            />
          </div>

          {/* Location & Date */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                {isLost ? 'Kahan Khoya? (Location) *' : 'Kahan Mila? (Location) *'}
              </label>
              <select
                value={formData.location}
                onChange={(e) => handleChange('location', e.target.value)}
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
              >
                {LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
                Date *
              </label>
              <input
                type="date"
                value={formData.date}
                max={today}
                onChange={(e) => handleChange('date', e.target.value)}
                className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-semibold text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
                required
              />
            </div>
          </div>

          {/* Photo Upload */}
          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
              Photo Upload (Optional)
            </label>

            {formData.photo ? (
              <div className="relative overflow-hidden rounded-2xl border border-brand-200 bg-brand-50 p-2">
                <img
                  src={formData.photo}
                  alt="Uploaded preview"
                  className="h-48 w-full rounded-xl object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleChange('photo', '')}
                  className="absolute right-4 top-4 rounded-full bg-slate-900/75 p-1.5 text-white transition hover:bg-red-600"
                  aria-label="Remove uploaded photo"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-brand-200 bg-brand-50/40 px-4 py-6 text-center transition hover:border-brand-500 hover:bg-brand-50">
                <UploadCloud className="h-8 w-8 text-brand-600" />
                <span className="mt-2 text-sm font-bold text-brand-900">
                  Photo upload karne ke liye tap karein
                </span>
                <span className="mt-0.5 text-xs text-slate-500">
                  PNG, JPG supported (Na upload karne par default category icon lagega)
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>

          {/* Description */}
          <div>
            <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wide text-slate-700">
              Description *
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder={
                isLost
                  ? 'Color, brand, special sticker ya koi pehchan likhein...'
                  : 'Item kahan rakha hai aur kaise pehchan ke claim karein, likhein...'
              }
              className="w-full rounded-2xl border border-brand-200 bg-brand-50/30 px-4 py-3 text-sm font-medium text-slate-900 focus:border-brand-600 focus:bg-white focus:outline-none"
              required
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className={`flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-base font-extrabold text-white shadow-lg transition hover:-translate-y-0.5 ${
              isLost
                ? 'bg-red-600 shadow-red-600/25 hover:bg-red-500'
                : 'bg-emerald-600 shadow-emerald-600/25 hover:bg-emerald-500'
            }`}
          >
            <Send className="h-4 w-4" />
            {isLost ? 'Submit Lost Item Report' : 'Submit Found Item Report'}
          </button>
        </form>
      </div>
    </div>
  );
}
