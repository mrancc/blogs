import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { SearchInterface } from "@/components/search-interface"

export default function SearchPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">搜索文章</h1>
            <p className="text-lg text-muted-foreground">在所有文章中搜索你感兴趣的内容</p>
          </div>
          <SearchInterface />
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}
