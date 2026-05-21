import React, { useState, useEffect, useRef } from 'react';
import InteractiveMap from './components/InteractiveMap';
import MobileSimulator from './components/MobileSimulator';
import AgentTrace from './components/AgentTrace';

// Preset Scenario Unstructured Inputs
const PRESET_SCENARIOS = {
  'fiber-cut': {
    name: 'Scenario 1: Critical Fiber Cut (Allama Iqbal Rd, Lahore)',
    rawText: `ALARM STORM ALERT -- 14:15:02 PKT\nSite LHR-147: backhaul fiber link status: DOWN (LOS)\nTelemetry: multiple sectors down, power alarm critical. 340+ RRUs unreachable.\nGeotarget: Allama Iqbal Rd Node Vault B.\nSocial Sentiment Trigger: 45 customer complaints in last 10 mins: '@TeleCoX internet is completely dead near Allama Iqbal Rd!'`,
    metrics: {
      status: 'Outage P1',
      towers: '12 down',
      users: '15,000',
      slaRisk: 'Critical (92%)',
      penalty: '$18,000'
    }
  },
  'congestion': {
    name: 'Scenario 2: Paragon City Traffic Congestion',
    rawText: `KPI TRIGGER -- 17:30:11 PKT\nSite PRG-089: PRB utilization spike (97% average)\nTelemetry: connection success rate dipped to 82% (threshold: 95%). Packet drop rate: 4.8%\nGeotarget: Paragon City Sector 3.\nSocial Sentiment Trigger: '@TeleCoX speeds are unusable near Paragon City! Can't load map'`,
    metrics: {
      status: 'Degraded P2',
      towers: '1 degraded',
      users: '4,200',
      slaRisk: 'High (68%)',
      penalty: '$5,000'
    }
  }
};

const INITIAL_TRACES = [
  { id: 'ingest', agent: 'Ingestion', status: 'idle', message: 'Waiting for unstructured logs...' },
  { id: 'insight', agent: 'Insight', status: 'idle', message: 'Waiting for ingestion data...' },
  { id: 'impact', agent: 'Impact', status: 'idle', message: 'Waiting for correlation...' },
  { id: 'action', agent: 'Action', status: 'idle', message: 'Waiting for impact analysis...' },
  { id: 'execute', agent: 'Execution', status: 'idle', message: 'Waiting for action plan...' }
];

