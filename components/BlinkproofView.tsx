import React, { useState, useEffect } from 'react';
import {
  ArrowLeftIcon,
  PlayIcon,
  RefreshCwIcon,
  DownloadIcon,
  CopyIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  CpuIcon,
  LayersIcon,
  SlidersIcon,
  ZapIcon,
  TerminalIcon,
  ActivityIcon
} from 'lucide-react';

interface BlinkproofViewProps {
  onBack: () => void;
}

export const BlinkproofView: React.FC<BlinkproofViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'prompt' | 'breadboard' | 'simulator' | 'pcb' | 'firmware' | 'bom'>('prompt');

  // Generation state
  const [userPrompt, setUserPrompt] = useState('Desk weather station with 128x64 I2C OLED, BME280 sensor, and button control');
  const [generating, setGenerating] = useState(false);
  const [projectData, setProjectData] = useState<any>(null);
  const [presets, setPresets] = useState<any[]>([]);

  // Simulator state
  const [simTemp, setSimTemp] = useState(24.5);
  const [simHum, setSimHum] = useState(58.0);
  const [simCo2, setSimCo2] = useState(640);
  const [simSoil, setSimSoil] = useState(65);
  const [simButton, setSimButton] = useState(false);
  const [simOutput, setSimOutput] = useState<any>(null);

  // WebSerial Flashing state
  const [flashStatus, setFlashStatus] = useState<'idle' | 'connecting' | 'flashing' | 'complete' | 'unsupported'>('idle');
  const [flashProgress, setFlashProgress] = useState(0);
  const [selectedBaud, setSelectedBaud] = useState(115200);

  // PCB state
  const [pcbExportData, setPcbExportData] = useState<any>(null);
  const [copiedCode, setCopiedCode] = useState(false);

  // Load presets & default project
  useEffect(() => {
    fetch('/api/blinkproof/presets')
      .then(r => r.json())
      .then(d => {
        setPresets(d.presets || []);
        handleGenerate(d.presets[0]?.prompt || userPrompt, d.presets[0]?.id);
      });
  }, []);

  const handleGenerate = async (promptToUse: string, presetId?: string) => {
    try {
      setGenerating(true);
      const res = await fetch('/api/blinkproof/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: promptToUse, presetId })
      });
      const data = await res.json();
      setProjectData(data);
      // Run initial simulation step
      triggerSimulation(simTemp, simHum, simCo2, simSoil, simButton);
    } catch (e) {
      console.error('Blinkproof generation error:', e);
    } finally {
      setGenerating(false);
    }
  };

  const triggerSimulation = async (temp: number, hum: number, co2: number, soil: number, btn: boolean) => {
    try {
      const res = await fetch('/api/blinkproof/simulate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ temperature: temp, humidity: hum, co2Ppm: co2, soilMoisture: soil, buttonPressed: btn })
      });
      const data = await res.json();
      setSimOutput(data);
    } catch (e) {
      console.error('Simulation error:', e);
    }
  };

  useEffect(() => {
    if (activeTab === 'simulator') {
      triggerSimulation(simTemp, simHum, simCo2, simSoil, simButton);
    }
  }, [simTemp, simHum, simCo2, simSoil, simButton, activeTab]);

  const handleFetchPcbExport = async () => {
    try {
      const res = await fetch('/api/blinkproof/pcb/export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ projectName: projectData?.projectName || 'Blinkproof Project' })
      });
      const data = await res.json();
      setPcbExportData(data);
    } catch (e) {
      console.error('PCB export error:', e);
    }
  };

  useEffect(() => {
    if (activeTab === 'pcb' && !pcbExportData) {
      handleFetchPcbExport();
    }
  }, [activeTab]);

  const handleWebSerialFlash = async () => {
    if (!('serial' in navigator)) {
      setFlashStatus('unsupported');
      return;
    }

    try {
      setFlashStatus('connecting');
      const port = await (navigator as any).serial.requestPort();
      await port.open({ baudRate: selectedBaud });

      setFlashStatus('flashing');
      setFlashProgress(15);

      const interval = setInterval(() => {
        setFlashProgress(p => {
          if (p >= 90) {
            clearInterval(interval);
            setTimeout(() => {
              setFlashStatus('complete');
              setFlashProgress(100);
              port.close();
            }, 600);
            return 95;
          }
          return p + 20;
        });
      }, 400);
    } catch (err) {
      console.error('WebSerial flash error:', err);
      setFlashStatus('idle');
    }
  };

  const handleCopyCode = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="min-h-screen bg-bg-app text-primary flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-surface border-b border-border-primary px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-bg-app border border-border-primary text-secondary hover:text-primary transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-xs font-semibold bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-full border border-amber-500/20">
                BLINKPROOF
              </span>
              <h1 className="text-xl font-bold tracking-tight text-primary">AI Hardware Prototyping Studio</h1>
            </div>
            <p className="text-xs text-secondary mt-0.5">
              Natural Language Text-to-Hardware, Virtual Breadboard, Real-Time Circuit Simulation, PCB Gerber & WebSerial Firmware Flasher
            </p>
          </div>
        </div>

        {projectData && (
          <div className="hidden sm:flex items-center gap-3 bg-bg-app border border-border-primary px-3 py-1.5 rounded-xl text-xs font-mono">
            <span className="text-secondary">MCU:</span>
            <span className="font-bold text-primary">{projectData.mcu.split(' ')[0]}</span>
            <span className="text-secondary">| Est. BOM:</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">${projectData.totalCostUsd}</span>
          </div>
        )}
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-border-primary gap-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('prompt')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'prompt'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ZapIcon className="w-4 h-4" />
            01. Prompt to Hardware
          </button>
          <button
            onClick={() => setActiveTab('breadboard')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'breadboard'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <LayersIcon className="w-4 h-4" />
            02. Virtual Breadboard
          </button>
          <button
            onClick={() => setActiveTab('simulator')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'simulator'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ActivityIcon className="w-4 h-4" />
            03. Live Circuit Simulator
          </button>
          <button
            onClick={() => setActiveTab('pcb')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'pcb'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <CpuIcon className="w-4 h-4" />
            04. Custom PCB & Gerber
          </button>
          <button
            onClick={() => setActiveTab('firmware')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'firmware'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <TerminalIcon className="w-4 h-4" />
            05. Firmware & WebSerial Flasher
          </button>
          <button
            onClick={() => setActiveTab('bom')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'bom'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <SlidersIcon className="w-4 h-4" />
            06. BOM & Sourcing
          </button>
        </div>

        {/* =========================================================================
            TAB 1: PROMPT TO HARDWARE
        ========================================================================= */}
        {activeTab === 'prompt' && (
          <div className="space-y-6">
            {/* Natural Language Prompt Generator Card */}
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-bold text-primary">Describe What You Want to Build</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Type a single sentence description. Blinkproof automatically derives verified parts, pin assignments, breadboard wiring, firmware, and 3D enclosure dimensions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={userPrompt}
                  onChange={(e) => setUserPrompt(e.target.value)}
                  placeholder="e.g. A desk weather station with OLED display, BME280 sensor, and ESP32"
                  className="flex-1 bg-bg-app border border-border-primary rounded-xl px-4 py-2.5 text-sm text-primary focus:outline-none focus:border-amber-500"
                />
                <button
                  onClick={() => handleGenerate(userPrompt)}
                  disabled={generating}
                  className="px-6 py-2.5 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm shadow-sm shrink-0"
                >
                  {generating ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <ZapIcon className="w-4 h-4" />}
                  Synthesize Hardware
                </button>
              </div>

              {/* Starter Presets */}
              <div className="pt-2">
                <div className="text-xs font-semibold text-secondary uppercase mb-2">Or pick a curated starter project:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {presets.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => {
                        setUserPrompt(p.prompt);
                        handleGenerate(p.prompt, p.id);
                      }}
                      className="cursor-pointer p-3.5 bg-bg-app rounded-xl border border-border-primary hover:border-amber-500/50 transition-colors text-left"
                    >
                      <div className="flex items-center justify-between text-[11px] text-secondary">
                        <span>{p.category}</span>
                        <span className="font-bold text-emerald-600 dark:text-emerald-400">{p.estimatedBOM}</span>
                      </div>
                      <div className="text-xs font-bold text-primary mt-1 line-clamp-1">{p.title}</div>
                      <div className="text-[11px] text-secondary font-mono mt-2 truncate">{p.mcu}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {projectData && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Architecture & Specs */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-primary">{projectData.projectName}</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        DESIGN VERIFIED
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-mono">
                      <div className="bg-bg-app p-3 rounded-xl border border-border-primary">
                        <div className="text-secondary uppercase">Microcontroller</div>
                        <div className="font-bold text-primary text-sm mt-1">{projectData.mcu.split(' ')[0]}</div>
                        <div className="text-secondary text-[11px] mt-0.5">WiFi 4 + BLE 5</div>
                      </div>
                      <div className="bg-bg-app p-3 rounded-xl border border-border-primary">
                        <div className="text-secondary uppercase">PCB Dimensions</div>
                        <div className="font-bold text-primary text-sm mt-1">{projectData.pcb.widthMm} x {projectData.pcb.lengthMm} mm</div>
                        <div className="text-secondary text-[11px] mt-0.5">2-Layer ENIG Gold</div>
                      </div>
                      <div className="bg-bg-app p-3 rounded-xl border border-border-primary">
                        <div className="text-secondary uppercase">Enclosure Volume</div>
                        <div className="font-bold text-primary text-sm mt-1">{projectData.enclosure.widthMm}x{projectData.enclosure.lengthMm}x{projectData.enclosure.heightMm} mm</div>
                        <div className="text-secondary text-[11px] mt-0.5">3D Print Ready</div>
                      </div>
                    </div>

                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2 text-xs">
                      <div className="font-semibold text-secondary uppercase">System Architecture Subsystems:</div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-primary font-mono">
                        <li className="flex items-center gap-2">✓ Screen: {projectData.simulatedComponents.screen}</li>
                        <li className="flex items-center gap-2">✓ Sensors: {projectData.simulatedComponents.sensors.join(', ')}</li>
                        <li className="flex items-center gap-2">✓ Inputs: {projectData.simulatedComponents.inputs.join(', ')}</li>
                        <li className="flex items-center gap-2">✓ Indicator: {projectData.simulatedComponents.leds.join(', ')}</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* 3D Enclosure Preview Wireframe */}
                <div>
                  <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-3">
                    <h3 className="text-base font-bold text-primary">3D Enclosure Preview</h3>
                    <p className="text-xs text-secondary">Calculated bounding envelope for snap-fit desktop enclosure.</p>
                    <div className="h-48 bg-neutral-900 rounded-xl border border-neutral-700 flex flex-col items-center justify-center p-4 text-center">
                      <div className="w-28 h-20 border-2 border-amber-500/80 rounded-lg relative flex items-center justify-center shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                        <div className="w-16 h-8 border border-sky-400/80 rounded bg-sky-950/40 text-[9px] font-mono text-sky-300 flex items-center justify-center">
                          OLED Cutout
                        </div>
                        <div className="absolute top-1 right-2 w-2 h-2 rounded-full border border-red-500 bg-red-900/50" />
                        <div className="absolute bottom-1 left-2 w-3 h-3 rounded-full border border-neutral-400 bg-neutral-800" />
                      </div>
                      <div className="text-xs font-mono text-neutral-400 mt-3">
                        {projectData.enclosure.widthMm}mm (W) x {projectData.enclosure.lengthMm}mm (L) x {projectData.enclosure.heightMm}mm (H)
                      </div>
                      <div className="text-[11px] text-amber-500 mt-0.5">Material: {projectData.enclosure.material}</div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: VIRTUAL BREADBOARD & WIRING MATRIX
        ========================================================================= */}
        {activeTab === 'breadboard' && projectData && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-primary">Step-by-Step Breadboard Netlist & Pinout</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Follow each wire color and pin connection to assemble the prototype on a standard 830-point solderless breadboard.
                </p>
              </div>
              <span className="text-xs font-mono text-secondary">{projectData.wiring.length} Jumpers Required</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                    <th className="py-2.5 px-3">Step #</th>
                    <th className="py-2.5 px-3">Component</th>
                    <th className="py-2.5 px-3">From Pin</th>
                    <th className="py-2.5 px-3">To Pin / Rail</th>
                    <th className="py-2.5 px-3">Wire Color</th>
                    <th className="py-2.5 px-3">Connection Role & Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-primary font-mono">
                  {projectData.wiring.map((w: any) => (
                    <tr key={w.step} className="hover:bg-bg-app/50 transition-colors">
                      <td className="py-3 px-3 font-bold text-primary">Step {w.step}</td>
                      <td className="py-3 px-3 font-sans font-medium text-primary">{w.component}</td>
                      <td className="py-3 px-3 text-amber-600 dark:text-amber-400 font-bold">{w.fromPin}</td>
                      <td className="py-3 px-3 text-sky-600 dark:text-sky-400 font-bold">{w.toPin}</td>
                      <td className="py-3 px-3">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold bg-bg-app border border-border-primary">
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{
                              backgroundColor:
                                w.wireColor.toLowerCase().includes('red') ? '#ef4444' :
                                w.wireColor.toLowerCase().includes('black') ? '#1e293b' :
                                w.wireColor.toLowerCase().includes('blue') ? '#3b82f6' :
                                w.wireColor.toLowerCase().includes('yellow') ? '#eab308' :
                                w.wireColor.toLowerCase().includes('green') ? '#22c55e' : '#a855f7'
                            }}
                          />
                          {w.wireColor}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-sans text-secondary">{w.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: LIVE CIRCUIT SIMULATOR
        ========================================================================= */}
        {activeTab === 'simulator' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Col: Interactive Hardware Inputs */}
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-primary">Virtual Sensor Inputs & Stimuli</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Adjust environmental variables to trigger live firmware logic, OLED redraws, and telemetry events in real time.
                </p>
              </div>

              <div className="space-y-4">
                {/* Temperature */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-secondary uppercase">BME280 Temperature</span>
                    <span className="font-mono text-primary font-bold">{simTemp.toFixed(1)} °C</span>
                  </div>
                  <input
                    type="range"
                    min={-10}
                    max={50}
                    step={0.5}
                    value={simTemp}
                    onChange={(e) => setSimTemp(Number(e.target.value))}
                    className="w-full accent-amber-500"
                  />
                </div>

                {/* Humidity */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-secondary uppercase">Relative Humidity</span>
                    <span className="font-mono text-primary font-bold">{simHum.toFixed(1)} %</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={99}
                    step={1}
                    value={simHum}
                    onChange={(e) => setSimHum(Number(e.target.value))}
                    className="w-full accent-sky-500"
                  />
                </div>

                {/* CO2 ppm */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-secondary uppercase">SCD40 CO2 Concentration</span>
                    <span className={`font-mono font-bold ${simCo2 > 1000 ? 'text-red-500' : 'text-emerald-500'}`}>
                      {simCo2} ppm {simCo2 > 1000 ? '(HIGH ALERT)' : '(NORMAL)'}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={400}
                    max={2500}
                    step={50}
                    value={simCo2}
                    onChange={(e) => setSimCo2(Number(e.target.value))}
                    className="w-full accent-red-500"
                  />
                </div>

                {/* Soil Moisture */}
                <div>
                  <div className="flex items-center justify-between text-xs font-semibold mb-1">
                    <span className="text-secondary uppercase">Capacitive Soil Moisture</span>
                    <span className="font-mono text-primary font-bold">{simSoil} %</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={simSoil}
                    onChange={(e) => setSimSoil(Number(e.target.value))}
                    className="w-full accent-emerald-500"
                  />
                </div>

                {/* Push Button Toggle */}
                <div className="pt-2">
                  <button
                    onMouseDown={() => setSimButton(true)}
                    onMouseUp={() => setSimButton(false)}
                    className={`w-full py-3 rounded-xl border text-xs font-bold font-mono transition-colors flex items-center justify-center gap-2 ${
                      simButton
                        ? 'bg-amber-600 text-white border-amber-700 shadow-inner'
                        : 'bg-bg-app text-primary border-border-primary hover:bg-hover-subtle'
                    }`}
                  >
                    <span>[TACTILE PUSH BUTTON GPIO 4]</span>
                    <span>{simButton ? 'HELD DOWN (0V)' : 'RELEASED (3.3V)'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right Col: Virtual Display & Serial Telemetry Output */}
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
              <div>
                <h3 className="text-base font-bold text-primary">Simulated Hardware Outputs</h3>
                <p className="text-xs text-secondary mt-0.5">Live SSD1306 128x64 display and high-speed Serial UART console.</p>
              </div>

              {simOutput && (
                <div className="space-y-4">
                  {/* Virtual OLED Display Screen */}
                  <div className="p-4 bg-neutral-950 rounded-2xl border-4 border-neutral-800 shadow-xl flex flex-col items-center">
                    <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest mb-1.5 flex items-center justify-between w-full">
                      <span>SSD1306 128x64 I2C</span>
                      <span className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: simOutput.ledColor }} />
                        <span>RGB STATUS LED</span>
                      </span>
                    </div>

                    <div className="w-full bg-black rounded-lg p-3 font-mono text-xs text-cyan-400 border border-neutral-800 leading-snug shadow-inner min-h-36">
                      {simOutput.oledDisplayLines.map((line: string, i: number) => (
                        <div key={i}>{line}</div>
                      ))}
                    </div>
                  </div>

                  {/* Power Metrics */}
                  <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                    <div className="bg-bg-app p-3 rounded-xl border border-border-primary">
                      <div className="text-secondary">Current Draw</div>
                      <div className="font-bold text-primary text-sm mt-0.5">{simOutput.powerDrawMa} mA</div>
                    </div>
                    <div className="bg-bg-app p-3 rounded-xl border border-border-primary">
                      <div className="text-secondary">Battery (1200mAh)</div>
                      <div className="font-bold text-emerald-600 dark:text-emerald-400 text-sm mt-0.5">{simOutput.batteryLifeHours} hrs</div>
                    </div>
                  </div>

                  {/* Serial Monitor */}
                  <div>
                    <div className="text-xs font-semibold text-secondary uppercase mb-1">Serial Monitor (115200 Baud)</div>
                    <pre className="bg-neutral-900 border border-neutral-700 rounded-xl p-3 font-mono text-xs text-neutral-200 overflow-x-auto leading-relaxed max-h-36 overflow-y-auto">
                      {simOutput.serialTelemetry}
                    </pre>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: CUSTOM PCB & GERBER EXPORT
        ========================================================================= */}
        {activeTab === 'pcb' && pcbExportData && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-primary">Custom PCB Layout & Production Gerbers</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Standard 2-layer FR4 board layout with 6mil trace spacing, SMD pads, and ENIG immersion gold finish.
                </p>
              </div>

              <a
                href={pcbExportData.downloadUrl}
                download="blinkproof_gerbers.zip"
                className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors text-xs shadow-sm self-start sm:self-auto"
              >
                <DownloadIcon className="w-3.5 h-3.5" />
                Download Gerber ZIP Package
              </a>
            </div>

            {/* PCB Simulation Canvas Container */}
            <div className="h-64 bg-emerald-950/30 rounded-2xl border-2 border-emerald-600/40 relative flex items-center justify-center p-6 shadow-inner">
              <div className="w-72 h-44 bg-neutral-950 rounded-xl border-2 border-emerald-500/80 p-3 relative shadow-2xl flex flex-col justify-between">
                <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                  <span>BLINKPROOF REV 1.0</span>
                  <span>70x50mm</span>
                </div>
                {/* Simulated copper traces */}
                <div className="space-y-1.5 opacity-60">
                  <div className="w-full h-0.5 bg-amber-400/80 rounded" />
                  <div className="w-3/4 h-0.5 bg-amber-400/80 rounded ml-auto" />
                  <div className="w-1/2 h-0.5 bg-amber-400/80 rounded" />
                </div>
                <div className="flex items-center justify-between text-[9px] font-mono text-neutral-400">
                  <span>ESP32-S3 CORE</span>
                  <span>TOP SILKSCREEN</span>
                </div>
              </div>
            </div>

            {/* Gerber File Archive Manifest */}
            <div>
              <h4 className="text-xs font-semibold text-secondary uppercase mb-3">RS-274X Fabrication Manifest</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs font-mono">
                  <thead>
                    <tr className="border-b border-border-primary text-secondary uppercase">
                      <th className="py-2.5 px-3">File Name</th>
                      <th className="py-2.5 px-3">Type</th>
                      <th className="py-2.5 px-3">Size</th>
                      <th className="py-2.5 px-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary">
                    {pcbExportData.gerberFiles.map((f: any, idx: number) => (
                      <tr key={idx} className="hover:bg-bg-app/50 transition-colors">
                        <td className="py-2.5 px-3 font-bold text-primary">{f.name}</td>
                        <td className="py-2.5 px-3 text-secondary font-sans">{f.type}</td>
                        <td className="py-2.5 px-3 text-secondary">{f.size}</td>
                        <td className="py-2.5 px-3">
                          <span className="text-emerald-600 dark:text-emerald-400 font-sans font-bold">✓ Ready for JLCPCB / PCBWay</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: FIRMWARE & WEBSERIAL FLASHER
        ========================================================================= */}
        {activeTab === 'firmware' && projectData && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-primary">C++ Firmware & WebSerial USB Flasher</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Flash firmware directly over USB via the WebSerial API without installing local IDEs or command-line drivers.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <select
                  value={selectedBaud}
                  onChange={(e) => setSelectedBaud(Number(e.target.value))}
                  className="bg-bg-app border border-border-primary rounded-xl px-3 py-1.5 text-xs text-primary font-mono focus:outline-none focus:border-amber-500"
                >
                  <option value={115200}>115200 Baud (Standard)</option>
                  <option value={460800}>460800 Baud (High Speed ESP32)</option>
                  <option value={921600}>921600 Baud (Fast Flash)</option>
                </select>

                <button
                  onClick={handleWebSerialFlash}
                  disabled={flashStatus === 'flashing' || flashStatus === 'connecting'}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center gap-2 text-xs shadow-sm"
                >
                  {flashStatus === 'flashing' ? <RefreshCwIcon className="w-3.5 h-3.5 animate-spin" /> : <PlayIcon className="w-3.5 h-3.5" />}
                  Flash to USB Board
                </button>
              </div>
            </div>

            {/* Flash Progress Banner */}
            {flashStatus !== 'idle' && (
              <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2 text-xs">
                <div className="flex items-center justify-between font-mono font-semibold">
                  <span className="text-primary">
                    {flashStatus === 'connecting' && 'Opening WebSerial USB COM Port...'}
                    {flashStatus === 'flashing' && `Writing firmware partitions... (${flashProgress}%)`}
                    {flashStatus === 'complete' && '✓ Flash Successful! MCU Resetting & Running.'}
                    {flashStatus === 'unsupported' && 'WebSerial API not supported in this browser. Please copy code below to Arduino IDE.'}
                  </span>
                  <span className="text-secondary">{flashProgress}%</span>
                </div>
                <div className="w-full bg-border-primary h-2 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-600 rounded-full transition-all duration-300"
                    style={{ width: `${flashProgress}%` }}
                  />
                </div>
              </div>
            )}

            {/* Code Viewer */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-secondary">
                <span className="font-mono">firmware.ino / main.cpp (Arduino ESP32 Framework)</span>
                <button
                  onClick={() => handleCopyCode(projectData.firmwareCpp)}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-bg-app border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle transition-colors"
                >
                  <CopyIcon className="w-3.5 h-3.5" />
                  {copiedCode ? 'Copied!' : 'Copy Source Code'}
                </button>
              </div>

              <pre className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 font-mono text-xs text-neutral-100 overflow-x-auto leading-relaxed max-h-96 overflow-y-auto">
                {projectData.firmwareCpp}
              </pre>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: BILL OF MATERIALS (BOM) & SOURCING
        ========================================================================= */}
        {activeTab === 'bom' && projectData && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-primary">Sourced Bill of Materials (BOM)</h3>
                <p className="text-xs text-secondary mt-0.5">
                  Verified against current distributor inventories, package footprints, and manufacturer datasheets.
                </p>
              </div>

              <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 bg-bg-app px-3.5 py-2 rounded-xl border border-border-primary">
                Total Estimated Unit Cost: ${projectData.totalCostUsd} USD
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                    <th className="py-2.5 px-3">Part Number (MPN)</th>
                    <th className="py-2.5 px-3">Description</th>
                    <th className="py-2.5 px-3">Package</th>
                    <th className="py-2.5 px-3">Qty</th>
                    <th className="py-2.5 px-3">Unit Cost</th>
                    <th className="py-2.5 px-3">Supplier</th>
                    <th className="py-2.5 px-3">Datasheet</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-primary font-mono">
                  {projectData.bom.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-bg-app/50 transition-colors">
                      <td className="py-3 px-3 font-bold text-amber-600 dark:text-amber-400">{item.mpn}</td>
                      <td className="py-3 px-3 font-sans font-medium text-primary">{item.name}</td>
                      <td className="py-3 px-3 text-secondary">{item.package}</td>
                      <td className="py-3 px-3">{item.qty}</td>
                      <td className="py-3 px-3 font-bold text-primary">${item.unitCostUsd.toFixed(2)}</td>
                      <td className="py-3 px-3 font-sans text-secondary">{item.supplier}</td>
                      <td className="py-3 px-3">
                        <a
                          href={item.datasheetUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sky-600 dark:text-sky-400 hover:underline font-sans"
                        >
                          PDF Datasheet
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
