import React from 'react';
import { Brain, Cpu, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';

export default function AISmartSection({ rooms, autoMode, energyUsage }) {
  
  // Generate some "smart" alerts based on current state
  const generateSuggestions = () => {
    let suggestions = [];
    
    rooms.forEach(room => {
      if (room.people === 0 && room.acOn) {
        suggestions.push({
          type: 'warning',
          msg: `AI suggests reducing AC in ${room.name} (empty room)`
        });
      }
      if (room.people === 0 && room.lightsOn) {
        suggestions.push({
          type: 'warning',
          msg: `Lights are ON in empty ${room.name}`
        });
      }
      if (room.temp < 22 && room.acOn) {
         suggestions.push({
          type: 'info',
          msg: `${room.name} is very cold (${room.temp}°C). Consider turning off AC.`
        });
      }
    });

    if (suggestions.length === 0) {
      suggestions.push({
        type: 'success',
        msg: "System is running optimally."
      });
    }

    return suggestions;
  };

  const suggestions = generateSuggestions();

  // Mock prediction
  const predictedUsage = (energyUsage * 0.85).toFixed(1); // AI always predicts saving

  return (
    <div className="ai-section glass-panel" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <Brain color="var(--success-neon)" size={28} />
        <h2 style={{ color: 'var(--success-neon)' }}>Smart AI Engine</h2>
      </div>

      <div className="status-box" style={{ 
        background: autoMode ? 'rgba(57, 255, 20, 0.1)' : 'rgba(255, 0, 60, 0.1)',
        border: `1px solid ${autoMode ? 'var(--success-neon)' : 'var(--danger-neon)'}`,
        padding: '1rem',
        borderRadius: '8px',
        marginBottom: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem'
      }}>
        <Cpu color={autoMode ? "var(--success-neon)" : "var(--danger-neon)"} className={autoMode ? "pulse" : ""} />
        <div>
          <h4 style={{ margin: 0 }}>AI Learning Status</h4>
          <p style={{ margin: 0, fontSize: '0.85rem', color: autoMode ? "var(--success-neon)" : "var(--text-muted)" }}>
            {autoMode ? "Active & Optimizing" : "Standby (Manual Mode)"}
          </p>
        </div>
      </div>

      <div className="prediction-box" style={{
        background: 'rgba(0, 240, 255, 0.05)',
        padding: '1.5rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Predicted Usage (Next 24h)</p>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '2.5rem', color: 'var(--primary-neon)', margin: 0 }}>{predictedUsage}</h3>
          <span style={{ fontSize: '1rem', color: 'var(--text-muted)' }}>kWh</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.2rem', color: 'var(--success-neon)', marginTop: '0.5rem', fontSize: '0.9rem' }}>
          <TrendingDown size={16} /> 15% reduction expected
        </div>
      </div>

      <div className="suggestions-list" style={{ flex: 1 }}>
        <h4 style={{ marginBottom: '1rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1px' }}>
          AI Insights & Alerts
        </h4>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          {suggestions.map((s, idx) => (
            <div key={idx} style={{
              padding: '1rem',
              borderRadius: '8px',
              background: 'rgba(0,0,0,0.3)',
              borderLeft: `4px solid ${s.type === 'warning' ? 'var(--warning-neon)' : s.type === 'success' ? 'var(--success-neon)' : 'var(--primary-neon)'}`,
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.8rem',
              fontSize: '0.9rem'
            }}>
              {s.type === 'warning' ? <AlertTriangle size={18} color="var(--warning-neon)" style={{flexShrink:0}}/> :
               s.type === 'success' ? <CheckCircle size={18} color="var(--success-neon)" style={{flexShrink:0}}/> :
               <Brain size={18} color="var(--primary-neon)" style={{flexShrink:0}}/>}
              <span>{s.msg}</span>
            </div>
          ))}
        </div>
      </div>

      {!autoMode && (
         <div style={{ marginTop: 'auto', paddingTop: '1rem', textAlign: 'center' }}>
           <p style={{ fontSize: '0.8rem', color: 'var(--warning-neon)', fontStyle: 'italic' }}>
             Enable Auto Mode to allow AI to take actions automatically.
           </p>
         </div>
      )}
    </div>
  );
}
