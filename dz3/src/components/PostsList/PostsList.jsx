import { useQuery } from '@tanstack/react-query'
import { getPosts } from '../../api/postsApi'
import styles from './PostsList.module.css'

export const PostsList = ({ onSelect }) => {
    const {
        data: posts,
        isLoading,      
        isFetching,     
        isError,    
        error,        
        isStale,     
        dataUpdatedAt,  
    } = useQuery({
        queryKey: ['posts'],
        queryFn: getPosts,

        staleTime: 60 * 1000,
        gcTime: 10 * 60 * 1000,
    })

    if (isLoading) {
        return <p className={styles.state}>Загрузка постов…</p>
    }

    if (isError) {
        return (
        <p className={styles.error}>
            Ошибка: {error?.message || 'Не удалось загрузить'}
        </p>
        )
    }

    if (!posts || posts.length === 0) {
        return <p className={styles.state}>📭 Постов нет</p>
    }

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2>Последние посты</h2>
                <div className={styles.meta}>
                    {isFetching && <span className={styles.fetching}>обновление…</span>}
                    {!isFetching && !isStale && (
                        <span className={styles.fresh}>свежие (кэш)</span>
                    )}
                    {!isFetching && isStale && (
                        <span className={styles.stale}>устарели</span>
                    )}
                    {dataUpdatedAt > 0 && (
                        <span className={styles.time}>
                            обновлено: {new Date(dataUpdatedAt).toLocaleTimeString('ru-RU')}
                        </span>
                    )}
                </div>
            </div>

            <ul className={styles.list}>
                {posts.map((post) => (
                <li
                    key={post.id}
                    className={styles.item}
                    onClick={() => onSelect(post.id)}
                >
                    <h3 className={styles.title}>{post.title}</h3>
                    <p className={styles.body}>
                        {post.body.length > 80
                        ? post.body.slice(0, 80) + '…'
                        : post.body}
                    </p>
                </li>
                ))}
            </ul>
        </section>
    )
}