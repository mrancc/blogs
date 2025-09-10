import { notFound } from "next/navigation"
import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { CategoryPosts } from "@/components/category-posts"
import { getCategoryBySlug } from "@/lib/blog-data"

interface CategoryPageProps {
  params: {
    slug: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = getCategoryBySlug(params.slug)

  if (!category) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-balance mb-4">{category.name}</h1>
            <p className="text-lg text-muted-foreground mb-2">{category.description}</p>
            <p className="text-sm text-muted-foreground">共 {category.postCount} 篇文章</p>
          </div>
          <CategoryPosts categorySlug={params.slug} />
        </div>
      </main>
      <BlogFooter />
    </div>
  )
}

export async function generateStaticParams() {
  return [{ slug: "frontend" }, { slug: "javascript" }, { slug: "tools" }]
}
