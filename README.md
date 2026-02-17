# Coffee Shop MVC

This repository contains:
- `backend`: Laravel 10 REST API
- `frontend`: Vite + React + TypeScript client

## Prerequisites

- PHP 8.1+ and Composer
- MySQL (or MariaDB)
- Node.js 18+ and npm

## Backend Setup (Laravel 10)

1. Open terminal in `backend`:
```bash
cd backend
```
2. Install PHP dependencies:
```bash
composer install
```
3. Create environment file:
```bash
copy .env.example .env
```
4. Configure database in `.env`:
```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=your_database_name
DB_USERNAME=your_database_user
DB_PASSWORD=your_database_password
```
5. Generate app key:
```bash
php artisan key:generate
```
6. Run migrations:
```bash
php artisan migrate
```
7. Start backend server:
```bash
php artisan serve --host=127.0.0.1 --port=8000
```

API base URL:
`http://127.0.0.1:8000/api`

## Frontend Setup

1. Open terminal in `frontend`:
```bash
cd frontend
```
2. Install dependencies:
```bash
npm install
```
3. Start frontend server:
```bash
npm run dev
```

Vite will show a local URL (usually `http://127.0.0.1:5173`).

## Notes

- Make sure backend is running before testing frontend API calls.
- If port `8000` is already used, stop old PHP server processes or run backend on a different port and update frontend API base URL.
