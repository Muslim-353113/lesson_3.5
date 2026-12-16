import { useState } from 'react'
import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { searchPosts } from '../../api/postsApi'
import styles from './SearchPosts.module.css'
const MIN_QUERY_LENGTH = 3
export const SearchPosts = () => {
    const [query, setQuery] = useState('')
    const trimmed = query.trim()
    const isEnabled = trimmed.length >= MIN_QUERY_LENGTH
    const {
        data: results,
        isLoading,
        isFetching,
        isError,
        error,
    } = useQuery({
        queryKey: ['posts', 'search', trimmed],
        queryFn: () => searchPosts(trimmed),
        enabled: isEnabled,
        staleTime: 30 * 1000,
        gcTime: 5 * 60 * 1000,
        placeholderData: keepPreviousData,
    })
    return (
    <section className={styles.section}>
        <h2>Поиск постов</h2>
        <input
            className={styles.input}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Введите минимум 3 символа…"
            maxLength={60}
        />
        {!isEnabled && (
            <p className={styles.hint}>
            Введите минимум {MIN_QUERY_LENGTH} символа, чтобы начать поиск
            </p>
        )}
        {isEnabled && (
            <>
            {isLoading && (
                <p className={styles.state}>Поиск…</p>
            )}
            {isError && (
                <p className={styles.error}>
                Ошибка: {error?.message || 'Не удалось выполнить поиск'}
                </p>
            )}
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