import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { ArticleList } from "@/components/article-list"

export default function ArticlesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">所有文章</h1>
            <p className="text-lg text-muted-foreground">
              探索我的技术文章，涵盖前端开发、JavaScript、Vue.js 等多个领域
            </p>
          </div>
          <ArticleList />
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}
