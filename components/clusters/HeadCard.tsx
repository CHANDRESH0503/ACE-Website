"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ClusterHeadRecord } from "@/lib/services/cluster-heads";

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function HeadCard({
  head,
  badge,
  highlight = false,
  showClusterLink = false,
}: {
  head: ClusterHeadRecord;
  badge?: string;
  highlight?: boolean;
  showClusterLink?: boolean;
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(head.photoUrl) && !imgFailed;
  const tagText = head.role || badge || (head.isCurrent ? "Current Head" : "Previous Head");

  return (
    <article
      className={`group flex flex-col border bg-background transition-colors duration-300 ${
        highlight
          ? "border-foreground/30 hover:border-primary"
          : "border-border hover:border-foreground/50"
      }`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted">
        {showPhoto ? (
          <Image
            src={head.photoUrl!}
            alt={`${head.name} — ${head.clusterTitle} (${head.batch})`}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, (min-width: 640px) 45vw, 90vw"
            onError={() => setImgFailed(true)}
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-3 bg-muted p-6 text-center">
            <span className="flex size-20 items-center justify-center border border-border bg-background font-display text-2xl text-foreground">
              {getInitials(head.name)}
            </span>
            <span className="label text-muted-foreground">Photo unavailable</span>
          </div>
        )}

        <span
          className={`label absolute left-3 top-3 px-2.5 py-1 ${
            highlight
              ? "bg-primary text-primary-foreground"
              : "border border-border bg-background text-foreground"
          }`}
        >
          {tagText}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 border-t border-border p-4 sm:p-5">
        <div>
          <p className="label text-primary">{head.clusterTitle}</p>
          <h3 className="mt-1.5 text-xl font-bold leading-snug tracking-[-0.02em] text-foreground">
            {head.name}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
          <div className="flex items-baseline gap-2">
            <span className="label text-muted-foreground">Batch</span>
            <span className="font-mono text-xs tabular text-foreground">{head.batch}</span>
          </div>

          {showClusterLink && (
            <Link
              href={`/clusters/${head.clusterSlug}`}
              className="group/link inline-flex items-center gap-1 label text-muted-foreground transition-colors hover:text-primary"
            >
              <span>Cluster</span>
              <ArrowUpRight className="size-3.5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
