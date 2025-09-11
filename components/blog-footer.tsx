import Link from "next/link"
import { Github, Twitter, Mail, Rss } from "lucide-react"

export function BlogFooter() {
  return (
    <footer className="border-t bg-muted/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Blog Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="h-8 w-8 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold">
                C
              </div>
              <span className="font-bold text-xl">我的博客</span>
            </div>
            <p className="text-sm text-muted-foreground">分享前端开发技术、学习心得和生活感悟</p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">快速导航</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/articles" className="text-muted-foreground hover:text-foreground transition-colors">
                  最新文章
                </Link>
              </li>
              <li>
                <Link href="/categories" className="text-muted-foreground hover:text-foreground transition-colors">
                  文章分类
                </Link>
              </li>
              <li>
                <Link href="/tags" className="text-muted-foreground hover:text-foreground transition-colors">
                  标签云
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors">
                  关于我
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div className="space-y-4">
            <h3 className="font-semibold">热门分类</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/categories/frontend"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  前端开发
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/javascript"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  JavaScript
                </Link>
              </li>
              <li>
                <Link href="/categories/vue" className="text-muted-foreground hover:text-foreground transition-colors">
                  Vue.js
                </Link>
              </li>
              <li>
                <Link
                  href="/categories/tools"
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  开发工具
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="space-y-4">
            <h3 className="font-semibold">联系方式</h3>
            <div className="flex space-x-4">
              <Link
                href="https://github.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link
                href="https://twitter.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link
                href="mailto:contact@example.com"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                <Mail className="h-5 w-5" />
              </Link>
              <Link href="/rss.xml" className="text-muted-foreground hover:text-foreground transition-colors">
                <Rss className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>&copy; 2025 - 我的博客. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  )
}
