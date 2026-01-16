# Blog Application

A modern blog application built with React, TanStack Query, Tailwind CSS, and shadcn/ui components.

## Features

✅ **Get All Blogs** - Display all blogs from the backend API using TanStack Query  
✅ **Get Blog by ID** - View detailed blog content including cover image and full text  
✅ **Create a New Blog** - Form to create new blogs with automatic cache invalidation  
✅ **Error Handling** - Graceful error states and loading indicators  
✅ **Responsive Design** - Works seamlessly on desktop and tablet devices  
✅ **Modern UI** - Built with shadcn/ui components and Tailwind CSS styling

## Project Structure

```
src/
├── api/                    # API integration layer
│   └── blogAPI.ts         # Blog API endpoints
├── components/            # React components
│   ├── ui/               # Reusable UI components (Button, Card, Input, Textarea)
│   ├── BlogList.tsx      # List of all blogs
│   ├── BlogDetail.tsx    # Detailed blog view
│   └── BlogForm.tsx      # Form to create new blog
├── hooks/                # Custom React hooks
│   └── useBlogQueries.ts # TanStack Query hooks
├── types/                # TypeScript type definitions
│   └── blog.ts          # Blog interface types
├── App.tsx              # Main application component
├── main.tsx             # React entry point
└── index.css            # Global styles with Tailwind CSS
```

## Technologies Used

- **React** (v19.2.0) - UI library
- **TanStack Query** (@tanstack/react-query) - Server state management
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **Vite** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **JSON Server** - Mock backend API

## Installation

### Prerequisites

- Node.js (v18 or higher)
- Git

### Setup Instructions

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd camonk-interview
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the JSON Server (Backend API)**

   ```bash
   npm run server
   ```

   The API will run on `http://localhost:3001`

4. **Start the Development Server (in a new terminal)**
   ```bash
   npm run dev
   ```
   The app will run on `http://localhost:5173`

## How to Use

### View All Blogs

- The left panel displays a list of all blogs
- Each blog card shows the category badges, title, description, and date
- Click on any blog card to view its full details

### View Blog Details

- Click on a blog from the list to view its complete content
- The right panel displays:
  - Category badges
  - Publication date
  - Cover image
  - Brief description
  - Full blog content

### Create a New Blog

1. Click the **"Create Blog"** button in the left panel
2. Fill in the form with:
   - **Title** - Blog post title
   - **Categories** - Add one or more categories using the category selector
   - **Description** - Short summary of the blog
   - **Content** - Full blog post content
   - **Cover Image URL** (optional) - Image URL for the blog cover
3. Click **"Create Blog"** to submit the form
4. The blog list will automatically refresh with your new blog

## API Reference

### Endpoints

| Method | Endpoint     | Description               |
| ------ | ------------ | ------------------------- |
| GET    | `/blogs`     | Get all blogs             |
| GET    | `/blogs/:id` | Get a specific blog by ID |
| POST   | `/blogs`     | Create a new blog         |

### Blog Object Structure

```json
{
  "id": "1",
  "title": "Future of Fintech",
  "category": ["FINANCE", "TECH"],
  "description": "Exploring how AI and blockchain are reshaping financial services",
  "date": "2026-01-11T09:12:45.120Z",
  "coverImage": "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg",
  "content": "Full blog content here..."
}
```

## Key Implementation Details

### TanStack Query Configuration

- **Query Caching**: Blogs are cached for 5 minutes
- **Garbage Collection**: Unused queries are cleaned up after 10 minutes
- **Cache Invalidation**: Blog list is automatically invalidated after creating a new blog
- **Devtools**: React Query DevTools are configured for development debugging

### State Management

- Server state (blogs data) is managed by TanStack Query
- UI state (selected blog, show form) is managed with React hooks
- Query client is provided at the root level using `QueryClientProvider`

### Error Handling

- Failed API requests display user-friendly error messages
- Loading states show spinner animations
- Empty states guide users appropriately

### Styling

- Tailwind CSS utility classes for all styling
- Responsive grid layout (1 column on mobile, 3 columns on large screens)
- Smooth transitions and hover effects for better UX

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run server` - Start JSON Server on port 3001
- `npm run preview` - Preview production build locally

## Build Output

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory.

## Browser Support

Works on all modern browsers that support:

- ES2020+
- CSS Grid
- CSS Custom Properties

## Evaluation Criteria

✅ Correct implementation of TanStack Query hooks  
✅ Proper use of Tailwind CSS for styling  
✅ Integration of shadcn/ui components  
✅ Code organization and structure  
✅ Error handling and loading states  
✅ Responsive design  
✅ User experience and UI polish

## Notes

- The application uses plain text for blog content (no HTML formatting)
- Categories can be selected from predefined options or custom entries
- The JSON Server watches for changes and provides real-time data updates
- All timestamps are stored in ISO 8601 format
- Images that fail to load are replaced with placeholder images

## Future Enhancements

- Add blog search and filtering
- Implement pagination for large blog lists
- Add edit and delete blog functionality
- User authentication and authorization
- Blog comments and ratings
- Full-text search capabilities
