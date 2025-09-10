// 博客数据管理 - 模拟数据库功能
export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  author: string
  publishedAt: string
  updatedAt: string
  category: string
  tags: string[]
  featured: boolean
  readingTime: number
  views: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  postCount: number
}

export interface Tag {
  id: string
  name: string
  slug: string
  postCount: number
}

// 模拟文章数据
export const mockPosts: BlogPost[] = [
  {
    id: "1",
    title: "Vue 3 Composition API 深度解析",
    slug: "vue3-composition-api-deep-dive",
    excerpt: "深入了解 Vue 3 Composition API 的设计理念、使用方法和最佳实践，帮助你更好地构建现代化的 Vue 应用。",
    content: `# Vue 3 Composition API 深度解析

Vue 3 引入的 Composition API 是一个重大的变革，它为我们提供了更灵活、更强大的组件逻辑组织方式。

## 什么是 Composition API

Composition API 是一套基于函数的 API，允许我们更灵活地组织组件逻辑。与 Options API 不同，Composition API 让我们可以将相关的逻辑代码组织在一起。

## 核心概念

### 1. setup() 函数

\`\`\`javascript
import { ref, reactive } from 'vue'

export default {
  setup() {
    const count = ref(0)
    const state = reactive({ name: 'Vue 3' })
    
    return {
      count,
      state
    }
  }
}
\`\`\`

### 2. 响应式引用

\`\`\`javascript
import { ref, computed } from 'vue'

export default {
  setup() {
    const count = ref(0)
    const doubleCount = computed(() => count.value * 2)
    
    const increment = () => {
      count.value++
    }
    
    return {
      count,
      doubleCount,
      increment
    }
  }
}
\`\`\`

## 最佳实践

1. 使用 \`<script setup>\` 语法糖
2. 合理组织可复用逻辑
3. 善用 TypeScript 类型推导

Composition API 为 Vue 3 带来了更好的 TypeScript 支持和更灵活的代码组织方式，是现代 Vue 开发的重要工具。`,
    author: "张三",
    publishedAt: "2024-01-15",
    updatedAt: "2024-01-15",
    category: "frontend",
    tags: ["Vue.js", "JavaScript", "Frontend"],
    featured: true,
    readingTime: 8,
    views: 1250,
  },
  {
    id: "2",
    title: "JavaScript 异步编程完全指南",
    slug: "javascript-async-programming-guide",
    excerpt: "从回调函数到 Promise，再到 async/await，全面掌握 JavaScript 异步编程的各种模式和最佳实践。",
    content: `# JavaScript 异步编程完全指南

异步编程是 JavaScript 的核心特性之一，理解和掌握异步编程对于成为一名优秀的 JavaScript 开发者至关重要。

## 异步编程的发展历程

### 1. 回调函数时代

最初的异步编程主要依赖回调函数：

\`\`\`javascript
function fetchData(callback) {
  setTimeout(() => {
    callback(null, 'data')
  }, 1000)
}

fetchData((err, data) => {
  if (err) {
    console.error(err)
  } else {
    console.log(data)
  }
})
\`\`\`

### 2. Promise 的出现

Promise 解决了回调地狱的问题：

\`\`\`javascript
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('data')
    }, 1000)
  })
}

fetchData()
  .then(data => console.log(data))
  .catch(err => console.error(err))
\`\`\`

### 3. async/await 语法糖

async/await 让异步代码看起来像同步代码：

\`\`\`javascript
async function getData() {
  try {
    const data = await fetchData()
    console.log(data)
  } catch (err) {
    console.error(err)
  }
}
\`\`\`

## 最佳实践

1. 优先使用 async/await
2. 合理处理错误
3. 避免不必要的 Promise 包装
4. 理解事件循环机制

掌握这些异步编程模式，将让你的 JavaScript 代码更加优雅和高效。`,
    author: "李四",
    publishedAt: "2024-01-10",
    updatedAt: "2024-01-10",
    category: "javascript",
    tags: ["JavaScript", "Async", "Promise"],
    featured: true,
    readingTime: 12,
    views: 980,
  },
  {
    id: "3",
    title: "Nuxt.js 3 全栈开发实战",
    slug: "nuxtjs3-fullstack-development",
    excerpt: "使用 Nuxt.js 3 构建现代化的全栈应用，包括 SSR、API 路由、状态管理等核心功能的实现。",
    content: `# Nuxt.js 3 全栈开发实战

Nuxt.js 3 是基于 Vue 3 的全栈框架，提供了开箱即用的 SSR、文件路由、API 路由等功能。

## 项目初始化

\`\`\`bash
npx nuxi@latest init my-nuxt-app
cd my-nuxt-app
npm install
\`\`\`

## 核心特性

### 1. 文件路由系统

Nuxt.js 3 提供了基于文件的路由系统：

\`\`\`
pages/
  index.vue          # /
  about.vue          # /about
  posts/
    index.vue        # /posts
    [slug].vue       # /posts/:slug
\`\`\`

### 2. API 路由

在 \`server/api\` 目录下创建 API 端点：

\`\`\`javascript
// server/api/posts.get.js
export default defineEventHandler(async (event) => {
  return {
    posts: [
      { id: 1, title: 'Hello Nuxt 3' },
      { id: 2, title: 'Full-stack with Nuxt' }
    ]
  }
})
\`\`\`

### 3. 状态管理

使用 Pinia 进行状态管理：

\`\`\`javascript
// stores/posts.js
export const usePostsStore = defineStore('posts', () => {
  const posts = ref([])
  
  const fetchPosts = async () => {
    const { data } = await $fetch('/api/posts')
    posts.value = data.posts
  }
  
  return {
    posts,
    fetchPosts
  }
})
\`\`\`

## 部署

Nuxt.js 3 支持多种部署方式，包括静态生成、服务端渲染等。

通过这些核心功能，你可以快速构建出功能完整的全栈应用。`,
    author: "王五",
    publishedAt: "2024-01-05",
    updatedAt: "2024-01-05",
    category: "frontend",
    tags: ["Nuxt.js", "Vue.js", "SSR", "Full-stack"],
    featured: false,
    readingTime: 15,
    views: 756,
  },
  {
    id: "4",
    title: "现代前端工程化实践",
    slug: "modern-frontend-engineering",
    excerpt: "探讨现代前端工程化的最佳实践，包括构建工具、代码规范、自动化测试和持续集成等方面。",
    content: `# 现代前端工程化实践

前端工程化是现代 Web 开发的重要组成部分，它帮助我们提高开发效率、保证代码质量、优化用户体验。

## 构建工具选择

### Vite vs Webpack

Vite 在开发环境下提供了更快的启动速度：

\`\`\`javascript
// vite.config.js
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router']
        }
      }
    }
  }
})
\`\`\`

## 代码规范

### ESLint + Prettier

\`\`\`json
{
  "extends": [
    "@nuxtjs/eslint-config-typescript",
    "prettier"
  ],
  "rules": {
    "vue/multi-word-component-names": "off"
  }
}
\`\`\`

### Git Hooks

使用 husky 和 lint-staged：

\`\`\`json
{
  "husky": {
    "hooks": {
      "pre-commit": "lint-staged"
    }
  },
  "lint-staged": {
    "*.{js,vue,ts}": [
      "eslint --fix",
      "prettier --write"
    ]
  }
}
\`\`\`

## 自动化测试

### 单元测试

使用 Vitest 进行单元测试：

\`\`\`javascript
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import MyComponent from './MyComponent.vue'

describe('MyComponent', () => {
  it('renders properly', () => {
    const wrapper = mount(MyComponent, {
      props: { msg: 'Hello Vitest' }
    })
    expect(wrapper.text()).toContain('Hello Vitest')
  })
})
\`\`\`

## 持续集成

使用 GitHub Actions：

\`\`\`yaml
name: CI
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run test
      - run: npm run build
\`\`\`

通过这些工程化实践，我们可以构建更加稳定、高效的前端项目。`,
    author: "赵六",
    publishedAt: "2024-01-01",
    updatedAt: "2024-01-01",
    category: "tools",
    tags: ["Engineering", "Vite", "Testing", "CI/CD"],
    featured: false,
    readingTime: 10,
    views: 642,
  },
]

