"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tag, TrendingUp } from "lucide-react"
import { getAllTags, type Tag as TagType } from "@/lib/blog-data"
import { getTagUrl } from "@/lib/blog-utils"

export function PopularTags() {
  const [tags, setTags] = useState<TagType[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadTags = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        const allTags = getAllTags()
        setTags(allTags.slice(0, 8)) // 显示前8个最热门的标签
      } finally {
        setLoading(false)
      }
    }

    loadTags()
  }, [])

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">热门标签</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-4">
                <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">热门标签</h2>
        <p className="text-muted-foreground">最受欢迎的技术标签</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {tags.map((tag, index) => (
          <Link key={tag.id} href={getTagUrl(tag.slug)}>
            <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Tag className="h-4 w-4 text-primary" />
                    <span className="font-medium group-hover:text-primary transition-colors">{tag.name}</span>
                  </div>
                  {index < 3 && <TrendingUp className="h-4 w-4 text-orange-500" />}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{tag.postCount} 篇文章</span>
                  <Badge variant="secondary" className="text-xs">
                    #{index + 1}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
