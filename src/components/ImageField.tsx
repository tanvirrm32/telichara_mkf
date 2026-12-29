"use client";

import { useRef, useState } from "react";

// Image picker for admin forms: upload from mobile/PC, auto-resize +
// compress in the browser, preview, and store the result (data URL) in
// the form field so existing rendering works unchanged. A small path
// input remains as fallback for images already in public/photos.
const MAX_CHARS = 600_000; // ~450KB image; keeps multi-image forms under host limits

async function compress(file: File, keepPng: boolean): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error("load"));
      el.src = url;
    });
    const widths = keepPng ? [512, 384, 256, 192] : [1400, 1100, 900, 700];
    const qualities = [0.82, 0.72, 0.62, 0.52];
    let best = "";
    for (const maxW of widths) {
      const scale = Math.min(1, maxW / img.naturalWidth, maxW / img.naturalHeight);
      const w = Math.max(1, Math.round(img.naturalWidth * scale));
      const h = Math.max(1, Math.round(img.naturalHeight * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      if (!ctx) throw new Error("canvas");
      if (!keepPng) {
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
      }
      ctx.drawImage(img, 0, 0, w, h);
      if (keepPng) {
        best = canvas.toDataURL("image/png");
        if (best.length <= MAX_CHARS) return best;
      } else {
        for (const q of qualities) {
          best = canvas.toDataURL("image/jpeg", q);
          if (best.length <= MAX_CHARS) return best;
        }
      }
    }
    if (best && best.length <= MAX_CHARS * 1.5) return best;
    throw new Error("too-big");
  } finally {
    URL.revokeObjectURL(url);
  }
}

export default function ImageField({
  name,
  label,
  defaultValue,
  required,
  keepPng,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  required?: boolean;
  keepPng?: boolean;
}) {
  const [value, setValue] = useState(defaultValue ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const isData = value.startsWith("data:");

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setBusy(true);
    try {
      setValue(await compress(file, !!keepPng));
    } catch {
      setError("ছবিটি ব্যবহার করা গেল না — অন্য একটি ছবি দিয়ে আবার চেষ্টা করুন।");
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  return (
    <div>
      <label className="mb-1.5 block font-bold text-deep">
        {label}
        {required ? " *" : ""}
      </label>
      <input type="hidden" name={name} value={value} />
      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-slate-300 bg-[#fdfaf2] p-4">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={value}
            alt=""
            className="h-24 w-32 shrink-0 rounded-xl border border-slate-200 bg-white object-cover"
          />
        ) : (
          <span className="flex h-24 w-32 shrink-0 items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white text-sm font-semibold text-slate-400">
            কোনো ছবি নেই
          </span>
        )}
        <div className="min-w-[200px] flex-1">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => fileRef.current?.click()}
            className="rounded-full bg-deep px-6 py-3 font-extrabold text-cream transition hover:bg-leaf disabled:opacity-60"
          >
            {busy ? "ছবি তৈরি হচ্ছে…" : value ? "📷 ছবি বদলান" : "📷 ছবি আপলোড করুন"}
          </button>
          <p className="mt-2 text-sm font-semibold text-slate-500">
            মোবাইল/কম্পিউটার থেকে সরাসরি ছবি বেছে নিন — বড় ছবি নিজে নিজে ছোট করে নেওয়া হবে।
          </p>
          {isData && (
            <p className="mt-1 text-sm font-bold text-leaf">✓ আপলোড করা ছবি বসানো হয়েছে</p>
          )}
          {error && <p className="mt-1 font-semibold text-red-600">⚠ {error}</p>}
          <input
            type="text"
            value={isData ? "" : value}
            placeholder="অথবা ছবির পথ লিখুন (যেমন /photos/food.jpg)"
            onChange={(e) => setValue(e.target.value)}
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>
      </div>
    </div>
  );
}
