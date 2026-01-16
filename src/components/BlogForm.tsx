import { useState } from 'react';
import { useCreateBlog } from '../hooks/useBlogQueries';
import { Button } from './ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import { Input } from './ui/Input';
import { Textarea } from './ui/Textarea';
import { X, Plus } from 'lucide-react';

interface BlogFormProps {
  onSuccess?: () => void;
}

const DEFAULT_CATEGORIES = ['FINANCE', 'TECH', 'CAREER', 'EDUCATION', 'LIFESTYLE', 'REGULATIONS'];

export const BlogForm = ({ onSuccess }: BlogFormProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    content: '',
    coverImage: '',
    category: [] as string[],
  });

  const [newCategory, setNewCategory] = useState('');
  const { mutate: createBlog, isPending } = useCreateBlog();

  const handleAddCategory = () => {
    if (newCategory.trim() && !formData.category.includes(newCategory)) {
      setFormData((prev) => ({
        ...prev,
        category: [...prev.category, newCategory],
      }));
      setNewCategory('');
    }
  };

  const handleRemoveCategory = (cat: string) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.filter((c) => c !== cat),
    }));
  };

  const handleSelectCategory = (cat: string) => {
    if (!formData.category.includes(cat)) {
      setFormData((prev) => ({
        ...prev,
        category: [...prev.category, cat],
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim() || !formData.content.trim() || formData.category.length === 0) {
      alert('Please fill in all required fields');
      return;
    }

    createBlog(
      {
        ...formData,
        coverImage: formData.coverImage || 'https://via.placeholder.com/800x400?text=Blog+Cover',
      },
      {
        onSuccess: () => {
          setFormData({
            title: '',
            description: '',
            content: '',
            coverImage: '',
            category: [],
          });
          onSuccess?.();
        },
      }
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create New Blog</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-sm font-semibold text-slate-900">Title *</label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
              placeholder="Enter blog title"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-900">Categories *</label>
            <div className="flex gap-2 mb-2">
              <Input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Type or select category"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddCategory();
                  }
                }}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddCategory}
                disabled={!newCategory.trim()}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {formData.category.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-2">
                {formData.category.map((cat) => (
                  <div
                    key={cat}
                    className="flex items-center gap-1 px-2 py-1 text-sm font-semibold text-white bg-blue-500 rounded"
                  >
                    {cat}
                    <button
                      type="button"
                      onClick={() => handleRemoveCategory(cat)}
                      className="ml-1 hover:opacity-80"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              {DEFAULT_CATEGORIES.filter((cat) => !formData.category.includes(cat)).map((cat) => (
                <Button
                  key={cat}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => handleSelectCategory(cat)}
                >
                  + {cat}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-900">Description *</label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Enter blog description"
              rows={2}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-900">Content *</label>
            <Textarea
              value={formData.content}
              onChange={(e) => setFormData((prev) => ({ ...prev, content: e.target.value }))}
              placeholder="Enter blog content"
              rows={8}
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-slate-900">Cover Image URL</label>
            <Input
              value={formData.coverImage}
              onChange={(e) => setFormData((prev) => ({ ...prev, coverImage: e.target.value }))}
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? 'Creating...' : 'Create Blog'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};
