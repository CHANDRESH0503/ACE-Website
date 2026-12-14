import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { ClusterArt } from "@/components/landing/cluster-art";
import { HeadCard } from "@/components/clusters/HeadCard";
import { clusters, getClusterBySlug } from "@/lib/ace-content";
import { fetchClusterHeadsBySlug } from "@/lib/services/cluster-heads";

export const dynamic = "force-dynamic";

const pad = (n: number) => String(n).padStart(2, "0");

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cluster = getClusterBySlug(slug);
  if (!cluster) return { title: "Cluster not found · ACE" };
  return {
    title: `${cluster.title} · Clusters · ACE`,
    description: cluster.description,
  };
}

export default async function ClusterDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { cluster, currentHeads, previousHeads, error } =
    await fetchClusterHeadsBySlug(slug);

  if (!cluster) notFound();

  const index = clusters.findIndex((c) => c.slug === cluster.slug);
  const prevCluster = clusters[(index - 1 + clusters.length) % clusters.length];
  const nextCluster = clusters[(index + 1) % clusters.length];

  return (
    <div className="mx-auto max-w-[1600px] px-5 pb-24 pt-24 sm:px-8 sm:pb-36 sm:pt-28">
      {/* Top breadcrumb & index */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
        <div className="flex flex-wrap items-center gap-6">
          <Link
            href="/clusters"
            className="group inline-flex items-center gap-2 label text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            <span>All clusters</span>
          </Link>
          <Link
            href="/clusters/heads"
            className="group inline-flex items-center gap-1.5 label text-muted-foreground transition-colors hover:text-primary"
          >
            <span>All 11 cluster heads</span>
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
        <span className="font-mono text-sm tabular text-muted-foreground">
          {pad(index + 1)} / {pad(clusters.length)}
        </span>
      </div>

      {/* Cluster Hero */}
      <header className="grid gap-10 border-b border-border pb-16 lg:grid-cols-12 lg:items-center lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <Image
              src={cluster.imageUrl}
              alt={`${cluster.title} cluster emblem`}
              width={128}
              height={128}
              className="size-16 rounded-full border border-border object-cover"
            />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              ACE Cluster · {pad(index + 1)}
            </span>
          </div>

          <h1
            data-reveal
            className="mt-8 font-display text-[clamp(2.75rem,6.8vw,6.25rem)] leading-[0.92] tracking-[-0.045em]"
          >
            <span className="reveal-line">
              <span>{cluster.title}</span>
            </span>
          </h1>

          <p
            data-fade
            className="mt-6 max-w-[54ch] text-lg leading-relaxed text-muted-foreground"
          >
            {cluster.description}
          </p>

          <div data-fade className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/events/recruitment"
              className="group inline-flex h-12 items-center gap-6 bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-foreground hover:text-background"
            >
              <span>Apply in recruitment</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-square w-full max-w-md border border-border bg-background p-6 sm:p-10 lg:ml-auto">
            <ClusterArt
              title={cluster.title}
              active
              className="h-full w-full [--art-bg:hsl(var(--background))]"
            />
          </div>
        </div>
      </header>

      {error && (
        <div
          role="alert"
          className="mt-10 border border-destructive bg-background p-5 text-sm text-destructive"
        >
          <p className="font-semibold">Could not load cluster heads from Supabase.</p>
          <p className="mt-1 font-mono text-xs">{error}</p>
        </div>
      )}

      {/* Current Head(s) */}
      <section aria-labelledby="current-heads-heading" className="mt-16 sm:mt-20">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="label text-muted-foreground">Active leadership</span>
            <h2
              id="current-heads-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-none"
            >
              {currentHeads.length > 1 ? "Current Heads" : "Current Head"}
            </h2>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Currently leading {cluster.title} at ACE.
            </p>
          </div>

          <div className="lg:col-span-8">
            {currentHeads.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {currentHeads.map((head) => (
                  <HeadCard
                    key={head.id}
                    head={head}
                    badge="Current Head"
                    highlight
                  />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-border p-8">
                <p className="label text-muted-foreground">
                  Current head details will be updated soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Previous Head(s) */}
      <section
        aria-labelledby="previous-heads-heading"
        className="mt-16 border-t border-border pt-16 sm:mt-20 sm:pt-20"
      >
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <span className="label text-muted-foreground">Past leadership</span>
            <h2
              id="previous-heads-heading"
              className="mt-2 font-display text-[clamp(2rem,4vw,3.5rem)] leading-none"
            >
              Previous Heads
            </h2>
            <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-muted-foreground">
              Former heads who built and mentored {cluster.title}.
            </p>
          </div>

          <div className="lg:col-span-8">
            {previousHeads.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {previousHeads.map((head) => (
                  <HeadCard
                    key={head.id}
                    head={head}
                    badge="Previous Head"
                  />
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-border p-8">
                <p className="label text-muted-foreground">
                  Previous head details will be updated soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Previous / Next Cluster navigation */}
      <nav
        aria-label="Browse other clusters"
        className="mt-20 grid gap-4 border-t border-border pt-10 sm:mt-24 sm:grid-cols-2"
      >
        <Link
          href={`/clusters/${prevCluster.slug}`}
          className="group flex items-center justify-between border border-border p-5 transition-colors hover:border-foreground hover:bg-muted/40"
        >
          <div>
            <span className="label text-muted-foreground">← Previous cluster</span>
            <p className="mt-1 text-lg font-bold tracking-[-0.02em]">
              {prevCluster.title}
            </p>
          </div>
          <ArrowLeft className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-x-1 group-hover:text-foreground" />
        </Link>

        <Link
          href={`/clusters/${nextCluster.slug}`}
          className="group flex items-center justify-between border border-border p-5 text-right transition-colors hover:border-foreground hover:bg-muted/40 sm:text-left"
        >
          <div>
            <span className="label text-muted-foreground">Next cluster →</span>
            <p className="mt-1 text-lg font-bold tracking-[-0.02em]">
              {nextCluster.title}
            </p>
          </div>
          <ArrowRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
        </Link>
      </nav>
    </div>
  );
}
