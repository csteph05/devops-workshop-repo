# DevOps Workshop Example Repository for Practice

- 40th LSCS Research and Development

## Docker

### Simple Dockerfile

This approach uses a single-stage build. The resulting image will be larger because it contains all the development dependencies.

**Build the image:**
```bash
docker build -t devops-workshop-simple .
```

**Run the container:**
```bash
docker run -p 3000:3000 --name devops-workshop-api devops-workshop-simple
```

### Multi-stage Dockerfile

This approach uses a multi-stage build. The final image is much smaller as it only contains the necessary production code and dependencies.

**Build the image:**
```bash
docker build -t devops-workshop-multistage -f Dockerfile.multistage .
```

**Run the container:**
```bash
docker run -p 3000:3000 --name devops-workshop-api devops-workshop-multistage
```

## Docker Compose

Docker Compose simplifies container management, especially for multi-container applications. It uses a YAML file to configure the application's services.


**Build and run both containers (API and local DB):**
```bash
docker-compose up -d --build
```

**Stop and remove the containers:**
```bash
docker-compose down
```
