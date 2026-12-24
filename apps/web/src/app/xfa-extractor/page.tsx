import type { Metadata } from "next"

import { XfaExtractorClient } from "./client"

export const metadata: Metadata = {
  title: "XFA PDF Extractor",
}

export default function Page() {
  return <XfaExtractorClient />
}
