import { useState, useEffect } from 'react';
import './App.css';
import Dashboard from './components/Dashboard';
import RoomControl from './components/RoomControl';
import AISmartSection from './components/AISmartSection';
import { Bell } from 'lucide-react';

function App() {
  const [autoMode, setAutoMode] = useState(true);
  const [energyUsage, setEnergyUsage] = useState(124.5);
  const [notifications, setNotifications] = useState([]);
  
  // Initial state for rooms
  const [rooms, setRooms] = useState([
    { id: 1, name: 'Living Room', lightsOn: false, acOn: false, temp: 24, people: 0 },
    { id: 2, name: 'Bedroom 1', lightsOn: true, acOn: true, temp: 22, people: 2 },
    { id: 3, name: 'Kitchen', lightsOn: false, acOn: false, temp: 25, people: 0 },
    { id: 4, name: 'Office', lightsOn: true, acOn: false, temp: 23, people: 1 },
  ]);

  const addNotification = (msg) => {
    setNotifications(prev => [msg, ...prev].slice(0, 5)); // Keep last 5
  };

  // Auto mode logic
  useEffect(() => {
    if (!autoMode) return;

    setRooms(prevRooms => prevRooms.map(room => {
      let updatedRoom = { ...room };
      let changed = false;

      // Rule 1: Lights on when people enter, off when leave
      if (room.people > 0 && !room.lightsOn) {
        updatedRoom.lightsOn = true;
        changed = true;
      } else if (room.people === 0 && room.lightsOn) {
        updatedRoom.lightsOn = false;
        changed = true;
      }

      // Rule 2: Adjust AC based on people
      if (room.people > 0 && !room.acOn && room.temp > 24) {
        updatedRoom.acOn = true;
        changed = true;
      } else if (room.people === 0 && room.acOn) {
        updatedRoom.acOn = false;
        changed = true;
      }

      // Rule 3: Simulate temperature changes based on AC
      if (updatedRoom.acOn && updatedRoom.temp > 20) {
        // Temperature drops if AC is on
        if (Math.random() > 0.8) updatedRoom.temp -= 1;
      } else if (!updatedRoom.acOn && updatedRoom.temp < 28) {
        // Temperature rises if AC is off
        if (Math.random() > 0.8) updatedRoom.temp += 1;
      }

      return updatedRoom;
    }));
  }, [autoMode, rooms.map(r => r.people).join(','), rooms.map(r => r.acOn).join(',')]); // Trigger when people or AC changes

  // Simulate energy usage changes based on active devices
  useEffect(() => {
    const interval = setInterval(() => {
      const activeLights = rooms.filter(r => r.lightsOn).length;
      const activeAC = rooms.filter(r => r.acOn).length;
      
      const usageDelta = (activeLights * 0.1) + (activeAC * 1.5) + (Math.random() * 0.5 - 0.2);
      
      setEnergyUsage(prev => {
        let newUsage = prev + usageDelta;
        return parseFloat(newUsage.toFixed(2));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [rooms]);

  const toggleRoomDevice = (roomId, device) => {
    setRooms(prev => prev.map(room => {
      if (room.id === roomId) {
        if (autoMode && device === 'lightsOn') {
           addNotification(`Manual override of lights in ${room.name}`);
        }
        return { ...room, [device]: !room[device] };
      }
      return room;
    }));
  };

  const updateRoomPeople = (roomId, delta) => {
    setRooms(prev => prev.map(room => {
      if (room.id === roomId) {
        const newPeople = Math.max(0, room.people + delta);
        if (newPeople > room.people) addNotification(`Person entered ${room.name}`);
        else if (newPeople < room.people) addNotification(`Person left ${room.name}`);
        return { ...room, people: newPeople };
      }
      return room;
    }));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="logo-section">
          <h1>LuminaGrid</h1>
          <p>AI-Based Energy Optimization</p>
        </div>
        
        <div className="header-actions" style={{display: 'flex', gap: '2rem', alignItems: 'center'}}>
          <div className="notifications" style={{position: 'relative'}}>
            <Bell color="var(--primary-neon)" />
            {notifications.length > 0 && (
               <span style={{
                 position: 'absolute', top: -5, right: -5, 
                 background: 'var(--danger-neon)', color: '#fff', 
                 fontSize: '10px', borderRadius: '50%', padding: '2px 5px'
               }}>{notifications.length}</span>
            )}
            <div className="notification-panel glass-panel" style={{
              position: 'absolute', right: 0, top: '40px', width: '250px', zIndex: 10,
              display: 'none', flexDirection: 'column', gap: '0.5rem'
            }}>
              {notifications.map((n, i) => <div key={i} style={{fontSize: '0.8rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.2rem'}}>{n}</div>)}
            </div>
          </div>

          <div className="mode-toggle">
            <span className={!autoMode ? 'active' : ''}>Manual</span>
            <label className="switch">
              <input 
                type="checkbox" 
                checked={autoMode} 
                onChange={() => setAutoMode(!autoMode)} 
              />
              <span className="slider"></span>
            </label>
            <span className={autoMode ? 'active' : ''}>Auto Mode</span>
          </div>
        </div>
      </header>

      <div className="main-grid">
        <div className="left-column">
          <Dashboard energyUsage={energyUsage} rooms={rooms} />
          <RoomControl 
            rooms={rooms} 
            toggleDevice={toggleRoomDevice} 
            updatePeople={updateRoomPeople} 
            autoMode={autoMode}
          />
        </div>
        <div className="right-column">
          <AISmartSection rooms={rooms} autoMode={autoMode} energyUsage={energyUsage} />
        </div>
      </div>
    </div>
  );
}

export default App;
