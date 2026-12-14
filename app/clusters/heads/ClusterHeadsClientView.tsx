"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { HeadCard } from "@/components/clusters/HeadCard";
import type { ClusterWithHeads } from "@/lib/services/cluster-heads";

const pad = (n: number) => String(n).padStart(2, "0");

type StatusFilter = "all" | "current" | "previous";

export default function ClusterHeadsClientView({
  groups,
  totalHeads,
  error,
}: {
  groups: ClusterWithHeads[];
  totalHeads: number;
  error: string | null;
}) {
  const [selectedCluster, setSelectedCluster] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedBatch, setSelectedBatch] = useState<string>("all");

  const batches = useMemo(() => {
    const set = new Set<string>();
    for (const g of groups) {
      for (const h of g.allHeads) {
        if (h.batch) set.add(h.batch);
      }
    }
    return Array.from(set).sort((a, b) => b.localeCompare(a));
  }, [groups]);

  const filteredGroups = useMemo(() => {
    return groups
      .filter((g) => selectedCluster === "all" || g.cluster.slug === selectedCluster)
      .map((g) => {
        const heads = g.allHeads.filter((h) => {
          if (statusFilter === "current" && !h.isCurrent) return false;
          if (statusFilter === "previous" && h.isCurrent) return false;
          if (selectedBatch !== "all" && h.batch !== selectedBatch) return false;
          return true;
        });
        return { ...g, filteredHeads: heads };
      });
  }, [groups, selectedCluster, statusFilter, selectedBatch]);

  const visibleCount = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.filteredHeads.length, 0),
    [filteredGroups]
  );

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 sm:px-8 sm:pb-36">
      <PageHeader
        title="Cluster Heads"
        description={
          totalHeads > 0
            ? `${totalHeads} leaders across all ${groups.length} ACE clusters — retrieved live from Supabase.`
            : `Leadership directory across all ${groups.length} ACE clusters.`
        }
      />

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
        <Link
          href="/clusters"
          className="group inline-flex items-center gap-2 label text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to all clusters</span>
        </Link>
        <span className="font-mono text-xs tabular text-muted-foreground">
          {pad(visibleCount)} / {pad(totalHeads)} shown
        </span>
      </div>

      {error && (
        <div
          role="alert"
          className="mb-10 border border-destructive bg-background p-5 text-sm text-destructive"
        >
          <p className="font-semibold">Could not load cluster heads from Supabase.</p>
          <p className="mt-1 font-mono text-xs">{error}</p>
        </div>
      )}

      {/* Filter Controls */}
      <section aria-label="Filter cluster heads" className="mb-14 space-y-6 border-b border-border pb-10">
        <div>
          <p className="label mb-3 text-muted-foreground">Clusters ({groups.length})</p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSelectedCluster("all")}
              className={`h-10 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
                selectedCluster === "all"
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-foreground hover:border-primary"
              }`}
            >
              All 11 Clusters
            </button>
            {groups.map((g) => (
              <button
                key={g.cluster.slug}
                type="button"
                onClick={() => setSelectedCluster(g.cluster.slug)}
                className={`h-10 cursor-pointer border px-4 text-sm font-semibold transition-colors ${
                  selectedCluster === g.cluster.slug
                    ? "border-foreground bg-foreground text-background"
                    : "border-border bg-background text-muted-foreground hover:border-primary hover:text-foreground"
                }`}
              >
                {g.cluster.title}
                <span className="ml-2 font-mono text-xs tabular opacity-75">
                  {g.allHeads.length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="label mb-2 text-muted-foreground">Tenure</p>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: "All" },
                  { id: "current", label: "Current Heads" },
                  { id: "previous", label: "Previous Heads" },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`h-9 cursor-pointer border px-3.5 text-xs font-semibold uppercase tracking-wider transition-colors ${
                    statusFilter === tab.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {batches.length > 0 && (
            <div>
              <p className="label mb-2 text-muted-foreground">Batch</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBatch("all")}
                  className={`h-9 cursor-pointer border px-3.5 font-mono text-xs tabular transition-colors ${
                    selectedBatch === "all"
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
                  }`}
                >
                  All batches
                </button>
                {batches.map((batch) => (
                  <button
                    key={batch}
                    type="button"
                    onClick={() => setSelectedBatch(batch)}
                    className={`h-9 cursor-pointer border px-3.5 font-mono text-xs tabular transition-colors ${
                      selectedBatch === batch
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:border-foreground hover:text-foreground"
                    }`}
                  >
                    {batch}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 11 Clusters Sections */}
      <div className="space-y-16 sm:space-y-20">
        {filteredGroups.map((group) => {
          const clusterIndex = groups.findIndex((g) => g.cluster.slug === group.cluster.slug);
          return (
            <section
              key={group.cluster.slug}
              id={group.cluster.slug}
              aria-labelledby={`heading-${group.cluster.slug}`}
              className="border-b border-border pb-16 last:border-b-0 sm:pb-20"
            >
              <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center gap-4">
                  <Image
                    src={group.cluster.imageUrl}
                    alt={`${group.cluster.title} cluster emblem`}
                    width={96}
                    height={96}
                    className="size-12 shrink-0 rounded-full border border-border object-cover sm:size-14"
                  />
                  <div>
                    <span className="font-mono text-xs tabular text-muted-foreground">
                      {pad(clusterIndex + 1)} / {pad(groups.length)}
                    </span>
                    <h2
                      id={`heading-${group.cluster.slug}`}
                      className="mt-1 font-display text-[clamp(1.75rem,3.5vw,3rem)] leading-none"
                    >
                      {group.cluster.title}
                    </h2>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="font-mono text-xs tabular text-muted-foreground">
                    {pad(group.filteredHeads.length)} {group.filteredHeads.length === 1 ? "head" : "heads"}
                  </span>
                  <Link
                    href={`/clusters/${group.cluster.slug}`}
                    className="group inline-flex items-center gap-2 border border-border px-4 py-2 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <span>Cluster page</span>
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>

              {group.filteredHeads.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {group.filteredHeads.map((head) => (
                    <HeadCard
                      key={head.id}
                      head={head}
                      highlight={head.isCurrent}
                    />
                  ))}
                </div>
              ) : (
                <div className="border border-dashed border-border p-8">
                  <p className="label text-muted-foreground">
                    No cluster head records match this view for {group.cluster.title}.
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-16 flex flex-col gap-6 border-t border-border pt-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-lg leading-snug">
          Want to join one of the 11 clusters and build with the team?
        </p>
        <Link
          href="/events/recruitment"
          className="group inline-flex h-14 w-fit items-center gap-8 bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
        >
          See recruitment
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
