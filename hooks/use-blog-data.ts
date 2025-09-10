"use client"

import { useState, useEffect, useCallback } from "react"
import {
  type BlogPost,
  type Category,
  type Tag,
  type SearchFilters,
  type SortOptions,
  getPostBySlug,
  getPostsWithFilters,
  searchPostsAdvanced,
  getAllCategories,
  getAllTags,
  getBlogStatistics,
  getRelatedPosts,
  clearCache,
  invalidateCache,
} from "@/lib/blog-data"

export function useBlogPosts(
  filters: SearchFilters = {},
  sort: SortOptions = { field: "publishedAt", order: "desc" },
  page = 1,
  pageSize = 10,
) {
  const [data, setData] = useState<{
    posts: BlogPost[]
    total: number
    totalPages: number
    currentPage: number
  }>({
    posts: [],
    total: 0,
    totalPages: 0,
    currentPage: 1,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // 模拟异步操作
      await new Promise((resolve) => setTimeout(resolve, 100))

      const result = getPostsWithFilters(filters, sort, page, pageSize)
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : "获取文章失败")
    } finally {
      setLoading(false)
    }
  }, [filters, sort, page, pageSize])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  return {
    ...data,
    loading,
    error,
    refetch: fetchPosts,
  }
}

export function useBlogPost(slug: string) {
  const [post, setPost] = useState<BlogPost | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        setLoading(true)
        setError(null)

        await new Promise((resolve) => setTimeout(resolve, 100))

        const foundPost = getPostBySlug(slug)
        if (!foundPost) {
          throw new Error("文章未找到")
        }

        setPost(foundPost)
      } catch (err) {
        setError(err instanceof Error ? err.message : "获取文章失败")
      } finally {
        setLoading(false)
      }
    }

    if (slug) {
      fetchPost()
    }
  }, [slug])

  return { post, loading, error }
}

export function useSearch(query: string, options = {}) {
  const [results, setResults] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(
    async (searchQuery: string) => {
      if (!searchQuery.trim()) {
        setResults([])
        return
      }

      try {
        setLoading(true)
        setError(null)

        await new Promise((resolve) => setTimeout(resolve, 200))

        const searchResults = searchPostsAdvanced(searchQuery, options)
        setResults(searchResults)
      } catch (err) {
        setError(err instanceof Error ? err.message : "搜索失败")
      } finally {
        setLoading(false)
      }
    },
    [options],
  )

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      search(query)
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [query, search])

  return { results, loading, error, search }
}

export function useBlogCategories() {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 50))
        setCategories(getAllCategories())
      } finally {
        setLoading(false)
      }
    }

    fetchCategories()
  }, [])

  return { categories, loading }
}

export function useBlogTags() {
  const [tags, setTags] = useState<Tag[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTags = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 50))
        setTags(getAllTags())
      } finally {
        setLoading(false)
      }
    }

    fetchTags()
  }, [])

  return { tags, loading }
}

export function useBlogStatistics() {
  const [statistics, setStatistics] = useState<ReturnType<typeof getBlogStatistics> | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStatistics = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setStatistics(getBlogStatistics())
      } finally {
        setLoading(false)
      }
    }

    fetchStatistics()
  }, [])

  return { statistics, loading }
}

export function useRelatedPosts(postId: string, limit = 3) {
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      try {
        await new Promise((resolve) => setTimeout(resolve, 100))
        setRelatedPosts(getRelatedPosts(postId, limit))
      } finally {
        setLoading(false)
      }
    }

    if (postId) {
      fetchRelatedPosts()
    }
  }, [postId, limit])

  return { relatedPosts, loading }
}

export function useCacheManagement() {
  const clearAllCache = useCallback(() => {
    clearCache()
  }, [])

  const invalidateCachePattern = useCallback((pattern: string) => {
    invalidateCache(pattern)
  }, [])

  return {
    clearCache: clearAllCache,
    invalidateCache: invalidateCachePattern,
  }
}
