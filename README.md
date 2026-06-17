# TeleRisk AI - Telecom Customer Churn Analytics Dashboard

An interactive, high-fidelity customer churn dashboard designed for telecom executives, data analysts, and support managers. Built as a single-page React application powered by Vite, this project integrates dynamic business intelligence analytics, individual customer profiles, an explainable machine learning model sandbox, and batch CSV predictions.

---

## 🌟 Key Features

1. **Executive Dashboard Analytics**
   - High-level KPIs tracking: Total Active Subscribers, Average Churn Rate, High Risk Count, and Revenue-weighted Monthly Impact At Risk ($\sum \text{Charges} \times \text{Churn Probability}$).
   - **Risk Tier Distribution**: Grouping customers into Low (0-34%), Medium (35-69%), and High (70-100%) risk buckets.
   - **Model Driver Explainability**: Horizontal bar chart visualizing the mathematical log-odds impact of coefficients in the Logistic Regression model.
   - **Contract Term & Service Breakdown**: Highlighting risk patterns across contract categories and product choices (Fiber Optic vs DSL vs Voice only).

2. **Fuzzy Search Customer Directory**
   - Filter subscribers instantly by typing name or ID.
   - Categorize columns by risk tier, contract type, and internet plan.
   - Click a subscriber row to trigger a visual slide-over detailed panel.

3. **Slide-Over Health Card**
   - Circular SVG gauge animating churn risk percentage.
   - Explainable AI section outlining the top positive and negative churn drivers for that specific account.
   - Checklist showing subscribed services.
   - **Generative Call Playbook**: Dynamic script drafts designed to guide customer support reps during retention calls, adjusting loyalty discount offers and features based on their actual bill and tenure.

4. **What-If Churn Simulator**
   - Sandbox controls enabling users to adjust tenure, monthly charges, contract lengths, payment setups, and protection features.
   - Watch the churn risk change **instantly** to evaluate how service modifications or contract lock-ins protect billing retention.

5. **Batch CSV Predictor**
   - Drag-and-drop file uploader to load bulk subscriber sheets.
   - Executes batch ML predictions, builds a clean UI evaluation log, and exports results as a new annotated `.csv` sheet.

---

## 📐 Churn Mathematical Model

The app implements a real-world mathematical prediction engine modeled off empirical logistic regression coefficients from standard telecom datasets. The probability of churn $P(y=1)$ is computed as:

$$z = -0.9 - 0.038(\text{Tenure}) + 1.25(\text{Month-to-month}) - 1.65(\text{Two-year}) + 0.75(\text{Fiber Optic}) - 0.35(\text{Security}) - 0.45(\text{Tech Support}) + \dots$$

$$P(\text{Churn}) = \frac{1}{1 + e^{-z}}$$

---

## 🛠️ Installation & Run Commands

Ensure you have Node.js (v18+) installed.

### 1. Install Dependencies
Navigate to the directory and install node packages:
```bash
npm install
```

### 2. Run Local Development Server
Start the Vite developer pipeline:
```bash
npm run dev
```
The server will boot and open the app in your default browser at `http://localhost:3000`.

### 3. Build for Production Submission
Compile and bundle minified production assets:
```bash
npm run build
```
Vite will compile files and output them inside the `/dist` directory. This folder is standalone and ready to be zipped/submitted or deployed directly to static web hosts (Netlify, Vercel, AWS S3).

### 4. Preview Production Build
Preview the compiled build locally:
```bash
npm run preview
```
