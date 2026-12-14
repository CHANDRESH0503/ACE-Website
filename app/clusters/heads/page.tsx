import type { Metadata } from "next";
import { fetchClusterHeadsGrouped } from "@/lib/services/cluster-heads";
import ClusterHeadsClientView from "./ClusterHeadsClientView";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cluster Heads · ACE SASTRA",
  description:
    "Meet the current and past cluster heads leading all 11 specialized clusters at ACE SASTRA.",
};

export default async function ClusterHeadsPage() {
  const { groups, totalHeads, error } = await fetchClusterHeadsGrouped();

  return (
    <ClusterHeadsClientView
      groups={groups}
      totalHeads={totalHeads}
      error={error}
    />
  );
}
