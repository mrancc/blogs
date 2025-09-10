import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Building } from "lucide-react"

export function AboutExperience() {
  const experiences = [
    {
      company: "科技创新公司",
      position: "高级前端开发工程师",
      period: "2022.03 - 至今",
      location: "北京",
      type: "全职",
      description: "负责公司核心产品的前端架构设计和开发，带领团队完成多个重要项目。",
      achievements: [
        "主导重构了公司主要产品的前端架构，性能提升40%",
        "建立了完整的前端开发规范和CI/CD流程",
        "指导和培养了3名初级开发工程师",
        "参与产品设计，提升用户体验",
      ],
      technologies: ["Vue 3", "TypeScript", "Vite", "Pinia", "Element Plus"],
    },
    {
      company: "互联网科技公司",
      position: "前端开发工程师",
      period: "2020.06 - 2022.02",
      location: "上海",
      type: "全职",
      description: "参与多个B端和C端项目的开发，积累了丰富的项目经验。",
      achievements: [
        "独立完成了公司官网和管理后台的开发",
        "优化了页面加载速度，首屏时间减少60%",
        "参与了移动端H5项目的开发",
        "协助建立了前端代码规范",
      ],
      technologies: ["Vue 2", "React", "JavaScript", "Webpack", "Ant Design"],
    },
    {
      company: "软件开发公司",
      position: "初级前端开发工程师",
      period: "2019.07 - 2020.05",
      location: "深圳",
      type: "全职",
      description: "作为前端开发新人，参与了多个企业级项目的开发工作。",
      achievements: [
        "快速掌握了Vue.js和现代前端开发技术",
        "参与了ERP系统的前端开发",
        "学习了前端工程化和团队协作",
        "获得了年度优秀新员工奖",
      ],
      technologies: ["Vue 2", "jQuery", "Bootstrap", "SCSS", "Git"],
    },
  ]

  const education = [
    {
      school: "北京理工大学",
      degree: "计算机科学与技术 学士",
      period: "2015.09 - 2019.06",
      description: "主修计算机科学与技术，学习了扎实的计算机基础知识和编程技能。",
    },
  ]

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">工作经历</h2>
            <p className="text-lg text-muted-foreground">我的职业发展历程和主要成就</p>
          </div>

          {/* 工作经历 */}
          <div className="space-y-6 mb-16">
            {experiences.map((exp, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl mb-2">{exp.position}</CardTitle>
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building className="h-4 w-4" />
                          <span>{exp.company}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col lg:items-end gap-2">
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <Badge variant="secondary">{exp.type}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{exp.description}</p>

                  <div>
                    <h4 className="font-semibold mb-2">主要成就：</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"></div>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">技术栈：</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <Badge key={i} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* 教育背景 */}
          <div>
            <h3 className="text-2xl font-bold mb-6">教育背景</h3>
            {education.map((edu, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl">{edu.school}</CardTitle>
                      <p className="text-muted-foreground">{edu.degree}</p>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{edu.period}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{edu.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
