import { useQuery } from '@tanstack/react-query'
import { getPostById } from '../../api/postsApi'
import styles from './PostDetail.module.css'

export const PostDetail = ({ postId }) => {
  const {
    data: post,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ['posts', 'detail', postId],
    queryFn: () => getPostById(postId),

    enabled: Boolean(postId),

    staleTime: 5 * 60 * 1000,      
    gcTime: 15 * 60 * 1000,       
  })

  if (!postId) {
    return (
      <div className={styles.empty}>
        <p>Выберите пост из списка слева,</p>
        <p>чтобы увидеть подробности</p>
        <p className={styles.note}>
          (пока пост не выбран, запрос <code>useQuery</code> не выполняется —{' '}
          <code>enabled: false</code>)
        </p>
      </div>
    )
  }

  if (isLoading) {
    return <p className={styles.state}>Загрузка поста…</p>
  }

  if (isError) {
    return (
      <p className={styles.error}>
        Ошибка: {error?.message || 'Не удалось загрузить пост'}
      </p>
    )
  }

  return (
    <article className={styles.detail}>
      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.body}>{post.body}</p>

      <div className={styles.meta}>
        <span>Просмотров: {post.views}</span>
        <span>Лайков: {post.reactions?.likes}</span>
        <span>Дизлайков: {post.reactions?.dislikes}</span>
      </div>

      {post.tags?.length > 0 && (
        <div className={styles.tags}>
          {post.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              #{tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}