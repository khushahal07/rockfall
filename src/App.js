import React, { useState, useEffect } from "react";

function App() {
  const [alertActive, setAlertActive] = useState(false);
  const [sensors, setSensors] = useState({
    vibration: 0,
    slope: 0,
    weather: "Clear",
  });

  // Function to generate siren sound using Web Audio API
  const generateSirenSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    // Create siren effect with frequency modulation
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.5);
    oscillator.frequency.exponentialRampToValueAtTime(800, audioContext.currentTime + 1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.1, audioContext.currentTime + 1);
    
    oscillator.type = 'sawtooth';
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 1);
    
    // Repeat the siren sound
    setTimeout(() => {
      if (alertActive) {
        generateSirenSound();
      }
    }, 1000);
  };

  // Function to play siren
  const triggerAlert = () => {
    setAlertActive(true);
    generateSirenSound();

    setTimeout(() => {
      setAlertActive(false);
    }, 20000);
  };

  // Simulate sensor data
  useEffect(() => {
    const interval = setInterval(() => {
      const newData = {
        vibration: Math.floor(Math.random() * 100), // 0 - 100
        slope: Math.floor(Math.random() * 90), // 0 - 90 degrees
        weather: ["Clear", "Rain", "Storm"][Math.floor(Math.random() * 3)],
      };

      setSensors(newData);

      // Auto-trigger alert if dangerous
      if (newData.vibration > 70 || newData.slope > 60 || newData.weather === "Storm") {
        triggerAlert();
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [alertActive]);

  return (
    <div
      className="App"
      style={{
        textAlign: "center",
        padding: "20px",
        backgroundColor: alertActive ? "red" : "white",
        transition: "background-color 0.5s ease",
        minHeight: "100vh",
      }}
    >
      <h1>AI-based Rockfall Prediction & Alert System</h1>
      <p>For Open Pit Mines ⛏</p>

      {/* Manual Alert Button */}
      <button
        onClick={triggerAlert}
        style={{
          padding: "15px 30px",
          fontSize: "18px",
          backgroundColor: "darkred",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          marginBottom: "20px",
        }}
      >
        🚨 Trigger Emergency Alert
      </button>

      {alertActive && (
        <h2 style={{ color: "yellow", marginTop: "20px" }}>
          ⚠ Emergency! Rockfall Risk Detected!
        </h2>
      )}

      {/* Live Sensor Dashboard */}
      <div
        style={{
          marginTop: "30px",
          padding: "20px",
          border: "2px solid black",
          borderRadius: "10px",
          display: "inline-block",
          backgroundColor: "#f8f8f8",
        }}
      >
        <h2>📡 Live Sensor Data</h2>
        <p><b>Vibration Level:</b> {sensors.vibration} / 100</p>
        <p><b>Slope Angle:</b> {sensors.slope}°</p>
        <p><b>Weather Condition:</b> {sensors.weather}</p>
      </div>
    </div>
  );
}

export default App;
