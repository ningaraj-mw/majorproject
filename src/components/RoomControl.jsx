import React from 'react';
import RoomCard from './RoomCard';
import { Layers } from 'lucide-react';

export default function RoomControl({ rooms, toggleDevice, updatePeople, autoMode }) {
  return (
    <div className="room-control glass-panel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Layers color="var(--primary-neon)" />
        <h2>Room Control Panel</h2>
      </div>
      
      <div className="rooms-grid" style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '1.5rem'
      }}>
        {rooms.map(room => (
          <RoomCard 
            key={room.id} 
            room={room} 
            toggleDevice={toggleDevice} 
            updatePeople={updatePeople}
            autoMode={autoMode}
          />
        ))}
      </div>
    </div>
  );
}