// 模拟分类数据
export const mockCategories: Category[] = [
  {
    id: "1",
    name: "前端开发",
    slug: "frontend",
    description: "前端技术相关文章，包括 Vue、React、JavaScript 等",
    postCount: 2,
  },
  {
    id: "2",
    name: "JavaScript",
    slug: "javascript",
    description: "JavaScript 语言特性、最佳实践和进阶技巧",
    postCount: 1,
  },
  {
    id: "3",
    name: "开发工具",
    slug: "tools",
    description: "开发工具、构建工具和工程化相关内容",
    postCount: 1,
  },
]

// 模拟标签数据
export const mockTags: Tag[] = [
  { id: "1", name: "Vue.js", slug: "vuejs", postCount: 2 },
  { id: "2", name: "JavaScript", slug: "javascript", postCount: 2 },
  { id: "3", name: "Frontend", slug: "frontend", postCount: 2 },
  { id: "4", name: "Nuxt.js", slug: "nuxtjs", postCount: 1 },
  { id: "5", name: "SSR", slug: "ssr", postCount: 1 },
  { id: "6", name: "Full-stack", slug: "fullstack", postCount: 1 },
  { id: "7", name: "Async", slug: "async", postCount: 1 },
  { id: "8", name: "Promise", slug: "promise", postCount: 1 },
  { id: "9", name: "Engineering", slug: "engineering", postCount: 1 },
  { id: "10", name: "Vite", slug: "vite", postCount: 1 },
  { id: "11", name: "Testing", slug: "testing", postCount: 1 },
  { id: "12", name: "CI/CD", slug: "cicd", postCount: 1 },
]

