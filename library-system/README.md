# Library Management System

A full-stack web application for managing library books and borrowing records.

## Tech Stack
- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS
- **Database**: SQLite
- **ORM**: Prisma
- **Authentication**: JWT & bcrypt

## Features
- **Patrons**: Can view catalog, search books, borrow available books, and return books from their dashboard.
- **Admin**: Can view all borrowing records across the system. (API supports Book CRUD).

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set up Database**
   ```bash
   npx prisma migrate dev
   npx tsx prisma/seed.ts
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Test Accounts**
   - **Admin**: `admin@library.com` / `admin123`
   - **Patron**: Register a new account via the `/login` page.

## Testing
To test the application, navigate to `http://localhost:3000` and login or browse the catalog.
