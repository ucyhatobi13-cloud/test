import React from 'react';
import { Activity, Radio, Cpu, Battery, SlidersHorizontal, AlertCircle } from 'lucide-react';
import { SensorData, SystemLog } from '../../types';

interface MonitoringTabProps {
  sensorData: SensorData;
  setSensorData: React.Dispatch<React.SetStateAction<SensorData>>;
  logs: SystemLog[];
  isPumpOn: boolean;
  isValveOn: boolean;
}

export default function MonitoringTab({ 
  sensorData, 
  setSensorData, 
  logs,
  isPumpOn,
  isValveOn
}: MonitoringTabProps) {
  
  // Handlers for manual sliders to simulate ESP32 data change
  const handleMoistureSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    // Recalculate ADC based on moisture percentage
    const rawAdc = Math.round(4095 - (val / 100) * 3095);
    setSensorData(prev => ({
      ...prev,
      kelembaban: val,
      adc: rawAdc
    }));
  };

  const handleWaterLevelSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    // Recalculate ultrasonic distance based on water level
    const rawDistance = 50.0 - (val / 100) * 45.0;
    setSensorData(prev => ({
      ...prev,
      waterLevel: val,
      distance: rawDistance
    }));
  };

  return (
    <div className="space-y-6" id="monitoring-tab-container">
      {/* Title */}
      <div id="monitoring-tab-header">
        <h2 className="text-2xl font-display font-bold text-slate-800 dark:text-white">Live Monitoring & Diagnostics</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Pantau status telemetri ESP32 dan simulasikan kondisi sensor kebun.</p>
      </div>

      {/* Grid: Live Simulation Sliders and Hardware Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="monitoring-grid">
        
        {/* Left Columns (Span 2): Live Testing Sliders */}
        <div className="lg:col-span-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 dash-card-glow space-y-6" id="simulation-sliders-card">
          <div className="flex items-center gap-2" id="simulation-header">
            <SlidersHorizontal className="w-5 h-5 text-[#27ae60]" />
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Simulator Sensor ESP32 (Untuk Uji Coba)</h3>
          </div>
          
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
            Gunakan penggeser di bawah ini untuk mensimulasikan nilai kelembaban tanah atau air wadah secara langsung. 
            Sistem otomatis akan bereaksi secara instan sesuai dengan parameter ambang batas yang Anda atur!
          </p>

          <div className="space-y-5" id="simulation-sliders-group">
            {/* Soil Moisture Slider */}
            <div className="space-y-2 p-4 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-800" id="sim-moisture-group">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-600 dark:text-slate-300">Kelembaban Tanah</span>
                <span className="font-mono text-[#27ae60] font-bold">{sensorData.kelembaban}% (ADC: {sensorData.adc})</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sensorData.kelembaban} 
                onChange={handleMoistureSlider}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-[#2ecc71]"
                id="slider-moisture"
              />
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">
                <span>0% (Sangat Kering)</span>
                <span>Kondisi Ideal (50% - 80%)</span>
                <span>100% (Basah Jenuh)</span>
              </div>
            </div>

            {/* Water Level Slider */}
            <div className="space-y-2 p-4 bg-slate-100 dark:bg-slate-950 rounded-2xl border border-slate-200/60 dark:border-slate-800" id="sim-water-group">
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-600 dark:text-slate-300">Level Air Wadah</span>
                <span className="font-mono text-sky-500 font-bold">{sensorData.waterLevel}% (Jarak: {sensorData.distance.toFixed(1)} cm)</span>
              </div>
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={sensorData.waterLevel} 
                onChange={handleWaterLevelSlider}
                className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-sky-400"
                id="slider-water-level"
              />
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-slate-500 font-mono font-medium">
                <span>0% (Wadah Kosong)</span>
                <span>Setengah Penuh (50%)</span>
                <span>100% (Penuh Maksimum)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Telemetry & HW Status */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 dash-card-glow flex flex-col justify-between" id="hardware-diagnostics-card">
          <div className="space-y-5" id="hw-diagnostics-body">
            <div className="flex items-center gap-2" id="hw-header">
              <Cpu className="w-5 h-5 text-[#27ae60]" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Telemetri Perangkat</h3>
            </div>

            {/* Diagnostics Stats */}
            <div className="space-y-3" id="hw-stats-list">
              {/* Battery */}
              <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800" id="hw-stat-battery">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <Battery className="w-4 h-4 text-emerald-500" />
                  <span>Daya Baterai</span>
                </div>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200 font-bold">100% (USB Powered)</span>
              </div>

              {/* RSSI / Signal */}
              <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800" id="hw-stat-rssi">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <Radio className="w-4 h-4 text-sky-500" />
                  <span>Sinyal Wi-Fi</span>
                </div>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200 font-bold">-62 dBm (Sangat Baik)</span>
              </div>

              {/* Core Temp */}
              <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800" id="hw-stat-temp">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <Activity className="w-4 h-4 text-amber-500" />
                  <span>Suhu Chip ESP32</span>
                </div>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200 font-bold">38.4 °C</span>
              </div>

              {/* System Uptime */}
              <div className="flex items-center justify-between p-3 bg-slate-100 dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800" id="hw-stat-uptime">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 font-semibold">
                  <AlertCircle className="w-4 h-4 text-purple-500" />
                  <span>Waktu Aktif</span>
                </div>
                <span className="font-mono text-xs text-slate-800 dark:text-slate-200 font-bold">4 Hari, 12 Jam</span>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 dark:border-slate-800 pt-4 text-center text-[10px] text-slate-400 dark:text-slate-500 font-mono font-semibold" id="hw-firmware-version">
            Firmware Version: v2.0.8-stable
          </div>
        </div>
      </div>

      {/* System Error & Operation Logs */}
      <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 dash-card-glow" id="system-logs-card">
        <div className="flex items-center gap-2 mb-4" id="logs-header">
          <Activity className="w-5 h-5 text-amber-500" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Log Aktivitas Sistem</h3>
        </div>

        <div className="bg-slate-100/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden" id="logs-list-container">
          <div className="max-h-60 overflow-y-auto font-mono text-xs p-3 space-y-2.5" id="logs-scrollable">
            {logs.map((log) => {
              let typeColor = 'text-slate-500';
              if (log.type === 'success') typeColor = 'text-[#27ae60]';
              else if (log.type === 'warning') typeColor = 'text-amber-600';
              else if (log.type === 'danger') typeColor = 'text-rose-600';
              else if (log.type === 'info') typeColor = 'text-sky-600';

              return (
                <div key={log.id} className="flex items-start gap-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-2 last:border-0 last:pb-0" id={`log-item-${log.id}`}>
                  <span className="text-slate-400 dark:text-slate-500 shrink-0 select-none">[{log.timestamp}]</span>
                  <span className={`font-bold shrink-0 uppercase select-none ${typeColor}`}>
                    {log.type === 'danger' ? 'ERROR' : log.type.toUpperCase()}:
                  </span>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{log.message}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
