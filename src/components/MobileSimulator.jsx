import React from 'react';

const MobileSimulator = ({ 
  stage, 
  activeScenario, 
  techPos, 
  subscriberNotified, 
  techTasks, 
  toggleTask, 
  completeJob,
  activeTab,
  setActiveTab
}) => {

  const formatTime = () => {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = () => {
    const now = new Date();
    return now.toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });
  };

  // Determine distance to site (Vault B at x: 230, y: 150)
  // Base at x: 380, y: 220
  const getDistanceRemaining = () => {
    if (stage === 'idle' || stage === 'ingesting' || stage === 'analyzing') return '1.2 mi';
    
    const dx = 230 - techPos.x;
    const dy = 150 - techPos.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    
    // Scale distance
    if (dist < 5) return 'Arrived';
    return (dist * 0.008).toFixed(2) + ' mi';
  };

  const isArrived = getDistanceRemaining() === 'Arrived';

  return (
    <div className="phone-container">
      {/* Device View Tabs */}
      <div className="phone-view-tabs">
        <button 
          className={`phone-tab ${activeTab === 'tech' ? 'active' : ''}`}
          onClick={() => setActiveTab('tech')}
        >
          Field Tech App
        </button>
        <button 
          className={`phone-tab ${activeTab === 'customer' ? 'active' : ''}`}
          onClick={() => setActiveTab('customer')}
        >
          Subscriber SMS
        </button>
      </div>

      {/* Phone Hardware Mockup */}
      <div className="device-frame">
        <div className="device-notch">
          <div className="device-camera"></div>
        </div>
        
        <div className="phone-screen">
          {/* Phone OS Status Bar */}
          <div className="phone-status-bar">
            <span>{formatTime()}</span>
            <div className="phone-icons">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 3c-4.97 0-9 4.03-9 9 0 2.12.74 4.07 1.97 5.61L4.35 19.4c-.39.39-.39 1.02 0 1.41.39.39 1.02.39 1.41 0l1.9-1.9C9.22 19.58 10.57 20 12 20c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 15c-3.31 0-6-2.69-6-6s2.69-6 6-6 6 2.69 6 6-2.69 6-6 6z"/>
              </svg>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H7c0-2.76 2.24-5 5-5s5 2.24 5 5c0 1.04-.42 1.99-1.07 2.75z"/>
              </svg>
              <span>5G</span>
              <span style={{ fontSize: '9px' }}>🔋 98%</span>
            </div>
          </div>

          {activeTab === 'tech' ? (
            /* Field Technician Screen */
            <div className="tech-screen">
              <div className="tech-header">
                <span className="tech-title">TelecomField Pro</span>
                <span className="tech-profile">Tech ID #941</span>
              </div>

              {stage === 'idle' || stage === 'ingesting' || stage === 'analyzing' ? (
                <div className="no-job-state">
                  <div className="no-job-icon">🔧</div>
                  <div className="no-job-text">
                    <strong>No Active Dispatches</strong>
                    <p style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      Waiting for Antigravity core orchestrator commands.
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="tech-job-card">
                    <div className="job-header">
                      <span className="job-id">
                        {activeScenario === 'fiber-cut' ? 'INC-9823 (Fiber Cut)' : 'CONG-089 (Load Balancing)'}
                      </span>
                      <span className="job-priority">P1 CRITICAL</span>
                    </div>
                    
                    <div className="job-detail-row">
                      <span className="job-detail-label">Assignee:</span>
                      <span className="job-detail-val">Crew 1</span>
                    </div>
                    <div className="job-detail-row">
                      <span className="job-detail-label">Location:</span>
                      <span className="job-detail-val">
                        {activeScenario === 'fiber-cut' ? 'Chelsea Aggregation Vault B' : 'Midtown Sector 3'}
                      </span>
                    </div>
                    <div className="job-detail-row">
                      <span className="job-detail-label">Distance:</span>
                      <span className="job-detail-val" style={{ color: isArrived ? 'var(--success)' : 'var(--secondary)', fontWeight: 'bold' }}>
                        {getDistanceRemaining()}
                      </span>
                    </div>
                    <div className="job-detail-row">
                      <span className="job-detail-label">Status:</span>
                      <span className="job-detail-val" style={{ textTransform: 'capitalize' }}>
                        {isArrived ? (stage === 'resolved' ? 'Completed' : 'On Site') : 'En Route'}
                      </span>
                    </div>
                  </div>

                  <div className="tech-tasks-section">
                    <span className="section-label">Active Checklist</span>
                    <div className="task-list-phone">
                      {techTasks.map((task) => {
                        // Locate Vault is checked automatically upon arrival
                        const isLocate = task.id === 1;
                        const disabled = !isArrived || isLocate || stage === 'resolved';
                        
                        return (
                          <div 
                            key={task.id}
                            className={`task-item-phone ${task.completed ? 'checked' : ''}`}
                            onClick={() => {
                              if (!disabled) {
                                toggleTask(task.id);
                              }
                            }}
                            style={{ 
                              opacity: isArrived ? 1 : 0.5,
                              cursor: disabled ? 'default' : 'pointer'
                            }}
                          >
                            <div className="task-checkbox"></div>
                            <span>{task.text}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <button 
                    className="btn-tech-action"
                    disabled={!isArrived || !techTasks.every(t => t.completed) || stage === 'resolved'}
                    onClick={completeJob}
                  >
                    {stage === 'resolved' ? '✓ Incident Resolved' : 'Complete Repair & Notify NOC'}
                  </button>
                </>
              )}
            </div>
          ) : (
            /* Subscriber / Customer Screen */
            <div className="subscriber-screen">
              <div className="lock-screen-header">
                <span className="lock-time">{formatTime()}</span>
                <span className="lock-date">{formatDate()}</span>
              </div>
              
              <div className="notifications-list">
                {subscriberNotified ? (
                  <div className="sms-notification">
                    <div className="sms-header">
                      <span className="sms-app">💬 MESSAGES</span>
                      <span className="sms-time">just now</span>
                    </div>
                    <div className="sms-title">TelecomX Notification</div>
                    <div className="sms-body">
                      {activeScenario === 'fiber-cut' ? (
                        "URGENT ALERT: We have detected a service outage affecting the Chelsea area due to a physical fiber cut. A repair technician has been dispatched. Estimated resolution: 2 hours. Thank you for your patience."
                      ) : (
                        "NETWORK ASSIST: We noticed high network congestion in Times Square. To keep you connected, we have optimized your device settings and activated a free 2-hour Priority Data pass on your plan. No action needed!"
                      )}
                    </div>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '11px', marginTop: '60px' }}>
                    No notifications
                  </div>
                )}
              </div>
            </div>
          )}
          
          <div className="device-home-indicator"></div>
        </div>
      </div>
    </div>
  );
};

export default MobileSimulator;
