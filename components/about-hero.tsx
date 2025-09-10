import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Download, MapPin, Calendar, Mail } from "lucide-react"

export function AboutHero() {
  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            {/* 头像和基本信息 */}
            <div className="lg:col-span-1 text-center lg:text-left">
              <div className="relative inline-block mb-6">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-6xl font-bold text-primary mx-auto lg:mx-0">
                  陈先生
                </div>
                <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full"></div>
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-3xl font-bold">陈艺平</h1>
                <p className="text-lg text-muted-foreground">前端开发工程师</p>
                <div className="flex items-center justify-center lg:justify-start gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    <span>广州</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>5年经验</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 个人介绍 */}
            <div className="lg:col-span-2 space-y-6">
              <div>
                <h2 className="text-2xl font-bold mb-4">关于我</h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p>
                    你好！我是陈艺平，一名热爱技术的前端开发工程师。我专注于现代 Web 开发技术， 特别是 Vue.js、React 和
                    Node.js 生态系统。
                  </p>
                  <p>
                    在过去的5年里，我参与了多个大型项目的开发，从企业级管理系统到消费者应用，
                    积累了丰富的实战经验。我相信技术的力量可以改变世界，也热衷于分享知识和经验。
                  </p>
                  <p>这个博客是我记录学习心得、技术探索和项目实践的地方。希望我的分享能够帮助到 更多的开发者朋友。</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Vue.js 专家</Badge>
                <Badge variant="secondary">React 开发者</Badge>
                <Badge variant="secondary">Node.js</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">全栈开发</Badge>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button>
                  <Mail className="mr-2 h-4 w-4" />
                  联系我
                </Button>
                <Button variant="outline">
                  <Download className="mr-2 h-4 w-4" />
                  下载简历
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
