import { useState } from 'react'
import { usePostQuery } from '../../model/posts'
import { EditPostForm } from '../EditPostForm/EditPostForm.jsx'
import { DeletePostButton } from '../DeletePostButton/DeletePostButton.jsx'
import styles from './PostDetail.module.css'

export const PostDetail = ({ postId, onDeleted }) => {
  const [editing, setEditing] = useState(false)

  const { data: post, isLoading, isError, error } = usePostQuery(postId)

  if (!postId) {
    return (
      <div className={styles.empty}>
        <p>Выберите пост из списка слева</p>
        <p className={styles.note}>
          <code>enabled: false</code> — запрос не выполняется
        </p>
      </div>
    )
  }

  if (isLoading) return <p className={styles.state}>Загрузка поста…</p>
  if (isError) return <p className={styles.error}>Ошибка{error?.message}</p>

  if (editing) {
    return (
      <EditPostForm
        post={post}
        onDone={() => setEditing(false)}
      />
    )
  }

  return (
    <article className={styles.detail}>
      <div className={styles.actions}>
        <button
          className={styles.editBtn}
          onClick={() => setEditing(true)}
        >
          Редактировать
        </button>
        <DeletePostButton
          postId={post.id}
          onDeleted={() => onDeleted?.()}
        />
      </div>

      <h2 className={styles.title}>{post.title}</h2>
      <p className={styles.body}>{post.body}</p>

      <div className={styles.meta}>
        <span>Views{post.views}</span>
        <span>Likes{post.reactions?.likes}</span>
        <span>Dislikes {post.reactions?.dislikes}</span>
      </div>
    </article>
  )
}