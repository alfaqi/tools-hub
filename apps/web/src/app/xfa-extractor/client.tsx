"use client"

import dynamic from "next/dynamic"

const XfaExtractorPage = dynamic(() => import("@/tools/xfa-extractor/page"), {
  ssr: false,
  loading: () => <p className="text-sm text-muted-foreground">Loading…</p>,
})

export function XfaExtractorClient() {
  return <XfaExtractorPage />
}
