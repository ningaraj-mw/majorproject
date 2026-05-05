import React from 'react';
import { Lightbulb, Thermometer, UserPlus, UserMinus, Wind } from 'lucide-react';

export default function RoomCard({ room, toggleDevice, updatePeople, autoMode }) {
  const { id, name, lightsOn, acOn, temp, people } = room;

  return (
    <div className="room-card" style={{
      background: 'rgba(0,0,0,0.3)',
      border: '1px solid var(--border-color)',
      borderRadius: '12px',
      padding: '1.5rem',
      position: 'relative',
      overflow: 'hidden',
      transition: 'all 0.3s ease'
    }}>
      {/* Decorative Glow based on light status */}
      {lightsOn && (
        <div style={{
          position: 'absolute', top: '-50px', right: '-50px',
          width: '100px', height: '100px', background: 'var(--primary-neon)',
          filter: 'blur(50px)', opacity: 0.3, zIndex: 0
        }} />
      )}

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{name}</h3>
          <span className={`badge ${people > 0 ? 'on' : 'off'}`} style={{display: 'flex', alignItems: 'center', gap:'0.2rem'}}>
            <UsersIcon count={people} /> {people}
          </span>
        </div>

        <div className="device-controls" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
          {/* Light Control */}
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <Lightbulb size={24} color={lightsOn ? "var(--warning-neon)" : "var(--text-muted)"} />
            <span style={{ fontSize: '0.8rem' }}>Lights</span>
            <button 
              onClick={() => toggleDevice(id, 'lightsOn')}
              style={{
                width: '100%', padding: '0.3rem', fontSize: '0.8rem',
                background: lightsOn ? 'rgba(255,170,0,0.2)' : 'transparent',
                borderColor: lightsOn ? 'var(--warning-neon)' : 'var(--border-color)',
                color: lightsOn ? 'var(--warning-neon)' : 'var(--text-main)',
                opacity: (autoMode && people > 0) ? 0.7 : 1 // visual hint if auto mode overrides
              }}
            >
              {lightsOn ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* AC Control */}
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <Wind size={24} color={acOn ? "var(--primary-neon)" : "var(--text-muted)"} />
            <span style={{ fontSize: '0.8rem' }}>AC</span>
            <button 
              onClick={() => toggleDevice(id, 'acOn')}
              style={{
                width: '100%', padding: '0.3rem', fontSize: '0.8rem',
                background: acOn ? 'rgba(0,240,255,0.2)' : 'transparent',
                borderColor: acOn ? 'var(--primary-neon)' : 'var(--border-color)',
                color: acOn ? 'var(--primary-neon)' : 'var(--text-main)'
              }}
            >
              {acOn ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        <div className="room-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Thermometer size={18} color="var(--danger-neon)" />
            <span style={{ fontWeight: 'bold' }}>{temp}°C</span>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button 
              onClick={() => updatePeople(id, -1)} 
              disabled={people === 0}
              style={{ padding: '0.4rem', display: 'flex', alignItems: 'center', opacity: people === 0 ? 0.3 : 1 }}
              title="Person Left"
            >
              <UserMinus size={16} />
            </button>
            <button 
              onClick={() => updatePeople(id, 1)}
              style={{ padding: '0.4rem', display: 'flex', alignItems: 'center' }}
              title="Person Entered"
            >
              <UserPlus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper small icon
const UsersIcon = ({count}) => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
    <circle cx="9" cy="7" r="4"></circle>
    {count > 1 && <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>}
    {count > 1 && <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>}
  </svg>
)
