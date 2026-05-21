# 📡 Telecom Outage Commander (Autonomous Content-to-Action Agent)

An Agentic AI System built for the hackathon using the **Google Antigravity** platform to orchestrate reasoning, handle context ingestion, make decisions, and simulate execution outcomes.

---

## 🏆 Challenge Scenario: Telecom Incident Management

* **Core Pain Point**: In modern Network Operations Centers (NOCs), incident responders are flooded with noisy, unstructured data (SNMP alarm storms, customer support tickets, and social media outrage feeds) during outages. Manually connecting these dots delays repair dispatch times, leading to severe SLA financial penalties.
* **Solution**: An autonomous agentic system that ingests raw streams, extracts semantic signals, determines root causes, drafts mitigation plans, executes mock dispatch APIs, coordinates with field technicians via a mobile app, and notifies customers proactively.

---

## 🏗️ System Architecture & Workflow

The system is organized into a React + Vite single-page application representing a side-by-side **NOC Web Control Panel** and a **Field Technician Mobile App Simulator**.

*   **Mapping Integration**: Utilizes `leaflet` and `react-leaflet` to render a real geographic map centered on Lahore, Pakistan, plotting dynamic technician movement via Lat/Lng interpolation.
*   **Mobile Wrapper**: Employs Ionic Capacitor (`@capacitor/android`) for seamless cross-compilation into a responsive native Android APK.

```mermaid
graph TD
    A[Unstructured Inputs: Alarms + Tweets] --> B[Antigravity Ingestion Agent]
    B --> C[Antigravity Insight Agent]
    C --> D[Antigravity Impact Analyzer]
    D --> E[Antigravity Action Generator]
    E --> F[Antigravity Execution Agent]
    F -->|Mock NMS Ticket & Field Dispatch| G[Field Tech Mobile App]
    F -->|Mock SMS Gateway| H[Subscriber Notification]
    G -->|Interactive Tasks Splice / Test| I[Outage Restored]
    I -->|Telemetry Callback| J[Healthy NOC State]
```

### 🤖 Developed Agents & Roles
1. **Ingestion Agent**: Sanitizes and structures messy text inputs (extracts keywords, coordinates, timestamps).
2. **Insight Agent**: Connects disjointed alerts. Correlates the cell site telemetry with geotagged social media outrage to isolate the fault center (e.g. Chelsea Node B).
3. **Impact Analyzer**: Gauges real-world impact (15,000 users offline, 12 down tower sectors) and evaluates contract terms to project SLA breach financial risk ($18,000/hr).
4. **Action Generator**: Selects playbooks. Recommends dispatching nearest crew, routing traffic, and starting subscriber alerts.
5. **Execution Agent**: Operates external tool commands:
   - Registers Ticket `#INC-9823` in the Network Management System (NMS).
   - Generates and dispatches a digital job card to the Field Tech's phone.
   - Triggers the customer SMS Gateway broadcast.

---

## ⚙️ Simulated APIs & Integrations

* **NMS API**: Simulated REST call to create and track tickets, returning incident numbers.
* **SMS Gateway API**: Broadcasts localized SMS notifications to users inside the geofenced outage radius.
* **Workforce Routing API**: Allocates tasks to the nearest available crew and tracks real-time GPS coordinates.
* **Optical Diagnostic Callback**: Receives telemetry diagnostics from the field technician's OTDR tester to confirm line restoration before updating NOC state.

---

## 🚀 Running Locally

### Prerequisites
* **Node.js** (v18 or higher recommended)
* **npm**

### Installation
1. Clone this repository to your local directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Launch the local Vite development server:
   ```bash
   npm run dev
   ```
4. Click the local server link in the terminal (usually `http://localhost:5173`) to view the interactive dashboard.

---

## 📱 Packaging & Compiling the Mobile APK

The project is pre-configured with **Ionic Capacitor** to compile into a native Android application.

To build the native Android project and generate the `.apk` file:
1. Re-build the production assets:
   ```bash
   npm run build
   npx cap sync
   ```
2. Open the project in Android Studio:
   ```bash
   npx cap open android
   ```
3. Build the APK inside Android Studio:
   * Select **Build** -> **Build Bundle(s) / APK(s)** -> **Build APK(s)**.
   * Once built, click **Locate** to copy the resulting `.apk` file, upload it to Google Drive, and share the link in your deliverables.

---

## 📝 Unstructured Input Format Guide

The agent system is built to process raw, unstructured text strings—similar to what you would export from a standard Network Management System merged with social feeds. 

**The ideal input format contains:**
1. **Timestamp & System Trigger**: How the log starts (e.g., `ALARM STORM ALERT -- 14:15:02 PKT`)
2. **Raw Telemetry**: Diagnostic text straight from the machine (e.g., `Site LHR-147: backhaul fiber link status: DOWN (LOS)`)
3. **External Context**: Social media tags, customer complaint tickets, or manual field reports.

### Example Scenario Input (Fiber Cut)
```text
ALARM STORM ALERT -- 14:15:02 PKT
Site LHR-147: backhaul fiber link status: DOWN (LOS)
Telemetry: multiple sectors down, power alarm critical. 340+ RRUs unreachable.
Geotarget: Allama Iqbal Rd Node Vault B.
Social Sentiment Trigger: 45 customer complaints in last 10 mins: '@TeleCoX internet is completely dead near Allama Iqbal Rd!'
```

The **Ingestion Agent** naturally parses this text into a JSON payload which is subsequently passed to the Insight, Impact, and Action agents.

---

## 🧠 Antigravity Trace Logs
All step-by-step reasoning runs, implementation plans, and walkthrough logs generated during development are archived in the App Data folder:
`C:\Users\unequ\.gemini\antigravity\brain\860803fc-8d9f-45c7-872b-fa076214ac68\`
* **Implementation Plan**: `implementation_plan.md`
* **Task Checklist**: `task.md`
* **Walkthrough Document**: `walkthrough.md`
* **Raw Transcript Logs**: `.system_generated/logs/transcript.jsonl`

