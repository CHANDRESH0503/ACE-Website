import { clusters, getClusterBySlug, type Cluster } from "@/lib/ace-content";
import { createClient } from "@/lib/supabase/server";
import type { Tables } from "@/lib/supabase/database.types";

export const CLUSTER_HEADS_BUCKET = "cluster-heads";

type ClusterHeadRow = Tables<"cluster_heads">;

export interface ClusterHeadRecord {
  id: string;
  name: string;
  batch: string;
  clustername: string;
  clusterSlug: string;
  clusterTitle: string;
  photo: string | null;
  photoUrl: string | null;
  role: string | null;
  isCurrent: boolean;
  displayOrder: number;
}

export interface ClusterWithHeads {
  cluster: Cluster;
  currentHeads: ClusterHeadRecord[];
  previousHeads: ClusterHeadRecord[];
  allHeads: ClusterHeadRecord[];
}

const CLUSTER_ALIASES: Record<string, string[]> = {
  "web-development": ["Web Development", "web-development"],
  "app-development": ["App Development", "app-development"],
  "ai-ml": ["AI ML", "AI/ML", "ai-ml"],
  "iot-embedded-systems": ["IOT & Embedded Systems", "IoT", "iot-embedded-systems"],
  networks: ["Networks", "networks"],
  "competitive-programming": ["Competitive Programming", "competitive-programming"],
  cybersecurity: ["Cybersecurity", "cybersecurity"],
  "opcon-pr": ["OpCon & PR", "OpCon", "opcon-pr"],
  "graphic-designing": ["Graphic Designing", "graphic-designing"],
  "video-editing": ["Video Editing", "video-editing"],
  "content-writing": ["Content Writing", "content-writing"],
};

function normalizeKey(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

const clusterLookup = (() => {
  const map = new Map<string, Cluster>();
  for (const cluster of clusters) {
    map.set(normalizeKey(cluster.slug), cluster);
    map.set(normalizeKey(cluster.title), cluster);
    for (const alias of CLUSTER_ALIASES[cluster.slug] ?? []) {
      map.set(normalizeKey(alias), cluster);
    }
  }
  return map;
})();

/** Matches any cluster name, alias, or slug (e.g. "AI/ML", "AI ML", "ai-ml") to one of the 11 clusters. */
export function resolveCluster(nameOrSlug: string | null | undefined): Cluster | undefined {
  if (!nameOrSlug) return undefined;
  return clusterLookup.get(normalizeKey(nameOrSlug));
}

/**
 * Resolves a stored `photo` value into a public Supabase Storage URL in the
 * `cluster-heads` bucket (or passes through an explicit http/https URL).
 */
export function resolveClusterHeadPhotoUrl(
  photo: string | null | undefined,
  supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
): string | null {
  const trimmed = photo?.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  const cleanPath = trimmed
    .replace(/^\/+/, "")
    .replace(new RegExp(`^${CLUSTER_HEADS_BUCKET}/`), "");
  if (!cleanPath || !supabaseUrl) return null;

  const encodedPath = cleanPath
    .split("/")
    .filter(Boolean)
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `${supabaseUrl.replace(/\/+$/, "")}/storage/v1/object/public/${CLUSTER_HEADS_BUCKET}/${encodedPath}`;
}

function mapRow(
  row: ClusterHeadRow,
  supabase: Awaited<ReturnType<typeof createClient>>
): ClusterHeadRecord {
  const matchedCluster = resolveCluster(row.clustername);
  const rawPhoto = row.photo?.trim() ?? null;
  let photoUrl: string | null = null;

  if (rawPhoto) {
    if (/^https?:\/\//i.test(rawPhoto)) {
      photoUrl = rawPhoto;
    } else {
      const cleanPath = rawPhoto
        .replace(/^\/+/, "")
        .replace(new RegExp(`^${CLUSTER_HEADS_BUCKET}/`), "");
      photoUrl = cleanPath
        ? supabase.storage.from(CLUSTER_HEADS_BUCKET).getPublicUrl(cleanPath).data.publicUrl
        : null;
    }
  }

  return {
    id: row.id,
    name: row.name.trim(),
    batch: row.batch.trim(),
    clustername: row.clustername.trim(),
    clusterSlug: matchedCluster?.slug ?? row.clustername.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    clusterTitle: matchedCluster?.title ?? row.clustername.trim(),
    photo: rawPhoto,
    photoUrl,
    role: row.role?.trim() || null,
    isCurrent: row.is_current,
    displayOrder: row.display_order,
  };
}

/**
 * Fetches all cluster heads from Supabase across all 11 clusters.
 */
export async function fetchAllClusterHeads(): Promise<{
  heads: ClusterHeadRecord[];
  error: string | null;
}> {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("cluster_heads")
      .select("id, name, batch, clustername, photo, role, is_current, display_order, created_at")
      .order("is_current", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      return { heads: [], error: error.message };
    }

    const rows = (data ?? []) as ClusterHeadRow[];
    return {
      heads: rows.map((row) => mapRow(row, supabase)),
      error: null,
    };
  } catch (err) {
    return {
      heads: [],
      error: err instanceof Error ? err.message : "Failed to fetch cluster heads",
    };
  }
}

