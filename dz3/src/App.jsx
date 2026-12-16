import { useState } from 'react'
import { PostsList, SearchPosts, PostDetail } from './components'
import styles from './App.module.css'

function App() {
  const [selectedId, setSelectedId] = useState(null)
  const [showList, setShowList] = useState(true)

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>TanStack Query Demo</h1>
        <p className={styles.subtitle}>
          useQuery · staleTime · gcTime · enabled
        </p>
      </header>

      <main className={styles.main}>
        <div className={styles.columns}>
          <div className={styles.column}>
            <div className={styles.toggleRow}>
              <button
                className={styles.toggleBtn}
                onClick={() => setShowList((s) => !s)}
              >
                {showList ? 'Скрыть список (unmount)' : 'Показать список (mount)'}
              </button>
              <span className={styles.toggleHint}>
                скрой → покажи: если данные из кэша — нового запроса НЕ будет
              </span>
            </div>

            {showList && <PostsList onSelect={setSelectedId} />}

            <SearchPosts />
          </div>
          <div className={styles.column}>
            <PostDetail postId={selectedId} />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App