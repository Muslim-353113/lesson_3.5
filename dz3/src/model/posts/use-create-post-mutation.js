import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createPost } from '../../service/posts-service'
import { postsKeys } from './keys'

export const useCreatePostMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createPost,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
    },
  })
}