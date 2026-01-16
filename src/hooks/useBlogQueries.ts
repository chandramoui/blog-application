import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { blogAPI } from '../api/blogAPI';
import type { CreateBlogInput } from '../types/blog';

export const useBlogs = () => {
  return useQuery({
    queryKey: ['blogs'],
    queryFn: () => blogAPI.getAll(),
  });
};

export const useBlog = (id: string | undefined) => {
  return useQuery({
    queryKey: ['blog', id],
    queryFn: () => (id ? blogAPI.getById(id) : null),
    enabled: !!id,
  });
};

export const useCreateBlog = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (blog: CreateBlogInput) => blogAPI.create(blog),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] });
    },
  });
};
