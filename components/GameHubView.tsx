import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SearchIcon, DownloadIcon, ShieldIcon,
  CpuIcon, StarIcon, ArrowLeftIcon,
  CheckCircleIcon, MonitorIcon, LayersIcon, GamepadIcon, PlayIcon, XIcon
} from './icons';

interface Game {
  id: string;
  name: string;
  version: string;
  size: string;
  category: string;
  rating: number;
  downloads: string;
  description: string;
  requirements: { os: string; cpu: string; ram: string; gpu: string };
  features: string[];
}

const gameCategories = ['All', 'Action', 'RPG', 'Simulation', 'Arcade'];

const gameLibrary: Game[] = [
  {
    id: 'g1',
    name: 'Cyberpunk 2077',
    version: '2.1 Ultimate Edition',
    size: '70 GB',
    category: 'RPG',
    rating: 4.8,
    downloads: '2.5M',
    description: 'An open-world, action-adventure story set in Night City.',
    requirements: { os: 'Windows 10/11 64-bit', cpu: 'Core i7-12700 / Ryzen 7 7800X', ram: '16GB RAM', gpu: 'RTX 3080 / RX 6800 XT' },
    features: ['Controller Ready', 'Ray Tracing', 'High-Res Textures', 'Cloud Saves']
  },
  {
    id: 'g2',
    name: 'Elden Ring',
    version: '1.10 Shadow of Erdtree',
    size: '60 GB',
    category: 'Action',
    rating: 4.9,
    downloads: '4.2M',
    description: 'Rise, Tarnished, and become an Elden Lord in the Lands Between.',
    requirements: { os: 'Windows 10', cpu: 'Core i5-8400 / Ryzen 3 3300X', ram: '12GB RAM', gpu: 'GTX 1060 / RX 580' },
    features: ['Full Expansion', 'Offline Mode', 'Controller Support', '60 FPS Lock']
  },
  {
    id: 'g3',
    name: 'Cities: Skylines II',
    version: '1.0.19',
    size: '50 GB',
    category: 'Simulation',
    rating: 4.2,
    downloads: '950K',
    description: 'Build and manage a living modern metropolis with deep transit simulation.',
    requirements: { os: 'Windows 10', cpu: 'Core i5-12600K / Ryzen 5 5800X', ram: '16GB RAM', gpu: 'RTX 3070 / RX 6800' },
    features: ['Modding Toolkit', 'Regional Economy', 'Day/Night Cycle', 'Asset Editor']
  },
  {
    id: 'g4',
    name: 'Neon Dodger (Playable)',
    version: 'HTML5 Canvas v1.0',
    size: 'In-Browser',
    category: 'Arcade',
    rating: 4.9,
    downloads: 'Built-In',
    description: 'Fast-paced playable arcade dodger right inside your browser with live high-score persistence.',
    requirements: { os: 'Any Modern Browser', cpu: 'Any Dual-Core', ram: '512MB RAM', gpu: 'Canvas 2D' },
    features: ['Zero Install', '60 FPS Canvas', 'Keyboard & Mouse', 'Local High Score']
  }
];

const HIGH_SCORE_KEY = 'gamehub_arcade_highscore_v1';

