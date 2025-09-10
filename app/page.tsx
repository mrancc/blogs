import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { HeroSection } from "@/components/hero-section"
import { FeaturedPosts } from "@/components/featured-posts"
import { RecentPosts } from "@/components/recent-posts"
import { BlogStats } from "@/components/blog-stats"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <HeroSection />
        <FeaturedPosts />
        <RecentPosts />
        <BlogStats />
      </main>
      <BlogFooter />
    </div>
  )
}
