import { useBlogs } from '../hooks/useBlogQueries';
import type { Blog } from '../types/blog';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/Card';
import { Loader2 } from 'lucide-react';

interface BlogListProps {
  selectedBlogId?: string;
  onSelectBlog: (id: string) => void;
}

export const BlogList = ({ selectedBlogId, onSelectBlog }: BlogListProps) => {
  const { data: blogs, isLoading, error } = useBlogs();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-700 rounded-md">
        <p>Error loading blogs. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {blogs?.map((blog: Blog) => (
        <Card
          key={blog.id}
          className={`cursor-pointer transition-all hover:shadow-md ${
            selectedBlogId === blog.id ? 'ring-2 ring-blue-500' : ''
          }`}
          onClick={() => onSelectBlog(blog.id)}
        >
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex gap-2 mb-2 flex-wrap">
                  {blog.category.map((cat) => (
                    <span
                      key={cat}
                      className="inline-block px-2 py-1 text-xs font-semibold text-white bg-blue-500 rounded"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <CardTitle className="text-lg line-clamp-2">{blog.title}</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pb-4">
            <CardDescription className="line-clamp-2">{blog.description}</CardDescription>
            <p className="text-xs text-slate-400 mt-2">
              {new Date(blog.date).toLocaleDateString()}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
