import type { BlogPost } from "./blog-data"

export function formatDate(dateString: string, locale = "zh-CN"): string {
  const date = new Date(dateString)
  return date.toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)

  if (diffInSeconds < 60) {
    return "刚刚"
  } else if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60)
    return `${minutes}分钟前`
  } else if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600)
    return `${hours}小时前`
  } else if (diffInSeconds < 2592000) {
    const days = Math.floor(diffInSeconds / 86400)
    return `${days}天前`
  } else {
    return formatDate(dateString)
  }
}

export function calculateReadingTime(content: string): number {
  const wordsPerMinute = 200 // 中文阅读速度
  const words = content.length
  return Math.ceil(words / wordsPerMinute)
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^\w\s-]/g, "") // 移除特殊字符
    .replace(/\s+/g, "-") // 空格替换为连字符
    .replace(/-+/g, "-") // 多个连字符合并为一个
    .trim()
}

export function extractExcerpt(content: string, maxLength = 150): string {
  // 移除 Markdown 语法
  const plainText = content
    .replace(/#{1,6}\s+/g, "") // 移除标题
    .replace(/\*\*(.*?)\*\*/g, "$1") // 移除粗体
    .replace(/\*(.*?)\*/g, "$1") // 移除斜体
    .replace(/`(.*?)`/g, "$1") // 移除行内代码
    .replace(/```[\s\S]*?```/g, "") // 移除代码块
    .replace(/\[([^\]]+)\]$$[^)]+$$/g, "$1") // 移除链接，保留文本
    .replace(/\n+/g, " ") // 换行替换为空格
    .trim()

  if (plainText.length <= maxLength) {
    return plainText
  }

  return plainText.substring(0, maxLength).replace(/\s+\S*$/, "") + "..."
}

export function highlightSearchTerms(text: string, searchTerms: string[]): string {
  if (!searchTerms.length) return text

  let highlightedText = text
  searchTerms.forEach((term) => {
    const regex = new RegExp(`(${term})`, "gi")
    highlightedText = highlightedText.replace(regex, "<mark>$1</mark>")
  })

  return highlightedText
}

export function getPostUrl(post: BlogPost): string {
  return `/articles/${post.slug}`
}

export function getCategoryUrl(categorySlug: string): string {
  return `/categories/${categorySlug}`
}

export function getTagUrl(tagSlug: string): string {
  return `/tags/${tagSlug}`
}

export function sharePost(post: BlogPost, platform: "twitter" | "facebook" | "linkedin" | "copy"): void {
  const url = `${window.location.origin}${getPostUrl(post)}`
  const title = post.title
  const text = post.excerpt

  switch (platform) {
    case "twitter":
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
        "_blank",
      )
      break
    case "facebook":
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank")
      break
    case "linkedin":
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank")
      break
    case "copy":
      navigator.clipboard.writeText(url).then(() => {
        // 可以添加提示消息
        console.log("链接已复制到剪贴板")
      })
      break
  }
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function debounce<T extends (...args: any[]) => any>(func: T, wait: number): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout | null = null

  return (...args: Parameters<T>) => {
    if (timeout) {
      clearTimeout(timeout)
    }

    timeout = setTimeout(() => {
      func(...args)
    }, wait)
  }
}

export function throttle<T extends (...args: any[]) => any>(func: T, limit: number): (...args: Parameters<T>) => void {
  let inThrottle = false

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => {
        inThrottle = false
      }, limit)
    }
  }
}
