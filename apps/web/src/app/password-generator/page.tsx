import type { Metadata } from "next"

import PasswordGeneratorPage from "@/tools/password-generator/page"

export const metadata: Metadata = {
  title: "Password Generator",
}

export default function Page() {
  return <PasswordGeneratorPage />
}
