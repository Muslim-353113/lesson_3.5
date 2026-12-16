const BASE_URL = 'https://dummyjson.com'

export const getPosts = async () => {
    const res = await fetch(`${BASE_URL}/posts?limit=12`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.posts
}

export const searchPosts = async (query) => {
    const res = await fetch(
        `${BASE_URL}/posts/search?q=${encodeURIComponent(query)}&limit=8`
    )
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data.posts
}

export const getPostById = async (id) => {
    const res = await fetch(`${BASE_URL}/posts/${id}`)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = await res.json()
    return data
}