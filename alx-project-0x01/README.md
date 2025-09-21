# ALX Project 0x01 - Next.js Application

This is a Next.js application built with TypeScript, Tailwind CSS, and ESLint as part of the ALX curriculum.

## Features Completed

### Task 0: Setting up Project-1 ✅
- ✅ Set up Next.js project with create-next-app@latest
- ✅ Configured Tailwind CSS with global styles
- ✅ Set up TypeScript with import alias (@/*)
- ✅ Created basic directory structure
- ✅ Implemented basic functional components

### Task 1: Set up navigation between pages ✅
- ✅ Implemented Header component with Next.js Link navigation
- ✅ Updated home page with gradient background and welcome content
- ✅ Added navigation to Posts and Users pages
- ✅ Integrated Header component across all pages

### Task 2: Implement Posts Card Components ✅
- ✅ Created PostProps interface
- ✅ Implemented PostCard component with proper styling
- ✅ Set up posts page with data fetching from JSONPlaceholder API
- ✅ Added "Add Post" button functionality

### Task 3: Implement Users Card Components ✅
- ✅ Created UserProps interface based on JSONPlaceholder user data structure
- ✅ Implemented UserCard component with comprehensive user information display
- ✅ Set up users page with data fetching from JSONPlaceholder API
- ✅ Added "Add User" button functionality

### Task 4: More Components (Extending Post Page) ✅
- ✅ Created PostData and PostModalProps interfaces
- ✅ Implemented PostModal component with form functionality
- ✅ Integrated modal state management in posts page
- ✅ Added form submission handling

### Task 5: Implement the User Modal ✅
- ✅ Created UserData and UserModalProps interfaces
- ✅ Implemented comprehensive UserModal component with nested form fields
- ✅ Integrated modal state management in users page
- ✅ Added form submission handling for complex user data structure

## Project Structure

```
alx-project-0x01/
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── PostCard.tsx
│   │   ├── PostModal.tsx
│   │   └── UserCard.tsx
│   │   └── UserModal.tsx
│   └── layout/
│       ├── Header.tsx
│       └── Footer.tsx
├── interfaces/
│   └── index.ts
├── pages/
│   ├── posts/
│   │   └── index.tsx
│   ├── users/
│   │   └── index.tsx
│   ├── _app.tsx
│   └── index.tsx
├── public/
│   └── assets/
│       └── images/
├── styles/
│   └── global.css
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
├── postcss.config.js
└── .eslintrc.json
```

## Technologies Used

- **Next.js 14.0.0** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **ESLint** - Code linting
- **JSONPlaceholder API** - Mock data source

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Type Safety**: Full TypeScript implementation with proper interfaces
- **Navigation**: Client-side routing with Next.js Link component
- **Data Fetching**: Static generation with getStaticProps
- **Modal Forms**: Interactive forms for adding posts and users
- **API Integration**: Fetches data from JSONPlaceholder API

## API Endpoints Used

- Posts: `https://jsonplaceholder.typicode.com/posts`
- Users: `https://jsonplaceholder.typicode.com/users`

All tasks from the ALX Project 0x01 requirements have been successfully completed.