export const GameHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [showArcade, setShowArcade] = useState(false);
  const [showFaq, setShowFaq] = useState(false);
  const [hwReport, setHwReport] = useState<{ cores: number; memory: string; gpu: string; score: number } | null>(null);

  // Playable Canvas Game State
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY) || '0');
    } catch {
      return 0;
    }
  });
  const [gameOver, setGameOver] = useState(false);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    if (!showArcade) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let playerX = canvas.width / 2;
    const playerY = canvas.height - 34;
    let leftPressed = false;
    let rightPressed = false;
    let localScore = 0;
    let alive = true;
    let rafId = 0;

    const obstacles: { x: number; y: number; r: number; speed: number }[] = [];

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') leftPressed = true;
      if (e.key === 'ArrowRight' || e.key === 'd') rightPressed = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') leftPressed = false;
      if (e.key === 'ArrowRight' || e.key === 'd') rightPressed = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      playerX = Math.max(18, Math.min(canvas.width - 18, ((e.clientX - rect.left) / rect.width) * canvas.width));
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    canvas.addEventListener('pointermove', onPointerMove);

    setScore(0);
    setGameOver(false);

    let frame = 0;
    const loop = () => {
      if (!alive) return;
      frame += 1;
      if (leftPressed) playerX = Math.max(18, playerX - 6);
      if (rightPressed) playerX = Math.min(canvas.width - 18, playerX + 6);

      if (frame % 18 === 0) {
        obstacles.push({
          x: 16 + Math.random() * (canvas.width - 32),
          y: -14,
          r: 10 + Math.random() * 10,
          speed: 3.2 + Math.min(5, localScore / 250),
        });
      }

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Player ship
      ctx.fillStyle = '#10b981';
      ctx.beginPath();
      ctx.moveTo(playerX, playerY - 14);
      ctx.lineTo(playerX - 14, playerY + 12);
      ctx.lineTo(playerX + 14, playerY + 12);
      ctx.closePath();
      ctx.fill();

      // Obstacles
      ctx.fillStyle = '#f43f5e';
      for (let i = obstacles.length - 1; i >= 0; i--) {
        const o = obstacles[i];
        o.y += o.speed;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fill();

        const dx = o.x - playerX;
        const dy = o.y - playerY;
        if (Math.hypot(dx, dy) < o.r + 11) {
          alive = false;
          setGameOver(true);
          setHighScore((prev) => {
            const best = Math.max(prev, localScore);
            try {
              localStorage.setItem(HIGH_SCORE_KEY, String(best));
            } catch {
              // ignore
            }
            return best;
          });
          break;
        }
        if (o.y > canvas.height + 24) {
          obstacles.splice(i, 1);
          localScore += 10;
          setScore(localScore);
        }
      }

      if (alive) rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      canvas.removeEventListener('pointermove', onPointerMove);
    };
  }, [showArcade, runKey]);

  const scanRealHardware = () => {
    const cores = navigator.hardwareConcurrency || 4;
    const devMem = (navigator as unknown as { deviceMemory?: number }).deviceMemory;
    const memory = devMem ? `${devMem} GB (Browser Cap)` : 'Unknown (Browser Privacy)';
    let gpu = 'Standard GPU / Canvas2D';
    try {
      const c = document.createElement('canvas');
      const gl = c.getContext('webgl');
      if (gl) {
        const dbg = gl.getExtension('WEBGL_DEBUG_RENDERER_INFO');
        if (dbg) {
          gpu = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || gpu);
        }
      }
    } catch {
      // ignore
    }
    const scoreVal = Math.min(99, Math.round(55 + cores * 3.5 + (devMem ? devMem * 1.5 : 8)));
    setHwReport({ cores, memory, gpu, score: scoreVal });
  };

  const exportManifest = (game: Game) => {
    const blob = new Blob([JSON.stringify({ ...game, hardwareCheck: hwReport, exportedAt: new Date().toISOString() }, null, 2)], {
      type: 'application/json',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${game.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-spec.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const filteredGames = gameLibrary.filter((g) => {
    const matchesCategory = selectedCategory === 'All' || g.category === selectedCategory;
    const matchesSearch =
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col h-full bg-[#0d0f14] text-slate-300 relative overflow-hidden font-sans">
      <header className="bg-[#141820] border-b border-emerald-500/15 p-6 md:p-8 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              onClick={selectedGame ? () => { setSelectedGame(null); setHwReport(null); } : onBack}
              className="p-3 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2">
                <GamepadIcon className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.35em] text-emerald-400">BharatCloud Gaming Hub</span>
              </div>
              <h2 className="text-3xl font-black text-white tracking-tight uppercase italic">Game & Arcade Hub</h2>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-grow md:w-72">
              <SearchIcon className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search games..."
                className="w-full pl-11 pr-4 py-2.5 bg-white/5 border-white/10 border rounded-xl text-white text-sm outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowArcade(true)}
              className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black uppercase text-xs tracking-wider flex items-center gap-2 shrink-0"
            >
              <PlayIcon className="w-4 h-4" /> Play Arcade
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-10 overflow-y-auto">
        <div className="max-w-7xl mx-auto">
          {!selectedGame ? (
            <div className="space-y-8">
              <div className="flex gap-3 overflow-x-auto pb-2">
                {gameCategories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all border ${
                      selectedCategory === cat
                        ? 'bg-emerald-600 border-emerald-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-400 hover:text-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGames.map((game) => (
                  <motion.div
                    key={game.id}
                    onClick={() => (game.id === 'g4' ? setShowArcade(true) : setSelectedGame(game))}
                    className="group p-7 bg-white/5 border border-white/10 rounded-3xl hover:border-emerald-500/50 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-5">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center">
                          <GamepadIcon className="w-7 h-7 text-white" />
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-black uppercase text-emerald-400 px-3 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                            {game.category}
                          </span>
                          <div className="flex items-center gap-1 text-amber-400 mt-2 justify-end">
                            <StarIcon className="w-3.5 h-3.5 fill-current" />
                            <span className="text-xs font-black">{game.rating}</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-black text-white uppercase italic group-hover:text-emerald-400">{game.name}</h3>
                      <p className="text-xs text-slate-400 mt-2 mb-6">{game.description}</p>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs">
                      <span className="font-bold text-white">{game.size}</span>
                      <span className="text-emerald-400 font-black uppercase">{game.id === 'g4' ? 'Play Now →' : 'Inspect →'}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div className="bg-[#141820] rounded-3xl p-8 md:p-12 border border-white/10 space-y-8">
              <div className="flex flex-col lg:flex-row gap-10">
                <div className="lg:w-1/3 space-y-5 text-center">
                  <div className="w-40 h-40 mx-auto rounded-3xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center">
                    <GamepadIcon className="w-20 h-20 text-white" />
                  </div>
                  <h2 className="text-3xl font-black text-white uppercase italic">{selectedGame.name}</h2>
                  <p className="text-xs font-bold uppercase text-emerald-400">{selectedGame.version}</p>
                  <button
                    onClick={() => exportManifest(selectedGame)}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                  >
                    <DownloadIcon className="w-5 h-5" /> Download Spec Manifest
                  </button>
                  <button
                    onClick={() => setShowArcade(true)}
                    className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2"
                  >
                    <PlayIcon className="w-4 h-4" /> Launch Mini-Arcade
                  </button>
                </div>

                <div className="lg:w-2/3 space-y-8">
                  <div>
                    <h4 className="text-xs font-black text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                      <LayersIcon className="w-4 h-4" /> Overview
                    </h4>
                    <p className="text-base text-slate-300 border-l-4 border-emerald-500 pl-4">{selectedGame.description}</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-white uppercase flex items-center gap-2">
                          <CpuIcon className="w-4 h-4 text-amber-400" /> System Requirements
                        </h4>
                        <button onClick={scanRealHardware} className="text-xs font-bold text-emerald-400 hover:underline">
                          Scan My Browser HW
                        </button>
                      </div>
                      {Object.entries(selectedGame.requirements).map(([k, v]) => (
                        <div key={k} className="p-3.5 bg-white/5 rounded-xl border border-white/5 flex justify-between text-xs">
                          <span className="uppercase text-slate-400 font-bold">{k}</span>
                          <span className="text-white font-semibold">{v}</span>
                        </div>
                      ))}
                      {hwReport && (
                        <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-xs space-y-1">
                          <div className="font-black text-emerald-400 uppercase">Detected Hardware Match: {hwReport.score}%</div>
                          <div>CPU Threads: {hwReport.cores} • Memory: {hwReport.memory}</div>
                          <div className="truncate">GPU Renderer: {hwReport.gpu}</div>
                        </div>
                      )}
                    </div>

                    <div className="space-y-3">
                      <h4 className="text-xs font-black text-white uppercase flex items-center gap-2">
                        <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> Verified Features
                      </h4>
                      {selectedGame.features.map((f) => (
                        <div key={f} className="p-3.5 bg-white/5 rounded-xl border border-white/5 text-xs font-bold text-slate-200 flex items-center gap-2">
                          <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> {f}
                        </div>
                      ))}
                      <div className="pt-2">
                        <button onClick={() => setShowFaq((v) => !v)} className="px-4 py-2.5 bg-white/10 hover:bg-emerald-600 rounded-xl text-xs font-bold uppercase flex items-center gap-2">
                          <MonitorIcon className="w-4 h-4" /> Controller & Hardware FAQ
                        </button>
                        {showFaq && (
                          <p className="mt-2 p-3 bg-black/40 rounded-xl text-xs text-slate-300">
                            Supports standard XInput, DualSense USB/Bluetooth, and WebGamepad API controllers natively in Chromium browsers.
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <AnimatePresence>
        {showArcade && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setShowArcade(false)}>
            <div onClick={(e) => e.stopPropagation()} className="bg-[#111827] border border-emerald-500/30 rounded-3xl p-6 max-w-xl w-full space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black uppercase text-white">Neon Dodger — Live Canvas Arcade</h3>
                  <p className="text-xs text-slate-400">Move with Arrow Keys / A-D or Mouse Pointer</p>
                </div>
                <button onClick={() => setShowArcade(false)} className="p-2 rounded-xl hover:bg-white/10"><XIcon className="w-5 h-5" /></button>
              </div>

              <div className="flex justify-between text-xs font-black uppercase bg-black/40 px-4 py-2.5 rounded-xl">
                <span className="text-emerald-400">Score: {score}</span>
                <span className="text-amber-400">High Score: {Math.max(highScore, score)}</span>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-white/10">
                <canvas ref={canvasRef} width={520} height={340} className="w-full h-auto block bg-[#090d16] touch-none" />
                {gameOver && (
                  <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-4">
                    <div className="text-2xl font-black text-rose-400 uppercase">Game Over • Score {score}</div>
                    <button
                      onClick={() => setRunKey((k) => k + 1)}
                      className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black uppercase text-xs"
                    >
                      Play Again
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
