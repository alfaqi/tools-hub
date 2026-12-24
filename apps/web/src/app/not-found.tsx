import Link from "next/link"

import { Button } from "@/components/ui/button"

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-start gap-4">
      <h1 className="text-2xl font-bold tracking-tight">Page not found</h1>
      <p className="text-sm text-muted-foreground">There's no tool at this address.</p>
      <Button asChild>
        <Link href="/">Back to all tools</Link>
      </Button>
    </div>
  )
}
