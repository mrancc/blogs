import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { CategoriesGrid } from "@/components/categories-grid"

export default function CategoriesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">文章分类</h1>
            <p className="text-lg text-muted-foreground">按主题浏览文章，找到你感兴趣的技术领域</p>
          </div>
          <CategoriesGrid />
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}
