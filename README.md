Intern ID- CITS2218


# 📡 TeleRisk AI — Telecom Customer Churn Analytics

> An enterprise-grade, single-page React dashboard for telecom companies to predict, analyze, and act on customer churn risk using an explainable logistic regression ML model.

![Tech Stack](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?style=flat&logo=vite)
![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat&logo=chartdotjs)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## 🌟 Features

### 1. 📊 Executive Analytics Dashboard
- **4 Live KPI cards** — Active Accounts, Average Churn Rate, High Risk Subscribers, Monthly Revenue At Risk
- **Risk Tier Distribution** chart — Low / Medium / High customer breakdown
- **Model Driver Explainability** — Horizontal bar chart showing log-odds impact of each ML coefficient
- **Contract & Service Breakdown** — Risk patterns across contract types and internet plans

### 2. 🔍 Customer Directory
- Fuzzy search by name or customer ID
- Filter by **risk tier**, **contract type**, and **internet service**
- Click any row to open the detailed **slide-over health card**

### 3. 🪟 Customer Health Slide-Over
- **Circular SVG gauge** animating the churn probability percentage
- **Explainable AI section** — top risk & protective factors for that specific account
- Active services checklist
- **AI Retention Call Playbook** — dynamically generated agent scripts with tailored discount offers based on tenure and billing

### 4. 🧪 What-If Churn Simulator
- Adjust tenure, monthly charges, contract type, payment method, and add-on services via sliders and toggles
- Churn risk updates **in real-time** — great for testing retention strategies before deployment

### 5. 📂 Batch CSV Predictor
- **Drag-and-drop** file uploader for bulk subscriber CSV files
- Runs ML predictions **off the main thread** via a Web Worker (no UI freezing)
- Live progress bar during processing
- Export annotated results as a new `.csv` file

---

## 🤖 Churn Prediction Model

The app uses a logistic regression model calibrated on the industry-standard Telco Customer Churn dataset.

**Logit function:**

```
z = -0.9
  - 0.038 × Tenure
  + 1.25  × (Month-to-month contract)
  - 1.65  × (Two-year contract)
  + 0.75  × (Fiber Optic internet)
  - 0.35  × (Online Security add-on)
  - 0.45  × (Tech Support add-on)
  + 0.40  × (Electronic check payment)
  + 0.008 × Monthly Charges
  + ...
```

**Churn probability:**
```
P(Churn) = 1 / (1 + e^(-z))
```

| Probability Range | Risk Tier |
|---|---|
| 0% – 34% | 🟢 Low |
| 35% – 69% | 🟡 Medium |
| 70% – 100% | 🔴 High |

---

## 🗂️ Project Structure

```
telecom-churn-analytics/
├── public/
│   └── sample-customers.csv      # Template CSV for batch uploads
├── src/
│   ├── components/
│   │   ├── DashboardView.jsx     # Analytics charts & KPI section
│   │   ├── DirectoryView.jsx     # Searchable customer table
│   │   ├── CustomerModal.jsx     # Slide-over health card panel
│   │   ├── SimulatorView.jsx     # What-If sandbox simulator
│   │   └── BatchView.jsx         # CSV upload & batch predictor
│   ├── data/
│   │   └── mockDatabase.js       # 105-customer generated dataset
│   ├── models/
│   │   └── churnModel.js         # Logistic regression prediction engine
│   ├── workers/
│   │   └── batchWorker.js        # Web Worker for off-thread CSV processing
│   ├── App.jsx                   # Root layout, routing, global KPIs
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Full design system & component styles
├── index.html
├── vite.config.js
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** v9 or higher

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Racchii/Telecom-Customer-Churn.git
cd Telecom-Customer-Churn

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

### Other Commands

```bash
# Build for production
npm run build

# Preview the production build locally
npm run preview
```

---

## 📋 Batch Upload CSV Format

Download the template from the app or use the following column structure:

| Column | Example |
|---|---|
| `customerId` | 5621-TRQWB |
| `name` | Sarah Jenkins |
| `gender` | Female |
| `tenure` | 12 |
| `contract` | Month-to-month |
| `internetService` | Fiber optic |
| `phoneService` | Yes |
| `multipleLines` | No |
| `onlineSecurity` | No |
| `onlineBackup` | Yes |
| `deviceProtection` | No |
| `techSupport` | No |
| `streamingTV` | Yes |
| `streamingMovies` | No |
| `paperlessBilling` | Yes |
| `paymentMethod` | Electronic check |
| `monthlyCharges` | 75.50 |

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI components & state management |
| **Vite 5** | Build tool & dev server |
| **Chart.js 4** | Analytics charts & visualizations |
| **Web Workers** | Off-thread CSV processing (no UI freeze) |
| **Vanilla CSS** | Custom design system with dark/light themes |

---

## 📄 License

This project is licensed under the **MIT License**.

---

<p align="center">Built with ❤️ by <a href="https://github.com/Racchii">Racchii</a></p>
