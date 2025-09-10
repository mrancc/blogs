"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Eye, ArrowRight } from "lucide-react"
import { getAllPosts, type BlogPost } from "@/lib/blog-data"
import { formatDate, getPostUrl, getCategoryUrl } from "@/lib/blog-utils"

export function RecentPosts() {
  const [recentPosts, setRecentPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadRecentPosts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        const allPosts = getAllPosts()
        setRecentPosts(allPosts.slice(0, 4))
      } finally {
        setLoading(false)
      }
    }

    loadRecentPosts()
  }, [])

  if (loading) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">最新文章</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
                  <div className="h-4 bg-muted rounded w-1/2"></div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="h-4 bg-muted rounded"></div>
                    <div className="h-4 bg-muted rounded w-4/5"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">最新文章</h2>
          <p className="text-lg text-muted-foreground">最近发布的技术文章和学习心得</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {recentPosts.map((post) => (
            <Card key={post.id} className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="pb-3">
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
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>{formatDate(post.publishedAt)}</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    <span>{post.readingTime}min</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <p className="text-sm text-muted-foreground text-pretty line-clamp-3 mb-4">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Eye className="h-3 w-3" />
                    <span>{post.views}</span>
                  </div>
                  <Link
                    href={getPostUrl(post)}
                    className="text-xs font-medium text-primary hover:text-primary/80 transition-colors"
                  >
                    阅读
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link href="/articles">
              查看所有文章 <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
