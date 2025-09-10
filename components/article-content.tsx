"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Clock, Eye, Calendar, User, Twitter, Facebook, LinkIcon } from "lucide-react"
import { formatDate, getCategoryUrl, sharePost } from "@/lib/blog-utils"
import type { BlogPost } from "@/lib/blog-data"
import Link from "next/link"

interface ArticleContentProps {
  post: BlogPost
}

export function ArticleContent({ post }: ArticleContentProps) {
  const handleShare = (platform: "twitter" | "facebook" | "copy") => {
    sharePost(post, platform)
  }

  return (
    <div className="space-y-8">
      {/* 文章头部 */}
      <header className="space-y-6">
        <div className="space-y-4">
          <Link href={getCategoryUrl(post.category)}>
            <Badge variant="secondary" className="hover:bg-primary hover:text-primary-foreground transition-colors">
              {post.category === "frontend"
                ? "前端开发"
                : post.category === "javascript"
                  ? "JavaScript"
                  : post.category === "tools"
                    ? "开发工具"
                    : post.category}
            </Badge>
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-balance leading-tight">{post.title}</h1>

          <p className="text-xl text-muted-foreground text-pretty leading-relaxed">{post.excerpt}</p>
        </div>

        {/* 文章元信息 */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4" />
            <span>{post.author}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4" />
            <span>{post.readingTime} 分钟阅读</span>
          </div>
          <div className="flex items-center gap-2">
            <Eye className="h-4 w-4" />
            <span>{post.views} 次阅读</span>
          </div>
        </div>

        {/* 分享按钮 */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground mr-2">分享:</span>
          <Button variant="outline" size="sm" onClick={() => handleShare("twitter")}>
            <Twitter className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleShare("facebook")}>
            <Facebook className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={() => handleShare("copy")}>
            <LinkIcon className="h-4 w-4" />
          </Button>
        </div>

        <Separator />
      </header>

      {/* 文章内容 */}
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <div dangerouslySetInnerHTML={{ __html: formatMarkdownContent(post.content) }} />
      </div>

      {/* 文章标签 */}
      <div className="space-y-4">
        <Separator />
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">标签</h3>
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="hover:bg-muted transition-colors">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// 简单的 Markdown 转 HTML 函数
function formatMarkdownContent(content: string): string {
  return content
    .replace(/^# (.*$)/gim, "<h1>$1</h1>")
    .replace(/^## (.*$)/gim, "<h2>$1</h2>")
    .replace(/^### (.*$)/gim, "<h3>$1</h3>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/`(.*?)`/g, "<code>$1</code>")
    .replace(/```([\s\S]*?)```/g, "<pre><code>$1</code></pre>")
    .replace(/\n\n/g, "</p><p>")
    .replace(/^(.*)$/gim, "<p>$1</p>")
    .replace(/<p><h/g, "<h")
    .replace(/<\/h([1-6])><\/p>/g, "</h$1>")
    .replace(/<p><pre>/g, "<pre>")
    .replace(/<\/pre><\/p>/g, "</pre>")
}
