# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Ahoy Vet Delivery is a web application built with Laravel (backend) and Vue.js (frontend), connected via Inertia.js to create a full-stack application without needing to build a separate API.

## Technology Stack

- **Backend**: Laravel 12 (PHP 8.2+)
- **Frontend**: Vue 3.5 with TypeScript
- **Routing/Data**: Inertia.js 
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Database**: SQLite (default)
- **Testing**: PestPHP

## Development Commands

### Setup and Installation

```bash
# Install PHP dependencies
composer install

# Install JS dependencies
npm install

# Generate application key
php artisan key:generate

# Run database migrations
php artisan migrate
```

### Development

```bash
# Start development server with hot reloading (Laravel + Vite)
composer dev

# Start development server with SSR
composer dev:ssr

# Start Vite development server only
npm run dev

# Build for production
npm run build
```

### Testing and Linting

```bash
# Run all tests
composer test

# Run specific test
./vendor/bin/pest --filter=SpecificTestName

# Lint JavaScript/TypeScript files
npm run lint

# Format code with Prettier
npm run format
```

## Architecture

The application follows a monolithic architecture using Laravel's MVC pattern with Vue components rendered through Inertia.js.

### Key Directories

- `app/` - PHP backend code
  - `Http/Controllers/` - Request handlers
  - `Models/` - Data models
  - `Providers/` - Service providers
  
- `resources/js/` - Vue frontend code
  - `components/` - Reusable Vue components
  - `pages/` - Page components rendered by routes
  - `layouts/` - Layout components for consistent page structure
  
- `routes/` - API and web route definitions
  - `web.php` - Main web routes
  - `auth.php` - Authentication routes
  - `settings.php` - User settings routes

- `database/migrations/` - Database schema definitions

### Data Flow

1. User requests come to Laravel routes
2. Controller methods process the request
3. Controllers pass data to Inertia
4. Inertia renders the appropriate Vue component with the data
5. Vue components can submit forms/requests back to Laravel endpoints

### Authentication

The application includes a pre-built authentication system with:
- Login/Register
- Password reset
- Email verification
- User profile management

### UI Components

The app uses a custom UI component library built on Tailwind CSS, located in `resources/js/components/ui/`. These components should be used to maintain consistent styling throughout the application.