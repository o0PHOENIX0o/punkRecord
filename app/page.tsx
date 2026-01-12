import { Suspense } from "react"
import { KnowledgeBase } from "@/components/knowledge-base"

export default function Home() {
  return (
    <Suspense fallback={null}>
      <KnowledgeBase />
    </Suspense>
  )
}
