# Deployment Guide

This document provides instructions on how to deploy the PriceDrop application to a production environment.

## Prerequisites

- **Node.js**: Version 18 or higher.
- **MongoDB**: A running MongoDB instance (e.g., MongoDB Atlas).
- **Email Service**: Credentials for an SMTP server or email service (for price drop alerts).

## Environment Variables

Ensure the following environment variables are set in your production environment:

| Variable | Description | Example |
| :--- | :--- | :--- |
| `MONGODB_URI` | MongoDB connection string | `mongodb+srv://...` |
| `PORT` | Port for the backend server | `5000` |
| `NODE_ENV` | Environment mode | `production` |
| `EMAIL_USER` | Email address for alerts | `alerts@example.com` |
| `EMAIL_PASS` | Password/App Password for email | `your-app-password` |

## Deployment Steps

### 1. Build the Frontend
Navigate to the `frontend` directory and build the production assets:
```bash
cd frontend
npm install
npm run build
```
This will create a `dist` folder containing the optimized frontend code.

### 2. Prepare the Backend
Navigate to the `backend` directory and install dependencies:
```bash
cd backend
npm install
```

### 3. Run the Application
The backend is configured to serve the frontend from `../frontend/dist` when `NODE_ENV=production`. Start the server:
```bash
NODE_ENV=production npm start
```

## One-Click Deployment Script
You can use the provided root-level script to automate the entire process:
```bash
./deploy.sh
```

## Troubleshooting

### Proxy Issues
In production, the frontend and backend run on the same port. The frontend makes API calls to `/api/`, which are handled by the Express server. Ensure the `VITE_API_URL` is **not** set in your production environment to allow relative pathing.

### Database Connection
If the server fails to start, verify that your `MONGODB_URI` is correct and that the IP address of your production server is whitelisted in MongoDB Atlas.

### Email Alerts
Ensure you are using an "App Password" if you are using Gmail, as standard passwords will be rejected.
