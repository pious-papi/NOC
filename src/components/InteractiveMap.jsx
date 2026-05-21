import React, { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Circle } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default leaflet icons not showing in React sometimes
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom Icons
const createStatusIcon = (color, pulse) => L.divIcon({
  className: 'custom-leaflet-icon',
  html: `
    <div style="
      width: 12px; height: 12px; 
      background: ${color}; 
      border-radius: 50%; 
      border: 2px solid white;
      box-shadow: 0 0 8px ${color};
    "></div>
    ${pulse ? `<div class="pulse-ring" style="border-color: ${color}"></div>` : ''}
  `,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const techIcon = L.divIcon({
  className: 'tech-leaflet-icon',
  html: `
    <div style="
      background: #06b6d4;
      padding: 2px 6px;
      border-radius: 4px;
      color: white;
      font-size: 10px;
      font-weight: bold;
      white-space: nowrap;
      border: 1px solid #0891b2;
      box-shadow: 0 2px 4px rgba(0,0,0,0.5);
    ">🚐 Crew 1</div>
  `,
  iconSize: [50, 20],
  iconAnchor: [25, 10],
});

const InteractiveMap = ({ stage, techPos, activeScenario }) => {
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(p => !p);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Defined positions (Lat/Lng)
  const techBase = [31.4880, 74.4560]; // DHA Phase 8
  const cutNode = [31.5600, 74.3500]; // Allama Iqbal Rd
  const midtownNode = [31.5450, 74.4600]; // Paragon City
  const downtownNode = [31.5200, 74.3800]; // Lahore Cantt
  
  // Extra Sample Towers
  const gulbergNode = [31.5102, 74.3441];
  const modelTownNode = [31.4800, 74.3200];
  const joharTownNode = [31.4650, 74.2900];

  // Fiber Path
  const intactFiberPath = [downtownNode, cutNode, [31.5400, 74.3600]]; // Example path
  const fullFiberPath = [downtownNode, cutNode, midtownNode];
  
  const mapCenter = [31.5400, 74.4000]; // Center of Lahore Map

  return (
    <div className="map-panel glass-panel" style={{ padding: 0, overflow: 'hidden' }}>
      <div className="panel-header" style={{ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 1000, background: 'rgba(15, 16, 21, 0.8)', backdropFilter: 'blur(4px)' }}>
        <span>NOC INCIDENT MAP</span>
        <span style={{ fontSize: '10px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <span className="pulse-dot"></span> LIVE TELEMETRY
        </span>
      </div>
      
      <div className="map-overlay-banner" style={{ position: 'absolute', top: '50px', left: '20px', zIndex: 1000, background: 'rgba(0,0,0,0.7)', padding: '8px 12px', borderRadius: '8px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ color: '#06b6d4' }}>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 8v4l3 3" />
        </svg>
        {activeScenario === 'fiber-cut' && stage !== 'idle' ? (
          <span style={{fontSize: '12px'}}>Allama Iqbal Rd Node B - Status: {stage === 'resolved' ? 'Operational' : 'Fiber Severed'}</span>
        ) : activeScenario === 'congestion' && stage !== 'idle' ? (
          <span style={{fontSize: '12px'}}>Paragon City Sector 3 - Status: Congestion Mitigated</span>
        ) : (
          <span style={{fontSize: '12px'}}>All Nodes Operational - Monitoring</span>
        )}
      </div>

      <MapContainer center={mapCenter} zoom={13} style={{ width: '100%', height: '100%', background: '#090a0f' }} zoomControl={false} attributionControl={false}>
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* Towers */}
        <Marker position={cutNode} icon={createStatusIcon(activeScenario === 'fiber-cut' && stage !== 'idle' && stage !== 'resolved' ? '#ef4444' : '#10b981', activeScenario === 'fiber-cut' && stage !== 'idle' && stage !== 'resolved')}>
           <Popup>Allama Iqbal Rd (LHR-147)</Popup>
        </Marker>
        <Marker position={midtownNode} icon={createStatusIcon(activeScenario === 'congestion' && stage !== 'idle' && stage !== 'resolved' ? '#f59e0b' : '#10b981', activeScenario === 'congestion' && stage !== 'idle' && stage !== 'resolved')}>
           <Popup>Paragon City (PRG-089)</Popup>
        </Marker>
        <Marker position={downtownNode} icon={createStatusIcon('#10b981', false)}>
           <Popup>Lahore Cantt Backup (LHR-152)</Popup>
        </Marker>
        
        {/* Additional Sample Towers */}
        <Marker position={gulbergNode} icon={createStatusIcon('#10b981', false)}>
           <Popup>Gulberg Sector (LHR-188)</Popup>
        </Marker>
        <Marker position={modelTownNode} icon={createStatusIcon('#10b981', false)}>
           <Popup>Model Town Base (LHR-204)</Popup>
        </Marker>
        <Marker position={joharTownNode} icon={createStatusIcon('#10b981', false)}>
           <Popup>Johar Town Relay (LHR-310)</Popup>
        </Marker>

        {/* Fiber Path */}
        <Polyline 
            positions={[downtownNode, cutNode]} 
            color="#10b981" 
            dashArray="5, 10" 
            weight={3} 
        />
        <Polyline 
            positions={[cutNode, midtownNode]} 
            color={activeScenario === 'fiber-cut' && stage !== 'idle' && stage !== 'resolved' ? '#ef4444' : '#10b981'} 
            dashArray={stage === 'resolved' || activeScenario !== 'fiber-cut' ? "5, 10" : "5, 5"}
            weight={3}
            className={activeScenario === 'fiber-cut' && stage !== 'resolved' ? 'leaflet-pulse-line' : ''}
        />

        {/* Outage Areas */}
        {activeScenario === 'fiber-cut' && stage !== 'idle' && stage !== 'resolved' && (
          <Circle center={cutNode} pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.2 }} radius={800} />
        )}
        {activeScenario === 'congestion' && stage !== 'idle' && stage !== 'resolved' && (
          <Circle center={midtownNode} pathOptions={{ color: '#f59e0b', fillColor: '#f59e0b', fillOpacity: 0.2 }} radius={600} />
        )}

        {/* Technician Marker */}
        {stage !== 'idle' && (
           <Marker position={[techPos.lat || techBase[0], techPos.lng || techBase[1]]} icon={techIcon}>
             <Popup>Field Tech Crew 1</Popup>
           </Marker>
        )}
        
      </MapContainer>

      <style>{`
        .custom-leaflet-icon {
          position: relative;
        }
        .pulse-ring {
          position: absolute;
          top: -8px;
          left: -8px;
          width: 32px;
          height: 32px;
          border: 2px solid;
          border-radius: 50%;
          animation: ring-flash 1.5s infinite ease-out;
        }
        .leaflet-pulse-line {
            animation: stroke-pulse 1s infinite linear;
        }
        @keyframes stroke-pulse {
            to { stroke-dashoffset: -20; }
        }
        @keyframes ring-flash {
          0% { transform: scale(0.6); opacity: 1; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>
    </div>
  );
};

export default InteractiveMap;