// 数据获取函数
export function getAllPosts(): BlogPost[] {
  return mockPosts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
}

export function getFeaturedPosts(): BlogPost[] {
  return mockPosts.filter((post) => post.featured)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return mockPosts.find((post) => post.slug === slug)
}

export function getPostsByCategory(categorySlug: string): BlogPost[] {
  return mockPosts.filter((post) => post.category === categorySlug)
}

export function getPostsByTag(tagSlug: string): BlogPost[] {
  return mockPosts.filter((post) =>
    post.tags.some((tag) => tag.toLowerCase().replace(".", "").replace(" ", "") === tagSlug),
  )
}

export function searchPosts(query: string): BlogPost[] {
  const lowercaseQuery = query.toLowerCase()
  return mockPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(lowercaseQuery) ||
      post.excerpt.toLowerCase().includes(lowercaseQuery) ||
      post.content.toLowerCase().includes(lowercaseQuery) ||
      post.tags.some((tag) => tag.toLowerCase().includes(lowercaseQuery)),
  )
}

export function getAllCategories(): Category[] {
  return mockCategories
}

export function getAllTags(): Tag[] {
  return mockTags.sort((a, b) => b.postCount - a.postCount)
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return mockCategories.find((category) => category.slug === slug)
}

export function getTagBySlug(slug: string): Tag | undefined {
  return mockTags.find((tag) => tag.slug === slug)
}

export interface BlogPostInput {
  title: string
  content: string
  excerpt?: string
  category: string
  tags: string[]
  featured?: boolean
}

export interface SearchFilters {
  category?: string
  tags?: string[]
  author?: string
  dateRange?: {
    start: string
    end: string
  }
  featured?: boolean
}

export interface SortOptions {
  field: "publishedAt" | "title" | "views" | "readingTime"
  order: "asc" | "desc"
}

class BlogDataCache {
  private cache = new Map<string, { data: any; timestamp: number }>()
  private readonly TTL = 5 * 60 * 1000 // 5分钟缓存

  set(key: string, data: any): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    })
  }

  get(key: string): any | null {
    const cached = this.cache.get(key)
    if (!cached) return null

    if (Date.now() - cached.timestamp > this.TTL) {
      this.cache.delete(key)
      return null
    }

    return cached.data
  }

  clear(): void {
    this.cache.clear()
  }

  invalidate(pattern: string): void {
    for (const key of this.cache.keys()) {
      if (key.includes(pattern)) {
        this.cache.delete(key)
      }
    }
  }
}

const cache = new BlogDataCache()

export function validateBlogPost(post: BlogPostInput): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!post.title || post.title.trim().length < 3) {
    errors.push("标题至少需要3个字符")
  }

  if (!post.content || post.content.trim().length < 10) {
    errors.push("内容至少需要10个字符")
  }

  if (!post.category || post.category.trim().length === 0) {
    errors.push("必须选择一个分类")
  }

  if (!post.tags || post.tags.length === 0) {
    errors.push("至少需要一个标签")
  }

  return {
    valid: errors.length === 0,
    errors,
  }
}

