import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Github, Twitter, Linkedin, MessageCircle, Send } from "lucide-react"

export function AboutContact() {
  const contactMethods = [
    {
      icon: Mail,
      label: "邮箱",
      value: "zhang.san@example.com",
      href: "mailto:zhang.san@example.com",
      color: "text-red-600",
      bgColor: "bg-red-100 dark:bg-red-900/20",
    },
    {
      icon: Github,
      label: "GitHub",
      value: "@zhangsan",
      href: "https://github.com/zhangsan",
      color: "text-gray-600",
      bgColor: "bg-gray-100 dark:bg-gray-900/20",
    },
    {
      icon: Twitter,
      label: "Twitter",
      value: "@zhangsan_dev",
      href: "https://twitter.com/zhangsan_dev",
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "张三",
      href: "https://linkedin.com/in/zhangsan",
      color: "text-blue-700",
      bgColor: "bg-blue-100 dark:bg-blue-900/20",
    },
  ]

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">联系我</h2>
            <p className="text-lg text-muted-foreground">有任何问题或想法？欢迎随时与我联系，我很乐意与你交流</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* 联系方式 */}
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold mb-6">联系方式</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {contactMethods.map((method, index) => (
                    <a key={index} href={method.href} target="_blank" rel="noopener noreferrer" className="group">
                      <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer">
                        <CardContent className="p-4">
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${method.bgColor}`}>
                              <method.icon className={`h-5 w-5 ${method.color}`} />
                            </div>
                            <div>
                              <p className="font-medium group-hover:text-primary transition-colors">{method.label}</p>
                              <p className="text-sm text-muted-foreground">{method.value}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-semibold mb-4">合作机会</h3>
                <div className="space-y-3 text-muted-foreground">
                  <div className="flex items-start gap-2">
                    <MessageCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>技术咨询和项目合作</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MessageCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>技术分享和演讲邀请</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MessageCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>开源项目协作</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MessageCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                    <span>技术交流和学习</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 联系表单 */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Send className="h-5 w-5" />
                    发送消息
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium mb-1 block">
                        姓名
                      </label>
                      <Input id="name" placeholder="请输入您的姓名" />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-medium mb-1 block">
                        邮箱
                      </label>
                      <Input id="email" type="email" placeholder="请输入您的邮箱" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="subject" className="text-sm font-medium mb-1 block">
                      主题
                    </label>
                    <Input id="subject" placeholder="请输入消息主题" />
                  </div>
                  <div>
                    <label htmlFor="message" className="text-sm font-medium mb-1 block">
                      消息内容
                    </label>
                    <Textarea id="message" placeholder="请输入您想说的话..." rows={6} />
                  </div>
                  <Button className="w-full">
                    <Send className="mr-2 h-4 w-4" />
                    发送消息
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">我通常会在24小时内回复您的消息</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
