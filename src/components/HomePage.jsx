import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Sparkles,
  Users,
  PackageCheck,
  ArrowRight,
  Quote,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { CATEGORIES, SUCCESS_STORIES } from '../data/mockData';
import ItemCard from './ItemCard';

export default function HomePage({
  items,
  onNavigate,
  onSelectCategory,
  onSelectItem,
  onClaimClick,
}) {
  const recentItems = items.slice(0, 4);

  return (
    <div className="space-y-12 pb-8 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-900 via-brand-700 to-brand-600 p-6 text-white shadow-2xl shadow-brand-900/20 sm:p-10 lg:p-12">
        {/* Decorative Blobs */}
        <div className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full bg-sunny-400/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 h-56 w-56 rounded-full bg-brand-400/25 blur-2xl" />

        <div className="relative z-10 grid items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sunny-300/40 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-sunny-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              Gyan Ganga Group of Institutions, Jabalpur
            </div>

            <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">
              Kuch Kho Gaya?{' '}
              <span className="inline-block rounded-2xl bg-sunny-400 px-3 py-0.5 text-brand-950 shadow-md">
                Mil Jayega!
              </span>
            </h1>

            <p className="mt-3 text-base font-medium text-brand-100 sm:text-xl">
              College ka Lost &amp; Found Platform — Library se Canteen aur Ground tak, apna saman turant dhoondhein ya wapas karein.
            </p>

            {/* Two Big Action Buttons */}
            <div className="mt-7 flex flex-col gap-3.5 sm:flex-row">
              <button
                type="button"
                onClick={() => onNavigate('report-lost')}
                className="group flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-red-600 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-red-900/30 transition-all hover:-translate-y-0.5 hover:bg-red-500 active:scale-[0.98]"
              >
                <AlertCircle className="h-5 w-5 transition-transform group-hover:scale-110" />
                Mera Saman Kho Gaya
              </button>

              <button
                type="button"
                onClick={() => onNavigate('report-found')}
                className="group flex flex-1 items-center justify-center gap-2.5 rounded-2xl bg-emerald-500 px-6 py-4 text-base font-extrabold text-white shadow-lg shadow-emerald-900/30 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 active:scale-[0.98]"
              >
                <CheckCircle2 className="h-5 w-5 transition-transform group-hover:scale-110" />
                Mujhe Saman Mila Hai
              </button>
            </div>
          </div>

          {/* Right Side Stats & Live Highlight Card */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            <div className="grid grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunny-400 text-brand-950">
                  <PackageCheck className="h-5 w-5" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">120+</p>
                <p className="text-xs font-semibold text-brand-100">Items Found</p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:bg-white/15">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunny-400 text-brand-950">
                  <Users className="h-5 w-5" />
                </div>
                <p className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">80+</p>
                <p className="text-xs font-semibold text-brand-100">Students Helped</p>
              </div>
            </div>

            <div className="animate-float rounded-2xl border border-sunny-300/40 bg-white p-4 text-slate-900 shadow-xl sm:col-span-2 lg:col-span-1">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-2.5 py-1 text-[11px] font-extrabold text-brand-800">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-700" />
                  Verified Campus Helpdesk
                </span>
                <span className="text-xs font-bold text-emerald-600">● Live Now</span>
              </div>
              <p className="mt-2.5 text-sm font-bold text-slate-800">
                Abhi {items.length} active Lost &amp; Found posts campus board par listed hain.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('items')}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-extrabold text-brand-700 hover:text-brand-900"
              >
                Saare Items Dekhein
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Category Filter Strip */}
      <section>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-extrabold text-brand-900 sm:text-xl">
              Category se Khojein
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Tap karein aur turant matching items dekhein
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('items')}
            className="text-xs font-extrabold text-brand-700 hover:underline"
          >
            View All →
          </button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2.5">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onSelectCategory(category)}
              className="rounded-2xl border border-brand-200 bg-white px-4 py-2.5 text-xs font-bold text-brand-800 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand-600 hover:bg-sunny-300 hover:text-brand-950 sm:text-sm"
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Recent Lost & Found Items */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-sunny-300 px-3 py-1 text-[11px] font-extrabold text-brand-950">
              <MapPin className="h-3 w-3" />
              Latest Campus Updates
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-brand-950">
              Recent Lost &amp; Found Items
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('items')}
            className="inline-flex items-center gap-2 rounded-2xl bg-brand-700 px-5 py-2.5 text-sm font-extrabold text-white shadow-md shadow-brand-700/20 transition hover:bg-sunny-400 hover:text-brand-950"
          >
            Saare {items.length} Items Dekhein
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {recentItems.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              onSelect={onSelectItem}
              onClaimClick={onClaimClick}
            />
          ))}
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="rounded-3xl border border-brand-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-100 px-3.5 py-1 text-xs font-extrabold text-brand-800">
            <Sparkles className="h-3.5 w-3.5 text-brand-600" />
            Happy Gyan Ganga Students
          </span>
          <h2 className="mt-2.5 text-2xl font-extrabold text-brand-950 sm:text-3xl">
            Success Stories
          </h2>
          <p className="mx-auto mt-1 max-w-xl text-sm text-slate-500">
            Campus Khoj ke zariye roz students ko unka khoya hua saman wapas mil raha hai.
          </p>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {SUCCESS_STORIES.map((story) => (
            <div
              key={story.id}
              className="relative flex flex-col justify-between rounded-3xl border border-brand-100 bg-gradient-to-b from-brand-50/70 to-white p-5 transition-all hover:-translate-y-1 hover:border-sunny-400 hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-sunny-300 px-3 py-1 text-[11px] font-extrabold text-brand-950">
                    {story.badge}
                  </span>
                  <Quote className="h-5 w-5 text-brand-300" />
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-brand-900">
                  &ldquo;{story.quote}&rdquo;
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {story.detail}
                </p>
              </div>

              <div className="mt-5 flex items-center gap-3 border-t border-brand-100 pt-4">
                <img
                  src={story.photo}
                  alt={story.name}
                  className="h-12 w-12 rounded-full border-2 border-sunny-400 bg-white object-cover"
                />
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{story.name}</p>
                  <p className="text-xs font-medium text-brand-700">{story.branch}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
