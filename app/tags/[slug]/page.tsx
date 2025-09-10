import { notFound } from "next/navigation"
import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { TagPosts } from "@/components/tag-posts"
import { getTagBySlug } from "@/lib/blog-data"

interface TagPageProps {
  params: {
    slug: string
  }
}

export default function TagPage({ params }: TagPageProps) {
  const tag = getTagBySlug(params.slug)

  if (!tag) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">#{tag.name}</h1>
            <p className="text-lg text-muted-foreground mb-2">包含 "{tag.name}" 标签的所有文章</p>
            <p className="text-sm text-muted-foreground">共 {tag.postCount} 篇文章</p>
          </div>
          <TagPosts tagSlug={params.slug} />
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}

export async function generateStaticParams() {
  return [
    { slug: "vuejs" },
    { slug: "javascript" },
    { slug: "frontend" },
    { slug: "nuxtjs" },
    { slug: "ssr" },
    { slug: "fullstack" },
    { slug: "async" },
    { slug: "promise" },
    { slug: "engineering" },
    { slug: "vite" },
    { slug: "testing" },
    { slug: "cicd" },
  ]
}
