import { notFound } from "next/navigation"
import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { ArticleContent } from "@/components/article-content"
import { ArticleSidebar } from "@/components/article-sidebar"
import { RelatedPosts } from "@/components/related-posts"
import { getPostBySlug } from "@/lib/blog-data"

interface ArticlePageProps {
  params: {
    slug: string
  }
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const post = getPostBySlug(params.slug)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <article className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-3">
                <ArticleContent post={post} />
              </div>
              <div className="lg:col-span-1">
                <ArticleSidebar post={post} />
              </div>
            </div>
          </div>
        </article>
        <RelatedPosts postId={post.id} />
      </main>
      <BlogFooter />
    </div>
  )
}

export async function generateStaticParams() {
  // 在实际应用中，这里会从数据源获取所有文章的 slug
  return [
    { slug: "vue3-composition-api-deep-dive" },
    { slug: "javascript-async-programming-guide" },
    { slug: "nuxtjs3-fullstack-development" },
    { slug: "modern-frontend-engineering" },
  ]
}
