import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Zap, Activity, Users } from 'lucide-react';

// Mock data for the chart to make it look alive initially
const generateInitialData = () => {
  const data = [];
  let current = 100;
  for (let i = 0; i < 20; i++) {
    current += (Math.random() * 10 - 5);
    data.push({ time: i, usage: Math.max(0, current).toFixed(1) });
  }
  return data;
};

const chartData = generateInitialData();

export default function Dashboard({ energyUsage, rooms }) {
  const activeRoomsCount = rooms.filter(r => r.lightsOn || r.acOn).length;
  const inactiveRoomsCount = rooms.length - activeRoomsCount;
  const totalPeople = rooms.reduce((sum, room) => sum + room.people, 0);

  return (
    <div className="dashboard glass-panel">
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <Activity color="var(--primary-neon)" />
        <h2>System Dashboard</h2>
      </div>

      <div className="stats-grid" style={{
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1rem', marginBottom: '2rem'
      }}>
        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--primary-neon)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Total Usage</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Zap size={20} color="var(--primary-neon)" />
            <h3 style={{ fontSize: '1.8rem', color: 'var(--primary-neon)' }}>{energyUsage} <span style={{fontSize: '1rem'}}>kWh</span></h3>
          </div>
        </div>

        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid var(--success-neon)' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Active Rooms</p>
          <h3 style={{ fontSize: '1.8rem' }}>{activeRoomsCount} <span style={{fontSize: '1rem', color: 'var(--text-muted)'}}>/ {rooms.length}</span></h3>
        </div>

        <div className="stat-card" style={{ background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: '8px', borderLeft: '4px solid #b200ff' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', textTransform: 'uppercase' }}>Total Occupants</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Users size={20} color="#b200ff" />
            <h3 style={{ fontSize: '1.8rem' }}>{totalPeople}</h3>
          </div>
        </div>
      </div>

      <div className="chart-container" style={{ height: '250px', width: '100%', marginTop: '1rem' }}>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '0.9rem' }}>Real-time Consumption (Last 24h simulation)</p>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="time" stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
            <YAxis stroke="var(--text-muted)" tick={{fill: 'var(--text-muted)'}} />
            <Tooltip 
              contentStyle={{ background: 'var(--bg-panel)', border: 'var(--glass-border)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--primary-neon)' }}
            />
            <Line type="monotone" dataKey="usage" stroke="var(--primary-neon)" strokeWidth={3} dot={{r: 0}} activeDot={{r: 8}} animationDuration={500} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
