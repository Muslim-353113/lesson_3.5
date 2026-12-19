import { useState } from 'react'
import {
  PostsList,
  SearchPosts,
  PostDetail,
  CreatePostForm,
} from './components'
import styles from './App.module.css'

function App() {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1>TanStack Query CRUD</h1>
        <p className={styles.subtitle}>
          service · model · components · invalidateQueries
        </p>
      </header>

      <main className={styles.main}>
        <div className={styles.columns}>
          <div className={styles.column}>
            <CreatePostForm />
            <PostsList
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <SearchPosts />
          </div>
          
          <div className={styles.column}>
            <PostDetail
              key={selectedId}
              postId={selectedId}
              onDeleted={() => setSelectedId(null)}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App