# Docker Full-Stack Application

A containerized full-stack application with a **Node.js (Express)** frontend and a **Flask (Python)** backend, connected using **Docker Compose**.

## Project Structure

```
Docker_YourName/
├── frontend/                # Node.js Express Frontend
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js
│   ├── views/
│   │   └── index.ejs
│   └── public/
│       └── style.css
├── backend/                 # Flask Backend
│   ├── Dockerfile
│   ├── app.py
│   └── requirements.txt
├── docker-compose.yaml      # Docker Compose configuration
├── .gitignore
└── README.md
```

## How to Run

### Prerequisites
- Docker & Docker Compose installed

### Steps

1. **Clone the repository:**
   ```bash
   git clone <your-github-repo-url>
   cd Docker_YourName
   ```

2. **Build and run with Docker Compose:**
   ```bash
   docker-compose up --build
   ```

3. **Access the application:**
   - Frontend: [http://localhost:3000](http://localhost:3000)
   - Backend API: [http://localhost:5000](http://localhost:5000)

4. **Stop the application:**
   ```bash
   docker-compose down
   ```

## Docker Hub

Push images to Docker Hub:

```bash
# Login to Docker Hub
docker login

# Tag and push frontend
docker tag docker_yourname-frontend <your-dockerhub-username>/frontend:latest
docker push <your-dockerhub-username>/frontend:latest

# Tag and push backend
docker tag docker_yourname-backend <your-dockerhub-username>/backend:latest
docker push <your-dockerhub-username>/backend:latest
```

## Technologies Used

- **Frontend:** Node.js, Express, EJS, Axios
- **Backend:** Python, Flask, Flask-CORS
- **Containerization:** Docker, Docker Compose
