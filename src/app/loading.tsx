import LoadingGhost from "@/components/lion/LoadingGhost";

// Shown while a page is still being prepared. Fast pages never see it.
export default function Loading() {
  return <LoadingGhost />;
}
