import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { TagCloud } from "@/components/tag-cloud"
import { PopularTags } from "@/components/popular-tags"

export default function TagsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">标签云</h1>
            <p className="text-lg text-muted-foreground">通过标签发现和浏览相关的技术文章</p>
          </div>
          <div className="space-y-12">
            <TagCloud />
            <PopularTags />
          </div>
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}
