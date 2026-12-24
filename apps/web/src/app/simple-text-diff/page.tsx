import type { Metadata } from "next"

import SimpleTextDiffPage from "@/tools/simple-text-diff/page"

export const metadata: Metadata = {
  title: "Simple Text Diff",
}

export default function Page() {
  return <SimpleTextDiffPage />
}
