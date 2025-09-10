"use client"

import { useState, useEffect } from "react"
import { useSearchParams, useRouter } from "next/navigation"
import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Search, Filter, Clock, Eye, ArrowRight, X } from "lucide-react"
import { useSearch } from "@/hooks/use-blog-data"
import { formatDate, getPostUrl, getCategoryUrl, highlightSearchTerms } from "@/lib/blog-utils"

export function SearchInterface() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const initialQuery = searchParams.get("q") || ""

  const [query, setQuery] = useState(initialQuery)
  const [searchOptions, setSearchOptions] = useState({
    fields: ["title", "content", "excerpt", "tags"] as ("title" | "content" | "excerpt" | "tags")[],
    fuzzy: false,
    minScore: 0.3,
  })
  const [showAdvanced, setShowAdvanced] = useState(false)

  const { results, loading, error } = useSearch(query, searchOptions)

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery)
    }
  }, [initialQuery])

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`)
    } else {
      router.push("/search")
    }
  }

  const handleFieldChange = (field: string, checked: boolean) => {
    setSearchOptions((prev) => ({
      ...prev,
      fields: checked ? [...prev.fields, field as any] : prev.fields.filter((f) => f !== field),
    }))
  }

  const clearSearch = () => {
    setQuery("")
    router.push("/search")
  }

  return (
    <div className="space-y-8">
      {/* 搜索输入 */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="输入关键词搜索文章..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-12 pr-12 h-12 text-lg"
          />
          {query && (
            <Button variant="ghost" size="sm" onClick={clearSearch} className="absolute right-2 top-2 h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        {/* 高级搜索选项 */}
        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-2"
          >
            <Filter className="h-4 w-4" />
            高级搜索
          </Button>
          {query && <p className="text-sm text-muted-foreground">找到 {results.length} 篇相关文章</p>}
        </div>

        {showAdvanced && (
          <Card>
            <CardHeader>
              <h3 className="text-lg font-semibold">搜索选项</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">搜索范围</label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { key: "title", label: "标题" },
                    { key: "content", label: "内容" },
                    { key: "excerpt", label: "摘要" },
                    { key: "tags", label: "标签" },
                  ].map((field) => (
                    <div key={field.key} className="flex items-center space-x-2">
                      <Checkbox
                        id={field.key}
                        checked={searchOptions.fields.includes(field.key as any)}
                        onCheckedChange={(checked) => handleFieldChange(field.key, checked as boolean)}
                      />
                      <label htmlFor={field.key} className="text-sm">
                        {field.label}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="fuzzy"
                    checked={searchOptions.fuzzy}
                    onCheckedChange={(checked) => setSearchOptions((prev) => ({ ...prev, fuzzy: checked as boolean }))}
                  />
                  <label htmlFor="fuzzy" className="text-sm">
                    模糊匹配
                  </label>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1 block">匹配度阈值</label>
                  <Select
                    value={searchOptions.minScore.toString()}
                    onValueChange={(value) =>
                      setSearchOptions((prev) => ({ ...prev, minScore: Number.parseFloat(value) }))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0.1">低 (0.1)</SelectItem>
                      <SelectItem value="0.3">中 (0.3)</SelectItem>
                      <SelectItem value="0.5">高 (0.5)</SelectItem>
                      <SelectItem value="0.7">很高 (0.7)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 搜索结果 */}
      {error && (
        <div className="text-center py-8">
          <p className="text-destructive">搜索时出错: {error}</p>
        </div>
      )}

      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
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
      )}

      {!loading && query && results.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">没有找到匹配 "{query}" 的文章</p>
          <p className="text-sm text-muted-foreground">尝试使用不同的关键词或启用模糊匹配</p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((post) => (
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
                  <h3
                    className="text-lg font-semibold text-balance group-hover:text-primary transition-colors line-clamp-2 mb-2"
                    dangerouslySetInnerHTML={{
                      __html: highlightSearchTerms(post.title, query.split(/\s+/)),
                    }}
                  />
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
                <p
                  className="text-muted-foreground text-pretty line-clamp-3 mb-4 leading-relaxed"
                  dangerouslySetInnerHTML={{
                    __html: highlightSearchTerms(post.excerpt, query.split(/\s+/)),
                  }}
                />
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
      )}

      {!loading && !query && (
        <div className="text-center py-12">
          <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-xl font-semibold mb-2">开始搜索</h3>
          <p className="text-muted-foreground">输入关键词来搜索文章</p>
        </div>
      )}
    </div>
  )
}
