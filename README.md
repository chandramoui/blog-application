# Blog Application

A simple blog app where you can view blogs, read them in detail, and create new ones. Built with React, TanStack Query for data management, Tailwind CSS for styling, and shadcn/ui for the UI components.

## What it does

You can see a list of all blogs on the left side. Click on any blog to see its full details on the right, including the cover image and complete content. There's also a form to create and add new blogs to the application.

## Tech Used

React 19, TanStack Query, Tailwind CSS, shadcn/ui components, TypeScript, Vite, and JSON Server for the backend.

## How it's built

The code is organized into logical folders. The `api` folder handles all the API calls. The `hooks` folder contains custom React hooks that manage data fetching and caching. Components are in the `components` folder, with a `ui` subfolder for reusable UI building blocks. Types are kept separate in a `types` folder.

```
src/
├── api/blogAPI.ts           - Handles all API requests
├── hooks/useBlogQueries.ts  - Custom hooks for data management
├── types/blog.ts            - TypeScript type definitions
├── components/
│   ├── ui/                  - Reusable UI components
│   ├── BlogList.tsx         - Shows all blogs
│   ├── BlogDetail.tsx       - Shows one blog's details
│   └── BlogForm.tsx         - Form to create new blogs
└── App.tsx                  - Main app component
```

## Getting started

Before you start, make sure you have Node.js v18 or higher and Git installed.

1. Install the dependencies: `npm install`
2. Start the backend server: `npm run server` (it runs on http://localhost:3001)
3. In another terminal, start the dev server: `npm run dev` (it runs on http://localhost:5173)
4. Open your browser and go to http://localhost:5173

## API Endpoints

The backend provides three simple endpoints:

- `GET /blogs` - Get all blogs
- `GET /blogs/:id` - Get a specific blog by ID
- `POST /blogs` - Create a new blog

Each blog has an id, title, categories, description, date, cover image, and the full content.

## Key features

The app uses TanStack Query to fetch data and handle caching automatically. When you create a new blog, it updates the list right away without needing to refresh. The app is responsive and works well on phones and tablets. Loading states show a spinner while data is being fetched, and errors are displayed clearly if something goes wrong. Images that can't load are replaced with a placeholder. The UI is clean with smooth animations and visual feedback for user interactions.

## How to use it

Click on a blog card to read the full content. Click the "Create Blog" button to add a new blog. Fill in the form with a title, description, content, and choose categories. Submit to add your blog to the list. The form validates all required fields before allowing you to submit.  
No. Simply clone the repository, commit and push your changes, and share the repository link via the Google Form.

**Is it mandatory to use TypeScript and TanStack Query?**  
Yes, using both TypeScript and TanStack Query is compulsory for this assignment.

**Is using JSON Server mandatory, or can I create my own server?**  
Using JSON Server is mandatory. Please use the provided JSON Server setup rather than creating your own backend.

**What should I use for styling?**  
Use **Tailwind CSS** and **shadcn/ui** for styling. You are expected to install, configure, and use both Tailwind CSS and shadcn/ui components in your implementation.

**Have more questions?**  
If you have any additional doubts, feel free to reach out at: `developer@camonk.com`.

Good luck! 🚀
