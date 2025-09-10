"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BookOpen, Clock, Eye, ArrowUp } from "lucide-react"
import { useEffect, useState } from "react"
import type { BlogPost } from "@/lib/blog-data"

interface ArticleSidebarProps {
  post: BlogPost
}

export function ArticleSidebar({ post }: ArticleSidebarProps) {
  const [showBackToTop, setShowBackToTop] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="space-y-6 sticky top-24">
      {/* 文章信息卡片 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">文章信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>阅读时间</span>
            </div>
            <span className="text-sm font-medium">{post.readingTime} 分钟</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Eye className="h-4 w-4" />
              <span>阅读次数</span>
            </div>
            <span className="text-sm font-medium">{post.views}</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <BookOpen className="h-4 w-4" />
              <span>字数统计</span>
            </div>
            <span className="text-sm font-medium">{post.content.length}</span>
          </div>

          {post.featured && (
            <>
              <Separator />
              <Badge variant="default" className="w-full justify-center">
                精选文章
              </Badge>
            </>
          )}
        </CardContent>
      </Card>

      {/* 目录 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">目录</CardTitle>
        </CardHeader>
        <CardContent>
          <nav className="space-y-2">
            {extractHeadings(post.content).map((heading, index) => (
              <a
                key={index}
                href={`#heading-${index}`}
                className={`block text-sm hover:text-primary transition-colors ${
                  heading.level === 1
                    ? "font-medium"
                    : heading.level === 2
                      ? "ml-4 text-muted-foreground"
                      : "ml-8 text-muted-foreground"
                }`}
              >
                {heading.text}
              </a>
            ))}
          </nav>
        </CardContent>
      </Card>

      {/* 返回顶部按钮 */}
      {showBackToTop && (
        <Button onClick={scrollToTop} size="sm" className="w-full bg-transparent" variant="outline">
          <ArrowUp className="h-4 w-4 mr-2" />
          返回顶部
        </Button>
      )}
    </div>
  )
}

// 提取文章标题的函数
function extractHeadings(content: string): { level: number; text: string }[] {
  const headingRegex = /^(#{1,3})\s+(.*)$/gm
  const headings: { level: number; text: string }[] = []
  let match

  while ((match = headingRegex.exec(content)) !== null) {
    headings.push({
      level: match[1].length,
      text: match[2].trim(),
    })
  }

  return headings
}
