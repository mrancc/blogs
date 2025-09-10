"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { getAllTags, type Tag } from "@/lib/blog-data"
import { getTagUrl } from "@/lib/blog-utils"

export function TagCloud() {
  const [tags, setTags] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTags = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setTags(getAllTags())
      } finally {
        setLoading(false)
      }
    }

    loadTags()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">标签云</h2>
        <div className="flex flex-wrap gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="animate-pulse">
              <div className="h-8 bg-muted rounded-full w-16"></div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // 计算标签大小
  const maxCount = Math.max(...tags.map((tag) => tag.postCount))
  const minCount = Math.min(...tags.map((tag) => tag.postCount))

  const getTagSize = (count: number) => {
    if (maxCount === minCount) return "text-base"

    const ratio = (count - minCount) / (maxCount - minCount)
    if (ratio >= 0.8) return "text-2xl"
    if (ratio >= 0.6) return "text-xl"
    if (ratio >= 0.4) return "text-lg"
    if (ratio >= 0.2) return "text-base"
    return "text-sm"
  }

  const getTagOpacity = (count: number) => {
    if (maxCount === minCount) return "opacity-100"

    const ratio = (count - minCount) / (maxCount - minCount)
    if (ratio >= 0.8) return "opacity-100"
    if (ratio >= 0.6) return "opacity-90"
    if (ratio >= 0.4) return "opacity-80"
    if (ratio >= 0.2) return "opacity-70"
    return "opacity-60"
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">标签云</h2>
        <p className="text-muted-foreground">标签大小反映了文章数量的多少</p>
      </div>

      <div className="flex flex-wrap gap-3 items-center justify-center min-h-[200px] p-8 bg-muted/30 rounded-lg">
        {tags.map((tag) => (
          <Link key={tag.id} href={getTagUrl(tag.slug)} className="group">
            <Badge
              variant="outline"
              className={`
                ${getTagSize(tag.postCount)} 
                ${getTagOpacity(tag.postCount)}
                hover:bg-primary hover:text-primary-foreground 
                hover:opacity-100 hover:scale-110 
                transition-all duration-300 cursor-pointer
                px-3 py-1
              `}
            >
              #{tag.name}
              <span className="ml-1 text-xs opacity-70">({tag.postCount})</span>
            </Badge>
          </Link>
        ))}
      </div>
    </div>
  )
}