export function getPostsWithFilters(
  filters: SearchFilters = {},
  sort: SortOptions = { field: "publishedAt", order: "desc" },
  page = 1,
  pageSize = 10,
): {
  posts: BlogPost[]
  total: number
  totalPages: number
  currentPage: number
} {
  const cacheKey = `posts_${JSON.stringify(filters)}_${JSON.stringify(sort)}_${page}_${pageSize}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  let filteredPosts = [...mockPosts]

  // 应用过滤器
  if (filters.category) {
    filteredPosts = filteredPosts.filter((post) => post.category === filters.category)
  }

  if (filters.tags && filters.tags.length > 0) {
    filteredPosts = filteredPosts.filter((post) => filters.tags!.some((tag) => post.tags.includes(tag)))
  }

  if (filters.author) {
    filteredPosts = filteredPosts.filter((post) => post.author.toLowerCase().includes(filters.author!.toLowerCase()))
  }

  if (filters.featured !== undefined) {
    filteredPosts = filteredPosts.filter((post) => post.featured === filters.featured)
  }

  if (filters.dateRange) {
    const startDate = new Date(filters.dateRange.start)
    const endDate = new Date(filters.dateRange.end)
    filteredPosts = filteredPosts.filter((post) => {
      const postDate = new Date(post.publishedAt)
      return postDate >= startDate && postDate <= endDate
    })
  }

  // 应用排序
  filteredPosts.sort((a, b) => {
    let aValue: any = a[sort.field]
    let bValue: any = b[sort.field]

    if (sort.field === "publishedAt") {
      aValue = new Date(aValue).getTime()
      bValue = new Date(bValue).getTime()
    }

    if (typeof aValue === "string") {
      aValue = aValue.toLowerCase()
      bValue = bValue.toLowerCase()
    }

    if (sort.order === "asc") {
      return aValue > bValue ? 1 : -1
    } else {
      return aValue < bValue ? 1 : -1
    }
  })

  // 应用分页
  const total = filteredPosts.length
  const totalPages = Math.ceil(total / pageSize)
  const startIndex = (page - 1) * pageSize
  const paginatedPosts = filteredPosts.slice(startIndex, startIndex + pageSize)

  const result = {
    posts: paginatedPosts,
    total,
    totalPages,
    currentPage: page,
  }

  cache.set(cacheKey, result)
  return result
}

export function searchPostsAdvanced(
  query: string,
  options: {
    fields?: ("title" | "content" | "excerpt" | "tags")[]
    fuzzy?: boolean
    minScore?: number
  } = {},
): BlogPost[] {
  const { fields = ["title", "content", "excerpt", "tags"], fuzzy = false, minScore = 0.3 } = options

  if (!query.trim()) return []

  const cacheKey = `search_${query}_${JSON.stringify(options)}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const lowercaseQuery = query.toLowerCase()
  const queryWords = lowercaseQuery.split(/\s+/).filter((word) => word.length > 0)

  const results = mockPosts.map((post) => {
    let score = 0
    let matches = 0

    // 搜索标题
    if (fields.includes("title")) {
      const titleScore = calculateFieldScore(post.title, queryWords, fuzzy)
      score += titleScore * 3 // 标题权重更高
      if (titleScore > 0) matches++
    }

    // 搜索摘要
    if (fields.includes("excerpt")) {
      const excerptScore = calculateFieldScore(post.excerpt, queryWords, fuzzy)
      score += excerptScore * 2
      if (excerptScore > 0) matches++
    }

    // 搜索内容
    if (fields.includes("content")) {
      const contentScore = calculateFieldScore(post.content, queryWords, fuzzy)
      score += contentScore
      if (contentScore > 0) matches++
    }

    // 搜索标签
    if (fields.includes("tags")) {
      const tagsText = post.tags.join(" ")
      const tagsScore = calculateFieldScore(tagsText, queryWords, fuzzy)
      score += tagsScore * 2
      if (tagsScore > 0) matches++
    }

    return { post, score: score / fields.length, matches }
  })

  const filteredResults = results
    .filter((result) => result.score >= minScore)
    .sort((a, b) => b.score - a.score || b.matches - a.matches)
    .map((result) => result.post)

  cache.set(cacheKey, filteredResults)
  return filteredResults
}

