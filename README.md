# Personal Tools Hub

A full-stack application featuring a loan calculator and LLM models database, built with React, FastAPI, and PostgreSQL.

## Features

- **Loan Calculator**: Calculate monthly payments, interest rates, and view amortization schedules
- **LLM Models Database**: Browse and compare large language models with pricing and specifications
- **Chinese Localization**: Full interface in Simplified Chinese
- **Responsive Design**: Works on desktop and mobile devices

## Prerequisites

- Docker and Docker Compose installed on your Mac Mini
- No need to install Node.js or Python separately

## Quick Start

1. **Clone or extract the project** to your desired location

2. **Start the application**:
   ```bash
   docker-compose up --build
   ```

   This will:
   - Build the frontend (React + Vite)
   - Build the backend (FastAPI)
   - Start PostgreSQL database
   - Seed the database with initial LLM model data

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Docs: http://localhost:8000/docs

## Architecture

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable UI components
│   │   └── index.css      # Global styles
│   ├── Dockerfile         # Frontend container
│   └── nginx.conf         # Nginx configuration
├── backend/               # Python FastAPI backend
│   ├── app/
│   │   ├── main.py        # FastAPI app and routes
│   │   ├── models.py      # SQLAlchemy models
│   │   ├── schemas.py     # Pydantic schemas
│   │   ├── database.py    # Database configuration
│   │   └── seed.py        # Database seeding script
│   ├── Dockerfile         # Backend container
│   └── requirements.txt    # Python dependencies
└── docker-compose.yml     # Docker Compose configuration
```

## API Endpoints

### LLM Models
- `GET /models/` - List all models with pagination
- `GET /models/{id}` - Get a specific model
- `POST /models/` - Create a new model (admin)

## Development

### Local Development (without Docker)

1. **Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   export DATABASE_URL=sqlite:///./sql_app.db
   python -m app.seed
   uvicorn app.main:app --reload
   ```

2. **Frontend**:
   ```bash
   cd client
   pnpm install
   pnpm dev
   ```

## Database

The application uses PostgreSQL in Docker. The database is automatically initialized and seeded with LLM model data on first run.

### Accessing the Database

From your Mac Mini terminal:
```bash
docker exec -it personal-tools-site-db-1 psql -U user -d tools_db
```

## Customization

### Adding New LLM Models

Edit `backend/app/seed.py` to add more models to the initial dataset, then rebuild:
```bash
docker-compose down
docker-compose up --build
```

### Changing Ports

Edit `docker-compose.yml` to change port mappings:
- Frontend: Change `3000:80`
- Backend: Change `8000:8000`

## Troubleshooting

### "Connection refused" error
- Ensure all containers are running: `docker-compose ps`
- Check logs: `docker-compose logs backend`

### Database connection errors
- Wait a few seconds for PostgreSQL to start
- Check DATABASE_URL in docker-compose.yml

### Frontend can't reach API
- Verify backend container is running
- Check Nginx logs: `docker-compose logs frontend`

## Future Enhancements

- Admin dashboard for managing LLM models
- User authentication and saved calculations
- Real-time model pricing updates
- Export loan calculations as PDF

## License

MIT
