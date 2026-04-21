"use client";

import { useEffect, useState } from "react";
import { Package } from "lucide-react";

export default function NpmDownloads({ pkg }: { pkg: string }) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    fetch(`https://api.npmjs.org/downloads/point/2024-01-01:${today}/${pkg}`)
      .then((r) => r.json())
      .then((d) => setCount(d.downloads ?? null))
      .catch(() => {});
  }, [pkg]);

  if (count === null) return null;

  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
      <Package size={11} />
      {count.toLocaleString()} total downloads
    </span>
  );
}