function App() {
  const [activeScenario, setActiveScenario] = useState(null);
  const [rawInputText, setRawInputText] = useState('');
  const [stage, setStage] = useState('idle'); // idle, ingesting, analyzing, ready-to-act, executing, in-progress, resolving, resolved
  const [traces, setTraces] = useState(INITIAL_TRACES);
  const [subscriberNotified, setSubscriberNotified] = useState(false);
  const [activeTab, setActiveTab] = useState('tech'); // 'noc' | 'tech' | 'customer'

  // Technician Coordinates (Lat/Lng)
  const techBase = { lat: 40.7300, lng: -74.0000 };
  const cutNode = { lat: 40.7450, lng: -74.0050 }; // Vault B location
  const [techPos, setTechPos] = useState(techBase);

  // Field Technician Job Tasks
  const [techTasks, setTechTasks] = useState([
    { id: 1, text: 'Locate and open Aggregation Vault B', completed: false },
    { id: 2, text: 'Clear physical debris & secure cabinet', completed: false },
    { id: 3, text: 'Splicing active 144-core fiber trunk', completed: false },
    { id: 4, text: 'Run OTDR reflectivity & dB loss diagnostic', completed: false },
    { id: 5, text: 'Confirm network backhaul signal lock', completed: false }
  ]);

  // Dashboard Live Metrics
  const [metrics, setMetrics] = useState({
    status: 'Healthy',
    towers: '0 down',
    users: '0',
    slaRisk: 'Low (0.2%)',
    penalty: '$0'
  });

  const animationRef = useRef(null);

  // Load Preset
  const handleSelectPreset = (key) => {
    setActiveScenario(key);
    setRawInputText(PRESET_SCENARIOS[key].rawText);
    resetSimulation();
  };

  // Reset Everything
  const resetSimulation = () => {
    setStage('idle');
    setTraces(INITIAL_TRACES);
    setSubscriberNotified(false);
    setTechPos(techBase);
    setTechTasks([
      { id: 1, text: 'Locate and open Aggregation Vault B', completed: false },
      { id: 2, text: 'Clear physical debris & secure cabinet', completed: false },
      { id: 3, text: 'Splicing active 144-core fiber trunk', completed: false },
      { id: 4, text: 'Run OTDR reflectivity & dB loss diagnostic', completed: false },
      { id: 5, text: 'Confirm network backhaul signal lock', completed: false }
    ]);
    setMetrics({
      status: 'Healthy',
      towers: '0 down',
      users: '0',
      slaRisk: 'Low (0.2%)',
      penalty: '$0'
    });
    if (animationRef.current) cancelAnimationFrame(animationRef.current);
  };

  // Step 1: Ingest and Analyze Unstructured Data
  const startIngestion = () => {
    if (!rawInputText) return;
    
    setStage('ingesting');
    
    // Reset traces with first trace active
    setTraces(prev => prev.map(t => 
      t.id === 'ingest' ? { ...t, status: 'active', message: 'Reading logs, alarms, and social media tweets...' } : { ...t, status: 'idle', payload: null }
    ));

    // Simulate Agent Analysis Sequence
    setTimeout(() => {
      // Ingest Done, Insight starts
      setTraces(prev => prev.map(t => {
        if (t.id === 'ingest') return { 
          ...t, 
          status: 'completed', 
          message: 'Logs parsed.',
          payload: `Parsed: { severity: "P1", issue: "LOS", node: "Vault B", geo: "Allama Iqbal Rd", tweetCount: 45 }`
        };
        if (t.id === 'insight') return { 
          ...t, 
          status: 'active', 
          message: 'Correlating SNMP alarms with social media sentiment geotags...' 
        };
        return t;
      }));
      setStage('analyzing');
    }, 1500);

    setTimeout(() => {
      // Insight Done, Impact starts
      setTraces(prev => prev.map(t => {
        if (t.id === 'insight') return { 
          ...t, 
          status: 'completed', 
          message: 'Insight extracted: Coincident outage at site LHR-147 and Allama Iqbal Rd Node Vault B. Confirming root-cause as a physical fiber cut.',
          payload: `Insight: { cause: "Backhaul fiber cut", target: "Allama Iqbal Rd Node B", status: "Outage confirmed" }`
        };
        if (t.id === 'impact') return { 
          ...t, 
          status: 'active', 
          message: 'Evaluating outage boundaries, user counts, and contract SLA liability...' 
        };
        return t;
      }));
      
      // Update metrics based on active scenario
      const targetMetrics = PRESET_SCENARIOS[activeScenario]?.metrics || metrics;
      setMetrics({
        ...targetMetrics,
        status: activeScenario === 'fiber-cut' ? 'P1 Incident' : 'P2 Traffic Alert'
      });
    }, 3000);

    setTimeout(() => {
      // Impact Done, Action Generator starts
      setTraces(prev => prev.map(t => {
        if (t.id === 'impact') return { 
          ...t, 
          status: 'completed', 
          message: `Impact analyzed: 12 cells disabled. ~15,000 users affected. SLA contract limits exceeded. Risk: Critical.`,
          payload: `Impact: { affectedUsers: 15000, penalty: "$18,000/hr", slaSLAThresholdExceeded: true }`
        };
        if (t.id === 'action') return { 
          ...t, 
          status: 'active', 
          message: 'Generating mitigation action plan using routing rules & workforce schedules...' 
        };
        return t;
      }));
    }, 4500);

    setTimeout(() => {
      // Action Generator Done, ready for execution
      setTraces(prev => prev.map(t => {
        if (t.id === 'action') return { 
          ...t, 
          status: 'completed', 
          message: 'Action plan created. Recommended: 1) Dispatch field technician 2) Send customer notifications 3) Route adjacent cell backups.',
          payload: `RecommendedActions: [\n  { action: "DISPATCH_CREW", target: "Vault B", priority: "HIGH" },\n  { action: "SMS_NOTIFY", template: "OUTAGE_ALERT", users: 15000 }\n]`
        };
        return t;
      }));
      setStage('ready-to-act');
    }, 6000);
  };

  // Step 2: Execute Action Plan
  const executeActions = () => {
    setStage('executing');
    
    // Start execution trace
    setTraces(prev => prev.map(t => 
      t.id === 'execute' ? { ...t, status: 'active', message: 'Initiating mock API dispatches. Creating NMS ticket...' } : t
    ));

    // T+1s: SMS notifications triggered
    setTimeout(() => {
      setSubscriberNotified(true);
      setTraces(prev => prev.map(t => 
        t.id === 'execute' ? { ...t, message: 'NMS Incident Ticket #INC-9823 created. Outage SMS Broadcast sent to 15,000 subscribers.' } : t
      ));
    }, 1200);

    // T+2.5s: Technician starts moving
    setTimeout(() => {
      setTraces(prev => prev.map(t => 
        t.id === 'execute' ? { ...t, message: 'Technician dispatched. GPS tracker live. Field Tech mobile app synced.' } : t
      ));
      
      // Start technician coordinates animation
      animateTechnician();
    }, 2500);
  };

  // Coordinates movement animator (moves Crew 1 towards Vault B geographically)
  const animateTechnician = () => {
    const speed = 0.0002; // geographic step size
    let currentLat = techBase.lat;
    let currentLng = techBase.lng;

    const move = () => {
      const dLat = cutNode.lat - currentLat;
      const dLng = cutNode.lng - currentLng;
      const distance = Math.sqrt(dLat * dLat + dLng * dLng);

      if (distance > 0.0005) {
        currentLat += (dLat / distance) * speed;
        currentLng += (dLng / distance) * speed;
        setTechPos({ lat: currentLat, lng: currentLng });
        animationRef.current = requestAnimationFrame(move);
      } else {
        // Technician arrived
        setTechPos(cutNode);
        setStage('in-progress');
        // Check off first tech task (Locate vault)
        setTechTasks(tasks => tasks.map(t => t.id === 1 ? { ...t, completed: true } : t));
        
        setTraces(prev => prev.map(t => 
          t.id === 'execute' ? { ...t, message: 'Technician arrived at Allama Iqbal Rd Vault B. Awaiting on-site manual tasks completion...' } : t
        ));
      }
    };

    move();
  };

  // Toggle tasks on the mobile phone
  const handleToggleTask = (id) => {
    setTechTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));

    // Update execution logs based on checked tasks
    const taskName = techTasks.find(t => t.id === id)?.text;
    setTraces(prev => prev.map(t => {
      if (t.id === 'execute') {
        return { 
          ...t, 
          message: `On-Site Update: '${taskName}' updated. Waiting for full recovery checklist...` 
        };
      }
      return t;
    }));
  };

  // Step 3: Complete Tech Job & Resolve
  const handleCompleteJob = () => {
    setStage('resolving');
    
    setTraces(prev => prev.map(t => 
      t.id === 'execute' ? { ...t, message: 'Verifying signal diagnostic reflectivity checks...' } : t
    ));

    setTimeout(() => {
      setStage('resolved');
      setTraces(prev => prev.map(t => {
        if (t.id === 'execute') return { 
          ...t, 
          status: 'completed', 
          message: 'All checks passed. Splice complete. Fiber link RESTORED. System telemetry reporting normal power levels.',
          payload: `ResolutionTelemetry: {\n  opticalReturnLoss: "0.22dB",\n  linkIntegrity: "100%",\n  signalStatus: "LOCKED",\n  slaLossAverted: "$12,400"\n}`
        };
        return t;
      }));

      // Return metrics to healthy
      setMetrics({
        status: 'Healthy',
        towers: '0 down',
        users: '0',
        slaRisk: 'Low (0.2%)',
        penalty: '$0'
      });
    }, 2000);
  };

  return (
    <div className="app-container">
      {/* Top Banner Header */}
      <header className="app-header glass-panel">
        <div className="app-logo">
          <div className="logo-icon">▲</div>
          <div className="logo-text">
            <h1>OUTAGE COMMANDER</h1>
            <p>Antigravity Orchestration Hub</p>
          </div>
        </div>
        
        <div className="status-badge-top">
          <span className={`pulse-dot ${
            metrics.status.includes('P1') ? 'danger' : 
            metrics.status.includes('P2') ? 'warning' : ''
          }`}></span>
          <span>SYSTEM STATE: {metrics.status.toUpperCase()}</span>
        </div>
      </header>

      {/* Mobile Tab Navigation - ONLY visible on screen < 768px */}
      <div className="mobile-app-nav">
        <button 
          className={`mobile-nav-btn ${activeTab === 'noc' ? 'active' : ''}`}
          onClick={() => setActiveTab('noc')}
        >
          NOC Control
        </button>
        <button 
          className={`mobile-nav-btn ${activeTab === 'tech' ? 'active' : ''}`}
          onClick={() => setActiveTab('tech')}
        >
          Field Tech
        </button>
        <button 
          className={`mobile-nav-btn ${activeTab === 'customer' ? 'active' : ''}`}
          onClick={() => setActiveTab('customer')}
        >
          Subscriber SMS
        </button>
      </div>

      {/* Main Split Grid */}
      <main className="main-grid">
        {/* Left Control Panel & Map Area (NOC Dashboard) */}
        <div className={`dashboard-pane ${activeTab === 'noc' ? 'show-mobile' : 'hide-mobile'}`}>
          {/* Controls & Inputs Ingestion */}
          <section className="control-panel glass-panel">
            <div className="panel-header">
              <span>UNSTRUCTURED INPUT INGESTION</span>
              <span style={{ fontSize: '10px', color: 'var(--text-secondary)' }}>
                TELECOM INCIDENTS SIMULATOR
              </span>
            </div>

            <div className="preset-selector">
              <button 
                className={`btn-preset ${activeScenario === 'fiber-cut' ? 'active' : ''}`}
                onClick={() => handleSelectPreset('fiber-cut')}
              >
                1. Fiber Cut (Allama Iqbal Rd)
              </button>
              <button 
                className={`btn-preset ${activeScenario === 'congestion' ? 'active' : ''}`}
                onClick={() => handleSelectPreset('congestion')}
              >
                2. Congestion (Paragon City)
              </button>
              <button 
                className="btn-preset" 
                onClick={resetSimulation}
                style={{ marginLeft: 'auto', background: 'rgba(239, 68, 68, 0.05)', color: '#fda4af' }}
              >
                Reset
              </button>
            </div>

            <div className="ingest-container">
              <label style={{ fontSize: '11px', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Unstructured Telemetry / Social Complaints Raw Input
              </label>
              <textarea 
                className="ingest-textarea"
                value={rawInputText}
                onChange={(e) => setRawInputText(e.target.value)}
                placeholder="Select a scenario preset above or paste raw log details here to analyze..."
                disabled={stage !== 'idle'}
              />
            </div>

            {stage === 'idle' ? (
              <button 
                className="btn-action-trigger" 
                onClick={startIngestion}
                disabled={!rawInputText}
              >
                Ingest & Run Agent Analysis
              </button>
            ) : stage === 'ready-to-act' ? (
              <button 
                className="btn-action-trigger" 
                onClick={executeActions}
                style={{ background: 'linear-gradient(135deg, #06b6d4, #10b981)' }}
              >
                Execute Recommended Action Plan
              </button>
            ) : (
              <button className="btn-action-trigger" disabled>
                {stage === 'ingesting' && 'Ingesting & Cleaning Raw Logs...'}
                {stage === 'analyzing' && 'Analyzing Impact & SLA Liability...'}
                {stage === 'executing' && 'Executing Mock APIs (Dispatches & SMS)...'}
                {stage === 'in-progress' && 'Field Repair Work In Progress...'}
                {stage === 'resolving' && 'Verifying Network Repair Diagnostics...'}
                {stage === 'resolved' && 'Incident Resolved Successfully'}
              </button>
            )}
          </section>

          {/* SLA Metrics Section */}
          <section className="metrics-row">
            <div className="metric-card glass-panel">
              <span className="metric-label">System Status</span>
              <span className="metric-value" style={{ 
                color: metrics.status === 'Healthy' ? 'var(--success)' : 
                       metrics.status.includes('P1') ? 'var(--danger)' : 'var(--warning)' 
              }}>
                {metrics.status}
              </span>
            </div>
            
            <div className="metric-card glass-panel">
              <span className="metric-label">Impacted Nodes</span>
              <span className="metric-value">{metrics.towers}</span>
            </div>
            
            <div className="metric-card glass-panel">
              <span className="metric-label">Estimated Impacted Users</span>
              <span className="metric-value">{metrics.users}</span>
            </div>

            <div className="metric-card glass-panel">
              <span className="metric-label">SLA Breach Risk</span>
              <span className="metric-value">{metrics.slaRisk}</span>
            </div>
          </section>

          {/* Interactive Geo-Map */}
          <InteractiveMap 
            stage={stage} 
            techPos={techPos} 
            activeScenario={activeScenario} 
          />

          {/* Agent reasoning trace log */}
          <AgentTrace traces={traces} />
        </div>

        {/* Right Phone Simulator Area */}
        <div className={`simulator-pane ${activeTab !== 'noc' ? 'show-mobile' : 'hide-mobile'}`}>
          <MobileSimulator 
            stage={stage}
            activeScenario={activeScenario}
            techPos={techPos}
            subscriberNotified={subscriberNotified}
            techTasks={techTasks}
            toggleTask={handleToggleTask}
            completeJob={handleCompleteJob}
            activeTab={activeTab === 'noc' ? 'tech' : activeTab}
            setActiveTab={setActiveTab}
          />
        </div>
      </main>

      <footer className="app-footer">
        Powered by Google Antigravity Agent Core. Simulated on Local Dev Server.
      </footer>
    </div>
  );
}

export default App;
