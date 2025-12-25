# Blog Platform

A production-ready content platform built with Django 4.x (Django CMS + DRF) and Next.js (React + Tailwind CSS).

## Architecture

This project follows a **fully separated frontend and backend** architecture:

- **Backend**: Django 4.x with Django CMS and Django REST Framework
- **Frontend**: Next.js (latest) with React and Tailwind CSS
- **Database**: SQLite (initially, easily upgradeable to PostgreSQL)
- **Communication**: RESTful API with CORS enabled

## Project Structure

```
blog-platform/
├── backend/              # Django backend
│   ├── cms_backend/      # Django project settings
│   ├── content/          # Content API app
│   ├── templates/        # Django CMS templates
│   ├── static/           # Static files
│   ├── media/            # Media files (user uploads)
│   └── requirements.txt  # Python dependencies
│
└── frontend/             # Next.js frontend
    ├── app/              # Next.js app directory
    ├── components/       # React components
    ├── lib/              # Utilities and API client
    └── package.json      # Node dependencies
```

## Why This Architecture?

### Backend Decisions:

1. **Django CMS**: Provides a powerful content management system with visual editing capabilities
2. **Django REST Framework**: Clean, well-documented REST API following Django best practices
3. **SQLite initially**: Fast setup for development, easily upgradeable to PostgreSQL for production
4. **Separated concerns**: Content models, serializers, views, and URLs are organized in a dedicated `content` app

### Frontend Decisions:

1. **Next.js App Router**: Modern React framework with server-side rendering for better SEO
2. **Server Components**: Fetch data on the server for optimal performance and SEO
3. **TypeScript**: Type safety across the application
4. **Tailwind CSS**: Utility-first CSS for rapid, consistent UI development
5. **Centralized API Client**: Single source of truth for API communication

## Setup Instructions

### Prerequisites

- Python 3.13+ (or 3.8+)
- Node.js 20+ and npm
- macOS (as specified)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Activate virtual environment:**
   ```bash
   source ../venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

5. **Run migrations:**
   ```bash
   python manage.py migrate
   ```

6. **Create superuser:**
   ```bash
   python manage.py createsuperuser
   ```

7. **Collect static files:**
   ```bash
   python manage.py collectstatic --noinput
   ```

8. **Run development server:**
   ```bash
   python manage.py runserver
   ```

   Backend will be available at `http://localhost:8000`
   - Admin panel: `http://localhost:8000/admin`
   - API: `http://localhost:8000/api`

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your backend API URL
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

   Frontend will be available at `http://localhost:3000`

## API Endpoints

### Articles
- `GET /api/articles/` - List all published articles
- `GET /api/articles/{slug}/` - Get article by slug
- `GET /api/articles/featured/` - Get featured articles
- `GET /api/articles/recent/` - Get recent articles

### Categories
- `GET /api/categories/` - List all categories
- `GET /api/categories/{slug}/` - Get category by slug
- `GET /api/categories/{slug}/articles/` - Get articles in category

### Tags
- `GET /api/tags/` - List all tags
- `GET /api/tags/{slug}/` - Get tag by slug
- `GET /api/tags/{slug}/articles/` - Get articles with tag

## Features

### Backend Features:
- ✅ Django CMS integration for content management
- ✅ RESTful API with Django REST Framework
- ✅ Article, Category, and Tag models
- ✅ SEO-friendly fields (meta title, description)
- ✅ View count tracking
- ✅ Image upload support
- ✅ CORS configuration for frontend communication
- ✅ Production-ready security settings

### Frontend Features:
- ✅ Server-side rendering for SEO
- ✅ Article listing and detail pages
- ✅ Featured and recent articles
- ✅ Responsive design with Tailwind CSS
- ✅ Type-safe API client
- ✅ Image optimization with Next.js Image
- ✅ Clean, modern UI

## Development Workflow

### Creating Content

1. **Access Django Admin:**
   - Go to `http://localhost:8000/admin`
   - Login with your superuser credentials

2. **Create Categories and Tags:**
   - Navigate to Content → Categories
   - Create categories for organizing articles
   - Create tags for article tagging

3. **Create Articles:**
   - Navigate to Content → Articles
   - Click "Add Article"
   - Fill in title, content, select category/tags
   - Set status to "Published" to make it visible
   - Save

4. **View on Frontend:**
   - Published articles will appear on the frontend
   - Visit `http://localhost:3000` to see your content

### Using Django CMS

Django CMS provides a visual page editor:
- Access CMS at `http://localhost:8000`
- Login with your superuser account
- Use the toolbar to create and edit pages
- Add plugins (text, images, links, etc.) to pages

## Production Deployment

### Backend:
1. Set `DEBUG=False` in environment variables
2. Configure proper `ALLOWED_HOSTS`
3. Use PostgreSQL instead of SQLite
4. Set up proper static file serving (e.g., WhiteNoise or CDN)
5. Configure media file storage (e.g., AWS S3)
6. Set up proper secret key management

### Frontend:
1. Set `NEXT_PUBLIC_API_URL` to production backend URL
2. Build for production: `npm run build`
3. Deploy to Vercel, Netlify, or your preferred hosting

## Best Practices Implemented

1. **Separation of Concerns**: Backend handles data, frontend handles presentation
2. **Type Safety**: TypeScript in frontend, type hints in Python
3. **Error Handling**: Graceful error handling in API client
4. **SEO Optimization**: Server-side rendering, meta tags
5. **Performance**: Image optimization, efficient queries with select_related/prefetch_related
6. **Security**: CORS configuration, production security settings
7. **Code Organization**: Clean folder structure, reusable components

## Troubleshooting

### Backend Issues:
- **Migration errors**: Run `python manage.py makemigrations` then `migrate`
- **Static files not loading**: Run `python manage.py collectstatic`
- **CORS errors**: Check `CORS_ALLOWED_ORIGINS` in settings

### Frontend Issues:
- **API connection errors**: Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- **Images not loading**: Check `next.config.ts` remote patterns
- **Build errors**: Run `npm install` to ensure dependencies are installed

## License

This project is for demonstration purposes.

## Contributing

This is a production-ready template. Feel free to extend it with:
- Authentication and authorization
- Comments system
- Search functionality
- Admin dashboard
- Analytics integration
- And more!

