# Render Deployment Guide 🚀

This guide explains how to deploy the PriceDrop application to **Render.com** using the unified server approach (Backend + Frontend on a single service).

## 1. Prepare your GitHub Repository
Ensure your latest changes are pushed to GitHub, including the `deploy.sh` script and the updated `backend/server.js`.

## 2. Create a New Web Service on Render
1.  Log in to [Render](https://dashboard.render.com/).
2.  Click **New +** and select **Web Service**.
3.  Connect your GitHub repository.

## 3. Configure the Service
Set the following values in the creation form:

| Setting | Value |
| :--- | :--- |
| **Name** | `pricedrop-tracker` (or your choice) |
| **Environment** | `Node` |
| **Build Command** | `npm run build` |
| **Start Command** | `npm start` |

## 4. Set Environment Variables
Click the **Advanced** button or go to the **Environment** tab and add the following:

| Variable | Value |
| :--- | :--- |
| `NODE_ENV` | `production` |
| `MONGODB_URI` | `mongodb+srv://...` (Your MongoDB Atlas URI) |
| `EMAIL_USER` | `your-email@gmail.com` |
| `EMAIL_PASS` | `your-app-password` |
| `PORT` | `10000` (Render's default, or leave blank) |

## 5. MongoDB Atlas Setup
Ensure your MongoDB Atlas cluster allows connections from Render:
1.  Go to **Network Access** in MongoDB Atlas.
2.  Add an entry for `0.0.0.0/0` (Allow all) since Render's IP addresses can change.

## 6. Verification
Once the build finishes:
1.  Open the URL provided by Render (e.g., `https://pricedrop-tracker.onrender.com`).
2.  The website should load, and you can start tracking products.
3.  Check the **Logs** tab in Render to ensure the Cron Job has started:
    *   `✅ MongoDB Connected`
    *   `Cron job scheduled: checks every 6 hours.`

---

### Why this setup?
By using this unified setup, you only pay for **one** Web Service on Render. The backend handles the cron jobs, the database connection, and serves the frontend assets simultaneously.

### Need Help?
If the build fails, check that `deploy.sh` has the correct paths. The script should:
1.  Build the frontend to `frontend/dist`.
2.  Install backend dependencies.
3.  Start the server.
