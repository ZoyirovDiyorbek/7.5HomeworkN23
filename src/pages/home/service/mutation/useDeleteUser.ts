import { request } from '@/config/request'
import { useMutation } from '@tanstack/react-query'

export const useDeleteUser = () => {
  return useMutation({
    mutationFn: (id: number) => 
        request.delete(`/users/${id}`).then(res => res.data)
  })
}
