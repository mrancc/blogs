import { BlogHeader } from "@/components/blog-header"
import { BlogFooter } from "@/components/blog-footer"
import { AboutHero } from "@/components/about-hero"
import { AboutSkills } from "@/components/about-skills"
import { AboutExperience } from "@/components/about-experience"
import { AboutContact } from "@/components/about-contact"

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <BlogHeader />
      <main className="flex-1">
        <AboutHero />
        <AboutSkills />
        <AboutExperience />
        <AboutContact />
      </main>
      <BlogFooter />
    </div>
  )
}
