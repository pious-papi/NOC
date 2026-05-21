import React from 'react';

const AgentTrace = ({ traces }) => {
  return (
    <div className="trace-panel glass-panel">
      <div className="panel-header">
        <span>ANTIGRAVITY WORKFLOW TRACE</span>
        <span style={{ fontSize: '10px', color: '#6366f1', fontFamily: 'var(--font-mono)' }}>
          Trace ID: AG-860803FC
        </span>
      </div>
      
      <div className="trace-list">
        {traces.map((trace) => {
          let agentCode = trace.agent.substring(0, 2).toUpperCase();
          return (
            <div 
              key={trace.id} 
              className={`trace-item ${trace.status}`}
            >
              <div className="trace-agent-icon">
                {agentCode}
              </div>
              
              <div className="trace-content">
                <div className="trace-meta">
                  <span style={{ fontWeight: '700', letterSpacing: '0.2px' }}>
                    [{trace.agent} Agent]
                  </span>
                  <span className="status">{trace.status}</span>
                </div>
                
                <div className="trace-msg">
                  {trace.message}
                </div>
                
                {trace.payload && trace.status !== 'idle' && (
                  <pre className="trace-payload">
                    {trace.payload}
                  </pre>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AgentTrace;
