import { useBlog } from '../hooks/useBlogQueries';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Loader2 } from 'lucide-react';

interface BlogDetailProps {
  blogId?: string;
}

export const BlogDetail = ({ blogId }: BlogDetailProps) => {
  const { data: blog, isLoading, error } = useBlog(blogId);

  if (!blogId) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <p>Select a blog to view details</p>
      </div>
    );
  }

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
        <p>Error loading blog details.</p>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="flex items-center justify-center h-full text-slate-400">
        <p>Blog not found</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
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
          <CardTitle>{blog.title}</CardTitle>
          <p className="text-sm text-slate-500 mt-2">
            {new Date(blog.date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {blog.coverImage && (
            <div className="w-full overflow-hidden rounded-md">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-64 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x400?text=Blog+Cover';
                }}
              />
            </div>
          )}

          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
            <p className="text-slate-700">{blog.description}</p>
          </div>

          <div>
            <h3 className="font-semibold text-slate-900 mb-2">Content</h3>
            <div className="prose prose-sm max-w-none text-slate-700 whitespace-pre-wrap leading-relaxed">
              {blog.content}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
