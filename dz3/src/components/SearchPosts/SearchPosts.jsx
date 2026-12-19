import { useState } from 'react'
import { useSearchPostsQuery } from '../../model/posts'
import styles from './SearchPosts.module.css'

const MIN_QUERY_LENGTH = 3

export const SearchPosts = () => {
  const [query, setQuery] = useState('')
  const trimmed = query.trim()
  const isEnabled = trimmed.length >= MIN_QUERY_LENGTH

  const { data: results, isLoading, isFetching, isError, error } =
    useSearchPostsQuery(trimmed)

  return (
    <section className={styles.section}>
      <h2>🔎 Поиск постов</h2>

      <input
        className={styles.input}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Введите минимум 3 символа…"
        maxLength={60}
      />

      {!isEnabled && (
        <p className={styles.hint}>
          Введите минимум {MIN_QUERY_LENGTH} символа
        </p>
      )}

      {isEnabled && (
        <>
          {isLoading && <p className={styles.state}>Поиск…</p>}
          {isError && <p className={styles.error}>Ошибка{error?.message}</p>}
          {!isLoading && !isError && isFetching && (
            <p className={styles.fetching}>обновление…</p>
          )}
          {!isLoading && !isError && results?.length === 0 && (
            <p className={styles.state}>Ничего не найдено</p>
          )}
          {!isLoading && !isError && results?.length > 0 && (
            <ul className={styles.list}>
              {results.map((post) => (
                <li key={post.id} className={styles.item}>
                  <h3 className={styles.title}>{post.title}</h3>
                  <p className={styles.body}>{post.body.slice(0, 70)}…</p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}