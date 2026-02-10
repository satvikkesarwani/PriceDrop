# PriceDrop Tracker 📉

PriceDrop is a high-performance, full-stack price monitoring solution designed to help users never overpay on Amazon and Flipkart. Using automated scraping and intelligent alerting, it provides a seamless "set and forget" experience for deal hunters.

---

## 🌟 Key Features

### 📊 Modern Tracking Dashboard
A centralized, glassmorphism-inspired interface where you can monitor multiple products at a glance. Each item is presented with its current price, target threshold, and a visual history of price movements.

### 🎯 Intelligent Alerting System
- **Precision Tracking**: Set your exact target price down to the rupee.
- **Instant Notifications**: Receive immediate email alerts the second a price drop is detected.
- **Auto-Pausing**: Tracking automatically pauses once an alert is triggered to save resources.

### 🔄 Powerful Backend Automation
- **Scheduled Checks**: Robust cron jobs run every 6 hours to ensure your data is always fresh.
- **Scalable Scraping**: Optimized scraping logic for Amazon and Flipkart that bypasses common rate-limiting issues.
- **Data Persistence**: Full historical price logging for every product you track.

### 🌍 Deployment Ready
- **One-Click Deploy**: Includes a `deploy.sh` script for unified production builds.
- **Production Server**: Express backend is configured to serve the lightning-fast Vite frontend.

---

## 🏗 System Architecture

```mermaid
graph TD
    A[User] -->|Browser| B(React Frontend)
    B -->|API Requests| C[Express Backend]
    C -->|Store/Retrieve| D[(MongoDB)]
    C -->|Scheduled Task| E[Node-Cron Service]
    E -->|Scrape| F[Amazon/Flipkart]
    F -->|Return Price| E
    E -->|Notify| G[Nodemailer]
    G -->|Email Alert| A
```

---

## 🛠 Technical Stack

| Category | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite, Framer Motion, Tailwind CSS, Lucide Icons |
| **Backend** | Node.js, Express, Mongoose, Node-Cron, Nodemailer |
| **Database** | MongoDB Atlas |
| **Styling** | Modern CSS with Glassmorphism and Custom Animations |
| **API** | RESTful API with Axios for frontend communication |

---

## 📂 Project Structure

```text
PriceDrop/
├── backend/
│   ├── controllers/    # Request handling logic
│   ├── models/         # MongoDB Schemas (Product, User, PriceLog)
│   ├── routes/         # API Endpoint definitions
│   ├── services/       # Business logic (Scraper, Email, Cron, DB)
│   └── tests/          # Backend verification scripts
├── frontend/
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── pages/      # View components (Home, Status, Login)
│   │   └── services/   # Client-side API integration
├── deploy.sh           # Unified production deployment script
└── deployment.md       # Detailed setup and hosting instructions
```

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: v18+
- **Database**: A MongoDB Atlas cluster
- **Email**: A Gmail account (with App Password enabled)

### 2. Installation
```bash
git clone https://github.com/satvikkesarwani/PriceDrop.git
cd PriceDrop
```

### 3. Environment Configuration
Create a `.env` file in the `backend/` directory:
```env
MONGODB_URI=your_mongodb_uri
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
PORT=5000
```

### 4. Running the Application

**Development Mode (Live Reloading)**
- **Backend**: `cd backend && npm install && node server.js`
- **Frontend**: `cd frontend && npm install && npm run dev`

**Production Mode (Pre-built)**
```bash
chmod +x deploy.sh
./deploy.sh
```

---

## 🤝 Contribution Guidelines

We welcome contributions! To maintain code quality:
1. Ensure all new features are covered by a test script in `backend/tests/`.
2. All UI components should use the established design system in `UIComponents.jsx`.
3. Follow the Git flow: `feature/branch-name` -> Pull Request.

---
Built by **Satvik Kesarwani**
*(Inspired by modern utility apps and high-performance trading tools)*
