# DevOps Internship Task 1 – Automated CI/CD Pipeline

![Project](https://img.shields.io/badge/Project-DevOps%20Internship-blue)
![Node.js](https://img.shields.io/badge/Node.js-22-green)
![Docker](https://img.shields.io/badge/Docker-Containerization-blue)
![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-black)

## Project Overview

This project demonstrates an automated Continuous Integration and Continuous Deployment (CI/CD) pipeline using **GitHub Actions and Docker**.

A Node.js application is integrated with GitHub Actions to automate dependency installation, testing, Docker image creation, and publishing the image to Docker Hub.

The main objective is to understand how DevOps tools automate application build, testing, and containerization.

## Technologies Used

- **Node.js** – Application runtime
- **Express.js** – Backend framework
- **Git** – Version control
- **GitHub** – Source code management
- **GitHub Actions** – CI/CD automation
- **Docker** – Containerization
- **Docker Hub** – Container image registry
- **Linux / Ubuntu** – Development environment

## Project Architecture

```text
       Developer
           |
           v
      Git Commands
           |
           v
       GitHub
           |
           v
    GitHub Actions
           |
           v
   Install Dependencies
           |
           v
       Run Tests
           |
           v
    Build Docker Image
           |
           v
      Docker Hub
           |
           v
    Container Image
```

## CI/CD Pipeline Workflow

1. Developer makes changes to the Node.js application.
2. Code is pushed to the GitHub repository.
3. GitHub Actions automatically triggers the workflow.
4. Dependencies are installed.
5. Application tests are executed.
6. Docker image is built.
7. Docker image is pushed to Docker Hub.

## Project Structure

```text
devops-internship-task-1/
│
├── .github/
│   └── workflows/
│
├── screenshots/
│
├── test/
│
├── .dockerignore
├── .gitignore
├── Dockerfile
├── app.js
├── package.json
├── package-lock.json
└── README.md
```

## Run the Application Locally

### 1. Clone the Repository

```bash
git clone https://github.com/rahulguthi033-tech/devops-internship-task-1.git
```

### 2. Navigate to the Project

```bash
cd devops-internship-task-1
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Tests

```bash
npm test
```

### 5. Start the Application

```bash
npm start
```

Access the application at:

```text
http://localhost:3000
```

## Docker Implementation

### 1. Build Docker Image

```bash
docker build -t devops-internship-task-1:v1 .
```

### 2. Check Docker Images

```bash
docker images
```

### 3. Run Docker Container

```bash
docker run -d -p 3000:3000 --name devops-app devops-internship-task-1:v1
```

### 4. Check Running Containers

```bash
docker ps
```

### 5. Access the Application

```text
http://localhost:3000
```

## Project Screenshots

### 1. Application Running Successfully

![Application](https://github.com/rahulguthi033-tech/devops-internship-task-1/blob/main/screenshots/application-running.png)

### 2. GitHub Actions CI/CD Pipeline

![GitHub Actions](https://github.com/rahulguthi033-tech/devops-internship-task-1/blob/main/screenshots/github-actions-success.png)

### 3. Docker Image Build

![Docker Build](https://github.com/rahulguthi033-tech/devops-internship-task-1/blob/main/screenshots/docker-image-build.png)

### 4. Docker Hub Image

![Docker Hub](https://github.com/rahulguthi033-tech/devops-internship-task-1/blob/main/screenshots/docker-hub-image.png)

## Key Learnings

- Understanding CI/CD pipeline concepts.
- Managing source code using Git and GitHub.
- Automating workflows using GitHub Actions.
- Running application tests.
- Creating Docker images using Dockerfiles.
- Running applications inside Docker containers.
- Understanding Docker Hub image publishing.
- Understanding the end-to-end DevOps workflow.

## Project Status

**Successfully Completed**

This project was completed as part of my DevOps Internship learning activities.

## Author

**Rahul Guthi**

Aspiring DevOps and Cloud Engineer

- GitHub: https://github.com/rahulguthi033-tech
- Project Repository: https://github.com/rahulguthi033-tech/devops-internship-task-1

---

⭐ If you find this project useful, feel free to star the repository!
