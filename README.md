# Project 2 IAC: Full Stack CRUD Application

A full-stack web application with:
- **Frontend**: React.js (Vite)
- **Backend**: Node.js with Express.js
- **Database**: PostgreSQL
- **DevOps**: Docker Compose for local development, GitHub Actions for CI/CD

## 📋 Table of Contents
- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Local Development with Docker Compose](#local-development-with-docker-compose)
  - [Local Development without Docker](#local-development-without-docker)
- [GitHub Actions CI/CD](#github-actions-cicd)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## 🖼️ Overview

This application provides a complete CRUD (Create, Read, Update, Delete) interface for managing users. It demonstrates modern full-stack development practices with containerization and automated CI/CD pipelines.

## ✨ Features

- **Frontend**: 
  - React 18 with Vite for fast development
  - Responsive user interface
  - Custom hooks for data fetching
  - Form validation and error handling
  
- **Backend**:
  - Express.js RESTful API
  - PostgreSQL database with connection pooling
  - Input validation using express-validator
  - Proper error handling and HTTP status codes
  
- **DevOps**:
  - Docker Compose for local development
  - GitHub Actions for CI/CD pipeline
  - Multi-stage Docker builds for production optimization
  - Environment-based configuration
  
- **Database**:
  - Persistent data storage with Docker volumes
  - Automatic table initialization
  - Clean schema design

## 📁 Project Structure

```
project_2_iac/
├── .github/
│   └── workflows/
│       └── ci-cd.yml          # GitHub Actions CI/CD pipeline
├── backend/                   # Node.js/Express application
│   ├── src/
│   │   ├── config/            # Configuration (database)
│   │   ├── controllers/       # Request handlers
│   │   ├── models/            # Database models
│   │   ├── routes/            # API routes
│   │   ├── middleware/        # Custom middleware
│   │   └── utils/             # Validation utilities
│   ├── .env                   # Environment variables (example)
│   ├── Dockerfile             # Production Docker image
│   └── package.json
├── frontend/                  # React/Vite application
│   ├── src/
│   │   ├── components/        # Reusable UI components
│   │   ├── hooks/             # Custom React hooks
│   │   ├── api/               # API service layer
│   │   └── App.jsx            # Main application
│   ├── public/
│   ├── Dockerfile             # Multi-stage build (Vite + Nginx)
│   ├── nginx.conf             # Nginx configuration
│   ├── vite.config.js         # Vite configuration
│   └── package.json
├── init-db.sql                # Database initialization script
├── docker-compose.yml         # Orchestrates all services
├── README.md                  # This file
└── SECURITY.md                # Security policy and secrets guide
```

## 🚀 Getting Started

### Prerequisites

- [Docker](https://www.docker.com/get-started) and [Docker Compose](https://docs.docker.com/compose/install/)
- [Git](https://git-scm.com/downloads)
- (Optional for local development without Docker) [Node.js](https://nodejs.org/) (v18+)

### Local Development with Docker Compose (Recommended)

This is the easiest way to get started as it sets up all services with their dependencies.

1. Clone the repository:
   ```bash
   git clone <your-repository-url>
   cd project-2_iac
   ```

2. Start all services:
   ```bash
   docker-compose up --build
   ```

3. Wait for the services to start (you'll see logs for each container). The first build may take a few minutes.

4. Access the application:
   - **Frontend**: http://localhost:3000
   - **Backend API**: http://localhost:5000/api/users
   - **Database**: Available on port 5432 (PostgreSQL)

5. To stop the services:
   ```bash
   docker-compose down
   ```

### Local Development without Docker

If you prefer to run the services directly on your machine (for faster iteration during development):

#### Backend Setup
```bash
cd backend
npm install
# Create a .env file based on the example below
npm run dev   # Uses nodemon for auto-reload
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev   # Vite development server
```

#### Database Setup
You'll need a PostgreSQL instance running on localhost:5432 with:
- Database: `usersdb`
- Username: `postgres`
- Password: `postgres`

You can use Docker just for the database:
```bash
docker run --name postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=usersdb \
  -p 5432:5432 \
  -d postgres:15-alpine
```

#### Environment Variables

Create `.env` files in both `backend/` and `frontend/` directories:

**backend/.env**
```
PORT=5000
NODE_ENV=development
DB_HOST=localhost          # Change to your PostgreSQL host
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=usersdb
```

**frontend/.env**
```
VITE_API_URL=http://localhost:5000
```

### Environment Variables

#### Backend (.env)
| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |
| DB_HOST | PostgreSQL host | localhost |
| DB_PORT | PostgreSQL port | 5432 |
| DB_USER | PostgreSQL username | postgres |
| DB_PASSWORD | PostgreSQL password | postgres |
| DB_NAME | Database name | usersdb |

#### Frontend (.env)
| Variable | Description |
|----------|-------------|
| VITE_API_URL | Base URL for API requests |

## 🔄 GitHub Actions CI/CD

The project includes a GitHub Actions workflow that automatically:

1. Builds Docker images for both frontend and backend on every push to `main`
2. Pushes the images to Docker Hub
3. Deploys to your VPS/Cloud VM via SSH (requires setup)

### Setup Instructions for GitHub Actions

1. **Create a Docker Hub account** (if you don't have one) at [hub.docker.com](https://hub.docker.com)

2. **Set up the following secrets** in your GitHub repository:
   - Go to: Settings > Secrets and variables > Actions > New repository secret
   - `DOCKER_USERNAME`: Your Docker Hub username
   - `DOCKER_PASSWORD`: Your Docker Hub password or access token
   - `SSH_PRIVATE_KEY`: Your SSH private key for accessing the deployment server
   - `SERVER_HOST`: Your server's hostname or IP address
   - `SERVER_USERNAME`: Your SSH username on the server

3. **Prepare your server**:
   - Install Docker and Docker Compose
   - Create a directory for the project (e.g., `~/project-2_iac`)
   - Ensure the SSH key you added to GitHub has access to this server
   - Optionally, set up a domain name pointing to your server

4. **Customize the workflow** (if needed):
   - Edit `.github/workflows/ci-cd.yml` to change:
     - Image names (if you want different repository names)
     - Deployment directory on the server
     - Any additional setup steps

### How the Deployment Works

1. You push code to the `main` branch
2. GitHub Actions builds the Docker images
3. Images are pushed to Docker Hub with tags:
   - `yourusername/project-2-iac-backend:latest`
   - `yourusername/project-2-iac-frontend:latest`
   - Plus SHA-specific tags for rollback capability
4. The workflow SSHes into your server
5. It pulls the latest code and images
6. It runs `docker-compose up -d` to update the services

## 🔌 API Endpoints

All API endpoints are under `/api/users`:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users/:id` | Get a single user by ID |
| `POST` | `/api/users` | Create a new user |
| `PUT` | `/api/users/:id` | Update a user by ID |
| `DELETE` | `/api/users/:id` | Delete a user by ID |

### Example User Object
```json
{
  "id": 1,
  "name": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "created_at": "2026-05-01T10:00:00.000Z"
}
```

## 🚢 Deployment

### To a VPS/Cloud VM (Recommended)

1. Follow the [GitHub Actions CI/CD](#github-actions-cicd) setup above
2. Push to `main` to trigger automatic deployment
3. Monitor deployment via the GitHub Actions tab

### Manual Deployment (Alternative)

If you prefer not to use the automated deployment:

1. Build and push images manually:
   ```bash
   # Backend
   cd backend
   docker build -t yourusername/project-2-iac-backend:latest .
   docker push yourusername/project-2-iac-backend:latest

   # Frontend
   cd frontend
   docker build -t yourusername/project-2-iac-frontend:latest .
   docker push yourusername/project-2-iac-frontend:latest
   ```

2. On your server:
   ```bash
   # Pull latest images
   docker pull yourusername/project-2-iac-backend:latest
   docker pull yourusername/project-2-iac-frontend:latest

   # Update docker-compose.yml to use specific tags if desired
   # Or just restart with latest
   docker-compose pull
   docker-compose up -d --remove-orphans
   ```

## 🐛 Troubleshooting

### Common Issues

#### "Database connection error" in backend logs
- Check that the PostgreSQL service is running (`docker ps` should show the db container)
- Verify the backend can reach the db container: `docker exec backend_container nc -z db 5432`
- Check the `.env` file in the backend container: `docker exec backend_container cat .env`
- Ensure the postgres service is healthy: `docker exec db_container pg_isready -U postgres`

#### Frontend cannot connect to backend
- Check browser console for errors
- Verify the proxy is working in development: `http://localhost:5173/api/users` should return data
- In production, ensure the Nginx configuration is correct
- Check that the backend service is running and accessible

#### Docker build fails
- Check that you have Docker version 20.10+ for BuildKit features
- Ensure you have enough disk space and memory
- Try clearing Docker's build cache: `docker builder prune`

#### GitHub Actions deployment fails
- Verify all secrets are set correctly
- Check that the SSH key has access to the server
- Ensure the server has Docker and Docker Compose installed
- Check the server logs for any error messages

### Logs and Debugging

- View all service logs: `docker-compose logs -f`
- View specific service logs: `docker-compose logs -f backend`
- Execute a shell in a container: `docker-compose exec backend sh`
- Check running containers: `docker-compose ps`

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Vite](https://vitejs.dev/) for the fast frontend tooling
- [Express.js](https://expressjs.com/) for the robust backend framework
- [PostgreSQL](https://www.postgresql.org/) for the reliable database
- [Docker](https://www.docker.com/) for containerization
- [GitHub Actions](https://github.com/features/actions) for CI/CD

---

Happy coding! 🎉 If you have any questions or issues, please open an issue in the repository.