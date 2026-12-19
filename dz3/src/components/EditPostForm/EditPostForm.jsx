import { useState } from 'react'
import { useUpdatePostMutation } from '../../model/posts'
import styles from './EditPostForm.module.css'

export const EditPostForm = ({ post, onDone }) => {
  const [title, setTitle] = useState(post.title)
  const [body, setBody] = useState(post.body)
  

  const { mutate, isPending, isError, error } = useUpdatePostMutation()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    mutate(
      { id: post.id, title: title.trim(), body: body.trim() },
      {
        onSuccess: () => {
          onDone?.()
        },
      }
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Редактирование</h3>

      <input
        className={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={isPending}
      />

      <textarea
        className={styles.textarea}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        rows={5}
        disabled={isPending}
      />

      <div className={styles.actions}>
        <button
          type="submit"
          className={styles.save}
          disabled={isPending}
        >
          {isPending ? 'Сохранение…' : 'Сохранить'}
        </button>

        <button
          type="button"
          className={styles.cancel}
          onClick={() => onDone?.()}
          disabled={isPending}
        >
          Отмена
        </button>
      </div>

      {isError && (
        <p className={styles.error}>
          Ошибка: {error?.message || 'Не удалось сохранить'}
        </p>
      )}
    </form>
  )
}