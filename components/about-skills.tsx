import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Code, Palette, Server, Wrench } from "lucide-react"

export function AboutSkills() {
  const skillCategories = [
    {
      title: "前端开发",
      icon: Code,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
      skills: [
        { name: "Vue.js", level: 95 },
        { name: "React", level: 85 },
        { name: "TypeScript", level: 90 },
        { name: "JavaScript", level: 95 },
      ],
    },
    {
      title: "UI/UX 设计",
      icon: Palette,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900/20",
      skills: [
        { name: "Tailwind CSS", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "Figma", level: 75 },
        { name: "响应式设计", level: 90 },
      ],
    },
    {
      title: "后端开发",
      icon: Server,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900/20",
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express", level: 75 },
        { name: "MongoDB", level: 70 },
        { name: "PostgreSQL", level: 65 },
      ],
    },
    {
      title: "开发工具",
      icon: Wrench,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900/20",
      skills: [
        { name: "Git", level: 90 },
        { name: "Webpack", level: 80 },
        { name: "Vite", level: 85 },
        { name: "Docker", level: 70 },
      ],
    },
  ]

  const technologies = [
    "Vue 3",
    "Nuxt.js",
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "SCSS",
    "Node.js",
    "Express",
    "MongoDB",
    "PostgreSQL",
    "Git",
    "Docker",
    "AWS",
    "Vercel",
    "Figma",
    "Photoshop",
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">技能专长</h2>
            <p className="text-lg text-muted-foreground">我在以下技术领域有丰富的经验和深入的理解</p>
          </div>

          {/* 技能分类 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {skillCategories.map((category, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <category.icon className={`h-5 w-5 ${category.color}`} />
                    </div>
                    {category.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-muted-foreground">{skill.level}%</span>
                      </div>
                      <Progress value={skill.level} className="h-2" />
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 技术栈 */}
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-6">技术栈</h3>
            <div className="flex flex-wrap gap-2 justify-center">
              {technologies.map((tech, index) => (
                <Badge key={index} variant="outline" className="text-sm py-1 px-3">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
