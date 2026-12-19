import { useQuery, keepPreviousData } from '@tanstack/react-query'
import { searchPosts } from '../../service/posts-service'
import { postsKeys } from './keys'

export const useSearchPostsQuery = (query) =>
  useQuery({
    queryKey: postsKeys.search(query),
    queryFn: () => searchPosts(query),
    enabled: query.length >= 3,
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
    placeholderData: keepPreviousData,
  })