/**
 * Fetches all cluster heads grouped by the 11 canonical ACE clusters.
 */
export async function fetchClusterHeadsGrouped(): Promise<{
  groups: ClusterWithHeads[];
  totalHeads: number;
  error: string | null;
}> {
  const { heads, error } = await fetchAllClusterHeads();

  const bySlug = new Map<string, ClusterHeadRecord[]>();
  for (const cluster of clusters) {
    bySlug.set(cluster.slug, []);
  }
  for (const head of heads) {
    const list = bySlug.get(head.clusterSlug);
    if (list) list.push(head);
  }

  const groups: ClusterWithHeads[] = clusters.map((cluster) => {
    const allHeads = bySlug.get(cluster.slug) ?? [];
    return {
      cluster,
      currentHeads: allHeads.filter((h) => h.isCurrent),
      previousHeads: allHeads.filter((h) => !h.isCurrent),
      allHeads,
    };
  });

  return {
    groups,
    totalHeads: heads.length,
    error,
  };
}

/**
 * Fetches cluster heads for a single cluster identified by its URL slug.
 */
export async function fetchClusterHeadsBySlug(slug: string): Promise<{
  cluster: Cluster | undefined;
  currentHeads: ClusterHeadRecord[];
  previousHeads: ClusterHeadRecord[];
  allHeads: ClusterHeadRecord[];
  error: string | null;
}> {
  const cluster = getClusterBySlug(slug);
  if (!cluster) {
    return {
      cluster: undefined,
      currentHeads: [],
      previousHeads: [],
      allHeads: [],
      error: null,
    };
  }

  try {
    const supabase = await createClient();
    const aliases = CLUSTER_ALIASES[cluster.slug] ?? [cluster.title, cluster.slug];

    const { data, error } = await supabase
      .from("cluster_heads")
      .select("id, name, batch, clustername, photo, role, is_current, display_order, created_at")
      .in("clustername", aliases)
      .order("is_current", { ascending: false })
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: true });

    if (error) {
      return {
        cluster,
        currentHeads: [],
        previousHeads: [],
        allHeads: [],
        error: error.message,
      };
    }

    const allHeads = ((data ?? []) as ClusterHeadRow[]).map((row) => mapRow(row, supabase));
    return {
      cluster,
      currentHeads: allHeads.filter((h) => h.isCurrent),
      previousHeads: allHeads.filter((h) => !h.isCurrent),
      allHeads,
      error: null,
    };
  } catch (err) {
    return {
      cluster,
      currentHeads: [],
      previousHeads: [],
      allHeads: [],
      error: err instanceof Error ? err.message : "Failed to fetch cluster heads",
    };
  }
}
