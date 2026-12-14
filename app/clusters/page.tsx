import type { Metadata } from "next";
import ClustersClientView from "./ClustersClientView";
import { fetchClusterHeadsGrouped, type ClusterHeadRecord } from "@/lib/services/cluster-heads";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Clusters · ACE SASTRA",
  description:
    "Explore all 11 specialized technical and creative clusters at ACE SASTRA and meet their cluster heads.",
};

export default async function ClustersPage() {
  const { groups } = await fetchClusterHeadsGrouped();

  const headsBySlug: Record<string, ClusterHeadRecord[]> = Object.fromEntries(
    groups.map((g) => [g.cluster.slug, g.allHeads])
  );

  return <ClustersClientView headsBySlug={headsBySlug} />;
}
