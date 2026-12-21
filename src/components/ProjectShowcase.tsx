"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import type { Dict, Lang } from "@/lib/i18n-client";

export type ProjectItem = {
  id: number;
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  excerpt: string;
  image: string;
  location: string;
  beneficiaries: string;
  budget: number;
  progress: number;
};

const CATEGORY_KEYS = ["education_relief", "health_care", "food_housing", "self_reliance"] as const;

function fmt(lang: Lang, n: number) {
  return n.toLocaleString(lang === "bn" ? "bn-BD" : "en-US");
}

export default function ProjectShowcase({
  projects,
  lang,
  d,
}: {
  projects: ProjectItem[];
  lang: Lang;
  d: Dict;
}) {
  const [tab, setTab] = useState<string>("all");
  const [index, setIndex] = useState(0);

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const k of CATEGORY_KEYS) c[k] = projects.filter((p) => p.category === k).length;
    return c;
  }, [projects]);

  const filtered = useMemo(
    () => (tab === "all" ? projects : projects.filter((p) => p.category === tab)),
    [projects, tab]
  );
  const current = filtered.length ? filtered[Math.min(index, filtered.length - 1)] : null;

  const selectTab = (key: string) => {
    setTab(key);
    setIndex(0);
  };
  const step = (dir: 1 | -1) => {
    if (!filtered.length) return;
    setIndex((i) => (i + dir + filtered.length) % filtered.length);
  };

  const tabs: Array<{ key: string; label: string }> = [
    { key: "all", label: d.allProjects },
    ...CATEGORY_KEYS.map((k) => ({ key: k, label: d.projectCategories[k] ?? k })),
  ];

  return (
    <div>
      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label={d.projectsHeading}>
        {tabs.map((tb) => (
          <button
            key={tb.key}
            role="tab"
            aria-selected={tab === tb.key}
            onClick={() => selectTab(tb.key)}
            className={`rounded-full px-4 py-2 text-[15px] font-bold transition ${
              tab === tb.key
                ? "bg-deep text-white shadow-md shadow-deep/20"
                : "bg-white text-deep/70 ring-1 ring-deep/15 hover:text-deep"
            }`}
          >
            {tb.label} ({fmt(lang, counts[tb.key] ?? 0)})
          </button>
        ))}
      </div>

      {current ? (
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Photo card */}
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.75rem] shadow-md shadow-deep/10 sm:min-h-[420px]">
            <Image
              key={current.id}
              src={current.image}
              alt={current.title}
              fill
              className="object-cover"
              sizes="(max-width:1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />
            <span className="absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1 text-sm font-bold text-white backdrop-blur">
              {d.projectCategories[current.category] ?? current.category}
            </span>
            <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
              <p className="text-sm font-extrabold text-gold-2">
                {d.projectCategories[current.category] ?? current.category}
              </p>
              <p className="mt-1 font-bold leading-snug">
                {current.location}
                {current.beneficiaries ? ` · ${d.beneficiariesLabel}: ${current.beneficiaries}` : ""}
                {" · "}{d.ongoingLabel}
              </p>
            </div>
          </div>

          {/* Detail card / carousel */}
          <div className="relative flex flex-col rounded-[1.75rem] border border-deep/10 bg-white p-6 shadow-md shadow-deep/5 sm:p-10">
            <p className="text-sm font-bold text-leaf">
              {d.projectCatLabel}: {d.projectCategories[current.category] ?? current.category}
              {current.location ? ` · ${current.location}` : ""}
            </p>
            <h3 className="serif-bn mt-3 text-3xl leading-snug text-deep sm:text-4xl">{current.title}</h3>
            {current.subtitle && (
              <p className="mt-2 text-lg font-bold text-leaf">{current.subtitle}</p>
            )}
            <p className="mt-4 leading-relaxed text-deep/80">{current.excerpt}</p>

            {(current.budget > 0 || current.progress > 0) && (
              <div className="mt-6 space-y-3">
                {current.budget > 0 && (
                  <p className="font-bold text-deep">
                    {d.budgetLabel}: <span className="text-leaf">৳ {fmt(lang, current.budget)}</span>
                  </p>
                )}
                {current.progress > 0 && (
                  <div>
                    <div className="flex items-center justify-between text-sm font-bold text-deep/70">
                      <span>{d.progressLabel}</span>
                      <span>{fmt(lang, Math.min(100, current.progress))}%</span>
                    </div>
                    <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-deep/10">
                      <div
                        className="h-full rounded-full bg-gold transition-all duration-500"
                        style={{ width: `${Math.min(100, current.progress)}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 pt-8">
              <Link
                href={`/activities/${current.slug}`}
                className="font-extrabold text-deep underline decoration-gold decoration-[3px] underline-offset-4 hover:text-leaf"
              >
                {d.viewProject} →
              </Link>
              <div className="flex items-center gap-2">
                <span className="mr-1 text-sm font-bold text-deep/50">
                  {fmt(lang, Math.min(index, filtered.length - 1) + 1)} / {fmt(lang, filtered.length)}
                </span>
                <button
                  onClick={() => step(-1)}
                  aria-label="Previous project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-deep/20 text-deep transition hover:bg-deep hover:text-white"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
                </button>
                <button
                  onClick={() => step(1)}
                  aria-label="Next project"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-deep/20 text-deep transition hover:bg-deep hover:text-white"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <p className="mt-8 rounded-3xl bg-white p-8 text-center font-semibold text-deep/60">{d.noResults}</p>
      )}
    </div>
  );
}
