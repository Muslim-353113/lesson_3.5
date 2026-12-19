import { useQuery } from '@tanstack/react-query'
import { getPostById } from '../../service/posts-service'
import { postsKeys } from './keys'

export const usePostQuery = (postId) =>
  useQuery({
    queryKey: postsKeys.detail(postId),
    queryFn: () => getPostById(postId),
    enabled: Boolean(postId),
    staleTime: 5 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  })