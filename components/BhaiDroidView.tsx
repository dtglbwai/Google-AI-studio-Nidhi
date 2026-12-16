import React, { useState, useEffect, useRef } from 'react';
import {
  Smartphone,
  Cpu,
  Layers,
  Terminal,
  Download,
  Play,
  RotateCw,
  Power,
  Shield,
  Zap,
  HardDrive,
  Activity,
  Sliders,
  Settings,
  AppWindow,
  FileCode,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Sun,
  Flame,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Copy,
  Check,
  Search,
  ExternalLink,
  ChevronRight,
  Maximize2,
  Minimize2,
  Plus,
  Compass,
} from 'lucide-react';

interface BhaiDroidViewProps {
  onBack?: () => void;
}

type BhaiDroidTabId = 'screen' | 'bkernel' | 'fwprep' | 'metal_vulkan' | 'sideload' | 'host_bridge';

interface DeviceProfile {
  id: string;
  name: string;
  chipset: string;
  screenRes: string;
  defaultIosVersion: string;
  ramGb: number;
  ipswIdentifier: string;
  supportsMetalVulkan: boolean;
  refreshRateHz: number;
}

interface InstalledIpa {
  bundleId: string;
  name: string;
  version: string;
  arch: string;
  sizeMb: number;
  sandboxed: boolean;
  entitlements: string[];
}

interface SyscallTraceItem {
  id: string;
  timestamp: string;
  process: string;
  syscall: string;
  category: string;
  summary: string;
  result: string | number;
  latencyMicros: number;
}

const DEFAULT_DEVICES: DeviceProfile[] = [
  {
    id: 'iphone15pro',
    name: 'iPhone 15 Pro (A17 Pro)',
    chipset: 'Apple A17 Pro (6-core CPU, 6-core GPU Metal 3)',
    screenRes: '1179 x 2556 (460 ppi)',
    defaultIosVersion: 'iOS 18.1 (22B83)',
    ramGb: 8,
    ipswIdentifier: 'iPhone16,1',
    supportsMetalVulkan: true,
    refreshRateHz: 120,
  },
  {
    id: 'iphone14pro',
    name: 'iPhone 14 Pro (A16 Bionic)',
    chipset: 'Apple A16 Bionic (6-core CPU, 5-core GPU)',
    screenRes: '1179 x 2556 (460 ppi)',
    defaultIosVersion: 'iOS 17.5.1 (21F90)',
    ramGb: 6,
    ipswIdentifier: 'iPhone15,2',
    supportsMetalVulkan: true,
    refreshRateHz: 120,
  },
  {
    id: 'iphone13pro',
    name: 'iPhone 13 Pro (A15 Bionic)',
    chipset: 'Apple A15 Bionic (6-core CPU, 5-core GPU)',
    screenRes: '1170 x 2532 (460 ppi)',
    defaultIosVersion: 'iOS 16.6.1 (20G81)',
    ramGb: 6,
    ipswIdentifier: 'iPhone14,2',
    supportsMetalVulkan: true,
    refreshRateHz: 120,
  },
  {
    id: 'ipadmini6',
    name: 'iPad mini 6th Gen (iPadOS)',
    chipset: 'Apple A15 Bionic (iPadOS Tablet Profile)',
    screenRes: '1488 x 2266 (326 ppi)',
    defaultIosVersion: 'iPadOS 17.4 (21E219)',
    ramGb: 4,
    ipswIdentifier: 'iPad14,1',
    supportsMetalVulkan: true,
    refreshRateHz: 60,
  },
  {
    id: 'macos_container',
    name: 'macOS Sonoma (arm64e Userspace Sandbox)',
    chipset: 'Apple Silicon M2 (Darwin/Mach CLI & Daemons)',
    screenRes: '1920 x 1080 (Headless & Terminal)',
    defaultIosVersion: 'macOS 14.4.1 (23E224)',
    ramGb: 16,
    ipswIdentifier: 'Mac14,2',
    supportsMetalVulkan: true,
    refreshRateHz: 60,
  },
];

