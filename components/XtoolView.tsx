import React, { useEffect, useState } from 'react';
import {
  ArrowLeftIcon,
  CheckCircleIcon,
  CodeIcon,
  CpuIcon,
  DownloadIcon,
  FolderPlusIcon,
  KeyIcon,
  LayersIcon,
  PlayIcon,
  RefreshCwIcon,
  ServerIcon,
  ShieldIcon,
  SmartphoneIcon,
  TerminalIcon,
  Trash2Icon,
  WrenchIcon,
} from 'lucide-react';

interface XtoolViewProps {
  onBack: () => void;
}

interface XtoolSdk {
  id: string;
  name: string;
  xcodeVersion: string;
  iosSdk: string;
  swiftVersion: string;
  triples: string[];
  sizeGb: number;
  installed: boolean;
  path: string;
}

interface XtoolDevice {
  udid: string;
  name: string;
  model: string;
  iosVersion: string;
  transport: string;
  developerMode: string;
  paired: boolean;
  installedApps: Array<{
    bundleId: string;
    name: string;
    version: string;
    signedBy: string;
    lastLaunched?: string;
  }>;
}

type XtoolTab = 'scaffold' | 'sdk' | 'build' | 'devservices' | 'devices';

export const XtoolView: React.FC<XtoolViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<XtoolTab>('scaffold');
  const [loading, setLoading] = useState(false);
  const [statusData, setStatusData] = useState<any>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Tab 1: xtool new scaffold state
  const [projectName, setProjectName] = useState('PulseMeter');
  const [bundleId, setBundleId] = useState('in.bharatcloudai.PulseMeter');
  const [deploymentTarget, setDeploymentTarget] = useState('17.0');
  const [uiFramework, setUiFramework] = useState<'SwiftUI' | 'UIKit' | 'MetalKit'>('SwiftUI');
  const [selectedCaps, setSelectedCaps] = useState<string[]>(['Push Notifications', 'App Groups']);
  const [selectedExts, setSelectedExts] = useState<string[]>(['WidgetExtension']);
  const [generatedFiles, setGeneratedFiles] = useState<Record<string, string> | null>(null);
  const [activeFileTab, setActiveFileTab] = useState<string>('Package.swift');

  // Tab 2: xtool setup / sdk state
  const [xipSource, setXipSource] = useState('Xcode_16.2.xip');
  const [sdkLogs, setSdkLogs] = useState<string[]>([]);

  // Tab 3: xtool dev build & run state
  const [hostPlatform, setHostPlatform] = useState('Linux x86_64');
  const [buildConfig, setBuildConfig] = useState<'debug' | 'release'>('debug');
  const [targetUdid, setTargetUdid] = useState('');
  const [incrementalBuild, setIncrementalBuild] = useState(true);
  const [buildResult, setBuildResult] = useState<any>(null);

  // Tab 4: xtool auth / ds state
  const [newBundleId, setNewBundleId] = useState('in.bharatcloudai.FieldInspector');
  const [newCapability, setNewCapability] = useState('Sign in with Apple');

  // Tab 5: xtool devices state
  const [deviceOutput, setDeviceOutput] = useState<string[]>([]);
  const [installBundleId, setInstallBundleId] = useState('in.bharatcloudai.FieldInspector');

  const fetchStatus = async () => {
    try {
      const res = await fetch('/api/xtool/status');
      const data = await res.json();
      setStatusData(data);
      if (!targetUdid && data.devices?.length > 0) {
        setTargetUdid(data.devices[0].udid);
      }
    } catch (err) {
      console.error('Failed to load xtool status:', err);
    }
  };

  useEffect(() => {
    fetchStatus();
    handleScaffold();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleScaffold = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/xtool/scaffold', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectName,
          bundleId,
          deploymentTarget,
          uiFramework,
          extensions: selectedExts,
          capabilities: selectedCaps,
        }),
      });
      const data = await res.json();
      setGeneratedFiles(data.files || {});
      const firstKey = Object.keys(data.files || {})[0];
      if (firstKey) setActiveFileTab(firstKey);
    } catch (err) {
      console.error('Scaffold error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSdkAction = async (sdkId: string, action: 'install' | 'remove') => {
    setLoading(true);
    try {
      const res = await fetch('/api/xtool/sdk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sdkId, action, xipSource }),
      });
      const data = await res.json();
      setSdkLogs(data.logs || []);
      setStatusData((prev: any) => (prev ? { ...prev, sdks: data.sdks } : prev));
      setNotice(`SDK operation completed: ${action} ${sdkId}`);
    } catch (err) {
      console.error('SDK error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleBuildAndRun = async () => {
    setLoading(true);
    setNotice('Running SwiftPM cross-compile, Mach-O link, code signing, and usbmuxd deploy...');
    try {
      const res = await fetch('/api/xtool/build', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectName,
          bundleId,
          hostPlatform,
          configuration: buildConfig,
          targetUdid,
          incremental: incrementalBuild,
        }),
      });
      const data = await res.json();
      setBuildResult(data);
      fetchStatus();
      setNotice(`Built and launched ${bundleId} in ${data.buildTimeMs} ms (${data.ipaSizeMb} MB IPA).`);
    } catch (err) {
      console.error('Build error:', err);
      setNotice('Build failed. Check console.');
    } finally {
      setLoading(false);
    }
  };

  const handleDevServiceAction = async (action: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/xtool/developer-services', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          bundleId: newBundleId,
          appName: newBundleId.split('.').pop(),
          capability: newCapability,
        }),
      });
      const data = await res.json();
      setStatusData((prev: any) => (prev ? { ...prev, ...data } : prev));
      setNotice(`Developer Services updated (${action}).`);
    } catch (err) {
      console.error('Dev services error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeviceAction = async (action: 'launch' | 'uninstall' | 'install', udid: string, targetBundleId: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/xtool/devices', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, udid, bundleId: targetBundleId }),
      });
      const data = await res.json();
      if (data.output) setDeviceOutput((prev) => [data.output, ...prev]);
      setStatusData((prev: any) => (prev ? { ...prev, devices: data.devices } : prev));
    } catch (err) {
      console.error('Device action error:', err);
    } finally {
      setLoading(false);
    }
  };

  const toggleItem = (list: string[], setter: React.Dispatch<React.SetStateAction<string[]>>, value: string) => {
    setter(list.includes(value) ? list.filter((x) => x !== value) : [...list, value]);
  };

  const copyFileContent = (content: string) => {
    navigator.clipboard?.writeText(content);
    setNotice('Copied file content to clipboard.');
  };

  return (
    <div className="w-full min-h-screen bg-bg-app text-primary flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 py-3.5 border-b border-border-primary bg-surface/95 backdrop-blur-md">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onBack}
            className="p-2 rounded-lg border border-border-primary bg-surface text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-heritage text-xl font-bold tracking-tight text-primary whitespace-nowrap">
              xtool Cross-Platform iOS Studio
            </h1>
            <div className="flex items-center gap-2 text-xs text-tertiary">
              <span>SwiftPM Cross-Compiler</span>
              <span aria-hidden="true">·</span>
              <span>Linux / Windows WSL2 / macOS</span>
              <span aria-hidden="true">·</span>
              <span>usbmuxd Direct Deploy</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={fetchStatus}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCwIcon className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Host</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('build');
              handleBuildAndRun();
            }}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <PlayIcon className="w-3.5 h-3.5" />
            <span>Run xtool dev</span>
          </button>
        </div>
      </header>

      {notice && (
        <div className="mx-6 mt-4 px-4 py-2.5 rounded-lg border border-border-primary bg-surface-muted flex items-center justify-between text-xs text-primary">
          <span>{notice}</span>
          <button onClick={() => setNotice(null)} className="text-tertiary hover:text-primary font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Segmented Workspace Tabs */}
      <div className="px-6 pt-5 pb-3 border-b border-border-primary flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'scaffold', label: '01. Project Scaffold (xtool new)', icon: FolderPlusIcon },
          { id: 'sdk', label: '02. Darwin Swift SDK (xtool sdk)', icon: LayersIcon },
          { id: 'build', label: '03. Build, Sign & Deploy (xtool dev)', icon: WrenchIcon },
          { id: 'devservices', label: '04. Developer Services (xtool auth / ds)', icon: KeyIcon },
          { id: 'devices', label: '05. USB Devices & IPA (xtool devices)', icon: SmartphoneIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as XtoolTab)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-accent text-white'
                  : 'bg-surface border border-border-primary text-secondary hover:text-primary hover:bg-hover-subtle'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <main className="flex-1 px-6 py-6 max-w-[1440px] mx-auto w-full space-y-6">
        {/* TAB 1: Project Scaffold */}
        {activeTab === 'scaffold' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 p-6 rounded-xl border border-border-primary bg-surface space-y-5">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  SwiftPM + xtool.yml Project Generator
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Replace Xcode `.xcodeproj` and `.xcworkspace` files with pure Swift Package Manager declarations and SourceKit-LSP (`buildServer.json`) editor integration.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Product Name</label>
                  <input
                    type="text"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Bundle Identifier</label>
                  <input
                    type="text"
                    value={bundleId}
                    onChange={(e) => setBundleId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">Deployment Target</label>
                    <select
                      value={deploymentTarget}
                      onChange={(e) => setDeploymentTarget(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                    >
                      <option value="18.0">iOS 18.0</option>
                      <option value="17.0">iOS 17.0</option>
                      <option value="16.0">iOS 16.0</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">UI Stack</label>
                    <select
                      value={uiFramework}
                      onChange={(e) => setUiFramework(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                    >
                      <option value="SwiftUI">SwiftUI</option>
                      <option value="UIKit">UIKit</option>
                      <option value="MetalKit">MetalKit</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-secondary mb-2">Entitlements &amp; Capabilities</div>
                  <div className="flex flex-wrap gap-2">
                    {['Push Notifications', 'App Groups', 'Associated Domains', 'Sign in with Apple'].map((cap) => {
                      const active = selectedCaps.includes(cap);
                      return (
                        <button
                          key={cap}
                          type="button"
                          onClick={() => toggleItem(selectedCaps, setSelectedCaps, cap)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            active
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border-primary bg-bg-app text-secondary hover:text-primary'
                          }`}
                        >
                          {cap}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-secondary mb-2">App Extensions</div>
                  <div className="flex flex-wrap gap-2">
                    {['WidgetExtension', 'LiveActivity', 'AppIntent'].map((ext) => {
                      const active = selectedExts.includes(ext);
                      return (
                        <button
                          key={ext}
                          type="button"
                          onClick={() => toggleItem(selectedExts, setSelectedExts, ext)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                            active
                              ? 'border-accent bg-accent/10 text-accent'
                              : 'border-border-primary bg-bg-app text-secondary hover:text-primary'
                          }`}
                        >
                          {ext}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleScaffold}
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Generate SwiftPM Project (`xtool new {projectName}`)
                </button>
              </div>
            </section>

            <section className="lg:col-span-7 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="font-heritage text-base font-bold text-primary">Generated Package Files</h3>
                  <div className="text-xs text-tertiary font-mono mt-0.5">
                    Ready for VS Code / Neovim (SourceKit-LSP + BSP)
                  </div>
                </div>
                {generatedFiles?.[activeFileTab] && (
                  <button
                    type="button"
                    onClick={() => copyFileContent(generatedFiles[activeFileTab])}
                    className="px-3 py-1.5 rounded-lg border border-border-primary text-xs font-semibold text-secondary hover:text-primary hover:bg-hover-subtle"
                  >
                    Copy File
                  </button>
                )}
              </div>

              {generatedFiles && (
                <>
                  <div className="flex items-center gap-2 border-b border-border-primary pb-2 overflow-x-auto">
                    {Object.keys(generatedFiles).map((fileKey) => (
                      <button
                        key={fileKey}
                        type="button"
                        onClick={() => setActiveFileTab(fileKey)}
                        className={`px-3 py-1.5 rounded-md text-xs font-mono whitespace-nowrap shrink-0 transition-colors ${
                          activeFileTab === fileKey
                            ? 'bg-surface-muted text-primary font-semibold'
                            : 'text-tertiary hover:text-primary'
                        }`}
                      >
                        {fileKey}
                      </button>
                    ))}
                  </div>
                  <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed min-h-[340px]">
                    {generatedFiles[activeFileTab]}
                  </pre>
                </>
              )}
            </section>
          </div>
        )}

        {/* TAB 2: Darwin Swift SDK */}
        {activeTab === 'sdk' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">
                    Host Diagnostics &amp; Darwin Swift SDK Pipeline (`xtool setup` / `xtool sdk`)
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Extracts official Apple iOS SDK sysroots from `.xip` archives into SwiftPM `.artifactbundle` cross-compilation bundles.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={xipSource}
                    onChange={(e) => setXipSource(e.target.value)}
                    aria-label="Xcode Archive Path"
                    className="px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary w-52"
                  />
                </div>
              </div>

              {/* System Prerequisites Table */}
              <div className="overflow-x-auto border-t border-border-primary pt-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-primary text-xs text-tertiary">
                      <th className="py-2.5 pr-4 font-semibold">Component</th>
                      <th className="py-2.5 pr-4 font-semibold">Detected Configuration</th>
                      <th className="py-2.5 font-semibold text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary text-xs">
                    {(statusData?.systemChecks || []).map((chk: any) => (
                      <tr key={chk.id} className="hover:bg-hover-subtle">
                        <td className="py-3 pr-4 font-semibold text-primary">{chk.label}</td>
                        <td className="py-3 pr-4 font-mono text-secondary">{chk.detail}</td>
                        <td className="py-3 text-right font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">
                          {chk.ok ? 'Verified' : 'Action Required'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* SDK Bundles */}
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h3 className="font-heritage text-base font-bold text-primary">Registered Darwin Swift SDK Bundles</h3>
              <div className="divide-y divide-border-primary">
                {(statusData?.sdks || []).map((sdk: XtoolSdk) => (
                  <div key={sdk.id} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-sm font-semibold text-primary">{sdk.name}</div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-tertiary font-mono">
                        <span>{sdk.xcodeVersion}</span>
                        <span aria-hidden="true">·</span>
                        <span>Swift {sdk.swiftVersion}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{sdk.sizeGb} GB</span>
                        <span aria-hidden="true">·</span>
                        <span>{sdk.triples.join(', ')}</span>
                      </div>
                      <div className="text-xs font-mono text-secondary">{sdk.path}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          sdk.installed
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-tertiary'
                        }`}
                      >
                        {sdk.installed ? 'Installed' : 'Not Extracted'}
                      </span>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => handleSdkAction(sdk.id, sdk.installed ? 'remove' : 'install')}
                        className="px-4 py-2 rounded-lg border border-border-primary bg-bg-app hover:bg-hover-subtle text-xs font-semibold text-primary transition-colors"
                      >
                        {sdk.installed ? 'Re-verify / Uninstall' : 'Extract from .xip'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {sdkLogs.length > 0 && (
                <pre className="p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                  {sdkLogs.join('\n')}
                </pre>
              )}
            </section>
          </div>
        )}

        {/* TAB 3: Build, Sign & Deploy */}
        {activeTab === 'build' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h2 className="font-heritage text-lg font-bold text-primary">Build, Code Sign &amp; Deploy Pipeline</h2>
              <p className="text-xs text-secondary">
                Executes `xtool dev`: SwiftPM cross-compile to Mach-O `arm64`, synthesize `Info.plist`, sign via `zsign` CMS SHA-256, and push over `usbmuxd`.
              </p>

              <div className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Host Environment</label>
                  <select
                    value={hostPlatform}
                    onChange={(e) => setHostPlatform(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                  >
                    <option value="Linux x86_64">Linux x86_64 (Docker / Ubuntu / Fedora)</option>
                    <option value="Windows WSL2">Windows 11 WSL2 + usbipd</option>
                    <option value="macOS Apple Silicon">macOS arm64 (Native + Simulator)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Target Device (`usbmuxd`)</label>
                  <select
                    value={targetUdid}
                    onChange={(e) => setTargetUdid(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                  >
                    {(statusData?.devices || []).map((d: XtoolDevice) => (
                      <option key={d.udid} value={d.udid}>
                        {d.name} ({d.model} · iOS {d.iosVersion})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">Configuration</label>
                    <select
                      value={buildConfig}
                      onChange={(e) => setBuildConfig(e.target.value as 'debug' | 'release')}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                    >
                      <option value="debug">Debug (-Onone)</option>
                      <option value="release">Release (-O -whole-module-optimization)</option>
                    </select>
                  </div>
                  <div className="flex items-end">
                    <button
                      type="button"
                      onClick={() => setIncrementalBuild(!incrementalBuild)}
                      className={`w-full px-3 py-2 rounded-lg border text-xs font-semibold transition-colors ${
                        incrementalBuild
                          ? 'border-accent bg-accent/10 text-accent'
                          : 'border-border-primary bg-bg-app text-secondary'
                      }`}
                    >
                      Incremental Cache: {incrementalBuild ? 'ON' : 'OFF'}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleBuildAndRun}
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Execute `xtool dev --configuration {buildConfig}`
                </button>
              </div>
            </section>

            <section className="lg:col-span-7 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-heritage text-base font-bold text-primary">Build Artifact &amp; Execution Log</h3>
                {buildResult && (
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-secondary">
                    <span>{buildResult.ipaSizeMb} MB</span>
                    <span aria-hidden="true">·</span>
                    <span>{buildResult.buildTimeMs} ms</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-700 dark:text-emerald-400 font-semibold">Signed &amp; Launched</span>
                  </div>
                )}
              </div>

              {buildResult && (
                <div className="text-xs font-mono text-secondary space-y-1 border-b border-border-primary pb-3">
                  <div>Artifact: {buildResult.artifact}</div>
                  <div>Binary: {buildResult.binarySlice}</div>
                </div>
              )}

              <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto leading-relaxed min-h-[310px]">
                {buildResult?.logs?.length
                  ? buildResult.logs.join('\n')
                  : 'Click "Execute xtool dev" to compile SwiftPM targets, sign the Mach-O binary, and deploy via usbmuxd.'}
              </pre>
            </section>
          </div>
        )}

        {/* TAB 4: Developer Services */}
        {activeTab === 'devservices' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">
                    Apple Developer Services (`xtool auth` &amp; `xtool ds`)
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Programmatic App Store Connect API &amp; Grandslam SRP session for certificate issuance, App ID registration, and provisioning profiles without Xcode.
                  </p>
                </div>
                {statusData?.authSession && (
                  <div className="text-xs font-mono text-secondary">
                    Team: {statusData.authSession.teamName} ({statusData.authSession.teamId}) · {statusData.authSession.method}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-border-primary pt-4">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Register Bundle ID</label>
                  <input
                    type="text"
                    value={newBundleId}
                    onChange={(e) => setNewBundleId(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Default Capability</label>
                  <select
                    value={newCapability}
                    onChange={(e) => setNewCapability(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                  >
                    <option value="Sign in with Apple">Sign in with Apple</option>
                    <option value="Push Notifications">Push Notifications</option>
                    <option value="App Groups">App Groups</option>
                    <option value="Associated Domains">Associated Domains</option>
                  </select>
                </div>
                <div className="flex items-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleDevServiceAction('register-appid')}
                    disabled={loading}
                    className="flex-1 py-2 px-3 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                  >
                    Register App ID
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDevServiceAction('create-cert')}
                    disabled={loading}
                    className="py-2 px-3 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary hover:bg-hover-subtle"
                  >
                    New Dev Cert
                  </button>
                </div>
              </div>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-3">
                <h3 className="font-heritage text-base font-bold text-primary">Registered App IDs</h3>
                <div className="divide-y divide-border-primary">
                  {(statusData?.appIds || []).map((appId: any) => (
                    <div key={appId.id} className="py-3 space-y-1">
                      <div className="text-xs font-semibold text-primary">{appId.name}</div>
                      <div className="text-xs font-mono text-secondary">{appId.bundleId}</div>
                      <div className="text-xs text-tertiary">
                        Capabilities: {appId.capabilities?.join(' · ')} · Created {appId.created}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heritage text-base font-bold text-primary">Signing Certificates &amp; Profiles</h3>
                  <button
                    type="button"
                    onClick={() => handleDevServiceAction('renew-profiles')}
                    className="text-xs font-semibold text-accent hover:underline"
                  >
                    Sync Provisioning Profiles
                  </button>
                </div>
                <div className="divide-y divide-border-primary">
                  {(statusData?.certificates || []).map((cert: any) => (
                    <div key={cert.id} className="py-3 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-primary">{cert.name}</span>
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">{cert.status}</span>
                      </div>
                      <div className="text-xs font-mono text-tertiary">
                        {cert.type} · Serial {cert.serial} · Expires {cert.expires}
                      </div>
                    </div>
                  ))}
                  {(statusData?.profiles || []).map((prof: any) => (
                    <div key={prof.id} className="py-3 space-y-1">
                      <div className="text-xs font-semibold text-primary">{prof.name}</div>
                      <div className="text-xs font-mono text-tertiary">
                        UUID {prof.uuid} · {prof.devicesCount} Devices · Expires {prof.expires}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          </div>
        )}

        {/* TAB 5: Connected Devices & IPA Manager */}
        {activeTab === 'devices' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">
                    Connected iOS Targets (`xtool devices` / `install` / `launch`)
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Manage paired devices over USB/Wi-Fi `usbmuxd`, install compiled `.ipa` artifacts, trigger remote execution, or remove binaries.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={installBundleId}
                    onChange={(e) => setInstallBundleId(e.target.value)}
                    placeholder="Bundle ID to install"
                    className="px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary w-56"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      statusData?.devices?.[0]?.udid &&
                      handleDeviceAction('install', statusData.devices[0].udid, installBundleId)
                    }
                    className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                  >
                    Install .ipa
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
                {(statusData?.devices || []).map((device: XtoolDevice) => (
                  <div key={device.udid} className="p-5 rounded-xl border border-border-primary bg-bg-app space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm font-bold text-primary">{device.name}</div>
                        <div className="text-xs font-mono text-tertiary mt-0.5">
                          {device.model} · iOS {device.iosVersion} · {device.transport}
                        </div>
                        <div className="text-xs font-mono text-secondary mt-0.5">UDID: {device.udid}</div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        Developer Mode: {device.developerMode}
                      </span>
                    </div>

                    <div className="border-t border-border-primary pt-3 space-y-2">
                      <div className="text-xs font-semibold text-secondary">Installed Applications</div>
                      {device.installedApps.length === 0 ? (
                        <div className="text-xs text-tertiary py-2">No xtool-managed applications installed.</div>
                      ) : (
                        <div className="divide-y divide-border-primary">
                          {device.installedApps.map((app) => (
                            <div key={app.bundleId} className="py-2.5 flex items-center justify-between gap-3">
                              <div className="min-w-0">
                                <div className="text-xs font-semibold text-primary truncate">{app.name}</div>
                                <div className="text-[11px] font-mono text-tertiary truncate">
                                  {app.bundleId} · v{app.version}
                                  {app.lastLaunched ? ` · Launched ${app.lastLaunched}` : ''}
                                </div>
                              </div>
                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleDeviceAction('launch', device.udid, app.bundleId)}
                                  className="px-2.5 py-1 rounded border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-primary"
                                >
                                  Launch
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeviceAction('uninstall', device.udid, app.bundleId)}
                                  className="p-1.5 rounded border border-border-primary bg-surface hover:bg-hover-subtle text-rose-600 dark:text-rose-400"
                                  title={`Uninstall ${app.bundleId}`}
                                >
                                  <Trash2Icon className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {deviceOutput.length > 0 && (
                <pre className="p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed">
                  {deviceOutput.join('\n')}
                </pre>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
};
