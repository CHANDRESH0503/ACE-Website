import { NextRequest, NextResponse } from "next/server";
import {
  fetchAllClusterHeads,
  fetchClusterHeadsBySlug,
  resolveCluster,
} from "@/lib/services/cluster-heads";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const clusterParam = searchParams.get("cluster") ?? searchParams.get("clustername");
  const currentParam = searchParams.get("current");

  if (clusterParam) {
    const resolved = resolveCluster(clusterParam);
    if (!resolved) {
      return NextResponse.json(
        { error: `Unknown cluster: ${clusterParam}` },
        { status: 404 }
      );
    }

    const { currentHeads, previousHeads, allHeads, error } =
      await fetchClusterHeadsBySlug(resolved.slug);

    if (error) {
      return NextResponse.json({ error }, { status: 500 });
    }

    const filtered =
      currentParam === "true"
        ? currentHeads
        : currentParam === "false"
          ? previousHeads
          : allHeads;

    return NextResponse.json({
      cluster: { slug: resolved.slug, title: resolved.title },
      count: filtered.length,
      heads: filtered,
    });
  }

  const { heads, error } = await fetchAllClusterHeads();
  if (error) {
    return NextResponse.json({ error }, { status: 500 });
  }

  const filtered =
    currentParam === "true"
      ? heads.filter((h) => h.isCurrent)
      : currentParam === "false"
        ? heads.filter((h) => !h.isCurrent)
        : heads;

  return NextResponse.json({
    count: filtered.length,
    heads: filtered,
  });
}
