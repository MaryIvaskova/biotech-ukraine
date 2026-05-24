import { useEffect, useState } from "react"

import { getNews } from "../api/news/getNews"

export function useNews() {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadNews() {
      try {
        const data = await getNews()

        setNews(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    loadNews()
  }, [])

  return {
    news,
    loading,
  }
}