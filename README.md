# Cloud-Native Image Gallery (Serverless Portfolio)

A production-ready serverless application demonstrating event-driven architecture, cloud storage, and automated image processing.

## 🏗️ Architecture

- **S3 (Storage)**: Sources and processed thumbnails.
- **Lambda (Compute)**: Python-based image processing (Resizing).
- **DynamoDB (Database)**: Image metadata for quick gallery retrieval.
- **API Gateway (API)**: REST interface for the frontend.
- **Terraform (IaC)**: Automated environment provisioning.
- **React (Frontend)**: Premium gallery UI.

## 🛠️ Deployment (Free / LocalStack)

This project is optimized for **LocalStack**, allowing you to run a full AWS environment locally for $0.

### 1. Prerequisites
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) (Started)
- [LocalStack CLI](https://docs.localstack.cloud/getting-started/installation/): `pip install localstack`
- Terraform & AWS CLI (Installed previously)

### 2. Start LocalStack
```bash
localstack start -d
```

### 3. Infrastructure (Terraform)
The `infra/main.tf` is configured to point to `localhost:4566`.
```bash
cd infra
terraform init
terraform apply -auto-approve
```

### 4. Frontend
```bash
cd frontend
npm run dev
```

## 🌟 Key Cloud Concepts Demonstrated
- **Local Dev Loop**: Using LocalStack to avoid cloud costs.
- **Event-Driven Design**: S3 triggers Lambda automatically.
- **Infrastructure as Code**: Entire stack defined in code.
- **Event-Driven Design**: S3 triggers Lambda automatically.
- **Infrastructure as Code**: Entire stack defined in code.
- **Serverless Scaling**: No servers to manage; pays only for usage.
- **IAM Best Practices**: Least-privilege access roles.
