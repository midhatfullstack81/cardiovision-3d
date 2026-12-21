"use client";

import dynamic from "next/dynamic";

const HeartViewer = dynamic(() => import("@/components/heart/HeartViewer"), {
  ssr: false,
  loading: () => <p className="p-6">Loading the 3D viewer…</p>,
});

export default function HeartPage() {
  return <HeartViewer />;
}