function calculateFieldScore(text: string, queryWords: string[], fuzzy: boolean): number {
  const lowerText = text.toLowerCase()
  let score = 0

  for (const word of queryWords) {
    if (fuzzy) {
      // 模糊匹配
      if (lowerText.includes(word)) {
        score += 1
      } else {
        // 简单的编辑距离匹配
        const words = lowerText.split(/\s+/)
        for (const textWord of words) {
          if (levenshteinDistance(word, textWord) <= Math.max(1, Math.floor(word.length * 0.2))) {
            score += 0.5
            break
          }
        }
      }
    } else {
      // 精确匹配
      if (lowerText.includes(word)) {
        score += 1
      }
    }
  }

  return score / queryWords.length
}

function levenshteinDistance(str1: string, str2: string): number {
  const matrix = Array(str2.length + 1)
    .fill(null)
    .map(() => Array(str1.length + 1).fill(null))

  for (let i = 0; i <= str1.length; i++) matrix[0][i] = i
  for (let j = 0; j <= str2.length; j++) matrix[j][0] = j

  for (let j = 1; j <= str2.length; j++) {
    for (let i = 1; i <= str1.length; i++) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1
      matrix[j][i] = Math.min(matrix[j][i - 1] + 1, matrix[j - 1][i] + 1, matrix[j - 1][i - 1] + indicator)
    }
  }

  return matrix[str2.length][str1.length]
}

export function getBlogStatistics(): {
  totalPosts: number
  totalViews: number
  averageReadingTime: number
  mostPopularCategory: string
  mostUsedTags: Tag[]
  recentActivity: {
    postsThisMonth: number
    viewsThisMonth: number
  }
} {
  const cacheKey = "blog_statistics"
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const totalPosts = mockPosts.length
  const totalViews = mockPosts.reduce((sum, post) => sum + post.views, 0)
  const averageReadingTime = Math.round(mockPosts.reduce((sum, post) => sum + post.readingTime, 0) / totalPosts)

  // 最受欢迎的分类
  const categoryStats = mockCategories.map((category) => ({
    ...category,
    totalViews: mockPosts.filter((post) => post.category === category.slug).reduce((sum, post) => sum + post.views, 0),
  }))
  const mostPopularCategory = categoryStats.sort((a, b) => b.totalViews - a.totalViews)[0]?.name || ""

  // 最常用的标签
  const mostUsedTags = mockTags.slice(0, 5)

  // 本月活动
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()
  const postsThisMonth = mockPosts.filter((post) => {
    const postDate = new Date(post.publishedAt)
    return postDate.getMonth() === currentMonth && postDate.getFullYear() === currentYear
  }).length

  const viewsThisMonth = mockPosts
    .filter((post) => {
      const postDate = new Date(post.publishedAt)
      return postDate.getMonth() === currentMonth && postDate.getFullYear() === currentYear
    })
    .reduce((sum, post) => sum + post.views, 0)

  const result = {
    totalPosts,
    totalViews,
    averageReadingTime,
    mostPopularCategory,
    mostUsedTags,
    recentActivity: {
      postsThisMonth,
      viewsThisMonth,
    },
  }

  cache.set(cacheKey, result)
  return result
}

export function getRelatedPosts(postId: string, limit = 3): BlogPost[] {
  const cacheKey = `related_${postId}_${limit}`
  const cached = cache.get(cacheKey)
  if (cached) return cached

  const currentPost = mockPosts.find((post) => post.id === postId)
  if (!currentPost) return []

  const otherPosts = mockPosts.filter((post) => post.id !== postId)

  // 计算相关性分数
  const scoredPosts = otherPosts.map((post) => {
    let score = 0

    // 相同分类加分
    if (post.category === currentPost.category) {
      score += 3
    }

    // 相同标签加分
    const commonTags = post.tags.filter((tag) => currentPost.tags.includes(tag))
    score += commonTags.length * 2

    // 相同作者加分
    if (post.author === currentPost.author) {
      score += 1
    }

    return { post, score }
  })

  const result = scoredPosts
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => item.post)

  cache.set(cacheKey, result)
  return result
}

export function exportBlogData(): {
  posts: BlogPost[]
  categories: Category[]
  tags: Tag[]
  statistics: ReturnType<typeof getBlogStatistics>
  exportDate: string
} {
  return {
    posts: mockPosts,
    categories: mockCategories,
    tags: mockTags,
    statistics: getBlogStatistics(),
    exportDate: new Date().toISOString(),
  }
}

export function clearCache(): void {
  cache.clear()
}

export function invalidateCache(pattern: string): void {
  cache.invalidate(pattern)
}
