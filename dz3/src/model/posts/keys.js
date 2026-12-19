export const postsKeys = {
  all: ['posts'],
  lists: () => ['posts', 'list'],
  detail: (id) => ['posts', 'detail', id],
  search: (query) => ['posts', 'search', query],
}