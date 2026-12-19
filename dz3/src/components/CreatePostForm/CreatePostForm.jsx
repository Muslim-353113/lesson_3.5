import { useState } from 'react'
import { useCreatePostMutation } from '../../model/posts'
import styles from './CreatePostForm.module.css'

export const CreatePostForm = () => {
  const [title, setTitle] = useState('')
  const [body, setBody] = useState('')
  
  const { mutate, isPending, isError, error, isSuccess } =
    useCreatePostMutation()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !body.trim()) return

    mutate(
      { title: title.trim(), body: body.trim() },
      {
        onSuccess: () => {
          setTitle('')
          setBody('')
        },
      }
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h3 className={styles.title}>Новый пост</h3>

      <input
        className={styles.input}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Заголовок"
        disabled={isPending}
        maxLength={80}
      />

      <textarea
        className={styles.textarea}
        value={body}
        onChange={(e) => setBody(e.target.value)}
        placeholder="Текст поста"
        rows={3}
        disabled={isPending}
        maxLength={300}
      />

      <button
        type="submit"
        className={styles.submit}
        disabled={isPending || !title.trim() || !body.trim()}
      >
        {isPending ? ' Отправка…' : 'Опубликовать'}
      </button>

      {isError && (
        <p className={styles.error}>
          Ошибка: {error?.message || 'Не удалось создать'}
        </p>
      )}

      {isSuccess && (
        <p className={styles.success}>
          Пост создан!{' '}
          <em>
            (dummyjson — мок, после invalidate данные вернутся к исходным — это
            нормально)
          </em>
        </p>
      )}
    </form>
  )
}