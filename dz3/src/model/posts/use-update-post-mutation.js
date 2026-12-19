import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updatePost } from '../../service/posts-service'
import { postsKeys } from './keys'

export const useUpdatePostMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, ...payload }) => updatePost(id, payload),

    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: postsKeys.lists() })
      queryClient.invalidateQueries({
        queryKey: postsKeys.detail(variables.id),
      })
    },
  })
}