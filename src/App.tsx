import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlogList } from './components/BlogList';
import { BlogDetail } from './components/BlogDetail';
import { BlogForm } from './components/BlogForm';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 10, // 10 minutes (formerly cacheTime)
    },
  },
});

function AppContent() {
  const [selectedBlogId, setSelectedBlogId] = useState<string>();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-3xl font-bold text-slate-900">Blog App</h1>
          <p className="text-slate-600">Built with TanStack Query, Tailwind CSS & shadcn/ui</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Blog List */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <button
                onClick={() => setShowForm(!showForm)}
                className="w-full mb-4 px-4 py-2 bg-blue-500 text-white rounded-md font-semibold hover:bg-blue-600 transition-colors"
              >
                {showForm ? 'Close Form' : 'Create Blog'}
              </button>

              {showForm ? (
                <BlogForm onSuccess={() => {
                  setShowForm(false);
                  setSelectedBlogId(undefined);
                }} />
              ) : (
                <>
                  <h2 className="text-xl font-bold text-slate-900 mb-4">All Blogs</h2>
                  <BlogList selectedBlogId={selectedBlogId} onSelectBlog={setSelectedBlogId} />
                </>
              )}
            </div>
          </div>

          {/* Right Panel - Blog Detail */}
          <div className="lg:col-span-2">
            <div className="sticky top-8 max-h-[calc(100vh-100px)] overflow-y-auto">
              <BlogDetail blogId={selectedBlogId} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
    </QueryClientProvider>
  );
}

export default App;
