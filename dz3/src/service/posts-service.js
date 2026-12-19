const BASE_URL = 'https://dummyjson.com'
const STORAGE_KEY = 'mock-posts'
const DELETED_KEY = 'mock-deleted-ids'

// ─────────── Локальное хранилище ───────────
const readLocal = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

const saveLocal = (list) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list))
}

const readDeleted = () => {
  try {
    return JSON.parse(localStorage.getItem(DELETED_KEY)) || []
  } catch {
    return []
  }
}

const saveDeleted = (list) => {
  localStorage.setItem(DELETED_KEY, JSON.stringify(list))
}

//GET
export const getPosts = async () => {
  const res = await fetch(`${BASE_URL}/posts?limit=12`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()

  const deleted = readDeleted()
  const serverPosts = data.posts.filter(
    (p) => !deleted.includes(String(p.id))
  )

  return [...readLocal(), ...serverPosts]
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
  const local = readLocal()
  const localPost = local.find((p) => String(p.id) === String(id))
  if (localPost) return localPost

  const res = await fetch(`${BASE_URL}/posts/${id}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}

// ─────────── POST (создание — локально) ───────────
export const createPost = async ({ title, body }) => {
  const newPost = {
    id: Date.now(),
    title,
    body,
    userId: 1,
    views: 0,
    reactions: { likes: 0, dislikes: 0 },
    tags: [],
  }

  const local = readLocal()
  saveLocal([newPost, ...local])
  return newPost
}

//PUT
export const updatePost = async (id, { title, body }) => {
  const local = readLocal()
  const idx = local.findIndex((p) => String(p.id) === String(id))

  if (idx >= 0) {
    const updated = { ...local[idx], title, body }
    local[idx] = updated
    saveLocal(local)
    return updated
  }
  return { id: Number(id), title, body, userId: 1 }
}

//DELETE
export const deletePost = async (id) => {
  const local = readLocal()
  saveLocal(local.filter((p) => String(p.id) !== String(id)))

  const deleted = readDeleted()
  if (!deleted.includes(String(id))) {
    deleted.push(String(id))
    saveDeleted(deleted)
  }

  return { id, isDeleted: true }
}