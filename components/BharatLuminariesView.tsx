import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeftIcon,
  PlayIcon,
  SquareIcon,
  MicIcon,
  Volume2Icon,
  RefreshCwIcon,
  DownloadIcon,
  SparklesIcon,
  ActivityIcon,
  CpuIcon,
  FlameIcon,
  LayersIcon,
  CheckCircleIcon,
  CompassIcon,
  GlobeIcon,
  ServerIcon
} from 'lucide-react';

interface BharatLuminariesViewProps {
  onBack: () => void;
}

export const BharatLuminariesView: React.FC<BharatLuminariesViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'kalam' | 'ramanujan' | 'jcbose' | 'raman' | 'snbose' | 'bhabha'>('kalam');

  // =========================================================================
  // 1. Dr. APJ Abdul Kalam State
  // =========================================================================
  const [kalamMission, setKalamMission] = useState('slv3');
  const [kalamPayload, setKalamPayload] = useState(35);
  const [kalamOrbit, setKalamOrbit] = useState(400);
  const [kalamData, setKalamData] = useState<any>(null);
  const [kalamLoading, setKalamLoading] = useState(false);

  const fetchKalamTrajectory = async () => {
    try {
      setKalamLoading(true);
      const res = await fetch('/api/luminaries/kalam/trajectory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mission: kalamMission, payloadMassKg: kalamPayload, targetOrbitKm: kalamOrbit })
      });
      const data = await res.json();
      setKalamData(data);
    } catch (e) {
      console.error('Kalam trajectory error:', e);
    } finally {
      setKalamLoading(false);
    }
  };

  useEffect(() => {
    fetchKalamTrajectory();
  }, [kalamMission, kalamOrbit]);

  // =========================================================================
  // 2. Srinivasa Ramanujan State
  // =========================================================================
  const [ramanujanMode, setRamanujanMode] = useState<'pi' | 'partitions' | 'taxicab'>('pi');
  const [piTerms, setPiTerms] = useState(3);
  const [partitionN, setPartitionN] = useState(25);
  const [ramanujanData, setRamanujanData] = useState<any>(null);
  const [ramanujanLoading, setRamanujanLoading] = useState(false);

  const fetchRamanujanMath = async () => {
    try {
      setRamanujanLoading(true);
      const res = await fetch('/api/luminaries/ramanujan/compute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: ramanujanMode, terms: piTerms, partitionN, taxicabTarget: 1729 })
      });
      const data = await res.json();
      setRamanujanData(data);
    } catch (e) {
      console.error('Ramanujan compute error:', e);
    } finally {
      setRamanujanLoading(false);
    }
  };

  useEffect(() => {
    fetchRamanujanMath();
  }, [ramanujanMode, piTerms, partitionN]);

  // =========================================================================
  // 3. Sir J.C. Bose State & Real Audio Recorder
  // =========================================================================
  const [crescographStimulus, setCrescographStimulus] = useState('electrical');
  const [crescographIntensity, setCrescographIntensity] = useState(3.0);
  const [crescographData, setCrescographData] = useState<any>(null);

  // Live Sound Recorder state
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [audioDuration, setAudioDuration] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<any>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const animFrameRef = useRef<number | null>(null);

  const fetchCrescographData = async () => {
    try {
      const res = await fetch('/api/luminaries/jcbose/crescograph', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stimulusType: crescographStimulus, intensity: crescographIntensity, sample: 'Mimosa pudica' })
      });
      const data = await res.json();
      setCrescographData(data);
    } catch (e) {
      console.error('Crescograph error:', e);
    }
  };

  useEffect(() => {
    fetchCrescographData();
  }, [crescographStimulus, crescographIntensity]);

  // Start real microphone audio recording & frequency visualizer
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setRecordedAudioUrl(url);
        stream.getTracks().forEach((track) => track.stop());
      };

      // Set up Web Audio API analyser for live waveform
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyserRef.current = analyser;

      mediaRecorder.start(100);
      setIsRecording(true);
      setAudioDuration(0);
      setRecordedAudioUrl(null);

      timerRef.current = setInterval(() => {
        setAudioDuration((d) => d + 1);
      }, 1000);

      drawLiveVisualizer();
    } catch (err) {
      console.error('Microphone access failed:', err);
      alert('Microphone access was denied or is not available. Please allow audio access in your browser to record sound.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      clearInterval(timerRef.current);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (audioContextRef.current) audioContextRef.current.close();
    }
  };

  const drawLiveVisualizer = () => {
    if (!analyserRef.current || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const render = () => {
      animFrameRef.current = requestAnimationFrame(render);
      analyserRef.current!.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 2.2;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        ctx.fillStyle = `rgb(${Math.min(255, 40 + barHeight * 1.5)}, 160, 240)`;
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth + 1;
      }
    };
    render();
  };

  // =========================================================================
  // 4. Sir C.V. Raman Spectroscopy State
  // =========================================================================
  const [ramanLaser, setRamanLaser] = useState(532);
  const [ramanSample, setRamanSample] = useState('graphene');
  const [ramanData, setRamanData] = useState<any>(null);

  const fetchRamanSpectrum = async () => {
    try {
      const res = await fetch('/api/luminaries/raman/spectroscopy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ laserNm: ramanLaser, sample: ramanSample })
      });
      const data = await res.json();
      setRamanData(data);
    } catch (e) {
      console.error('Raman spectroscopy error:', e);
    }
  };

  useEffect(() => {
    fetchRamanSpectrum();
  }, [ramanLaser, ramanSample]);

  // =========================================================================
  // 5. Satyendra Nath Bose State
  // =========================================================================
  const [becTemp, setBecTemp] = useState(140);
  const [becAtom, setBecAtom] = useState('Rb-87');
  const [becData, setBecData] = useState<any>(null);

  const fetchBecData = async () => {
    try {
      const res = await fetch('/api/luminaries/snbose/bec', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ temperatureNanoKelvin: becTemp, atom: becAtom })
      });
      const data = await res.json();
      setBecData(data);
    } catch (e) {
      console.error('BEC error:', e);
    }
  };

  useEffect(() => {
    fetchBecData();
  }, [becTemp, becAtom]);

  // =========================================================================
  // 6. Dr. Homi J. Bhabha State
  // =========================================================================
  const [bhabhaStage, setBhabhaStage] = useState('stage3');
  const [thoriumInput, setThoriumInput] = useState(100);
  const [bhabhaData, setBhabhaData] = useState<any>(null);

  const fetchBhabhaData = async () => {
    try {
      const res = await fetch('/api/luminaries/bhabha/nuclear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ stage: bhabhaStage, thoriumInputTons: thoriumInput })
      });
      const data = await res.json();
      setBhabhaData(data);
    } catch (e) {
      console.error('Bhabha error:', e);
    }
  };

  useEffect(() => {
    fetchBhabhaData();
  }, [bhabhaStage, thoriumInput]);

  return (
    <div className="min-h-screen bg-bg-app text-primary flex flex-col">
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
                BHARAT VIGNYAN MANDIR
              </span>
              <h1 className="text-xl font-bold tracking-tight text-primary">Sovereign Scientific Pioneers & Innovations</h1>
            </div>
            <p className="text-xs text-secondary mt-0.5">
              Interactive Laboratories celebrating Bharat's legendary thinkers: Kalam, Ramanujan, JC Bose, CV Raman, SN Bose, & Bhabha
            </p>
          </div>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-border-primary gap-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('kalam')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'kalam'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <CompassIcon className="w-4 h-4 text-blue-500" />
            Dr. APJ Abdul Kalam: Aerospace Explorer
          </button>
          <button
            onClick={() => setActiveTab('ramanujan')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'ramanujan'
                ? 'border-amber-600 text-amber-600 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <CpuIcon className="w-4 h-4 text-amber-500" />
            Srinivasa Ramanujan: Mathematical Engine
          </button>
          <button
            onClick={() => setActiveTab('jcbose')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'jcbose'
                ? 'border-emerald-600 text-emerald-600 dark:text-emerald-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <MicIcon className="w-4 h-4 text-emerald-500" />
            Sir J.C. Bose: Sound & Crescograph Lab
          </button>
          <button
            onClick={() => setActiveTab('raman')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'raman'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <SparklesIcon className="w-4 h-4 text-purple-500" />
            Sir C.V. Raman: Spectroscopy Studio
          </button>
          <button
            onClick={() => setActiveTab('snbose')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'snbose'
                ? 'border-cyan-600 text-cyan-600 dark:text-cyan-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ActivityIcon className="w-4 h-4 text-cyan-500" />
            S.N. Bose: Quantum BEC Chamber
          </button>
          <button
            onClick={() => setActiveTab('bhabha')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'bhabha'
                ? 'border-rose-600 text-rose-600 dark:text-rose-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <FlameIcon className="w-4 h-4 text-rose-500" />
            Dr. Homi Bhabha: Nuclear & Cosmic Forge
          </button>
        </div>

        {/* =========================================================================
            TAB 1: DR. APJ ABDUL KALAM AEROSPACE EXPLORER
        ========================================================================= */}
        {activeTab === 'kalam' && (
          <div className="space-y-6">
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <span>Dr. A.P.J. Abdul Kalam Aerospace Flight Telemetry</span>
                  </h3>
                  <p className="text-xs text-secondary mt-1">
                    Simulate orbital launch dynamics, aerodynamic drag, multi-stage solid/liquid separation, and orbital insertion parameters.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={kalamMission}
                    onChange={(e) => setKalamMission(e.target.value)}
                    className="bg-bg-app border border-border-primary rounded-xl px-3.5 py-2 text-sm text-primary font-medium focus:outline-none focus:border-blue-500"
                  >
                    <option value="slv3">SLV-3 (Maiden 1980 Satellite Launch)</option>
                    <option value="pslv">PSLV (ISRO Workhorse)</option>
                    <option value="gslvmk3">LVM3 / GSLV Mk III (Heavy Cryogenic)</option>
                    <option value="agniv">Agni-V (Carbon-Carbon Re-entry Carrier)</option>
                  </select>
                  <button
                    onClick={fetchKalamTrajectory}
                    disabled={kalamLoading}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
                  >
                    <RefreshCwIcon className={`w-3.5 h-3.5 ${kalamLoading ? 'animate-spin' : ''}`} />
                    Run Simulation
                  </button>
                </div>
              </div>

              {kalamData && (
                <div className="space-y-6">
                  {/* Flight Parameters Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Initial Mass</div>
                      <div className="text-xl font-bold text-primary font-mono mt-1">
                        {kalamData.mission.initialMassTons} Tons
                      </div>
                      <div className="text-xs text-secondary mt-0.5">{kalamData.mission.totalStages} Propulsion Stages</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Liftoff Thrust</div>
                      <div className="text-xl font-bold text-blue-600 dark:text-blue-400 font-mono mt-1">
                        {kalamData.mission.thrustKn} kN
                      </div>
                      <div className="text-xs text-secondary mt-0.5">ISP: {kalamData.mission.ispSec}s</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Target Apogee</div>
                      <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                        {kalamData.orbitalParameters.apogeeKm} km
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Inclination: {kalamData.orbitalParameters.inclinationDeg}°</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Status</div>
                      <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                        CONFIRMED ORBIT
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Period: {kalamData.orbitalParameters.orbitalPeriodMin} min</div>
                    </div>
                  </div>

                  {/* Propulsion Specification Banner */}
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-semibold text-primary">Propulsion Architecture: </span>
                      <span className="text-secondary">{kalamData.mission.propellant}</span>
                    </div>
                    <div className="text-secondary italic">
                      Historical Role: {kalamData.mission.historicalRole}
                    </div>
                  </div>

                  {/* Flight Telemetry Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                          <th className="py-2.5 px-3">Time (s)</th>
                          <th className="py-2.5 px-3">Altitude (km)</th>
                          <th className="py-2.5 px-3">Velocity (km/s)</th>
                          <th className="py-2.5 px-3">Mach</th>
                          <th className="py-2.5 px-3">Dynamic Pressure (kPa)</th>
                          <th className="py-2.5 px-3">Downrange (km)</th>
                          <th className="py-2.5 px-3">Mission Event</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary font-mono">
                        {kalamData.telemetry.map((t: any, i: number) => (
                          <tr key={i} className="hover:bg-bg-app/50 transition-colors">
                            <td className="py-2 px-3 font-bold text-primary">T+{t.timeSec}s</td>
                            <td className="py-2 px-3 text-blue-600 dark:text-blue-400">{t.altitudeKm}</td>
                            <td className="py-2 px-3">{t.velocityKmS}</td>
                            <td className="py-2 px-3">M {t.mach}</td>
                            <td className="py-2 px-3">{t.dynamicPressureKpa}</td>
                            <td className="py-2 px-3">{t.downrangeKm}</td>
                            <td className="py-2 px-3 font-sans">
                              {t.eventNote ? (
                                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                  {t.eventNote}
                                </span>
                              ) : (
                                <span className="text-secondary">—</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Kalam Quote */}
                  <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-primary italic flex items-center gap-3">
                    <SparklesIcon className="w-5 h-5 text-amber-500 shrink-0" />
                    <div>
                      <span className="font-bold not-italic">Dr. A.P.J. Abdul Kalam: </span>
                      "{kalamData.drKalamWisdom}"
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: SRINIVASA RAMANUJAN MATHEMATICAL ENGINE
        ========================================================================= */}
        {activeTab === 'ramanujan' && (
          <div className="space-y-6">
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-primary">Srinivasa Ramanujan Mathematical Calculator</h3>
                  <p className="text-xs text-secondary mt-1">
                    Calculate Ramanujan's 1914 infinite series for 1/π, integer partition numbers p(n) with Hardy-Ramanujan asymptotics, and Taxicab cubic numbers.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex bg-bg-app border border-border-primary rounded-xl p-1 text-xs font-semibold">
                    <button
                      onClick={() => setRamanujanMode('pi')}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${
                        ramanujanMode === 'pi' ? 'bg-amber-600 text-white' : 'text-secondary hover:text-primary'
                      }`}
                    >
                      1/π Series
                    </button>
                    <button
                      onClick={() => setRamanujanMode('partitions')}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${
                        ramanujanMode === 'partitions' ? 'bg-amber-600 text-white' : 'text-secondary hover:text-primary'
                      }`}
                    >
                      Partitions p(n)
                    </button>
                    <button
                      onClick={() => setRamanujanMode('taxicab')}
                      className={`px-3 py-1.5 rounded-lg transition-colors ${
                        ramanujanMode === 'taxicab' ? 'bg-amber-600 text-white' : 'text-secondary hover:text-primary'
                      }`}
                    >
                      1729 Taxicab
                    </button>
                  </div>
                </div>
              </div>

              {ramanujanData && (
                <div className="space-y-6">
                  {/* Mode 1: 1/pi series */}
                  {ramanujanMode === 'pi' && (
                    <div className="space-y-4">
                      <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                        <div className="text-xs font-semibold text-secondary uppercase mb-1">Ramanujan's Formula (1914)</div>
                        <div className="text-sm font-mono text-primary font-bold">{ramanujanData.formula}</div>
                        <div className="text-xs text-secondary mt-2">{ramanujanData.accuracyNote}</div>
                      </div>

                      <div className="flex items-center gap-4">
                        <label className="text-xs font-semibold text-secondary uppercase">Terms to Evaluate (1–5):</label>
                        <input
                          type="range"
                          min={1}
                          max={5}
                          value={piTerms}
                          onChange={(e) => setPiTerms(Number(e.target.value))}
                          className="w-48 accent-amber-600"
                        />
                        <span className="font-mono text-sm font-bold text-primary">{piTerms} Terms</span>
                      </div>

                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-xs">
                          <thead>
                            <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                              <th className="py-2 px-3">Term k</th>
                              <th className="py-2 px-3">Numerator</th>
                              <th className="py-2 px-3">Denominator</th>
                              <th className="py-2 px-3">π Approximation</th>
                              <th className="py-2 px-3">Exact Decimal Digits</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border-primary font-mono">
                            {ramanujanData.steps.map((s: any, idx: number) => (
                              <tr key={idx} className="hover:bg-bg-app/50 transition-colors">
                                <td className="py-2.5 px-3 font-bold text-amber-600 dark:text-amber-400">k = {s.termIndex}</td>
                                <td className="py-2.5 px-3 truncate max-w-xs">{s.numerator}</td>
                                <td className="py-2.5 px-3 truncate max-w-xs">{s.denominator}</td>
                                <td className="py-2.5 px-3 font-bold text-primary">{s.piEstimate}</td>
                                <td className="py-2.5 px-3">
                                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                    {s.decimalAccuracyDigits} Digits Correct
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <div className="bg-bg-app p-4 rounded-xl border border-border-primary flex items-center justify-between text-xs font-mono">
                        <div>
                          <span className="text-secondary">True π (IEEE 754): </span>
                          <span className="font-bold text-primary">{ramanujanData.trueMathPi}</span>
                        </div>
                        <div>
                          <span className="text-secondary">Ramanujan Calculated: </span>
                          <span className="font-bold text-amber-600 dark:text-amber-400">{ramanujanData.finalPi}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mode 2: Partitions p(n) */}
                  {ramanujanMode === 'partitions' && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-4">
                        <label className="text-xs font-semibold text-secondary uppercase">Select Integer n (1–80):</label>
                        <input
                          type="range"
                          min={1}
                          max={80}
                          value={partitionN}
                          onChange={(e) => setPartitionN(Number(e.target.value))}
                          className="w-64 accent-amber-600"
                        />
                        <span className="font-mono text-base font-bold text-primary">n = {partitionN}</span>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                          <div className="text-xs text-secondary font-semibold uppercase">Exact Partitions p({partitionN})</div>
                          <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 font-mono mt-1">
                            {ramanujanData.exactPartitionCount.toLocaleString()}
                          </div>
                          <div className="text-xs text-secondary mt-1">Via Euler recurrence</div>
                        </div>
                        <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                          <div className="text-xs text-secondary font-semibold uppercase">Hardy-Ramanujan Asymptotic</div>
                          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400 font-mono mt-1">
                            {ramanujanData.hardyRamanujanApproximation.toLocaleString()}
                          </div>
                          <div className="text-xs text-secondary mt-1">Relative Error: {ramanujanData.relativeErrorPct}</div>
                        </div>
                        <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                          <div className="text-xs text-secondary font-semibold uppercase">Ramanujan Congruences</div>
                          <div className="text-xs font-mono text-primary space-y-1 mt-1">
                            {ramanujanData.ramanujanCongruences.map((c: string, i: number) => (
                              <div key={i}>{c}</div>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                        <div className="text-xs font-semibold text-secondary uppercase mb-3">Partition Scale Table</div>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
                          {ramanujanData.sampleTable.map((item: any, idx: number) => (
                            <div key={idx} className="bg-surface p-2.5 rounded-lg border border-border-primary">
                              <div className="text-secondary">p({item.n})</div>
                              <div className="font-bold text-primary">{item.exactP.toLocaleString()}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Mode 3: Taxicab Numbers */}
                  {ramanujanMode === 'taxicab' && (
                    <div className="space-y-4">
                      <div className="bg-bg-app p-4 rounded-xl border border-border-primary text-xs">
                        <div className="font-bold text-primary text-sm mb-1">Hardy-Ramanujan Incident (1918)</div>
                        <p className="text-secondary">{ramanujanData.history}</p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {ramanujanData.knownTaxicabs.map((item: any, idx: number) => (
                          <div key={idx} className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-lg font-bold font-mono text-amber-600 dark:text-amber-400">{item.num}</span>
                              <span className="text-xs text-secondary">{item.note}</span>
                            </div>
                            <div className="space-y-1 font-mono text-xs text-primary bg-surface p-3 rounded-lg border border-border-primary">
                              {item.ways.map((w: string, widx: number) => (
                                <div key={widx}>✓ {w}</div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 3: SIR J.C. BOSE BIOPHYSICS & SOUND RECORDER
        ========================================================================= */}
        {activeTab === 'jcbose' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left Panel: Real Audio Recorder & Waveform Visualizer */}
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <Volume2Icon className="w-5 h-5 text-emerald-500" />
                    Sir J.C. Bose Sound & Acoustic Recorder
                  </h3>
                  <p className="text-xs text-secondary mt-1">
                    Record live acoustic signals via microphone with real-time frequency spectrum analysis, inspired by J.C. Bose's pioneering acoustic research.
                  </p>
                </div>

                {/* Live Canvas Visualizer */}
                <div className="bg-bg-app rounded-xl border border-border-primary p-3 flex flex-col items-center">
                  <canvas
                    ref={canvasRef}
                    width={480}
                    height={140}
                    className="w-full h-36 rounded bg-neutral-900 border border-border-primary"
                  />
                  <div className="w-full flex items-center justify-between text-xs text-secondary font-mono mt-2">
                    <span>20 Hz (Infrasound)</span>
                    <span>1 kHz (Voice Band)</span>
                    <span>20 kHz (Ultrasound)</span>
                  </div>
                </div>

                {/* Recorder Controls */}
                <div className="flex items-center gap-3">
                  {!isRecording ? (
                    <button
                      onClick={startRecording}
                      className="flex-1 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm shadow-sm"
                    >
                      <MicIcon className="w-4 h-4" />
                      Start Sound Recording
                    </button>
                  ) : (
                    <button
                      onClick={stopRecording}
                      className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-900 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-sm shadow-sm animate-pulse"
                    >
                      <SquareIcon className="w-4 h-4 text-red-400" />
                      Stop Recording ({audioDuration}s)
                    </button>
                  )}
                </div>

                {/* Playback & Export */}
                {recordedAudioUrl && (
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-3">
                    <div className="text-xs font-semibold text-secondary uppercase flex items-center justify-between">
                      <span>Recorded Acoustic Capture</span>
                      <span className="text-emerald-600 dark:text-emerald-400">READY</span>
                    </div>
                    <audio src={recordedAudioUrl} controls className="w-full" />
                    <a
                      href={recordedAudioUrl}
                      download={`jcbose-acoustic-capture-${Date.now()}.webm`}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle transition-colors"
                    >
                      <DownloadIcon className="w-3.5 h-3.5" />
                      Download Audio Capture
                    </a>
                  </div>
                )}

                <div className="bg-bg-app p-4 rounded-xl border border-border-primary text-xs space-y-2">
                  <div className="font-bold text-primary">Millimeter-Wave (60 GHz) Pioneer (1895)</div>
                  <p className="text-secondary">
                    Before Marconi, Sir J.C. Bose generated 60 GHz millimeter waves (5 mm wavelength) at Presidency College Calcutta, inventing the waveguide horn antenna and galena semiconductor crystal detector.
                  </p>
                </div>
              </div>

              {/* Right Panel: Bose Crescograph & Plant Action Potential Simulator */}
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-5">
                <div>
                  <h3 className="text-lg font-bold text-primary">Bose Crescograph Simulator (10,000,000x)</h3>
                  <p className="text-xs text-secondary mt-1">
                    Simulate plant electrophysiology, cellular action potentials, and fatigue recovery under stimuli.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-secondary uppercase mb-1">Stimulus Type</label>
                    <select
                      value={crescographStimulus}
                      onChange={(e) => setCrescographStimulus(e.target.value)}
                      className="w-full bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary focus:outline-none focus:border-emerald-500"
                    >
                      <option value="electrical">Electrical Shock (Action Potential)</option>
                      <option value="chloroform">Chloroform (Anesthetic Narcosis)</option>
                      <option value="mechanical">Mechanical Pinch (Turgor Shock)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary uppercase mb-1">Stimulus Intensity</label>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={0.5}
                      value={crescographIntensity}
                      onChange={(e) => setCrescographIntensity(Number(e.target.value))}
                      className="w-full accent-emerald-600 mt-2"
                    />
                  </div>
                </div>

                {crescographData && (
                  <div className="space-y-4">
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-1">
                      <div className="text-xs text-secondary font-semibold uppercase">Specimen: {crescographData.sample}</div>
                      <div className="text-sm font-medium text-primary">{crescographData.findings}</div>
                    </div>

                    <div className="overflow-x-auto max-h-56 overflow-y-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                            <th className="py-2 px-3">Time</th>
                            <th className="py-2 px-3">Potential (μV)</th>
                            <th className="py-2 px-3">Growth Deflection</th>
                            <th className="py-2 px-3">Physiological State</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-primary font-mono">
                          {crescographData.waveform.slice(0, 15).map((w: any, idx: number) => (
                            <tr key={idx} className="hover:bg-bg-app/50 transition-colors">
                              <td className="py-2 px-3">{w.timeSec}s</td>
                              <td className="py-2 px-3 text-emerald-600 dark:text-emerald-400 font-bold">{w.potentialMicroVolts} μV</td>
                              <td className="py-2 px-3">{w.growthDeflectionNm} nm</td>
                              <td className="py-2 px-3 font-sans text-secondary">{w.plantState}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 4: SIR C.V. RAMAN SPECTROSCOPY STUDIO
        ========================================================================= */}
        {activeTab === 'raman' && (
          <div className="space-y-6">
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <SparklesIcon className="w-5 h-5 text-purple-500" />
                    Sir C.V. Raman Spectroscopy Studio (Nobel Prize 1930)
                  </h3>
                  <p className="text-xs text-secondary mt-1">
                    Discover inelastic Raman scattering, molecular vibrational fingerprinting, and Stokes/Anti-Stokes frequency shifts.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={ramanLaser}
                    onChange={(e) => setRamanLaser(Number(e.target.value))}
                    className="bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary font-medium"
                  >
                    <option value={532}>532 nm (Green Nd:YAG Laser)</option>
                    <option value={785}>785 nm (NIR Diode Laser)</option>
                    <option value={1064}>1064 nm (IR Fiber Laser)</option>
                  </select>
                  <select
                    value={ramanSample}
                    onChange={(e) => setRamanSample(e.target.value)}
                    className="bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary font-medium"
                  >
                    <option value="graphene">Graphene (D, G, 2D Phonons)</option>
                    <option value="diamond">Diamond (Cubic F2g Phonon)</option>
                    <option value="silicon">Silicon (100 Optical Mode)</option>
                    <option value="benzene">Benzene (Historic 1928 Discovery)</option>
                    <option value="water">Water (Hydrogen Bond Envelope)</option>
                  </select>
                </div>
              </div>

              {ramanData && (
                <div className="space-y-6">
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
                    <div>
                      <span className="font-bold text-primary">{ramanData.sample.name}: </span>
                      <span className="text-secondary">{ramanData.sample.description}</span>
                    </div>
                    <div className="text-purple-600 dark:text-purple-400 font-mono font-bold">
                      Laser Wavenumber: {ramanData.laserWavenumberCm1} cm⁻¹
                    </div>
                  </div>

                  {/* Spectral Peaks Display */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {ramanData.sample.peaks.map((p: any, idx: number) => (
                      <div key={idx} className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-semibold uppercase text-secondary">{p.type} Emission</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            p.type === 'Stokes' ? 'bg-purple-500/10 text-purple-600' : 'bg-blue-500/10 text-blue-600'
                          }`}>
                            {p.intensityPct}% Intensity
                          </span>
                        </div>
                        <div className="text-xl font-bold font-mono text-primary">
                          {p.shiftCm1 > 0 ? `+${p.shiftCm1}` : p.shiftCm1} cm⁻¹
                        </div>
                        <div className="text-xs text-secondary leading-tight">{p.assignment}</div>
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs text-primary space-y-1">
                    <div className="font-bold">National Science Day Tribute (28th February):</div>
                    <p className="text-secondary leading-relaxed">
                      Sir C.V. Raman and K.S. Krishnan announced the discovery of the Raman Effect on February 28, 1928 at the Indian Association for the Cultivation of Science (IACS), Kolkata, demonstrating that scattered light carries a unique molecular fingerprint of the medium.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 5: S.N. BOSE QUANTUM BEC CHAMBER
        ========================================================================= */}
        {activeTab === 'snbose' && (
          <div className="space-y-6">
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <ActivityIcon className="w-5 h-5 text-cyan-500" />
                    Satyendra Nath Bose: Quantum BEC & Boson Statistics
                  </h3>
                  <p className="text-xs text-secondary mt-1">
                    Explore Bose-Einstein Condensation (the 5th state of matter), laser cooling to nanoKelvins, and macroscopic quantum coherence.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={becAtom}
                    onChange={(e) => setBecAtom(e.target.value)}
                    className="bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary font-medium"
                  >
                    <option value="Rb-87">Rubidium-87 (Tc ≈ 210 nK)</option>
                    <option value="Na-23">Sodium-23 (Tc ≈ 450 nK)</option>
                  </select>
                </div>
              </div>

              {becData && (
                <div className="space-y-6">
                  {/* Temperature slider */}
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-secondary">
                      <span>Cryogenic Temperature: {becTemp} nK</span>
                      <span>Critical Transition Tc: {becData.criticalTemperatureTc_nK} nK</span>
                    </div>
                    <input
                      type="range"
                      min={50}
                      max={400}
                      value={becTemp}
                      onChange={(e) => setBecTemp(Number(e.target.value))}
                      className="w-full accent-cyan-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Matter State</div>
                      <div className="text-lg font-bold text-cyan-600 dark:text-cyan-400 mt-1">
                        {becData.stateOfMatter}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Phase Space: {becData.phaseSpaceDensity}</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Condensation Fraction N₀/N</div>
                      <div className="text-2xl font-bold text-primary font-mono mt-1">
                        {becData.condensationFractionPct}%
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Macroscopic ground state</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Coherence Length</div>
                      <div className="text-2xl font-bold text-primary font-mono mt-1">
                        {becData.quantumWaveform.coherenceLengthMicrons} μm
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Overlap of de Broglie waves</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-primary space-y-1">
                    <div className="font-bold">Bose-Einstein Distribution (1924):</div>
                    <div className="font-mono text-sm">{becData.boseDistributionFormula}</div>
                    <p className="text-secondary mt-1">{becData.legacy}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 6: DR. HOMI J. BHABHA NUCLEAR & THORIUM FORGE
        ========================================================================= */}
        {activeTab === 'bhabha' && (
          <div className="space-y-6">
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                    <FlameIcon className="w-5 h-5 text-rose-500" />
                    Dr. Homi J. Bhabha: Three-Stage Nuclear & Thorium Forge
                  </h3>
                  <p className="text-xs text-secondary mt-1">
                    Simulate India's sovereign closed fuel cycle, fast breeder reactors, and long-term Thorium-232 energy independence.
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <select
                    value={bhabhaStage}
                    onChange={(e) => setBhabhaStage(e.target.value)}
                    className="bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary font-medium"
                  >
                    <option value="stage1">Stage 1: PHWR (Natural Uranium)</option>
                    <option value="stage2">Stage 2: FBR (Fast Breeder Plutonium)</option>
                    <option value="stage3">Stage 3: AHWR (Thorium-232 Breeding U-233)</option>
                  </select>
                </div>
              </div>

              {bhabhaData && (
                <div className="space-y-6">
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                    <div className="text-xs font-semibold text-rose-600 dark:text-rose-400 uppercase">
                      {bhabhaData.threeStageProgram.name}
                    </div>
                    <div className="text-sm font-bold text-primary mt-1">{bhabhaData.threeStageProgram.reactorType}</div>
                    <p className="text-xs text-secondary mt-2">{bhabhaData.threeStageProgram.description}</p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Fuel & Blanket</div>
                      <div className="text-sm font-bold text-primary mt-1 font-mono">
                        {bhabhaData.threeStageProgram.fuel}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Fertile: {bhabhaData.threeStageProgram.fertileMaterial}</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Fissile Product</div>
                      <div className="text-sm font-bold text-rose-600 dark:text-rose-400 mt-1 font-mono">
                        {bhabhaData.threeStageProgram.fissileProduct}
                      </div>
                      <div className="text-xs text-secondary mt-0.5">U-233 Yield: {bhabhaData.thoriumCycleOutput.uranium233YieldTons} Tons</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">Clean Energy Yield</div>
                      <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1 font-mono">
                        {bhabhaData.thoriumCycleOutput.energyGeneratedTwh} TWh
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Equiv. Coal: {bhabhaData.thoriumCycleOutput.equivalentCoalTonsMillions}M Tons</div>
                    </div>
                    <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                      <div className="text-xs text-secondary font-semibold uppercase">CO₂ Avoided</div>
                      <div className="text-xl font-bold text-blue-600 dark:text-blue-400 mt-1 font-mono">
                        {bhabhaData.thoriumCycleOutput.carbonAvoidedMillionTons} MT
                      </div>
                      <div className="text-xs text-secondary mt-0.5">Zero carbon baseload</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-primary space-y-1">
                    <div className="font-bold">Bhabha Scattering (e⁻ + e⁺ → e⁻ + e⁺):</div>
                    <p className="text-secondary leading-relaxed">
                      In 1935, Dr. Homi Bhabha published the first quantum electrodynamics derivation of electron-positron scattering, establishing India's pioneering presence in global high-energy theoretical physics and cosmic ray research.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
