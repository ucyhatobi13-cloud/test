import React, { useState } from 'react';
import { Settings, Save, Wifi, Server, Key, Check } from 'lucide-react';
import { ThresholdSettings } from '../../types';

interface PengaturanTabProps {
  settings: ThresholdSettings;
  setSettings: (settings: ThresholdSettings) => void;
}

export default function PengaturanTab({ settings, setSettings }: PengaturanTabProps) {
  const [esp32Ip, setEsp32Ip] = useState(settings.esp32Ip);
  const [mqttBroker, setMqttBroker] = useState(settings.mqttBroker);
  const [wifiSsid, setWifiSsid] = useState(settings.wifiSsid);
  const [wifiPass, setWifiPass] = useState('********');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings({
      esp32Ip,
      mqttBroker,
      wifiSsid,
    });
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto" id="settings-tab-container">
      {/* Header */}
      <div id="settings-tab-header" className="text-center">
        <h2 className="text-2xl font-display font-bold text-slate-800 dark:text-white">Sistem & Hardware Settings</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">Konfigurasi jaringan Wi-Fi, IP Address ESP32, dan server MQTT broker.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6" id="settings-form">
        {/* Column 2: Network / Broker Controls */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border border-slate-200/80 dark:border-slate-800 rounded-3xl p-6 dash-card-glow flex flex-col justify-between" id="network-settings-card">
          <div className="space-y-6" id="network-settings-body">
            <div className="flex items-center gap-2.5" id="network-settings-header">
              <Wifi className="w-5 h-5 text-sky-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">Kredensial IoT & Jaringan ESP32</h3>
            </div>

            {/* Input Fields */}
            <div className="space-y-4" id="network-settings-inputs">
              {/* ESP32 IP */}
              <div className="space-y-1.5" id="net-esp-ip">
                <label className="text-xs text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>IP Address ESP32 (Local Web Server)</span>
                </label>
                <input
                  type="text"
                  value={esp32Ip}
                  onChange={(e) => setEsp32Ip(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono font-bold focus:outline-none focus:border-sky-500/50 transition-all duration-300"
                  placeholder="Contoh: 192.168.1.120"
                  id="input-esp-ip"
                />
              </div>

              {/* MQTT Broker */}
              <div className="space-y-1.5" id="net-mqtt">
                <label className="text-xs text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                  <Settings className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>MQTT Broker Server (PubSub)</span>
                </label>
                <input
                  type="text"
                  value={mqttBroker}
                  onChange={(e) => setMqttBroker(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-slate-200 font-mono font-bold focus:outline-none focus:border-sky-500/50 transition-all duration-300"
                  placeholder="Contoh: broker.emqx.io"
                  id="input-mqtt-broker"
                />
              </div>

              {/* WiFi SSID */}
              <div className="space-y-1.5" id="net-wifi-ssid">
                <label className="text-xs text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                  <Wifi className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>SSID Wi-Fi Kebun</span>
                </label>
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-800 dark:text-slate-200 font-semibold focus:outline-none focus:border-sky-500/50 transition-all duration-300"
                  placeholder="SSID Wi-Fi Rumah/Kebun"
                  id="input-wifi-ssid"
                />
              </div>

              {/* WiFi Pass */}
              <div className="space-y-1.5" id="net-wifi-pass">
                <label className="text-xs text-slate-500 dark:text-slate-400 font-bold flex items-center gap-1.5">
                  <Key className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500" />
                  <span>Kata Sandi Wi-Fi</span>
                </label>
                <input
                  type="password"
                  value={wifiPass}
                  onChange={(e) => setWifiPass(e.target.value)}
                  className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-2.5 text-xs text-slate-600 dark:text-slate-400 focus:outline-none focus:border-sky-500/50 transition-all duration-300 font-mono"
                  id="input-wifi-pass"
                />
              </div>
            </div>
          </div>

          {/* Bottom Note */}
          <div className="mt-6 text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed italic bg-slate-100/50 dark:bg-slate-950/50 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-850 font-medium" id="settings-note">
            *Pengaturan kredensial di atas digunakan oleh dashboard untuk berkomunikasi dengan ESP32 secara langsung melalui REST API.
          </div>
        </div>

        {/* Form Action Buttons */}
        <div className="flex justify-end pt-2" id="settings-action-row">
          <button
            type="submit"
            className={`px-6 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all duration-300 active:scale-95 cursor-pointer w-full sm:w-auto justify-center ${
              isSaved
                ? 'bg-[#e8f8f0] dark:bg-emerald-950/40 text-[#27ae60] dark:text-[#2ecc71] border border-[#2ecc71]/40'
                : 'bg-[#2ecc71] hover:bg-[#27ae60] text-white hover:shadow-lg hover:shadow-[#2ecc71]/10'
            }`}
            id="settings-submit-btn"
          >
            {isSaved ? <Check className="w-4 h-4 stroke-[2.5]" /> : <Save className="w-4 h-4" />}
            <span>{isSaved ? 'Pengaturan Disimpan!' : 'Simpan Seluruh Pengaturan'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
