# Project Handover: Network Outage Commander (Insight → Action System)

## 1. Project Overview
This project is an **Autonomous Content-to-Action Agent System** built for the telecommunications sector. It satisfies the core requirements of ingesting unstructured data, extracting insights, analyzing implications, generating actionable recommendations, and simulating execution. 

The system relies on **Google Antigravity** as the simulated reasoning core, demonstrating the progression from raw unstructured telemetry/social sentiment into real-world automated actions (dispatching crews, sending SMS).

## 2. Architecture & Tech Stack
*   **Framework**: React (Vite)
*   **Styling**: Vanilla CSS (Dark mode, glassmorphism, responsive mobile-first views)
*   **Mapping**: Leaflet + React-Leaflet (Real geographic data centered on Lahore, Pakistan)
*   **Mobile Wrapper**: Ionic Capacitor (`@capacitor/android`)

## 3. Project Structure
The repository is structured as a monolithic frontend with dual-pane layout:
*   `src/App.jsx`: The main state machine and orchestrator. It manages the agent progression stages (`idle` → `ingesting` → `analyzing` → `ready-to-act` → `executing` → `in-progress` → `resolving` → `resolved`).
*   `src/components/InteractiveMap.jsx`: The NOC map featuring Leaflet integration, Lat/Lng markers (Allama Iqbal Rd, Paragon City, Gulberg, Model Town, Johar Town, DHA Phase 8), and dynamic geographic technician interpolation.
*   `src/components/AgentTrace.jsx`: The component that visually renders the agentic chain-of-thought (Ingest, Insight, Impact, Action, Execute).
*   `src/components/MobileSimulator.jsx`: Renders the mocked mobile device UI for Field Techs and Subscriber SMS.
*   `src/index.css`: Contains all styling tokens, animations, and the critical `@media` query (`max-width: 768px`) that strips the desktop UI when deployed on native mobile devices.
*   `android/`: The compiled native Android Studio project used by Capacitor.

## 4. How to Run Locally (Web Dashboard)
1.  Navigate to the project root: `c:\Users\unequ\OneDrive\Desktop\Shamal`
2.  Install dependencies: `npm install`
3.  Start the dev server: `npm run dev`
4.  Open the localhost URL in your browser.

## 5. Mobile Application (Android APK)
The web application is fully bundled as a native Android app using Capacitor. When viewed on a mobile device, the layout seamlessly collapses into a mobile-first app, allowing you to toggle between NOC Control, Field Tech App, and Subscriber views.

*   **Compiled APK Location**: 
    `c:\Users\unequ\OneDrive\Desktop\Shamal\android\app\build\outputs\apk\debug\app-debug.apk`

**To Re-Compile the APK manually:**
1.  Compile the web assets: `npm run build`
2.  Sync to Android: `npx cap sync`
3.  Open Android Studio (optional): `npx cap open android`
4.  Build via CLI: `cd android && gradlew assembleDebug`

## 6. How the System Works (Unstructured Input Format)
The system is designed to ingest raw, unstructured text. This text is typically a mix of raw SNMP telemetry, NMS alerts, and social media sentiment.

**Sample Format:**
```text
[SYSTEM HEADER] -- [TIME]
Site [ID]: [ERROR COMPONENT] status: [STATE]
Telemetry: [METRICS LIKE POWER, DOWN SECTORS, PACKET LOSS, DB REFLECTIVITY]
Geotarget: [LOCATION / AREA]
Social Sentiment Trigger: [NUMBER] complaints in last 10 mins: '[TWEET OR SUPPORT CALL SUMMARY]'
```

**Example Scenario 1 (Fiber Cut):**
```text
ALARM STORM ALERT -- 14:15:02 PKT
Site LHR-147: backhaul fiber link status: DOWN (LOS)
Telemetry: multiple sectors down, power alarm critical. 340+ RRUs unreachable.
Geotarget: Allama Iqbal Rd Node Vault B.
Social Sentiment Trigger: 45 customer complaints in last 10 mins: '@TeleCoX internet is completely dead near Allama Iqbal Rd!'
```

**Example Scenario 2 (Congestion):**
```text
KPI TRIGGER -- 17:30:11 PKT
Site PRG-089: PRB utilization spike (97% average)
Telemetry: connection success rate dipped to 82% (threshold: 95%). Packet drop rate: 4.8%
Geotarget: Paragon City Sector 3.
Social Sentiment Trigger: '@TeleCoX speeds are unusable near Paragon City! Can't load map'
```

## 7. Next Steps & Extensibility
*   **Backend Integration**: The current agent traces and stages are simulated synchronously in `App.jsx`. The next phase would be extracting this logic into a real Python/FastAPI backend utilizing `google-genai` SDK or LangChain.
*   **Database**: Connecting actual network topologies from a database instead of hardcoding Lat/Lng arrays in the frontend.
*   **Authentication**: Adding JWT/OAuth to secure the NOC dashboard.
