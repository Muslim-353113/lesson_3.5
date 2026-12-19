import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deletePost } from '../../service/posts-service'
import { postsKeys } from './keys'

export const useDeletePostMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deletePost,

    onSuccess: (_data, id) => {
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
      queryClient.removeQueries({ queryKey: postsKeys.detail(id) })
    },
  })
}