import { GlobalWorkerOptions } from "pdfjs-dist"

let configured = false

/** Share one pdf.js worker URL for viewer and extraction (patched worker). */
export function ensurePdfJsWorker() {
  if (configured) return
  GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.mjs",
    import.meta.url,
  ).toString()
  configured = true
}
