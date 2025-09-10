"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Eye, Search, Filter, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { useBlogPosts, useBlogCategories } from "@/hooks/use-blog-data"
import { formatDate, getPostUrl, getCategoryUrl } from "@/lib/blog-utils"
import type { SearchFilters, SortOptions } from "@/lib/blog-data"

export function ArticleList() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filters, setFilters] = useState<SearchFilters>({})
  const [sort, setSort] = useState<SortOptions>({ field: "publishedAt", order: "desc" })
  const [currentPage, setCurrentPage] = useState(1)
  const pageSize = 6

  const { posts, total, totalPages, loading, error } = useBlogPosts(filters, sort, currentPage, pageSize)
  const { categories } = useBlogCategories()

  // 处理搜索
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        // 这里简化处理，实际应该使用搜索API
        setFilters((prev) => ({ ...prev }))
      } else {
        setFilters((prev) => {
          const { ...rest } = prev
          return rest
        })
      }
      setCurrentPage(1)
    }, 300)

    return () => clearTimeout(timer)
  }, [searchQuery])

  const handleCategoryFilter = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      category: category === "all" ? undefined : category,
    }))
    setCurrentPage(1)
  }

  const handleSortChange = (value: string) => {
    const [field, order] = value.split("-") as [SortOptions["field"], SortOptions["order"]]
    setSort({ field, order })
    setCurrentPage(1)
  }

  const handlePageChange = (page: number) => {
    setCurrentPage(page)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive">加载文章时出错: {error}</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* 搜索和过滤器 */}
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="搜索文章标题、内容或标签..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex gap-4">
          <Select value={filters.category || "all"} onValueChange={handleCategoryFilter}>
            <SelectTrigger className="w-40">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="分类" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">所有分类</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.slug}>
                  {category.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={`${sort.field}-${sort.order}`} onValueChange={handleSortChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="排序" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="publishedAt-desc">最新发布</SelectItem>
              <SelectItem value="publishedAt-asc">最早发布</SelectItem>
              <SelectItem value="views-desc">最多阅读</SelectItem>
              <SelectItem value="readingTime-asc">阅读时间短</SelectItem>
              <SelectItem value="readingTime-desc">阅读时间长</SelectItem>
              <SelectItem value="title-asc">标题 A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 文章列表 */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: pageSize }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader>
                <div className="h-5 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-5/6"></div>
                  <div className="h-4 bg-muted rounded w-4/5"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : posts.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Card key={post.id} className="group hover:shadow-lg transition-all duration-300">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <Link href={getCategoryUrl(post.category)}>
                      <Badge
                        variant="secondary"
                        className="hover:bg-primary hover:text-primary-foreground transition-colors"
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
                    {post.featured && (
                      <Badge variant="default" className="text-xs">
                        精选
                      </Badge>
                    )}
                  </div>
                  <Link href={getPostUrl(post)}>
                    <h3 className="text-lg font-semibold text-balance group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {post.title}
                    </h3>
                  </Link>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{formatDate(post.publishedAt)}</span>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{post.readingTime} 分钟</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Eye className="h-4 w-4" />
                      <span>{post.views}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground text-pretty line-clamp-3 mb-4 leading-relaxed">{post.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {post.tags.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{post.tags.length - 2}
                        </Badge>
                      )}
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

          {/* 分页 */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
                上一页
              </Button>

              <div className="flex items-center gap-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum
                  if (totalPages <= 5) {
                    pageNum = i + 1
                  } else if (currentPage <= 3) {
                    pageNum = i + 1
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i
                  } else {
                    pageNum = currentPage - 2 + i
                  }

                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? "default" : "outline"}
                      size="sm"
                      onClick={() => handlePageChange(pageNum)}
                      className="w-10"
                    >
                      {pageNum}
                    </Button>
                  )
                })}
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
              >
                下一页
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}

          <div className="text-center text-sm text-muted-foreground">
            显示第 {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, total)} 条，共 {total} 条文章
          </div>
        </>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">没有找到匹配的文章</p>
        </div>
      )}
    </div>
  )
}
