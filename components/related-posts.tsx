"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Eye, ArrowRight } from "lucide-react"
import { getRelatedPosts, type BlogPost } from "@/lib/blog-data"
import { formatDate, getPostUrl, getCategoryUrl } from "@/lib/blog-utils"

interface RelatedPostsProps {
  postId: string
}

export function RelatedPosts({ postId }: RelatedPostsProps) {
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRelatedPosts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setRelatedPosts(getRelatedPosts(postId, 3))
      } finally {
        setLoading(false)
      }
    }

    loadRelatedPosts()
  }, [postId])

  if (loading) {
    return (
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">相关文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  if (relatedPosts.length === 0) {
    return null
  }

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">相关文章</h2>
          <p className="text-lg text-muted-foreground">你可能还会感兴趣的文章</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {relatedPosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-4">
                <Link href={getCategoryUrl(post.category)}>
                  <Badge
                    variant="secondary"
                    className="w-fit mb-3 hover:bg-primary hover:text-primary-foreground transition-colors"
                  >
                    {post.category === "frontend"
                      ? "前端开发"
                      : post.category === "javascript"
                        ? "JavaScript"
                        : post.category === "tools"
                          ? "开发工具"
                          : post.category}
                  </Badge>
                </Link>
                <Link href={getPostUrl(post)}>
                  <h3 className="font-semibold text-balance group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span>{formatDate(post.publishedAt)}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>{post.readingTime}min</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Eye className="h-4 w-4" />
                    <span>{post.views}</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground text-pretty line-clamp-3 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {post.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <Link
                    href={getPostUrl(post)}
                    className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    阅读 <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