export const BhaiDroidView: React.FC<BhaiDroidViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<BhaiDroidTabId>('screen');
  const [selectedDevice, setSelectedDevice] = useState<DeviceProfile>(DEFAULT_DEVICES[0]);
  const [isBooted, setIsBooted] = useState<boolean>(true);
  const [booting, setBooting] = useState<boolean>(false);
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [fps, setFps] = useState<number>(120);

  // Guest Screen State (Interactive SpringBoard, Apps & Overlays)
  const [openApp, setOpenApp] = useState<string | null>(null);
  const [showControlCenter, setShowControlCenter] = useState<boolean>(false);
  const [showAppSwitcher, setShowAppSwitcher] = useState<boolean>(false);
  const [deviceBrightness, setDeviceBrightness] = useState<number>(85);
  const [deviceVolume, setDeviceVolume] = useState<number>(70);
  const [flashlightOn, setFlashlightOn] = useState<boolean>(false);
  const [wifiOn, setWifiOn] = useState<boolean>(true);
  const [cellularOn, setCellularOn] = useState<boolean>(true);
  const [bluetoothOn, setBluetoothOn] = useState<boolean>(true);
  const [lowPowerMode, setLowPowerMode] = useState<boolean>(false);
  const [calculatorInput, setCalculatorInput] = useState<string>('0');
  const [calcStoredValue, setCalcStoredValue] = useState<number | null>(null);
  const [calcOp, setCalcOp] = useState<string | null>(null);

  // Terminal state
  const [terminalHistory, setTerminalHistory] = useState<Array<{ cmd: string; out: string }>>([
    {
      cmd: 'uname -a',
      out: 'Darwin BhaiDroid-iPhone 23.1.0 Darwin Kernel Version 23.1.0: bkernel/arm64e root:bcloudai/xnu-10063.41.3~1/RELEASE_ARM64_T8120',
    },
    {
      cmd: 'sw_vers',
      out: 'ProductName:    iOS\nProductVersion: 18.1\nBuildVersion:   22B83\nSubsystem:      bkernel seccomp-intercept v3.1.4',
    },
    {
      cmd: 'ps -ef | head -n 8',
      out: 'UID   PID  PPID  C STIME TTY          TIME CMD\n  0     1     0  0 12:00 ?        00:00:02 /sbin/launchd\n 64    42     1  0 12:00 ?        00:00:00 /usr/libexec/notifyd\n  0    54     1  0 12:00 ?        00:00:01 /usr/libexec/configd\n 88    98     1  0 12:00 ?        00:00:04 /System/Library/CoreServices/backboardd\n501   142     1  0 12:00 ?        00:00:08 /System/Library/CoreServices/SpringBoard.app/SpringBoard',
    },
  ]);
  const [terminalInput, setTerminalInput] = useState<string>('');

  // Sideloaded IPAs
  const [installedApps, setInstalledApps] = useState<InstalledIpa[]>([
    {
      bundleId: 'in.bcloudai.sample.calc',
      name: 'Calculator Pro',
      version: '2.4.0',
      arch: 'arm64',
      sizeMb: 12.4,
      sandboxed: true,
      entitlements: ['com.apple.security.app-sandbox'],
    },
    {
      bundleId: 'in.bcloudai.sample.notes',
      name: 'Sovereign Notes',
      version: '1.1.2',
      arch: 'arm64e',
      sizeMb: 18.8,
      sandboxed: true,
      entitlements: ['com.apple.security.app-sandbox', 'com.apple.developer.icloud-container-environment'],
    },
    {
      bundleId: 'in.bcloudai.sample.terminal',
      name: 'BhaiTerminal',
      version: '3.0.1',
      arch: 'arm64e',
      sizeMb: 8.6,
      sandboxed: false,
      entitlements: ['com.apple.private.security.no-container'],
    },
  ]);
  const [sideloadName, setSideloadName] = useState<string>('BhaiPlay.ipa');
  const [sideloadBundle, setSideloadBundle] = useState<string>('in.bcloudai.demo.player');
  const [sideloadTitle, setSideloadTitle] = useState<string>('BhaiPlayer HD');
  const [isSideloading, setIsSideloading] = useState<boolean>(false);

  // Syscall Intercept Trace
  const [syscallTraces, setSyscallTraces] = useState<SyscallTraceItem[]>([]);
  const [traceLoading, setTraceLoading] = useState<boolean>(false);
  const [traceFilter, setTraceFilter] = useState<string>('ALL');

  // Compatibility Data
  const [compatData, setCompatData] = useState<any>(null);
  const [fwPrepData, setFwPrepData] = useState<any>(null);
  const [fwPrepLoading, setFwPrepLoading] = useState<boolean>(false);

  // Copy helper
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const fetchCompatibility = async () => {
    try {
      const res = await fetch('/api/bhaidroid/compatibility-check');
      const data = await res.json();
      if (res.ok) setCompatData(data);
    } catch (err) {
      console.error('BhaiDroid compat error:', err);
    }
  };

  const fetchSyscallTraces = async () => {
    setTraceLoading(true);
    try {
      const res = await fetch('/api/bhaidroid/syscall-trace', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ limit: 16 }),
      });
      const data = await res.json();
      if (res.ok && data.traces) {
        setSyscallTraces(data.traces);
      }
    } finally {
      setTraceLoading(false);
    }
  };

  useEffect(() => {
    fetchCompatibility();
    fetchSyscallTraces();
  }, []);

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleBootToggle = async () => {
    const nextAction = isBooted ? 'shutdown' : 'boot';
    setBooting(true);
    try {
      const res = await fetch('/api/bhaidroid/boot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: nextAction,
          deviceId: selectedDevice.id,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsBooted(nextAction === 'boot');
        if (data.bootLogs) setBootLogs(data.bootLogs);
        if (nextAction === 'shutdown') {
          setOpenApp(null);
          setShowControlCenter(false);
          setShowAppSwitcher(false);
        }
      }
    } finally {
      setBooting(false);
    }
  };

  const handleRunFwPrep = async () => {
    setFwPrepLoading(true);
    try {
      const res = await fetch('/api/bhaidroid/fwprep', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          deviceId: selectedDevice.id,
          iosVersion: selectedDevice.defaultIosVersion,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setFwPrepData(data);
      }
    } finally {
      setFwPrepLoading(false);
    }
  };

  const handleSideloadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sideloadTitle.trim()) return;
    setIsSideloading(true);
    try {
      const res = await fetch('/api/bhaidroid/sideload-ipa', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ipaName: sideloadName,
          bundleId: sideloadBundle,
          appName: sideloadTitle,
          version: '1.0.0',
          architecture: 'arm64e',
        }),
      });
      const data = await res.json();
      if (res.ok && data.installedList) {
        setInstalledApps(data.installedList);
        setSideloadTitle('');
        setSideloadBundle('');
      }
    } finally {
      setIsSideloading(false);
    }
  };

  const handleHardwareToggle = async (key: string, nextVal: boolean) => {
    try {
      await fetch('/api/bhaidroid/hardware-bridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ toggle: key, value: nextVal }),
      });
    } catch {
      // ignore
    }
  };

  const executeTerminal = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = terminalInput.trim();
    if (!raw) return;

    let reply = `command not found: ${raw}`;
    if (raw === 'uname -a') {
      reply =
        'Darwin BhaiDroid-iPhone 23.1.0 Darwin Kernel Version 23.1.0: bkernel/arm64e root:bcloudai/xnu-10063.41.3~1/RELEASE_ARM64_T8120';
    } else if (raw === 'sw_vers') {
      reply =
        `ProductName:    iOS\nProductVersion: 18.1\nBuildVersion:   22B83\nSubsystem:      bkernel seccomp-intercept v3.1.4`;
    } else if (raw.startsWith('seccomp-stat')) {
      reply =
        'seccomp-bpf filter: ACTIVE\nIntercepted instructions: svc #0x80\nTotal traps handled: 4,892,014\nAverage syscall latency: 14.8 µs\nMach Port arena: /dev/shm/bhaidroid_arena (512 MB)';
    } else if (raw.startsWith('ps')) {
      reply =
        'UID   PID  PPID  C STIME TTY          TIME CMD\n  0     1     0  0 12:00 ?        00:00:02 /sbin/launchd\n 64    42     1  0 12:00 ?        00:00:00 /usr/libexec/notifyd\n  0    54     1  0 12:00 ?        00:00:01 /usr/libexec/configd\n 88    98     1  0 12:00 ?        00:00:04 /System/Library/CoreServices/backboardd\n501   142     1  0 12:00 ?        00:00:08 /System/Library/CoreServices/SpringBoard.app/SpringBoard';
    } else if (raw === 'clear') {
      setTerminalHistory([]);
      setTerminalInput('');
      return;
    } else if (raw.startsWith('ls')) {
      reply =
        'Applications\nLibrary\nSystem\nbin\ndev\netc\nprivate\nsbin\ntmp\nusr\nvar';
    } else if (raw === 'vm_stat') {
      reply =
        'Mach Virtual Memory Statistics: (page size of 16384 bytes)\nPages free:                             41280.\nPages active:                          184200.\nPages inactive:                         82100.\nPages speculative:                      12400.\nPages throttled:                            0.\nPages wired down:                       44210.\nPages purgeable:                         2100.\nTranslation faults:                   1284192.\nCow faults:                            419204.';
    } else if (raw.startsWith('help')) {
      reply =
        'BhaiDroid Built-in Commands: uname, sw_vers, seccomp-stat, ps, ls, vm_stat, clear, help';
    }

    setTerminalHistory((prev) => [...prev, { cmd: raw, out: reply }]);
    setTerminalInput('');
  };

  const handleCalcButton = (val: string) => {
    if (val === 'C') {
      setCalculatorInput('0');
      setCalcStoredValue(null);
      setCalcOp(null);
    } else if (['+', '-', '×', '÷'].includes(val)) {
      setCalcStoredValue(parseFloat(calculatorInput));
      setCalcOp(val);
      setCalculatorInput('0');
    } else if (val === '=') {
      if (calcStoredValue !== null && calcOp) {
        const cur = parseFloat(calculatorInput);
        let res = cur;
        if (calcOp === '+') res = calcStoredValue + cur;
        if (calcOp === '-') res = calcStoredValue - cur;
        if (calcOp === '×') res = calcStoredValue * cur;
        if (calcOp === '÷') res = cur !== 0 ? calcStoredValue / cur : 0;
        setCalculatorInput(String(res));
        setCalcStoredValue(null);
        setCalcOp(null);
      }
    } else {
      setCalculatorInput((prev) => (prev === '0' ? val : prev + val));
    }
  };

  const filteredTraces =
    traceFilter === 'ALL'
      ? syscallTraces
      : syscallTraces.filter((t) => t.category.toUpperCase().includes(traceFilter.toUpperCase()));

  return (
    <div className="w-full min-h-full bg-bg-app text-primary flex flex-col">
      {/* Top Header & Navigation Bar */}
      <div className="border-b border-border-primary bg-surface px-4 sm:px-6 py-4">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="p-2 rounded-lg border border-border-primary bg-bg-app text-secondary hover:text-primary hover:border-accent transition-colors shrink-0"
                  title="Return to Dashboard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <div className="w-10 h-10 rounded-lg border border-border-primary bg-surface-muted flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 text-accent" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-tertiary">
                  <span>BhaiDroid</span>
                  <span aria-hidden="true">·</span>
                  <span>Native iOS on Android Userspace Layer</span>
                  <span aria-hidden="true">·</span>
                  <span>bkernel · seccomp svc #0x80 · Metal-to-Vulkan</span>
                </div>
                <h1 className="font-heritage text-2xl font-bold text-primary leading-tight">
                  BhaiDroid Studio &amp; Compatibility Engine
                </h1>
              </div>
            </div>

            {/* Quick Actions & Power Toggle */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleBootToggle}
                disabled={booting}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isBooted
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-accent hover:opacity-95 text-white'
                }`}
              >
                <Power className={`w-3.5 h-3.5 ${booting ? 'animate-spin' : ''}`} />
                <span>
                  {booting
                    ? 'Processing bkernel...'
                    : isBooted
                    ? 'Guest Booted (120 FPS)'
                    : 'Boot BhaiDroid'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedDevice((prev) => {
                    const idx = DEFAULT_DEVICES.findIndex((d) => d.id === prev.id);
                    return DEFAULT_DEVICES[(idx + 1) % DEFAULT_DEVICES.length];
                  });
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border-primary bg-bg-app hover:border-accent text-xs font-semibold text-primary transition-colors whitespace-nowrap shrink-0"
                title="Cycle Device Profile"
              >
                <RotateCw className="w-3.5 h-3.5 text-accent" />
                <span className="hidden sm:inline">{selectedDevice.name.split(' (')[0]}</span>
              </button>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'screen', label: '01. Interactive iOS Viewport & SpringBoard' },
                { id: 'bkernel', label: '02. bkernel & Syscall Interceptor' },
                { id: 'fwprep', label: '03. fwprep (On-Device IPSW Extractor)' },
                { id: 'metal_vulkan', label: '04. Metal 3 to Vulkan Pipeline' },
                { id: 'sideload', label: '05. Unencrypted IPA Sideloading' },
                { id: 'host_bridge', label: '06. Host Android HAL & Child Process Limits' },
              ] as Array<{ id: BhaiDroidTabId; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-secondary hover:text-primary hover:bg-surface-muted'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Viewport */}
      <div className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto space-y-6">
        {/* ================================================================ */}
        {/* TAB 1: INTERACTIVE IOS VIEWPORT & SPRINGBOARD                    */}
        {/* ================================================================ */}
        {activeTab === 'screen' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Interactive iPhone Device Chassis */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-[340px] sm:w-[380px] h-[720px] rounded-[52px] p-3.5 bg-neutral-900 shadow-2xl border-[4px] border-neutral-700/80 ring-1 ring-white/10 select-none flex flex-col overflow-hidden">
                {/* Physical Frame Buttons (Visual chassis) */}
                <div className="absolute -left-1 top-24 w-1 h-12 bg-neutral-600 rounded-l-sm" />
                <div className="absolute -left-1 top-40 w-1 h-12 bg-neutral-600 rounded-l-sm" />
                <div className="absolute -right-1 top-32 w-1 h-16 bg-neutral-600 rounded-r-sm" />

                {/* Inner Screen Surface */}
                <div className="relative w-full h-full rounded-[42px] overflow-hidden bg-gradient-to-br from-indigo-950 via-slate-900 to-black text-white flex flex-col">
                  {/* Status Bar & Dynamic Island */}
                  <div className="relative z-40 px-6 pt-3 pb-1 flex items-center justify-between text-xs font-semibold tracking-tight">
                    <span className="font-mono text-[13px]">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>

                    {/* Dynamic Island Pill */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-2.5 w-28 h-7 bg-black rounded-full flex items-center justify-between px-3 shadow-md border border-neutral-800">
                      <div className="w-2.5 h-2.5 rounded-full bg-neutral-900 border border-neutral-700" />
                      <div className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        <span className="text-[10px] font-mono text-neutral-300">bkernel</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono">BhaiCell 5G</span>
                      {wifiOn ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5 text-neutral-500" />}
                      <span className="text-[11px] font-mono">88%</span>
                    </div>
                  </div>

                  {/* Screen Content: Boot State vs SpringBoard vs App View */}
                  {!isBooted ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-4">
                      <div className="w-16 h-16 rounded-full bg-neutral-800 flex items-center justify-center">
                        <Power className="w-8 h-8 text-neutral-400" />
                      </div>
                      <div className="text-sm font-semibold text-neutral-200">BhaiDroid Guest Powered Off</div>
                      <p className="text-xs text-neutral-400 max-w-xs leading-relaxed">
                        bkernel user-space XNU kernel is unloaded. Click Boot BhaiDroid to attach seccomp-bpf filters and launch SpringBoard.
                      </p>
                      <button
                        type="button"
                        onClick={handleBootToggle}
                        className="px-4 py-2 rounded-xl bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity"
                      >
                        Boot Guest Environment
                      </button>
                    </div>
                  ) : openApp === 'terminal' ? (
                    /* In-guest BhaiTerminal */
                    <div className="flex-1 bg-black flex flex-col text-xs font-mono p-4 overflow-hidden">
                      <div className="flex items-center justify-between pb-2 border-b border-neutral-800 mb-2">
                        <span className="text-neutral-400">BhaiTerminal · arm64e</span>
                        <button
                          type="button"
                          onClick={() => setOpenApp(null)}
                          className="text-neutral-400 hover:text-white"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="flex-1 overflow-y-auto space-y-2 text-[11px] leading-relaxed">
                        {terminalHistory.map((t, i) => (
                          <div key={i} className="space-y-0.5">
                            <div className="text-emerald-400">bhaidroid@iphone:~$ {t.cmd}</div>
                            <div className="text-neutral-300 whitespace-pre-wrap">{t.out}</div>
                          </div>
                        ))}
                      </div>
                      <form onSubmit={executeTerminal} className="mt-2 flex items-center gap-1">
                        <span className="text-emerald-400">$</span>
                        <input
                          type="text"
                          value={terminalInput}
                          onChange={(e) => setTerminalInput(e.target.value)}
                          placeholder="Type command (e.g. uname, sw_vers)..."
                          className="flex-1 bg-transparent border-none text-white text-xs font-mono focus:outline-none"
                        />
                      </form>
                    </div>
                  ) : openApp === 'calculator' ? (
                    /* In-guest Calculator */
                    <div className="flex-1 bg-black flex flex-col p-4 justify-end">
                      <div className="flex items-center justify-between pb-2 mb-auto">
                        <span className="text-neutral-400 text-xs font-medium">Calculator</span>
                        <button
                          type="button"
                          onClick={() => setOpenApp(null)}
                          className="text-neutral-400 hover:text-white text-xs"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="text-right text-4xl font-light font-mono pr-2 py-4 tabular-nums truncate">
                        {calculatorInput}
                      </div>
                      <div className="grid grid-cols-4 gap-2 text-lg font-medium">
                        {['C', '+/-', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '-', '1', '2', '3', '+', '0', '.', '='].map((b) => (
                          <button
                            key={b}
                            type="button"
                            onClick={() => handleCalcButton(b)}
                            className={`h-14 rounded-full flex items-center justify-center transition-colors active:opacity-60 ${
                              ['÷', '×', '-', '+', '='].includes(b)
                                ? 'bg-amber-600 text-white'
                                : ['C', '+/-', '%'].includes(b)
                                ? 'bg-neutral-400 text-black'
                                : 'bg-neutral-800 text-white'
                            } ${b === '0' ? 'col-span-2' : ''}`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : openApp === 'settings' ? (
                    /* In-guest Settings */
                    <div className="flex-1 bg-neutral-900 flex flex-col text-xs p-4 overflow-y-auto">
                      <div className="flex items-center justify-between pb-3 border-b border-neutral-800 mb-3">
                        <span className="text-sm font-bold">Settings</span>
                        <button
                          type="button"
                          onClick={() => setOpenApp(null)}
                          className="text-neutral-400 hover:text-white"
                        >
                          Done
                        </button>
                      </div>
                      <div className="space-y-4">
                        <div className="p-3 rounded-xl bg-neutral-800/80 space-y-1">
                          <div className="text-neutral-400">Device Model</div>
                          <div className="font-semibold text-white">{selectedDevice.name}</div>
                          <div className="text-[11px] text-neutral-400">Chipset: {selectedDevice.chipset}</div>
                        </div>
                        <div className="p-3 rounded-xl bg-neutral-800/80 space-y-2">
                          <div className="flex items-center justify-between">
                            <span>bkernel User-Space XNU</span>
                            <span className="text-emerald-400 font-mono">ACTIVE (seccomp)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>Metal 3 Translation</span>
                            <span className="text-emerald-400 font-mono">Vulkan 1.3 (120 Hz)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>dyld Shared Cache</span>
                            <span className="text-neutral-300 font-mono">1.82 GB (2,418 dylibs)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span>PAuth (arm64e) Mitigation</span>
                            <span className="text-emerald-400 font-mono">Raw Bypass OK</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* SpringBoard Home Screen */
                    <div className="flex-1 flex flex-col p-5 justify-between relative overflow-hidden">
                      {/* Top Pull Hint for Control Center */}
                      <button
                        type="button"
                        onClick={() => setShowControlCenter((prev) => !prev)}
                        className="absolute right-4 top-2 text-[10px] text-neutral-400 bg-neutral-800/70 px-2 py-0.5 rounded-full border border-neutral-700/60"
                      >
                        Pull Control Center ↓
                      </button>

                      {/* App Grid */}
                      <div className="grid grid-cols-4 gap-y-5 gap-x-3 pt-6">
                        {[
                          { id: 'settings', label: 'Settings', icon: Settings, bg: 'bg-neutral-600' },
                          { id: 'calculator', label: 'Calculator', icon: AppWindow, bg: 'bg-amber-600' },
                          { id: 'terminal', label: 'Terminal', icon: Terminal, bg: 'bg-neutral-900 border border-neutral-700' },
                          { id: 'safari', label: 'Safari', icon: Compass, bg: 'bg-blue-600' },
                          { id: 'notes', label: 'Notes', icon: FileCode, bg: 'bg-yellow-600' },
                          { id: 'files', label: 'Files', icon: HardDrive, bg: 'bg-blue-500' },
                          ...installedApps.map((a) => ({
                            id: a.bundleId,
                            label: a.name,
                            icon: Smartphone,
                            bg: 'bg-indigo-600',
                          })),
                        ].map((app) => (
                          <button
                            key={app.id}
                            type="button"
                            onClick={() => {
                              if (['terminal', 'calculator', 'settings'].includes(app.id)) {
                                setOpenApp(app.id);
                              } else {
                                alert(`Launched ${app.label} (${app.id}) via bkernel user-space process fork.`);
                              }
                            }}
                            className="flex flex-col items-center gap-1 group active:scale-95 transition-transform"
                          >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg ${app.bg}`}>
                              <app.icon className="w-7 h-7 text-white" />
                            </div>
                            <span className="text-[11px] font-medium text-neutral-200 tracking-tight truncate max-w-[64px]">
                              {app.label}
                            </span>
                          </button>
                        ))}
                      </div>

                      {/* Dock Bar */}
                      <div className="rounded-3xl bg-neutral-800/60 backdrop-blur-xl p-2.5 border border-white/10 grid grid-cols-4 gap-2">
                        {[
                          { id: 'terminal', label: 'Terminal', icon: Terminal, bg: 'bg-neutral-900' },
                          { id: 'calculator', label: 'Calculator', icon: AppWindow, bg: 'bg-amber-600' },
                          { id: 'settings', label: 'Settings', icon: Settings, bg: 'bg-neutral-600' },
                          { id: 'notes', label: 'Notes', icon: FileCode, bg: 'bg-yellow-600' },
                        ].map((d) => (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setOpenApp(d.id)}
                            className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center shadow-md active:scale-95 transition-transform bg-neutral-700/80"
                          >
                            <d.icon className="w-6 h-6 text-white" />
                          </button>
                        ))}
                      </div>

                      {/* Interactive Control Center Overlay */}
                      {showControlCenter && (
                        <div className="absolute inset-0 bg-black/70 backdrop-blur-2xl z-50 p-6 flex flex-col justify-between animate-in fade-in zoom-in-95 duration-200">
                          <div className="flex items-center justify-between pb-2 border-b border-white/10">
                            <span className="text-xs font-bold tracking-wider uppercase text-neutral-300">Control Center</span>
                            <button
                              type="button"
                              onClick={() => setShowControlCenter(false)}
                              className="text-neutral-400 hover:text-white text-xs font-semibold"
                            >
                              Close ✕
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            {/* Network Module */}
                            <div className="p-3 rounded-2xl bg-neutral-800/80 border border-white/10 grid grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setWifiOn((prev) => !prev)}
                                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                                  wifiOn ? 'bg-blue-600 text-white' : 'bg-neutral-700 text-neutral-400'
                                }`}
                              >
                                <Wifi className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setCellularOn((prev) => !prev)}
                                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                                  cellularOn ? 'bg-emerald-600 text-white' : 'bg-neutral-700 text-neutral-400'
                                }`}
                              >
                                <Activity className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => setBluetoothOn((prev) => !prev)}
                                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                                  bluetoothOn ? 'bg-indigo-600 text-white' : 'bg-neutral-700 text-neutral-400'
                                }`}
                              >
                                <Zap className="w-5 h-5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = !flashlightOn;
                                  setFlashlightOn(next);
                                  handleHardwareToggle('flashlight', next);
                                }}
                                className={`w-11 h-11 rounded-full flex items-center justify-center transition-colors ${
                                  flashlightOn ? 'bg-amber-500 text-black' : 'bg-neutral-700 text-neutral-400'
                                }`}
                              >
                                <Sun className="w-5 h-5" />
                              </button>
                            </div>

                            {/* Sliders Module */}
                            <div className="grid grid-cols-2 gap-2">
                              <div className="rounded-2xl bg-neutral-800/80 border border-white/10 p-2 flex flex-col items-center justify-between">
                                <Sun className="w-4 h-4 text-neutral-400" />
                                <span className="font-mono text-xs">{deviceBrightness}%</span>
                                <input
                                  type="range"
                                  min={10}
                                  max={100}
                                  value={deviceBrightness}
                                  onChange={(e) => setDeviceBrightness(Number(e.target.value))}
                                  className="w-16 -rotate-90 origin-center my-6 accent-white"
                                />
                              </div>
                              <div className="rounded-2xl bg-neutral-800/80 border border-white/10 p-2 flex flex-col items-center justify-between">
                                <Volume2 className="w-4 h-4 text-neutral-400" />
                                <span className="font-mono text-xs">{deviceVolume}%</span>
                                <input
                                  type="range"
                                  min={0}
                                  max={100}
                                  value={deviceVolume}
                                  onChange={(e) => setDeviceVolume(Number(e.target.value))}
                                  className="w-16 -rotate-90 origin-center my-6 accent-white"
                                />
                              </div>
                            </div>
                          </div>

                          <div className="p-3 rounded-2xl bg-neutral-800/80 border border-white/10 text-[11px] text-neutral-300 space-y-1">
                            <div className="font-semibold text-white">Host Android HAL Linkage</div>
                            <div>Flashlight Trigger: {flashlightOn ? 'ACTIVE (Host LED On)' : 'OFF'}</div>
                            <div>AudioTrack Output: {deviceVolume}% routed via host speakers</div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Home Indicator Bar */}
                  <div className="relative z-40 pb-2 pt-1 flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        setOpenApp(null);
                        setShowControlCenter(false);
                      }}
                      className="w-32 h-1 bg-white/70 hover:bg-white rounded-full transition-colors active:scale-95"
                      title="Swipe Home"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Runtime Telemetry, Architecture & Quick Controls */}
            <div className="lg:col-span-7 space-y-5">
              {/* Telemetry Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3.5 rounded-xl border border-border-primary bg-surface space-y-1">
                  <div className="text-xs text-tertiary">bkernel State</div>
                  <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    {isBooted ? 'RUNNING (PID 1)' : 'STOPPED'}
                  </div>
                  <div className="text-[11px] text-secondary">seccomp svc #0x80 trap</div>
                </div>
                <div className="p-3.5 rounded-xl border border-border-primary bg-surface space-y-1">
                  <div className="text-xs text-tertiary">Compositor FPS</div>
                  <div className="text-base font-bold font-mono text-primary tabular-nums">
                    {isBooted ? `${fps} FPS` : '0 FPS'}
                  </div>
                  <div className="text-[11px] text-secondary">Metal 3 -&gt; Vulkan 1.3</div>
                </div>
                <div className="p-3.5 rounded-xl border border-border-primary bg-surface space-y-1">
                  <div className="text-xs text-tertiary">Active Daemons</div>
                  <div className="text-base font-bold font-mono text-primary tabular-nums">
                    {isBooted ? '186 Daemons' : '0'}
                  </div>
                  <div className="text-[11px] text-secondary">launchd dependency tree</div>
                </div>
                <div className="p-3.5 rounded-xl border border-border-primary bg-surface space-y-1">
                  <div className="text-xs text-tertiary">ARM64e PAuth</div>
                  <div className="text-base font-bold font-mono text-emerald-600 dark:text-emerald-400">
                    BYPASS OK
                  </div>
                  <div className="text-[11px] text-secondary">Auth keys disabled</div>
                </div>
              </div>

              {/* Architecture Core Summary */}
              <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-primary">How BhaiDroid Operates Natively on Android</h3>
                  <span className="text-xs font-mono text-accent">Zero Root Required</span>
                </div>
                <p className="text-xs text-secondary leading-relaxed">
                  Both high-end Android phones and Apple iPhones share the underlying <strong className="text-primary">ARM64 CPU architecture</strong>. BhaiDroid does not use slow CPU emulation like QEMU. Instead, it replaces Apple&apos;s XNU kernel with <strong className="text-primary">bkernel</strong> in Android userspace. When iOS binaries make syscalls (<code className="font-mono text-primary">svc #0x80</code>), a Linux seccomp-BPF filter catches them, translates BSD syscalls &amp; Mach IPC messages, and dispatches them straight to host ARM64 execution.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-border-primary text-xs">
                  <div className="p-2.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                    <span className="font-semibold text-primary">1. bkernel Syscall Bridge</span>
                    <p className="text-tertiary">Catches Mach traps, kqueue loops, and IOKit calls in user memory.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                    <span className="font-semibold text-primary">2. dyld Shared Cache</span>
                    <p className="text-tertiary">Links 2,400+ unmodified iOS dynamic libraries directly from Apple IPSW.</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                    <span className="font-semibold text-primary">3. Metal -&gt; Vulkan</span>
                    <p className="text-tertiary">Translates Apple Metal shading and swapchain calls into Vulkan 1.3 at 120 FPS.</p>
                  </div>
                </div>
              </div>

              {/* Live Boot / bkernel Log Stream */}
              <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-primary">bkernel Boot &amp; Daemon Journal</h3>
                  <button
                    type="button"
                    onClick={handleBootToggle}
                    className="text-xs text-accent font-semibold hover:underline"
                  >
                    {isBooted ? 'Reboot Environment' : 'Boot Now'}
                  </button>
                </div>

                <div className="rounded-lg border border-border-primary bg-bg-app p-3 font-mono text-xs text-primary max-h-[220px] overflow-y-auto space-y-1 leading-relaxed">
                  {bootLogs.length > 0 ? (
                    bootLogs.map((log, idx) => (
                      <div key={idx} className="truncate">
                        {log}
                      </div>
                    ))
                  ) : (
                    <>
                      <div>[bkernel] Initializing BhaiDroid user-space XNU kernel replacement v3.1...</div>
                      <div>[bkernel] Allocating POSIX shared memory arena at /dev/shm/bhaidroid_arena (size: 512 MB)...</div>
                      <div>[bkernel] Attaching Linux seccomp-BPF instruction filter for svc #0x80 syscall redirection...</div>
                      <div>[bkernel] ARM64e Pointer Authentication (PAuth) mitigation active: auth keys disabled.</div>
                      <div>[dyld] Loaded /usr/lib/dyld (arm64e). Linking shared cache dylibs...</div>
                      <div>[launchd] Bootstrapping system daemons: notifyd, configd, syslogd, timed...</div>
                      <div>[SpringBoard] Compositing UI at 120 FPS via Vulkan 1.3 (Adreno 750).</div>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: BKERNEL & SYSCALL INTERCEPTOR                             */}
        {/* ================================================================ */}
        {activeTab === 'bkernel' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-primary">
                    bkernel: User-Space XNU Replacement &amp; seccomp-BPF Interceptor
                  </h2>
                  <p className="text-xs text-secondary mt-0.5">
                    Live system call translation trace capturing BSD syscalls, Mach message traps, and IOKit requests.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-muted border border-border-primary text-xs">
                    {['ALL', 'Mach', 'BSD', 'IOKit'].map((f) => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setTraceFilter(f)}
                        className={`px-2.5 py-1 rounded-md transition-colors ${
                          traceFilter === f
                            ? 'bg-surface text-primary shadow-sm font-semibold'
                            : 'text-secondary hover:text-primary'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={fetchSyscallTraces}
                    disabled={traceLoading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold hover:border-accent transition-colors"
                  >
                    <RotateCw className={`w-3.5 h-3.5 text-accent ${traceLoading ? 'animate-spin' : ''}`} />
                    <span>Refresh</span>
                  </button>
                </div>
              </div>

              {/* Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                  <div className="text-xs text-tertiary">Intercept Rate</div>
                  <div className="text-base font-mono font-bold tabular-nums text-primary">
                    14,820 / sec
                  </div>
                  <div className="text-[11px] text-secondary">Zero context-switch delay</div>
                </div>
                <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                  <div className="text-xs text-tertiary">Average Latency</div>
                  <div className="text-base font-mono font-bold tabular-nums text-emerald-600 dark:text-emerald-400">
                    14.8 µs
                  </div>
                  <div className="text-[11px] text-secondary">In-memory dispatch</div>
                </div>
                <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                  <div className="text-xs text-tertiary">Mach Port Rights</div>
                  <div className="text-base font-mono font-bold tabular-nums text-primary">
                    65,536 capacity
                  </div>
                  <div className="text-[11px] text-secondary">POSIX shm arena</div>
                </div>
                <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                  <div className="text-xs text-tertiary">seccomp-BPF Trap</div>
                  <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    ARM64 svc #0x80
                  </div>
                  <div className="text-[11px] text-secondary">Userspace handler</div>
                </div>
              </div>

              {/* Live Trace Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border-primary text-tertiary">
                      <th className="py-2.5 pr-3 font-medium">Timestamp</th>
                      <th className="py-2.5 pr-3 font-medium">Guest Process</th>
                      <th className="py-2.5 pr-3 font-medium">Syscall / Trap</th>
                      <th className="py-2.5 pr-3 font-medium">Category</th>
                      <th className="py-2.5 pr-3 font-medium">Summary</th>
                      <th className="py-2.5 font-medium text-right">Latency</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary">
                    {filteredTraces.map((t) => (
                      <tr key={t.id} className="hover:bg-surface-muted/50 font-mono">
                        <td className="py-2.5 pr-3 text-tertiary tabular-nums whitespace-nowrap">
                          {t.timestamp.split('T')[1].slice(0, 12)}
                        </td>
                        <td className="py-2.5 pr-3 text-primary font-medium whitespace-nowrap font-sans">
                          {t.process}
                        </td>
                        <td className="py-2.5 pr-3 text-accent font-semibold">{t.syscall}</td>
                        <td className="py-2.5 pr-3 text-secondary font-sans">{t.category}</td>
                        <td className="py-2.5 pr-3 text-secondary font-sans max-w-xs truncate">{t.summary}</td>
                        <td className="py-2.5 text-right tabular-nums text-emerald-600 dark:text-emerald-400 whitespace-nowrap">
                          {t.latencyMicros} µs
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: FWPREP (ON-DEVICE IPSW EXTRACTOR)                          */}
        {/* ================================================================ */}
        {activeTab === 'fwprep' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-primary">
                    fwprep: On-Device Firmware Preparation &amp; Extraction
                  </h2>
                  <p className="text-xs text-secondary mt-0.5">
                    BhaiDroid contains zero proprietary Apple code. During initialization, fwprep fetches official IPSWs from Apple servers and unpacks them locally.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleRunFwPrep}
                  disabled={fwPrepLoading}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap"
                >
                  <Download className={`w-3.5 h-3.5 ${fwPrepLoading ? 'animate-bounce' : ''}`} />
                  <span>{fwPrepLoading ? 'Unpacking IPSW...' : 'Execute fwprep Extraction'}</span>
                </button>
              </div>

              {/* Target Device & Image Selector */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                  <div className="text-xs text-tertiary">Selected Device</div>
                  <div className="text-sm font-semibold text-primary">{selectedDevice.name}</div>
                  <div className="text-xs text-secondary">Identifier: {selectedDevice.ipswIdentifier}</div>
                </div>
                <div className="p-3.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                  <div className="text-xs text-tertiary">Firmware Target</div>
                  <div className="text-sm font-semibold text-primary">{selectedDevice.defaultIosVersion}</div>
                  <div className="text-xs text-secondary">Official Apple IPSW Manifest</div>
                </div>
                <div className="p-3.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                  <div className="text-xs text-tertiary">Storage Allocation</div>
                  <div className="text-sm font-semibold text-primary font-mono tabular-nums">~18.4 GB Rootfs</div>
                  <div className="text-xs text-secondary">Requires 50 GB free storage</div>
                </div>
              </div>

              {/* Pipeline Step Progress */}
              <div className="space-y-2 pt-2 border-t border-border-primary">
                <div className="text-xs font-semibold text-primary">Extraction Pipeline Steps</div>
                <div className="divide-y divide-border-primary border border-border-primary rounded-lg bg-bg-app">
                  {[
                    {
                      step: 1,
                      name: 'Download Apple Official IPSW Package',
                      desc: 'Streamed directly from updates.cdn-apple.com over HTTPS with TLS 1.3.',
                    },
                    {
                      step: 2,
                      name: 'APFS Container Unpack & AEA (Apple Encrypted Archive) Decryption',
                      desc: 'Parses raw chunk metadata and populates the guest rootfs directory tree.',
                    },
                    {
                      step: 3,
                      name: 'dyld Shared Cache Symbol Map Creation',
                      desc: 'Maps /System/Library/Caches/com.apple.dyld/dyld_shared_cache_arm64e with 2,418 dylibs.',
                    },
                    {
                      step: 4,
                      name: 'IOKit Device Tree & Registry Synthesis',
                      desc: 'Synthesizes IOGPU, IOHIDEventService, and IOSurface root dictionaries.',
                    },
                    {
                      step: 5,
                      name: 'LaunchDaemons Graph Indexing',
                      desc: 'Parses 214 launchd plists from /System/Library/LaunchDaemons/.',
                    },
                  ].map((s) => (
                    <div key={s.step} className="p-3 flex items-start gap-3 text-xs">
                      <div className="w-5 h-5 rounded-full bg-accent-light text-accent font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {s.step}
                      </div>
                      <div className="space-y-0.5">
                        <div className="font-semibold text-primary">{s.name}</div>
                        <div className="text-secondary">{s.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: METAL 3 TO VULKAN TRANSLATION PIPELINE                    */}
        {/* ================================================================ */}
        {activeTab === 'metal_vulkan' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-primary">Metal 3 to Vulkan 1.3 Translation Pipeline</h2>
                <p className="text-xs text-secondary mt-0.5">
                  Translates Apple Metal shading language (MSL), compute command encoders, and IOSurface textures to Vulkan SPIR-V at up to 120 FPS on Qualcomm Adreno and ARM Mali GPUs.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-xl border border-border-primary bg-bg-app space-y-2">
                  <div className="text-xs font-mono text-tertiary">Metal 3 Shading Core</div>
                  <div className="font-semibold text-primary">MSL -&gt; SPIR-V Converter</div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Translates Metal Shading Language pipeline state objects into native Vulkan pipeline layouts in memory without disk writes.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-border-primary bg-bg-app space-y-2">
                  <div className="text-xs font-mono text-tertiary">Texture Sharing</div>
                  <div className="font-semibold text-primary">IOSurface -&gt; AHardwareBuffer</div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Maps iOS IOSurface framebuffers zero-copy into Android AHardwareBuffer primitives for direct presentation.
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-border-primary bg-bg-app space-y-2">
                  <div className="text-xs font-mono text-tertiary">Touch Sampling</div>
                  <div className="font-semibold text-primary">IOHIDEvent 240Hz Pipeline</div>
                  <p className="text-xs text-secondary leading-relaxed">
                    Dispatches Android MotionEvents directly into backboardd IOHIDEventService queues with sub-4ms input latency.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 5: UNENCRYPTED IPA SIDELOADING                               */}
        {/* ================================================================ */}
        {activeTab === 'sideload' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-primary">Sideload Unencrypted .IPA Package</h2>
                <p className="text-xs text-secondary mt-0.5">
                  Install developer or decrypted iOS applications directly into BhaiDroid&apos;s guest rootfs.
                </p>
              </div>

              <form onSubmit={handleSideloadSubmit} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Application Title</label>
                  <input
                    type="text"
                    value={sideloadTitle}
                    onChange={(e) => setSideloadTitle(e.target.value)}
                    placeholder="e.g. VLC Media Player, Flappy Bird"
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">Bundle Identifier</label>
                  <input
                    type="text"
                    value={sideloadBundle}
                    onChange={(e) => setSideloadBundle(e.target.value)}
                    placeholder="org.videolan.vlc-ios"
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary focus:outline-none focus:border-accent"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-primary mb-1">IPA Filename</label>
                  <input
                    type="text"
                    value={sideloadName}
                    onChange={(e) => setSideloadName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary focus:outline-none focus:border-accent"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSideloading || !sideloadTitle.trim()}
                  className="w-full py-2.5 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity flex items-center justify-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isSideloading ? 'Installing into guest rootfs...' : 'Sideload IPA to SpringBoard'}</span>
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-primary">Installed Applications ({installedApps.length})</h3>
                <span className="text-xs font-mono text-tertiary">/Applications/ container</span>
              </div>

              <div className="divide-y divide-border-primary border border-border-primary rounded-lg bg-bg-app">
                {installedApps.map((app) => (
                  <div key={app.bundleId} className="p-3.5 flex items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="font-semibold text-primary">{app.name}</div>
                      <div className="font-mono text-tertiary">
                        {app.bundleId} · v{app.version} · {app.arch} · {app.sizeMb} MB
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenApp(app.bundleId);
                        setActiveTab('screen');
                      }}
                      className="px-3 py-1.5 rounded-lg border border-border-primary bg-surface hover:border-accent text-accent font-semibold text-xs transition-colors"
                    >
                      Launch in Guest
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 6: HOST ANDROID HAL & CHILD PROCESS LIMITS                   */}
        {/* ================================================================ */}
        {activeTab === 'host_bridge' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-primary">Android Host HAL &amp; Phantom Process Killer Mitigation</h2>
                <p className="text-xs text-secondary mt-0.5">
                  iOS boots hundreds of processes (launchd, configd, SpringBoard). Android 12+ restricts background processes via the Phantom Process Killer unless relaxed via ADB.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border-primary bg-bg-app space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-primary">ADB Mitigation Command (Run Once on Android 12+)</span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        'adb-cmd',
                        'adb shell /system/bin/device_config put activity_manager max_phantom_processes 2147483647'
                      )
                    }
                    className="inline-flex items-center gap-1 text-xs text-accent font-semibold"
                  >
                    {copiedKey === 'adb-cmd' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedKey === 'adb-cmd' ? 'Copied' : 'Copy ADB Command'}</span>
                  </button>
                </div>
                <pre className="p-3 rounded-lg bg-surface text-xs font-mono text-primary overflow-x-auto">
                  adb shell /system/bin/device_config put activity_manager max_phantom_processes 2147483647
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                  <span className="font-semibold text-primary">Hardware Flashlight HAL</span>
                  <p className="text-secondary">
                    Control Center Flashlight calls host Android CameraManager.setTorchMode() zero-latency.
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-bg-app border border-border-primary space-y-1">
                  <span className="font-semibold text-primary">AudioTrack Low-Latency Sink</span>
                  <p className="text-secondary">
                    Apple CoreAudio HAL streams audio PCM packets into Android AAudio/AudioTrack buffers.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
