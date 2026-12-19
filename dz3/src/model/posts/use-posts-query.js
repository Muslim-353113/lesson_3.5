import { useQuery } from '@tanstack/react-query'
import { getPosts } from '../../service/posts-service'
import { postsKeys } from './keys'

export const usePostsQuery = () =>
  useQuery({
    queryKey: postsKeys.lists(),
    queryFn: getPosts,
    staleTime: 60 * 1000,
    gcTime: 10 * 60 * 1000,
  })