import { usePostsQuery } from '../../model/posts'
import styles from './PostsList.module.css'

export const PostsList = ({ selectedId, onSelect }) => {
  const { data: posts, isLoading, isFetching, isError, error, isStale } =
    usePostsQuery()

  if (isLoading) return <p className={styles.state}>Загрузка постов…</p>
  if (isError) return <p className={styles.error}>Ошибка {error?.message}</p>
  if (!posts?.length) return <p className={styles.state}>📭 Постов нет</p>

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h2>Последние посты</h2>
        <div className={styles.meta}>
          {isFetching && <span className={styles.fetching}>обновление…</span>}
          {!isFetching && !isStale && <span className={styles.fresh}>свежие</span>}
          {!isFetching && isStale && <span className={styles.stale}>устарели</span>}
        </div>
      </div>

      <ul className={styles.list}>
        {posts.map((post) => (
          <li
            key={post.id}
            className={`${styles.item} ${post.id === selectedId ? styles.itemActive : ''}`}
            onClick={() => onSelect(post.id)}
          >
            <h3 className={styles.title}>{post.title}</h3>
            <p className={styles.body}>
              {post.body.length > 80 ? post.body.slice(0, 80) + '…' : post.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}