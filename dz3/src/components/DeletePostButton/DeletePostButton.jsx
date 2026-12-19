import { useState } from 'react'
import { useDeletePostMutation } from '../../model/posts'
import styles from './DeletePostButton.module.css'

export const DeletePostButton = ({ postId, onDeleted }) => {
  const [confirming, setConfirming] = useState(false)

  const { mutate, isPending, isError, error } = useDeletePostMutation()

  const handleDelete = () => {
    mutate(postId, {
      onSuccess: () => {
        setConfirming(false)
        onDeleted?.()
      },
    })
  }

  if (!confirming) {
    return (
      <button
        className={styles.deleteBtn}
        onClick={() => setConfirming(true)}
        disabled={isPending}
      >
        🗑 Удалить
      </button>
    )
  }

  return (
    <div className={styles.confirm}>
      <span className={styles.question}>Точно удалить?</span>
      <button
        className={styles.yes}
        onClick={handleDelete}
        disabled={isPending}
      >
        {isPending ? 'Удаление…' : 'Да, удалить'}
      </button>
      <button
        className={styles.no}
        onClick={() => setConfirming(false)}
        disabled={isPending}
      >
        Отмена
      </button>
      {isError && (
        <span className={styles.error}>
          Ошибка {error?.message || 'Ошибка удаления'}
        </span>
      )}
    </div>
  )
}