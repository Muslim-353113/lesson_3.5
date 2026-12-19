# TanStack Query CRUD Demo

Демо: `useQuery`, `useMutation`, `staleTime`, `gcTime`, `enabled`, `queryClient.invalidateQueries`.

## Структура

- **`src/service/posts-service.js`** — все HTTP-запросы (GET, POST, PUT, DELETE).
- **`src/model/posts/`** — хуки TanStack Query:
  - `keys.js` — фабрика `queryKey`
  - `use-posts-query.js`, `use-post-query.js`, `use-search-posts-query.js` — GET
  - `use-create-post-mutation.js` — POST
  - `use-update-post-mutation.js` — PUT
  - `use-delete-post-mutation.js` — DELETE
- **`src/components/`** — UI: списки, детальная, формы, кнопка удаления.

## Где что реализовано

| Операция | Сервис | Хук | UI |
|---|---|---|---|
| GET list | `getPosts` | `usePostsQuery` | `PostsList` |
| GET detail | `getPostById` | `usePostQuery` | `PostDetail` |
| GET search | `searchPosts` | `useSearchPostsQuery` | `SearchPosts` |
| **POST** | `createPost` | `useCreatePostMutation` | `CreatePostForm` |
| **PUT** | `updatePost` | `useUpdatePostMutation` | `EditPostForm` |
| **DELETE** | `deletePost` | `useDeletePostMutation` | `DeletePostButton` |

## `invalidateQueries`

- **Create** → `postsKeys.lists()` (все списки перезапрашиваются)
- **Update** → `postsKeys.lists()` + `postsKeys.detail(id)`
- **Delete** → `postsKeys.lists()` + `removeQueries(postsKeys.detail(id))`

## ⚠️ Особенность dummyjson (мок-API)

`POST /posts/add`, `PUT /posts/{id}`, `DELETE /posts/{id}` **отвечают 200**,
но **не изменяют данные на сервере**. Поэтому после `invalidateQueries` список
перезапросится и данные вернутся к исходным.

Это **нормально** для демо: паттерн (мутация → invalidate → refetch) реализован
правильно. В реальном API после invalidate данные обновятся.

## Запуск

```bash
npm install
npm run dev