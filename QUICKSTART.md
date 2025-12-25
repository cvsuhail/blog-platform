# Quick Start Guide

## First Time Setup

### 1. Backend Setup (One-time)

```bash
cd backend
source ../venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser  # Create admin user
python manage.py collectstatic --noinput
```

### 2. Frontend Setup (One-time)

```bash
cd frontend
npm install
cp .env.local.example .env.local
# Edit .env.local and set: NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

## Running the Application

### Option 1: Use the start script
```bash
./start.sh
```

### Option 2: Manual start

**Terminal 1 - Backend:**
```bash
cd backend
source ../venv/bin/activate
python manage.py runserver
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access Points

- **Frontend**: http://localhost:3000
- **Backend Admin**: http://localhost:8000/admin
- **API Root**: http://localhost:8000/api
- **API Docs**: http://localhost:8000/api/ (browsable API)

## Creating Your First Article

1. Go to http://localhost:8000/admin
2. Login with your superuser credentials
3. Navigate to **Content → Articles**
4. Click **"Add Article"**
5. Fill in:
   - Title
   - Slug (auto-generated from title)
   - Author (select your user)
   - Content
   - Excerpt
   - Status: **Published** (important!)
   - Category (optional)
   - Tags (optional)
6. Click **Save**
7. Visit http://localhost:3000 to see your article!

## Common Commands

### Backend
```bash
# Create migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Collect static files
python manage.py collectstatic

# Run development server
python manage.py runserver
```

### Frontend
```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## Troubleshooting

**Backend won't start:**
- Check if port 8000 is already in use
- Verify virtual environment is activated
- Run migrations: `python manage.py migrate`

**Frontend can't connect to API:**
- Verify backend is running on port 8000
- Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
- Check CORS settings in backend `settings.py`

**No articles showing:**
- Make sure articles have status "Published"
- Check browser console for API errors
- Verify backend API is accessible at http://localhost:8000/api/articles/

