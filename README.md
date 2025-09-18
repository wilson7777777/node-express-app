# CI/CD Pipeline for a Node.js Application on AWS EKS

This project demonstrates a complete automated Continuous Integration and Continuous Deployment (CI/CD) pipeline for a simple Node.js application. The pipeline is triggered by a Git push and handles the entire process from code commit to deployment on a Kubernetes cluster.

## Features

* **Automated Workflow:** A single Git push to the `master` branch triggers the entire pipeline.
* **Dockerization:** The Node.js application is packaged into a Docker container.
* **Container Registry:** The Docker image is stored in a private Amazon Elastic Container Registry (ECR) repository.
* **Orchestration:** The application is deployed and managed on an Amazon Elastic Kubernetes Service (EKS) cluster.
* **Publicly Accessible:** The application is exposed to the internet via an AWS Load Balancer.

## Technologies Used

* **Node.js (Express):** The application framework.
* **Docker:** For containerization.
* **Git:** For version control.
* **GitHub Actions:** The CI/CD automation tool.
* **Amazon Web Services (AWS):**
    * **EKS:** Elastic Kubernetes Service.
    * **ECR:** Elastic Container Registry.
* **Kubernetes:** For container orchestration.
* **kubectl:** Kubernetes command-line tool.

## CI/CD Pipeline Workflow

The pipeline is defined in `.github/workflows/ci-cd.yml` and is a multi-stage process that runs on GitHub's cloud.

1.  **Checkout Code:** The workflow fetches the latest code from the repository.
2.  **AWS Authentication:** Authenticates with AWS using secrets stored in the repository.
3.  **Docker Build & Push:** Builds the Docker image based on the `Dockerfile` and pushes the tagged image to the `my-node-app` ECR repository.
4.  **Kubernetes Deployment:** Uses `kubectl` to update the existing Kubernetes deployment to pull the new image and deploys it to the EKS cluster.
5.  **Service Exposure:** Ensures the application is publicly accessible via the LoadBalancer service.

## How to Access the Application

After a successful pipeline run, the application is live and accessible via a public IP address. To find the address, run the following command in your terminal:

```bash
kubectl get service
