"use client"

import Link from "next/link"
import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Home, Search, ArrowLeft, FileQuestion } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1 flex items-center justify-center py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-8">
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-muted mb-6">
                <FileQuestion className="h-12 w-12 text-muted-foreground" />
              </div>
              <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
              <h2 className="text-3xl font-bold text-balance mb-4">页面未找到</h2>
              <p className="text-lg text-muted-foreground text-pretty mb-8">
                抱歉，您访问的页面不存在。可能是链接错误，或者页面已被移动或删除。
              </p>
            </div>

            <Card className="mb-8">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4">您可以尝试：</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>检查网址是否正确</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>返回首页重新导航</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>使用搜索功能查找内容</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>浏览文章分类</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg">
                <Link href="/">
                  <Home className="mr-2 h-5 w-5" />
                  返回首页
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/search">
                  <Search className="mr-2 h-5 w-5" />
                  搜索文章
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" onClick={() => window.history.back()}>
                <span className="cursor-pointer">
                  <ArrowLeft className="mr-2 h-5 w-5" />
                  返回上页
                </span>
              </Button>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground">
                如果您认为这是一个错误，请{" "}
                <Link href="/about" className="text-primary hover:underline">
                  联系我
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}
