# PriceDrop Tracker: In-Depth Project Overview 🚀

## 1. Project Vision
PriceDrop Tracker is a high-availability utility designed to bridge the gap between price fluctuations on major e-commerce platforms (Amazon, Flipkart) and consumer action. The project emphasizes **automation**, **user-centric design**, and **reliable data extraction**.

---

## 2. Technical Stack Deep-Dive

### Frontend (The Dashboard)
- **Framework**: React 19 with Vite for ultra-fast builds and HMR.
- **State Management**: React Hooks (useState, useEffect) for localized state and Context API for global user sessions.
- **Animations**: `framer-motion` for high-end UI transitions, layout animations, and micro-interactions.
- **Styling**: Tailwind CSS for utility-first design, specifically implementing a **Glow & Glassmorphism** aesthetic.
- **Icons**: `lucide-react` for a consistent, modern icon set.

### Backend (The Engine)
- **Runtime**: Node.js with Express.
- **Database**: MongoDB Atlas using Mongoose ODM.
- **Task Scheduling**: `node-cron` for periodic price monitoring.
- **Messaging**: `nodemailer` for SMTP-based email alerts.
- **Scraping**: `axios` and `cheerio` for extracting structured data from HTML.

---

## 3. Architecture & Workflows

### System Architecture Diagram
```mermaid
graph LR
    subgraph Client
        SPA[React SPA]
    end
    subgraph "Backend (Render)"
        API[Express API]
        CRON[Cron Job Service]
        SCR[Scraper Engine]
        EML[Email Service]
    end
    subgraph "External"
        MDB[(MongoDB Atlas)]
        AMZ[Amazon/Flipkart]
        SMTP[Email Provider]
    end

    SPA <--> API
    API <--> MDB
    CRON --> SCR
    SCR --> AMZ
    SCR --> API
    CRON --> EML
    EML --> SMTP
```

### Core Logic Flows

#### A. Multi-Product Tracking Logic
Unlike simple tools that track one item per user, PriceDrop uses a **Compound Index** in MongoDB: `{ url: 1, email: 1 }`. 
- This allows **User A** and **User B** to track the same **iPhone 16** independently.
- User A might want an alert at ₹70,000, while User B waits for ₹65,000.
- The system manages these as distinct `Product` documents.

#### B. The Scraping Cycle
1. **Trigger**: Cron Job fires every 6 hours or user clicks "Check Now".
2. **Fetch**: Axios retrieves the HTML content of the product URL.
3. **Parse**: The Scraper engine uses 플랫폼-specific CSS selectors to find:
    - Product Title
    - Current Price (sanitized from currency symbols and commas)
    - Product Image
4. **Compare**: The system compares `currentPrice` against `targetPrice`.
5. **Action**: If `currentPrice <= targetPrice` and `isActive` is true, an alert is triggered.

---

## 4. Database Schema Design

### Product Collection
Stores the core tracking metadata.
```javascript
{
  url: String,          // Unique per email
  email: String,        // User identifier
  title: String,        // Scraped title
  image: String,        // Scraped image URL
  targetPrice: Number,  // User-defined threshold
  currentPrice: Number, // Last known price
  platform: String,     // 'amazon' | 'flipkart'
  isActive: Boolean,    // True if tracking is ongoing
  lastChecked: Date
}
```

### PriceLog Collection
Stores the historical data for the chart.
```javascript
{
  product: ObjectId,    // Ref to Product
  price: Number,
  checkedAt: Date
}
```

---

## 5. API Reference

### Auth & User
- `POST /api/user/login`: Direct login (email/name) or Clerk-integrated.

### Tracker Operations
- `POST /api/track`: Add a new URL and target price.
- `GET /api/status?email=...`: Fetch all products + history for a user.
- `POST /api/check-now`: Trigger an immediate scrape for a specific product ID.
- `DELETE /api/stop`: Permanently remove a tracking entry.

---

## 6. Unified Production Setup
In production, we use a **Single-Process Model** to save resources:
- The Express server acts as both the **API Provider** and the **Static File Server**.
- `app.use(express.static('../frontend/dist'))`: Serves the built React app.
- **Middleware Routing**: Any request not starting with `/api` is redirected to `index.html` to allow React Router to handle client-side navigation.

---

## 7. Security & Resilience
- **Environment Isolation**: Sensitive keys (DB, SMTP, Clerk) are kept out of the codebase using `.env`.
- **Error Boundaries**: Frontend handles API failures gracefully with user-friendly toast notifications.
- **Data Validation**: Backend validates URLs and price numbers before processing.

---
*Created as a Technical Reference for the PriceDrop Project.*
